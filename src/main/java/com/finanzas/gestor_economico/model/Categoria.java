package com.finanzas.gestor_economico.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "categorias")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre de la categoría es obligatorio")
    @Column(nullable = false, unique = true, length = 50)
    private String nombre;

    @NotNull(message = "El tipo de movimiento es obligatorio")
    @Enumerated(EnumType.STRING) // Guarda "INGRESO" o "GASTO" como texto en la BD
    @Column(nullable = false, length = 10)
    private TipoMovimiento tipo;

    @Column(length = 7)
    private String color = "#3b82f6";

    @Column(precision = 12, scale = 2)
    private BigDecimal limiteMensual; // Opcional: tope de gasto mensual
}