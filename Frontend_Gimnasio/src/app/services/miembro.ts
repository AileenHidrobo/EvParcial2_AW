import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MiembroService {
  private apiUrl = 'http://localhost:5043/api/Miembros';

  constructor(private http: HttpClient) {}

  getMiembros(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  crearMiembro(miembro: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, miembro);
  }

  eliminarMiembro(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}