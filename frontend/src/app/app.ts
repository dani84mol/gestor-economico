import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FinanzasService } from './services/finanzas.service';
import { Categoria, Transaccion, TipoMovimiento } from './models/finanzas.model';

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

  // Formulario rápido de nueva transacción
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

  cargarDatos(): void {
    this.finanzasService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        if (data.length > 0 && this.nuevaTransaccion.categoria.id === 0) {
          this.nuevaTransaccion.categoria.id = data[0].id!;
        }
      },
      error: (err) => console.error('Error cargando categorías:', err)
    });

    this.finanzasService.getTransacciones().subscribe({
      next: (data) => this.transacciones = data,
      error: (err) => console.error('Error cargando transacciones:', err)
    });
  }

  guardarTransaccion(): void {
    if (!this.nuevaTransaccion.monto || this.nuevaTransaccion.monto <= 0) return;

    this.finanzasService.crearTransaccion(this.nuevaTransaccion).subscribe({
      next: () => {
        this.nuevaTransaccion.monto = 0;
        this.nuevaTransaccion.descripcion = '';
        this.cargarDatos();
      },
      error: (err) => console.error('Error guardando transacción:', err)
    });
  }

  borrarTransaccion(id: number | undefined): void {
    if (!id) return;
    this.finanzasService.eliminarTransaccion(id).subscribe({
      next: () => this.cargarDatos(),
      error: (err) => console.error('Error borrando transacción:', err)
    });
  }
}