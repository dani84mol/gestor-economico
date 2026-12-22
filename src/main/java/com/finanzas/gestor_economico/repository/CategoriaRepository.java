package com.finanzas.gestor_economico.repository;

import com.finanzas.gestor_economico.model.Categoria;
import com.finanzas.gestor_economico.model.TipoMovimiento;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    // Spring genera el SQL automáticamente por el nombre del método
    List<Categoria> findByTipo(TipoMovimiento tipo);
}