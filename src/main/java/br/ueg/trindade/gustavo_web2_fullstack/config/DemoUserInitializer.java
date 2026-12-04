package br.ueg.trindade.gustavo_web2_fullstack.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.ArrayList;
import java.util.List;

import br.ueg.trindade.gustavo_web2_fullstack.model.Usuario;
import br.ueg.trindade.gustavo_web2_fullstack.model.PerfilUsuario;
import br.ueg.trindade.gustavo_web2_fullstack.repository.UsuarioRepository;

@Component
public class DemoUserInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public DemoUserInitializer(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        List<Usuario> atualizados = new ArrayList<>();
        for (Usuario usuario : usuarioRepository.findAll()) {
            PerfilUsuario perfil = "admin".equalsIgnoreCase(usuario.getUsername())
                    ? PerfilUsuario.DONO
                    : usuario.getPerfil() == null ? PerfilUsuario.ALUNO : usuario.getPerfil();
            if (perfil != usuario.getPerfil()) {
                usuario.setPerfil(perfil);
                atualizados.add(usuario);
            }
        }
        if (!atualizados.isEmpty()) {
            usuarioRepository.saveAll(atualizados);
        }

        if (!usuarioRepository.existsByUsernameIgnoreCase("admin")) {
            Usuario administrador = new Usuario();
            administrador.setNome("Administrador");
            administrador.setUsername("admin");
            administrador.setEmail("admin@academia.local");
            administrador.setSenha(passwordEncoder.encode("admin123"));
            administrador.setPerfil(PerfilUsuario.DONO);
            usuarioRepository.save(administrador);
        }
    }
}
