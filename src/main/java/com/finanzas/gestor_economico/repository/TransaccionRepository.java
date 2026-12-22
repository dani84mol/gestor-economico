package com.finanzas.gestor_economico.repository;

import com.finanzas.gestor_economico.model.Transaccion;
import com.finanzas.gestor_economico.model.TipoMovimiento;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface TransaccionRepository extends JpaRepository<Transaccion, Long> {
    List<Transaccion> findByTipo(TipoMovimiento tipo);
    List<Transaccion> findByCategoriaId(Long categoriaId);
    List<Transaccion> findByFechaBetween(LocalDate inicio, LocalDate fin);
}