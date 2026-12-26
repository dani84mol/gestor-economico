export type TipoMovimiento = 'INGRESO' | 'GASTO';

export interface Categoria {
  id?: number;
  nombre: string;
  tipo: TipoMovimiento;
  color: string;
  limiteMensual?: number | null;
}

export interface Transaccion {
  id?: number;
  monto: number;
  fecha: string;
  descripcion: string;
  tipo: TipoMovimiento;
  categoria: {
    id: number;
    nombre?: string;
    color?: string;
    limiteMensual?: number | null;
  };
}

export interface Hucha {
  id?: number;
  nombre: string;
  saldoActual: number;
  objetivo: number;
  porcentajeAhorroAuto?: number | null;
}