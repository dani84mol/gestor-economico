package com.finanzas.gestor_economico.service;

import com.finanzas.gestor_economico.model.Hucha;
import com.finanzas.gestor_economico.repository.HuchaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HuchaService {

    private final HuchaRepository huchaRepository;

    public List<Hucha> listarTodas() {
        return huchaRepository.findAll();
    }

    public Hucha crear(Hucha hucha) {
        if (hucha.getSaldoActual() == null) {
            hucha.setSaldoActual(BigDecimal.ZERO);
        }
        return huchaRepository.save(hucha);
    }

    public void eliminar(Long id) {
        huchaRepository.deleteById(id);
    }

    public void aplicarAhorroAutomatico(BigDecimal montoIngreso) {
        List<Hucha> huchas = huchaRepository.findAll();
        for (Hucha h : huchas) {
            if (h.getPorcentajeAhorroAuto() != null && h.getPorcentajeAhorroAuto().compareTo(BigDecimal.ZERO) > 0) {
                BigDecimal aporte = montoIngreso
                        .multiply(h.getPorcentajeAhorroAuto())
                        .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
                h.setSaldoActual(h.getSaldoActual().add(aporte));
                huchaRepository.save(h);
            }
        }
    }
}