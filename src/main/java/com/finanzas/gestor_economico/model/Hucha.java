package com.finanzas.gestor_economico.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "huchas")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Hucha {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre de la hucha es obligatorio")
    @Column(nullable = false, length = 100)
    private String nombre;

    @PositiveOrZero
    @Column(name = "saldo_actual", nullable = false, precision = 12, scale = 2)
    private BigDecimal saldoActual = BigDecimal.ZERO;

    @PositiveOrZero
    @Column(precision = 12, scale = 2)
    private BigDecimal objetivo;

    @Column(precision = 5, scale = 2)
    private BigDecimal porcentajeAhorroAuto; // Ej: 10.00 (%) de cada ingreso
}