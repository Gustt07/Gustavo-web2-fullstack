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

import br.ueg.trindade.gustavo_web2_fullstack.model.GrupoMuscular;
import br.ueg.trindade.gustavo_web2_fullstack.service.GrupoMuscularService;
import br.ueg.trindade.gustavo_web2_fullstack.service.MidiaCatalogoService;

@RestController
@RequestMapping("/api/grupos-musculares")
@CrossOrigin(origins = "http://localhost:5173")
public class GrupoMuscularController {

    private final GrupoMuscularService grupoMuscularService;
    private final MidiaCatalogoService midiaCatalogoService;

    public GrupoMuscularController(GrupoMuscularService grupoMuscularService, MidiaCatalogoService midiaCatalogoService) {
        this.grupoMuscularService = grupoMuscularService;
        this.midiaCatalogoService = midiaCatalogoService;
    }

    @GetMapping
    public List<GrupoMuscular> listarTodos() {
        return grupoMuscularService.listarTodos();
    }

    @GetMapping("/{id}")
    public GrupoMuscular buscarPorId(@PathVariable Long id) {
        return grupoMuscularService.buscarPorId(id);
    }

    @PostMapping
    public GrupoMuscular criar(@RequestBody GrupoMuscular grupoMuscular) {
        return grupoMuscularService.criar(grupoMuscular);
    }

    @PutMapping("/{id}")
    public GrupoMuscular atualizar(@PathVariable Long id, @RequestBody GrupoMuscular grupoMuscular) {
        return grupoMuscularService.atualizar(id, grupoMuscular);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        grupoMuscularService.excluir(id);
    }

    @PutMapping(path = "/{id}/midia", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public GrupoMuscular salvarMidia(@PathVariable Long id, @RequestParam("arquivo") MultipartFile arquivo) {
        return midiaCatalogoService.salvarMidiaGrupo(id, arquivo);
    }

    @DeleteMapping("/{id}/midia")
    public GrupoMuscular removerMidia(@PathVariable Long id) {
        return midiaCatalogoService.removerMidiaGrupo(id);
    }
}
