package com.finanzas.gestor_economico.controller;

import com.finanzas.gestor_economico.model.Transaccion;
import com.finanzas.gestor_economico.service.TransaccionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transacciones")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class TransaccionController {

    private final TransaccionService transaccionService;

    @GetMapping
    public List<Transaccion> listar() {
        return transaccionService.listarTodas();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Transaccion crear(@Valid @RequestBody Transaccion transaccion) {
        return transaccionService.crear(transaccion);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        transaccionService.eliminar(id);
    }
}