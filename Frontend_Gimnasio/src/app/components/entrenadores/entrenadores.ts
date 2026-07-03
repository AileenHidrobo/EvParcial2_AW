import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EntrenadorService } from '../../services/entrenador';

@Component({
  selector: 'app-entrenadores',
  imports: [CommonModule, FormsModule],
  templateUrl: './entrenadores.html',
  styleUrl: './entrenadores.css'
})
export class Entrenadores implements OnInit {
  entrenadores: any[] = [];

  entrenador = {
    nombre: '',
    especialidad: '',
    telefono: '',
    email: ''
  };

  constructor(
    private entrenadorService: EntrenadorService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.entrenadorService.getEntrenadores().subscribe({
      next: (data) => {
        this.entrenadores = data;
        this.cd.detectChanges();
      },
      error: (error) => console.error('Error al cargar entrenadores:', error)
    });
  }

  guardar() {
    this.entrenadorService.crearEntrenador(this.entrenador).subscribe({
      next: () => {
        alert('Entrenador guardado');
        this.listar();
        this.entrenador = {
          nombre: '',
          especialidad: '',
          telefono: '',
          email: ''
        };
      },
      error: (error) => console.error('Error al guardar entrenador:', error)
    });
  }

  eliminar(id: number) {
    this.entrenadorService.eliminarEntrenador(id).subscribe({
      next: () => this.listar(),
      error: (error) => console.error('Error al eliminar entrenador:', error)
    });
  }
}