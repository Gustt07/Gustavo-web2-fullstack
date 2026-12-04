package br.ueg.trindade.gustavo_web2_fullstack.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import br.ueg.trindade.gustavo_web2_fullstack.repository.UsuarioRepository;
import br.ueg.trindade.gustavo_web2_fullstack.model.PerfilUsuario;

@Service
public class UsuarioDetailsService implements UserDetailsService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioDetailsService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return usuarioRepository.findByUsername(username)
                .map(usuario -> {
                    PerfilUsuario perfil = usuario.getPerfil() != null
                            ? usuario.getPerfil()
                            : "admin".equalsIgnoreCase(usuario.getUsername()) ? PerfilUsuario.DONO : PerfilUsuario.ALUNO;
                    return org.springframework.security.core.userdetails.User
                            .withUsername(usuario.getUsername())
                            .password(usuario.getSenha())
                            .authorities("ROLE_" + perfil.name())
                            .build();
                })
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado"));
    }
}
