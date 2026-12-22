# Gestor Económico Personal (Java + Spring Boot + Angular)

Aplicación full-stack diseñada para gestionar ingresos y gastos, etiquetar acciones con límites de presupuesto, automatizar ahorros en huchas y, en fases futuras, integrar un módulo de análisis de inversiones y riesgo cuantificado con IA a partir de noticias financieras.

## Stack Tecnológico

* **Backend:** Java 21, Spring Boot 4.2.1, Spring Data JPA, Spring Web, Validation, Lombok, Maven
* **Base de datos:** PostgreSQL 16 (Docker / Docker Compose)
* **Frontend:** Angular + TypeScript *(próximamente)*

## Arquitectura del Proyecto (Backend)

El backend sigue una arquitectura en capas dentro del paquete `com.finanzas.gestor_economico`:

* `model/`: Entidades JPA (`Categoria`, `Transaccion`, `Hucha`) y enum `TipoMovimiento`.
* `repository/`: Interfaces `JpaRepository` para el acceso a datos (`CategoriaRepository`, `TransaccionRepository`, `HuchaRepository`).
* `service/`: Lógica de negocio y reglas de ahorro/límites *(pendiente)*.
* `controller/`: Controladores REST para exponer la API al frontend *(pendiente)*.

### Modelo de Datos Inicial (MVP)
* **`categorias`**: Etiquetas de clasificación (`id`, `nombre`, `tipo`, `color`).
* **`transacciones`**: Registro de ingresos y gastos con precisión decimal (`BigDecimal` / `NUMERIC(12,2)`) y relación `@ManyToOne` con `categorias`.
* **`huchas`**: Metas de ahorro (`id`, `nombre`, `saldo_actual`, `objetivo`).

## Requisitos Previos

* **Java 21 (JDK)** con la variable de entorno `JAVA_HOME` apuntando a la carpeta raíz del JDK (sin `\bin` ni `\java.exe`).
* **Docker y Docker Compose** para levantar PostgreSQL en local.

## Cómo ejecutar el backend en local

1. Levantar la base de datos PostgreSQL con Docker:
   ```bash
   docker compose up -d
   ```

2. Arrancar la aplicación Spring Boot:
   * **En Windows (PowerShell):**
     ```powershell
     ./mvnw spring-boot:run
     ```
   * **En Linux / macOS:**
     ```bash
     ./mvnw spring-boot:run
     ```

El servidor quedará disponible en `http://localhost:8080`. Al arrancar por primera vez, Hibernate creará automáticamente las tablas en la base de datos.

## Flujo de Ramas (Git)

* `main`: Código estable y probado.
* `feat/...`: Una rama nueva por cada paso o funcionalidad (ej. `feat/repositories`, `feat/api-rest`, `feat/angular-base`).

## Hoja de Ruta y Progreso

- [x] **Fase 0:** Configuración inicial de Spring Boot, Docker PostgreSQL y entidades JPA (`main`)
- [ ] **Fase 1a:** Repositorios Spring Data JPA (`feat/repositories`)
- [ ] **Fase 1b:** Servicios y controladores REST para CRUD (`feat/api-rest`)
- [ ] **Fase 1c:** Frontend inicial en Angular (`feat/angular-base`)
- [ ] **Fase 2:** Límites de presupuesto por etiqueta y automatización de ahorros (huchas)
- [ ] **Fase 3:** Dashboard interactivo con gráficos
- [ ] **Fase 4:** Módulo de inversiones con análisis de noticias y riesgo cuantificado mediante IA