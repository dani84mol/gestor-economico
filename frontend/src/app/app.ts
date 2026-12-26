import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FinanzasService } from './services/finanzas.service';
import { Categoria, Transaccion, Hucha } from './models/finanzas.model';

interface Notificacion {
  mensaje: string;
  tipo: 'exito' | 'error';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {
  private finanzasService = inject(FinanzasService);
  private cdr = inject(ChangeDetectorRef);

  categorias: Categoria[] = [];
  transacciones: Transaccion[] = [];
  huchas: Hucha[] = [];
  notificacion: Notificacion | null = null;
  private toastTimeout: any;

  nuevaTransaccion: Transaccion = {
    monto: 0,
    fecha: new Date().toISOString().split('T')[0],
    descripcion: '',
    tipo: 'GASTO',
    categoria: { id: 0 }
  };

  nuevaHucha: Hucha = {
    nombre: '',
    saldoActual: 0,
    objetivo: 1000,
    porcentajeAhorroAuto: 10
  };

  ngOnInit(): void {
    this.cargarDatos();
  }

  // --- Cálculos del resumen económico ---
  get totalIngresos(): number {
    return this.transacciones
      .filter(t => t.tipo === 'INGRESO')
      .reduce((acc, t) => acc + Number(t.monto), 0);
  }

  get totalGastos(): number {
    return this.transacciones
      .filter(t => t.tipo === 'GASTO')
      .reduce((acc, t) => acc + Number(t.monto), 0);
  }

  get totalEnHuchas(): number {
    return this.huchas
      .reduce((acc, h) => acc + Number(h.saldoActual || 0), 0);
  }

  // Balance disponible real (descuenta lo que está apartado en las huchas)
  get balance(): number {
    return this.totalIngresos - this.totalGastos - this.totalEnHuchas;
  }

  // --- Sistema de notificaciones (Toast) ---
  mostrarNotificacion(mensaje: string, tipo: 'exito' | 'error'): void {
    this.notificacion = { mensaje, tipo };
    this.cdr.detectChanges();
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.notificacion = null;
      this.cdr.detectChanges();
    }, 3500);
  }

  // --- Carga de datos ---
  cargarDatos(): void {
    this.finanzasService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        if (data.length > 0 && this.nuevaTransaccion.categoria.id === 0) {
          this.nuevaTransaccion.categoria.id = data[0].id!;
        }
        this.cdr.detectChanges();
      },
      error: () => this.mostrarNotificacion('No se pudieron cargar las categorías.', 'error')
    });

    this.finanzasService.getTransacciones().subscribe({
      next: (data) => {
        this.transacciones = data;
        this.cdr.detectChanges();
      },
      error: () => this.mostrarNotificacion('Error al conectar con el servidor.', 'error')
    });

    this.finanzasService.getHuchas().subscribe({
      next: (data) => {
        this.huchas = data;
        this.cdr.detectChanges();
      },
      error: () => this.mostrarNotificacion('No se pudieron cargar las huchas.', 'error')
    });
  }

  // --- Transacciones ---
  guardarTransaccion(): void {
    if (!this.nuevaTransaccion.monto || this.nuevaTransaccion.monto <= 0) {
      this.mostrarNotificacion('Introduce un monto mayor que 0 €.', 'error');
      return;
    }

    this.finanzasService.crearTransaccion(this.nuevaTransaccion).subscribe({
      next: () => {
        this.nuevaTransaccion.monto = 0;
        this.nuevaTransaccion.descripcion = '';
        this.cargarDatos();
        this.mostrarNotificacion('Movimiento guardado correctamente.', 'exito');
      },
      error: () => this.mostrarNotificacion('No se pudo guardar el movimiento.', 'error')
    });
  }

  borrarTransaccion(id: number | undefined): void {
    if (!id) return;
    this.finanzasService.eliminarTransaccion(id).subscribe({
      next: () => {
        this.cargarDatos();
        this.mostrarNotificacion('Movimiento eliminado.', 'exito');
      },
      error: () => this.mostrarNotificacion('Error al eliminar el movimiento.', 'error')
    });
  }

  // --- Huchas ---
  guardarHucha(): void {
    if (!this.nuevaHucha.nombre.trim()) {
      this.mostrarNotificacion('Ponle un nombre a la hucha.', 'error');
      return;
    }

    this.finanzasService.crearHucha(this.nuevaHucha).subscribe({
      next: () => {
        this.nuevaHucha = {
          nombre: '',
          saldoActual: 0,
          objetivo: 1000,
          porcentajeAhorroAuto: 10
        };
        this.cargarDatos();
        this.mostrarNotificacion('Hucha creada correctamente.', 'exito');
      },
      error: () => this.mostrarNotificacion('No se pudo crear la hucha.', 'error')
    });
  }

  borrarHucha(id: number | undefined): void {
    if (!id) return;
    this.finanzasService.eliminarHucha(id).subscribe({
      next: () => {
        this.cargarDatos();
        this.mostrarNotificacion('Hucha eliminada.', 'exito');
      },
      error: () => this.mostrarNotificacion('Error al eliminar la hucha.', 'error')
    });
  }

  // --- Auxiliares ---
  getProgresoHucha(h: Hucha): number {
    if (!h.objetivo || h.objetivo <= 0) return 0;
    return Math.min(100, (Number(h.saldoActual) / Number(h.objetivo)) * 100);
  }

  getGastoPorCategoria(categoriaId: number | undefined): number {
    if (!categoriaId) return 0;
    return this.transacciones
      .filter(t => t.tipo === 'GASTO' && t.categoria.id === categoriaId)
      .reduce((acc, t) => acc + Number(t.monto), 0);
  }
}