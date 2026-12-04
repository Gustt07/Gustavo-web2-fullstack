package br.ueg.trindade.gustavo_web2_fullstack.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.gustavo_web2_fullstack.model.GrupoMuscular;
import br.ueg.trindade.gustavo_web2_fullstack.repository.ExercicioRepository;
import br.ueg.trindade.gustavo_web2_fullstack.repository.GrupoMuscularRepository;
import jakarta.persistence.EntityNotFoundException;

@Service
@Transactional
public class GrupoMuscularService {

    private final GrupoMuscularRepository grupoMuscularRepository;
    private final ExercicioRepository exercicioRepository;

    public GrupoMuscularService(GrupoMuscularRepository grupoMuscularRepository,
            ExercicioRepository exercicioRepository) {
        this.grupoMuscularRepository = grupoMuscularRepository;
        this.exercicioRepository = exercicioRepository;
    }

    @Transactional(readOnly = true)
    public List<GrupoMuscular> listarTodos() {
        return grupoMuscularRepository.findAll();
    }

    @Transactional(readOnly = true)
    public GrupoMuscular buscarPorId(Long id) {
        return grupoMuscularRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Grupo muscular não encontrado"));
    }

    public GrupoMuscular criar(GrupoMuscular grupoMuscular) {
        grupoMuscular.setId(null);
        grupoMuscular.setNome(validarNome(grupoMuscular.getNome()));
        return grupoMuscularRepository.save(grupoMuscular);
    }

    public GrupoMuscular atualizar(Long id, GrupoMuscular dadosAtualizados) {
        GrupoMuscular grupoMuscular = buscarPorId(id);
        grupoMuscular.setNome(validarNome(dadosAtualizados.getNome()));
        grupoMuscular.setDescricao(dadosAtualizados.getDescricao());
        return grupoMuscularRepository.save(grupoMuscular);
    }

    public void excluir(Long id) {
        GrupoMuscular grupoMuscular = buscarPorId(id);
        if (exercicioRepository.existsByGrupoMuscular_Id(id)) {
            throw new IllegalStateException("Não é possível excluir um grupo muscular que possui exercícios vinculados");
        }
        grupoMuscularRepository.delete(grupoMuscular);
    }

    private String validarNome(String nome) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("O nome do grupo muscular é obrigatório");
        }
        return nome.trim();
    }
}
