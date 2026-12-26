import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria, Transaccion, Hucha } from '../models/finanzas.model';

@Injectable({
  providedIn: 'root'
})
export class FinanzasService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api';

  // --- Categorías ---
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/categorias`);
  }

  crearCategoria(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(`${this.apiUrl}/categorias`, categoria);
  }

  eliminarCategoria(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/categorias/${id}`);
  }

  // --- Transacciones ---
  getTransacciones(): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(`${this.apiUrl}/transacciones`);
  }

  crearTransaccion(transaccion: Transaccion): Observable<Transaccion> {
    return this.http.post<Transaccion>(`${this.apiUrl}/transacciones`, transaccion);
  }

  eliminarTransaccion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/transacciones/${id}`);
  }

  // --- Huchas ---
  getHuchas(): Observable<Hucha[]> {
    return this.http.get<Hucha[]>(`${this.apiUrl}/huchas`);
  }

  crearHucha(hucha: Hucha): Observable<Hucha> {
    return this.http.post<Hucha>(`${this.apiUrl}/huchas`, hucha);
  }

  eliminarHucha(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/huchas/${id}`);
  }
}