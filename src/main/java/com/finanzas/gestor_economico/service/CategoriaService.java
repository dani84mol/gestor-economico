package com.finanzas.gestor_economico.service;

import com.finanzas.gestor_economico.model.Categoria;
import com.finanzas.gestor_economico.model.TipoMovimiento;
import com.finanzas.gestor_economico.repository.CategoriaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public List<Categoria> listarTodas() {
        return categoriaRepository.findAll();
    }

    public List<Categoria> listarPorTipo(TipoMovimiento tipo) {
        return categoriaRepository.findByTipo(tipo);
    }

    public Categoria crear(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    public void eliminar(Long id) {
        categoriaRepository.deleteById(id);
    }
}