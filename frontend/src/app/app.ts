import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FinanzasService } from './services/finanzas.service';
import { Categoria, Transaccion } from './models/finanzas.model';

interface Notificacion {
  mensaje: string;
  tipo: 'exito' | 'error';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private finanzasService = inject(FinanzasService);

  categorias: Categoria[] = [];
  transacciones: Transaccion[] = [];
  notificacion: Notificacion | null = null;
  private toastTimeout: any;

  nuevaTransaccion: Transaccion = {
    monto: 0,
    fecha: new Date().toISOString().split('T')[0],
    descripcion: '',
    tipo: 'GASTO',
    categoria: { id: 0 }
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

  get balance(): number {
    return this.totalIngresos - this.totalGastos;
  }

  // --- Sistema de notificaciones ---
  mostrarNotificacion(mensaje: string, tipo: 'exito' | 'error'): void {
    this.notificacion = { mensaje, tipo };
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.notificacion = null;
    }, 3500);
  }

  cargarDatos(): void {
    this.finanzasService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        if (data.length > 0 && this.nuevaTransaccion.categoria.id === 0) {
          this.nuevaTransaccion.categoria.id = data[0].id!;
        }
      },
      error: () => this.mostrarNotificacion('No se pudieron cargar las categorías.', 'error')
    });

    this.finanzasService.getTransacciones().subscribe({
      next: (data) => (this.transacciones = data),
      error: () => this.mostrarNotificacion('Error al conectar con el servidor.', 'error')
    });
  }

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
}