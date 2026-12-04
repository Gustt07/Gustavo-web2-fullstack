package br.ueg.trindade.gustavo_web2_fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

import br.ueg.trindade.gustavo_web2_fullstack.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByUsernameIgnoreCase(String username);

    boolean existsByEmailIgnoreCase(String email);
}
