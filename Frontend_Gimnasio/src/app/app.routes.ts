import { Routes } from '@angular/router';

import { Miembros } from './components/miembros/miembros';
import { Entrenadores } from './components/entrenadores/entrenadores';
import { Sesiones } from './components/sesiones/sesiones';

export const routes: Routes = [
  { path: '', redirectTo: 'miembros', pathMatch: 'full' },
  { path: 'miembros', component: Miembros },
  { path: 'entrenadores', component: Entrenadores },
  { path: 'sesiones', component: Sesiones }
];