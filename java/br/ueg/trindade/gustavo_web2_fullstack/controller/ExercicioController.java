package br.ueg.trindade.gustavo_web2_fullstack.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import br.ueg.trindade.gustavo_web2_fullstack.model.Exercicio;
import br.ueg.trindade.gustavo_web2_fullstack.service.ExercicioService;
import br.ueg.trindade.gustavo_web2_fullstack.service.MidiaCatalogoService;

@RestController
@RequestMapping("/api/exercicios")
@CrossOrigin(origins = "http://localhost:5173")
public class ExercicioController {

    private final ExercicioService exercicioService;
    private final MidiaCatalogoService midiaCatalogoService;

    public ExercicioController(ExercicioService exercicioService, MidiaCatalogoService midiaCatalogoService) {
        this.exercicioService = exercicioService;
        this.midiaCatalogoService = midiaCatalogoService;
    }

    @GetMapping
    public List<Exercicio> listarTodos() {
        return exercicioService.listarTodos();
    }

    @GetMapping("/{id}")
    public Exercicio buscarPorId(@PathVariable Long id) {
        return exercicioService.buscarPorId(id);
    }

    @PostMapping
    public Exercicio criar(@RequestBody Exercicio exercicio) {
        return exercicioService.criar(exercicio);
    }

    @PutMapping("/{id}")
    public Exercicio atualizar(@PathVariable Long id, @RequestBody Exercicio exercicio) {
        return exercicioService.atualizar(id, exercicio);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        exercicioService.excluir(id);
    }

    @PutMapping(path = "/{id}/midia", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Exercicio salvarMidia(@PathVariable Long id, @RequestParam("arquivo") MultipartFile arquivo) {
        return midiaCatalogoService.salvarMidiaExercicio(id, arquivo);
    }

    @DeleteMapping("/{id}/midia")
    public Exercicio removerMidia(@PathVariable Long id) {
        return midiaCatalogoService.removerMidiaExercicio(id);
    }
}
