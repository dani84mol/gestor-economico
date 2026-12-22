export type TipoMovimiento = 'INGRESO' | 'GASTO';

export interface Categoria {
  id?: number;
  nombre: string;
  tipo: TipoMovimiento;
  color: string;
}

export interface Transaccion {
  id?: number;
  monto: number;
  fecha: string; // Formato 'YYYY-MM-DD'
  descripcion: string;
  tipo: TipoMovimiento;
  categoria: { id: number; nombre?: string; color?: string };
}