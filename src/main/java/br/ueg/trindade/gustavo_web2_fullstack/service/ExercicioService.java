package br.ueg.trindade.gustavo_web2_fullstack.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.gustavo_web2_fullstack.model.Exercicio;
import br.ueg.trindade.gustavo_web2_fullstack.model.GrupoMuscular;
import br.ueg.trindade.gustavo_web2_fullstack.model.NivelDificuldade;
import br.ueg.trindade.gustavo_web2_fullstack.repository.ExercicioRepository;
import br.ueg.trindade.gustavo_web2_fullstack.repository.GrupoMuscularRepository;
import jakarta.persistence.EntityNotFoundException;

@Service
@Transactional
public class ExercicioService {

    private final ExercicioRepository exercicioRepository;
    private final GrupoMuscularRepository grupoMuscularRepository;

    public ExercicioService(ExercicioRepository exercicioRepository,
            GrupoMuscularRepository grupoMuscularRepository) {
        this.exercicioRepository = exercicioRepository;
        this.grupoMuscularRepository = grupoMuscularRepository;
    }

    @Transactional(readOnly = true)
    public List<Exercicio> listarTodos() {
        return exercicioRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Exercicio buscarPorId(Long id) {
        return exercicioRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Exercício não encontrado"));
    }

    public Exercicio criar(Exercicio exercicio) {
        exercicio.setId(null);
        String nome = validarDados(exercicio);
        if (exercicioRepository.existsByNomeIgnoreCase(nome)) {
            throw new IllegalStateException("Já existe um exercício com esse nome");
        }
        exercicio.setNome(nome);
        exercicio.setGrupoMuscular(buscarGrupo(exercicio));
        return exercicioRepository.save(exercicio);
    }

    public Exercicio atualizar(Long id, Exercicio dadosAtualizados) {
        Exercicio exercicio = buscarPorId(id);
        String nome = validarDados(dadosAtualizados);
        if (exercicioRepository.existsByNomeIgnoreCaseAndIdNot(nome, id)) {
            throw new IllegalStateException("Já existe um exercício com esse nome");
        }
        exercicio.setNome(nome);
        exercicio.setDescricao(dadosAtualizados.getDescricao());
        exercicio.setNivelDificuldade(dadosAtualizados.getNivelDificuldade());
        exercicio.setGrupoMuscular(buscarGrupo(dadosAtualizados));
        return exercicioRepository.save(exercicio);
    }

    public void excluir(Long id) {
        exercicioRepository.delete(buscarPorId(id));
    }

    private String validarDados(Exercicio exercicio) {
        if (exercicio.getNome() == null || exercicio.getNome().isBlank()) {
            throw new IllegalArgumentException("O nome do exercício é obrigatório");
        }
        if (exercicio.getNivelDificuldade() == null) {
            throw new IllegalArgumentException("Selecione o nível de dificuldade");
        }
        if (exercicio.getGrupoMuscular() == null || exercicio.getGrupoMuscular().getId() == null) {
            throw new IllegalArgumentException("Selecione um grupo muscular");
        }
        return exercicio.getNome().trim();
    }

    private GrupoMuscular buscarGrupo(Exercicio exercicio) {
        return grupoMuscularRepository.findById(exercicio.getGrupoMuscular().getId())
                .orElseThrow(() -> new EntityNotFoundException("Grupo muscular não encontrado"));
    }
}
