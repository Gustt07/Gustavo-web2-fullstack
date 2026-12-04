package br.ueg.trindade.gustavo_web2_fullstack.service;

import java.util.List;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import br.ueg.trindade.gustavo_web2_fullstack.model.Usuario;
import br.ueg.trindade.gustavo_web2_fullstack.model.PerfilUsuario;
import br.ueg.trindade.gustavo_web2_fullstack.repository.UsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    public Usuario buscarPorId(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
    }

    public Usuario criar(Usuario usuario) {
        if (usuario.getUsername() == null || usuario.getUsername().isBlank()) {
            throw new IllegalArgumentException("O usuário é obrigatório");
        }
        String usernameNormalizado = usuario.getUsername().trim().toLowerCase(Locale.ROOT);
        if ("admin".equals(usernameNormalizado)) {
            throw new IllegalArgumentException("Esse nome de usuário é reservado para a administração");
        }
        if (usuarioRepository.existsByUsernameIgnoreCase(usernameNormalizado)) {
            throw new IllegalStateException("Esse usuário já está cadastrado");
        }
        if (usuario.getEmail() != null && usuarioRepository.existsByEmailIgnoreCase(usuario.getEmail().trim())) {
            throw new IllegalStateException("Esse e-mail já está cadastrado");
        }
        if (usuario.getSenha() == null || usuario.getSenha().isBlank()) {
            throw new IllegalArgumentException("A senha é obrigatória para cadastrar um usuário");
        }
        usuario.setUsername(usernameNormalizado);
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));
        usuario.setPerfil(PerfilUsuario.ALUNO);
        return usuarioRepository.save(usuario);
    }

    public Usuario atualizar(Long id, Usuario usuarioAtualizado) {
        Usuario usuario = buscarPorId(id);
        if (usuarioAtualizado.getUsername() == null || usuarioAtualizado.getUsername().isBlank()) {
            throw new IllegalArgumentException("O usuário é obrigatório");
        }
        String novoUsername = usuarioAtualizado.getUsername().trim();
        novoUsername = novoUsername.toLowerCase(Locale.ROOT);
        if (usuario.getPerfil() == PerfilUsuario.DONO && !"admin".equals(novoUsername)) {
            throw new IllegalArgumentException("O usuário administrador não pode ser renomeado");
        }
        if (!usuario.getUsername().equalsIgnoreCase(novoUsername)
                && usuarioRepository.existsByUsernameIgnoreCase(novoUsername)) {
            throw new IllegalStateException("Esse usuário já está cadastrado");
        }
        usuario.setNome(usuarioAtualizado.getNome());
        usuario.setUsername(novoUsername);
        usuario.setEmail(usuarioAtualizado.getEmail());
        if (usuarioAtualizado.getSenha() != null && !usuarioAtualizado.getSenha().isBlank()) {
            usuario.setSenha(passwordEncoder.encode(usuarioAtualizado.getSenha()));
        }
        return usuarioRepository.save(usuario);
    }

    public Usuario alterarPerfil(Long id, PerfilUsuario novoPerfil) {
        Usuario usuario = buscarPorId(id);
        if (novoPerfil == null || novoPerfil == PerfilUsuario.DONO) {
            throw new IllegalArgumentException("Escolha o perfil Aluno ou Administrador");
        }
        if (usuario.getPerfil() == PerfilUsuario.DONO || "admin".equalsIgnoreCase(usuario.getUsername())) {
            throw new IllegalArgumentException("O dono principal não pode ser rebaixado por esta tela");
        }
        usuario.setPerfil(novoPerfil);
        return usuarioRepository.save(usuario);
    }

    public void excluir(Long id) {
        Usuario usuario = buscarPorId(id);
        if (usuario.getPerfil() == PerfilUsuario.DONO || "admin".equalsIgnoreCase(usuario.getUsername())) {
            throw new IllegalArgumentException("O usuário administrador não pode ser excluído");
        }
        usuarioRepository.delete(usuario);
    }
}
