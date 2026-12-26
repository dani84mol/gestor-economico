package com.finanzas.gestor_economico.controller;

import com.finanzas.gestor_economico.model.Hucha;
import com.finanzas.gestor_economico.service.HuchaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/huchas")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class HuchaController {

    private final HuchaService huchaService;

    @GetMapping
    public List<Hucha> listar() {
        return huchaService.listarTodas();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Hucha crear(@Valid @RequestBody Hucha hucha) {
        return huchaService.crear(hucha);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        huchaService.eliminar(id);
    }
}