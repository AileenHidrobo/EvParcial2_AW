import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SesionService } from '../../services/sesion';
import { MiembroService } from '../../services/miembro';
import { EntrenadorService } from '../../services/entrenador';

@Component({
  selector: 'app-sesiones',
  imports: [CommonModule, FormsModule],
  templateUrl: './sesiones.html',
  styleUrl: './sesiones.css'
})
export class Sesiones implements OnInit {
  sesiones: any[] = [];
  miembros: any[] = [];
  entrenadores: any[] = [];

  sesion = {
    miembro_id: 0,
    entrenador_id: 0,
    fecha_sesion: '',
    tipo_entrenamiento: '',
    observaciones: ''
  };

  constructor(
    private sesionService: SesionService,
    private miembroService: MiembroService,
    private entrenadorService: EntrenadorService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listar();
    this.cargarMiembros();
    this.cargarEntrenadores();
  }

  listar() {
    this.sesionService.getSesiones().subscribe({
      next: (data) => {
        this.sesiones = data;
        this.cd.detectChanges();
      },
      error: (error) => console.error('Error al cargar sesiones:', error)
    });
  }

  cargarMiembros() {
    this.miembroService.getMiembros().subscribe({
      next: (data) => {
        this.miembros = data;
        this.cd.detectChanges();
      },
      error: (error) => console.error('Error al cargar miembros:', error)
    });
  }

  cargarEntrenadores() {
    this.entrenadorService.getEntrenadores().subscribe({
      next: (data) => {
        this.entrenadores = data;
        this.cd.detectChanges();
      },
      error: (error) => console.error('Error al cargar entrenadores:', error)
    });
  }

  guardar() {
    const nuevaSesion = {
      miembro_id: Number(this.sesion.miembro_id),
      entrenador_id: Number(this.sesion.entrenador_id),
      fecha_sesion: this.sesion.fecha_sesion,
      tipo_entrenamiento: this.sesion.tipo_entrenamiento,
      observaciones: this.sesion.observaciones
    };

    this.sesionService.crearSesion(nuevaSesion).subscribe({
      next: () => {
        alert('Sesión guardada');
        this.listar();

        this.sesion = {
          miembro_id: 0,
          entrenador_id: 0,
          fecha_sesion: '',
          tipo_entrenamiento: '',
          observaciones: ''
        };
      },
      error: (error) => {
        console.error('Error al guardar sesión:', error);
        alert('Error al guardar sesión');
      }
    });
  }

  eliminar(id: number) {
    this.sesionService.eliminarSesion(id).subscribe({
      next: () => this.listar(),
      error: (error) => console.error('Error al eliminar sesión:', error)
    });
  }
    obtenerNombreMiembro(id: number): string {
    const miembro = this.miembros.find(m => m.miembro_id === id);
    return miembro ? `${miembro.nombre} ${miembro.apellido}` : 'Sin miembro';
  }

  obtenerNombreEntrenador(id: number): string {
    const entrenador = this.entrenadores.find(e => e.entrenador_id === id);
    return entrenador ? entrenador.nombre : 'Sin entrenador';
  }
}