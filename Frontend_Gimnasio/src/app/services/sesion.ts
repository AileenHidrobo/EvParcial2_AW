import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SesionService {
  private apiUrl = 'http://localhost:5043/api/SesionesEntrenamiento';

  constructor(private http: HttpClient) {}

  getSesiones(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  crearSesion(sesion: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, sesion);
  }

  eliminarSesion(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}