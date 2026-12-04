package br.ueg.trindade.gustavo_web2_fullstack.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

import br.ueg.trindade.gustavo_web2_fullstack.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public AuthService.TokenResponse login(@RequestBody LoginRequest request) {
        return authService.autenticar(request.username(), request.senha());
    }

    @PostMapping("/registrar")
    public Map<String, String> registrar(@RequestBody RegistroRequest request) {
        authService.registrar(request.nome(), request.username(), request.email(), request.senha());
        return Map.of("mensagem", "Conta criada. Você já pode entrar com seu usuário e senha.");
    }

    public record LoginRequest(String username, String senha) {
    }

    public record RegistroRequest(String nome, String username, String email, String senha) {
    }
}
