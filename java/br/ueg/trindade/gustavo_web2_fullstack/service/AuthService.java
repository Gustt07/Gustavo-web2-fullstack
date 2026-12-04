package br.ueg.trindade.gustavo_web2_fullstack.service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Locale;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import br.ueg.trindade.gustavo_web2_fullstack.model.Usuario;
import br.ueg.trindade.gustavo_web2_fullstack.model.PerfilUsuario;
import br.ueg.trindade.gustavo_web2_fullstack.repository.UsuarioRepository;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtEncoder jwtEncoder;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(AuthenticationManager authenticationManager, JwtEncoder jwtEncoder,
            UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.jwtEncoder = jwtEncoder;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public TokenResponse autenticar(String username, String senha) {
        if (username == null || username.isBlank() || senha == null || senha.isBlank()) {
            throw new IllegalArgumentException("Informe usuário e senha");
        }

        Authentication autenticacao = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(normalizarUsername(username), senha));
        Usuario usuario = usuarioRepository.findByUsername(autenticacao.getName())
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado"));

        Instant agora = Instant.now();
        PerfilUsuario perfil = usuario.getPerfil() != null
                ? usuario.getPerfil()
                : "admin".equalsIgnoreCase(usuario.getUsername()) ? PerfilUsuario.DONO : PerfilUsuario.ALUNO;
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("gestao-exercicios-academia")
                .issuedAt(agora)
                .expiresAt(agora.plus(12, ChronoUnit.HOURS))
                .subject(usuario.getUsername())
                .claim("nome", usuario.getNome())
                .claim("roles", List.of("ROLE_" + perfil.name()))
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();

        return new TokenResponse(token, "Bearer", usuario.getUsername(), usuario.getNome(), perfil.name());
    }

    public void registrar(String nome, String username, String email, String senha) {
        validarDados(nome, username, email, senha);

        String usernameNormalizado = normalizarUsername(username);
        String emailNormalizado = email.trim().toLowerCase(Locale.ROOT);
        if ("admin".equals(usernameNormalizado)) {
            throw new IllegalArgumentException("Esse nome de usuário é reservado para a administração");
        }
        if (usuarioRepository.existsByUsernameIgnoreCase(usernameNormalizado)) {
            throw new IllegalStateException("Esse usuário já está cadastrado");
        }
        if (usuarioRepository.existsByEmailIgnoreCase(emailNormalizado)) {
            throw new IllegalStateException("Esse e-mail já está cadastrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(nome.trim());
        usuario.setUsername(usernameNormalizado);
        usuario.setEmail(emailNormalizado);
        usuario.setSenha(passwordEncoder.encode(senha));
        usuario.setPerfil(PerfilUsuario.ALUNO);
        usuarioRepository.save(usuario);
    }

    private void validarDados(String nome, String username, String email, String senha) {
        if (nome == null || nome.isBlank()) {
            throw new IllegalArgumentException("Informe seu nome");
        }
        if (username == null || username.isBlank()) {
            throw new IllegalArgumentException("Informe um nome de usuário");
        }
        if (email == null || !email.trim().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            throw new IllegalArgumentException("Informe um e-mail válido");
        }
        validarSenha(senha);
    }

    private void validarSenha(String senha) {
        if (senha == null || senha.length() < 8) {
            throw new IllegalArgumentException("A senha deve ter pelo menos 8 caracteres");
        }
    }

    private String normalizarUsername(String username) {
        return username.trim().toLowerCase(Locale.ROOT);
    }

    public record TokenResponse(String token, String tipo, String username, String nome, String perfil) {
    }
}
