import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MiembroService } from '../../services/miembro';

@Component({
  selector: 'app-miembros',
  imports: [CommonModule, FormsModule],
  templateUrl: './miembros.html',
  styleUrl: './miembros.css'
})
export class Miembros implements OnInit {
  miembros: any[] = [];

  miembro = {
    nombre: '',
    apellido: '',
    fecha_nacimiento: '',
    tipo_membresia: ''
  };

  constructor(
    private miembroService: MiembroService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.miembroService.getMiembros().subscribe({
      next: (data) => {
        this.miembros = data;
        this.cd.detectChanges();
      },
      error: (error) => console.error('Error al cargar miembros:', error)
    });
  }

  guardar() {
    this.miembroService.crearMiembro(this.miembro).subscribe({
      next: () => {
        alert('Miembro guardado');
        this.listar();
        this.miembro = {
          nombre: '',
          apellido: '',
          fecha_nacimiento: '',
          tipo_membresia: ''
        };
      },
      error: (error) => console.error('Error al guardar miembro:', error)
    });
  }

  eliminar(id: number) {
    this.miembroService.eliminarMiembro(id).subscribe({
      next: () => this.listar(),
      error: (error) => console.error('Error al eliminar miembro:', error)
    });
  }
}