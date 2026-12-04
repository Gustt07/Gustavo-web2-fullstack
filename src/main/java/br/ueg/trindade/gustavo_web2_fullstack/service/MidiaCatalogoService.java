package br.ueg.trindade.gustavo_web2_fullstack.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import br.ueg.trindade.gustavo_web2_fullstack.model.Exercicio;
import br.ueg.trindade.gustavo_web2_fullstack.model.GrupoMuscular;
import br.ueg.trindade.gustavo_web2_fullstack.repository.ExercicioRepository;
import br.ueg.trindade.gustavo_web2_fullstack.repository.GrupoMuscularRepository;
import jakarta.persistence.EntityNotFoundException;

@Service
@Transactional
public class MidiaCatalogoService {

    private static final long TAMANHO_MAXIMO = 10L * 1024 * 1024;
    private static final String URL_BASE = "/uploads/catalogo/";
    private final Path pastaUploads = Path.of("uploads", "catalogo").toAbsolutePath().normalize();
    private final ExercicioRepository exercicioRepository;
    private final GrupoMuscularRepository grupoRepository;

    public MidiaCatalogoService(ExercicioRepository exercicioRepository,
            GrupoMuscularRepository grupoRepository) {
        this.exercicioRepository = exercicioRepository;
        this.grupoRepository = grupoRepository;
    }

    public Exercicio salvarMidiaExercicio(Long id, MultipartFile arquivo) {
        Exercicio exercicio = exercicioRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Exercício não encontrado"));
        String urlAnterior = exercicio.getMidiaUrl();
        exercicio.setMidiaUrl(salvarArquivo("exercicios", arquivo));
        Exercicio salvo = exercicioRepository.save(exercicio);
        excluirArquivo(urlAnterior);
        return salvo;
    }

    public GrupoMuscular salvarMidiaGrupo(Long id, MultipartFile arquivo) {
        GrupoMuscular grupo = grupoRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Grupo muscular não encontrado"));
        String urlAnterior = grupo.getMidiaUrl();
        grupo.setMidiaUrl(salvarArquivo("grupos", arquivo));
        GrupoMuscular salvo = grupoRepository.save(grupo);
        excluirArquivo(urlAnterior);
        return salvo;
    }

    public Exercicio removerMidiaExercicio(Long id) {
        Exercicio exercicio = exercicioRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Exercício não encontrado"));
        excluirArquivo(exercicio.getMidiaUrl());
        exercicio.setMidiaUrl(null);
        return exercicioRepository.save(exercicio);
    }

    public GrupoMuscular removerMidiaGrupo(Long id) {
        GrupoMuscular grupo = grupoRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Grupo muscular não encontrado"));
        excluirArquivo(grupo.getMidiaUrl());
        grupo.setMidiaUrl(null);
        return grupoRepository.save(grupo);
    }

    private String salvarArquivo(String categoria, MultipartFile arquivo) {
        if (arquivo == null || arquivo.isEmpty()) {
            throw new IllegalArgumentException("Selecione uma imagem ou GIF para enviar");
        }
        if (arquivo.getSize() > TAMANHO_MAXIMO) {
            throw new IllegalArgumentException("O arquivo deve ter no máximo 10 MB");
        }

        String nomeOriginal = arquivo.getOriginalFilename();
        int ponto = nomeOriginal == null ? -1 : nomeOriginal.lastIndexOf('.');
        String extensao = ponto < 0 ? "" : nomeOriginal.substring(ponto).toLowerCase(Locale.ROOT);
        String tipo = arquivo.getContentType();
        byte[] conteudo;
        try {
            conteudo = arquivo.getBytes();
        } catch (IOException exception) {
            throw new IllegalArgumentException("Não foi possível ler o arquivo enviado", exception);
        }

        if (!formatoPermitido(extensao, tipo, conteudo)) {
            throw new IllegalArgumentException("Use um arquivo GIF, PNG, JPG ou WebP válido");
        }

        String nomeArquivo = UUID.randomUUID() + extensao;
        Path destino = pastaUploads.resolve(categoria).resolve(nomeArquivo).normalize();
        try {
            Files.createDirectories(destino.getParent());
            Files.write(destino, conteudo);
        } catch (IOException exception) {
            throw new IllegalStateException("Não foi possível gravar a imagem no projeto", exception);
        }
        return URL_BASE + categoria + "/" + nomeArquivo;
    }

    private boolean formatoPermitido(String extensao, String tipo, byte[] conteudo) {
        if (conteudo.length < 12 || tipo == null) {
            return false;
        }
        return switch (extensao) {
            case ".gif" -> tipo.equals("image/gif")
                    && (comecaCom(conteudo, "GIF87a") || comecaCom(conteudo, "GIF89a"));
            case ".png" -> tipo.equals("image/png")
                    && conteudo[0] == (byte) 0x89 && conteudo[1] == 0x50
                    && conteudo[2] == 0x4E && conteudo[3] == 0x47;
            case ".jpg", ".jpeg" -> tipo.equals("image/jpeg")
                    && conteudo[0] == (byte) 0xFF && conteudo[1] == (byte) 0xD8
                    && conteudo[2] == (byte) 0xFF;
            case ".webp" -> tipo.equals("image/webp")
                    && comecaCom(conteudo, "RIFF") && new String(conteudo, 8, 4).equals("WEBP");
            default -> false;
        };
    }

    private boolean comecaCom(byte[] conteudo, String assinatura) {
        if (conteudo.length < assinatura.length()) {
            return false;
        }
        for (int indice = 0; indice < assinatura.length(); indice++) {
            if (conteudo[indice] != (byte) assinatura.charAt(indice)) {
                return false;
            }
        }
        return true;
    }

    private void excluirArquivo(String url) {
        if (url == null || !url.startsWith(URL_BASE)) {
            return;
        }
        Path arquivo = pastaUploads.resolve(url.substring(URL_BASE.length())).normalize();
        if (!arquivo.startsWith(pastaUploads)) {
            return;
        }
        try {
            Files.deleteIfExists(arquivo);
        } catch (IOException exception) {
            throw new IllegalStateException("Não foi possível remover o arquivo anterior", exception);
        }
    }
}
