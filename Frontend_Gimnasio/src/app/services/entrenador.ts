import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EntrenadorService {
  private apiUrl = 'http://localhost:5043/api/Entrenadores';

  constructor(private http: HttpClient) {}

  getEntrenadores(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  crearEntrenador(entrenador: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, entrenador);
  }

  eliminarEntrenador(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}