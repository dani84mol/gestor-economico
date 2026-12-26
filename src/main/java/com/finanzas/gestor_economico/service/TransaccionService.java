package com.finanzas.gestor_economico.service;

import com.finanzas.gestor_economico.model.Categoria;
import com.finanzas.gestor_economico.model.TipoMovimiento;
import com.finanzas.gestor_economico.model.Transaccion;
import com.finanzas.gestor_economico.repository.CategoriaRepository;
import com.finanzas.gestor_economico.repository.TransaccionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransaccionService {

    private final TransaccionRepository transaccionRepository;
    private final CategoriaRepository categoriaRepository;
    private final HuchaService huchaService;

    public List<Transaccion> listarTodas() {
        return transaccionRepository.findAll();
    }

    public Transaccion crear(Transaccion transaccion) {
        Long categoriaId = transaccion.getCategoria().getId();
        Categoria categoria = categoriaRepository.findById(categoriaId)
                .orElseThrow(() -> new IllegalArgumentException("Categoría no encontrada con id: " + categoriaId));

        transaccion.setCategoria(categoria);
        Transaccion guardada = transaccionRepository.save(transaccion);

        // Automatización: si es un ingreso, reparte el % configurado a las huchas
        if (guardada.getTipo() == TipoMovimiento.INGRESO) {
            huchaService.aplicarAhorroAutomatico(guardada.getMonto());
        }

        return guardada;
    }

    public void eliminar(Long id) {
        transaccionRepository.deleteById(id);
    }
}