package br.ueg.trindade.gustavo_web2_fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.gustavo_web2_fullstack.model.Exercicio;

public interface ExercicioRepository extends JpaRepository<Exercicio, Long> {

    boolean existsByNomeIgnoreCase(String nome);

    boolean existsByNomeIgnoreCaseAndIdNot(String nome, Long id);

    boolean existsByGrupoMuscular_Id(Long grupoMuscularId);
}
