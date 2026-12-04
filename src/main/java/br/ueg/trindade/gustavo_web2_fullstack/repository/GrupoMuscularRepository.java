package br.ueg.trindade.gustavo_web2_fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

import br.ueg.trindade.gustavo_web2_fullstack.model.GrupoMuscular;

public interface GrupoMuscularRepository extends JpaRepository<GrupoMuscular, Long> {

    Optional<GrupoMuscular> findByNomeIgnoreCase(String nome);
}
