import { Component, OnInit } from '@angular/core';
import { Cursos, CursosService } from '../../services/cursos.service';

@Component({
  selector: 'app-cursos-form',
  templateUrl: './cursos-form.component.html',
  styleUrl: './cursos-form.component.scss'
})

export class CursosFormComponent{
  constructor(private cursoService : CursosService){}

  nombre: string = '';
  duracion: number = 0;
  nivel: 'Basico'|'Intermedio'|'Avanzado' = 'Basico';

  guardarCurso():void {
    if(!this.nombre || this.duracion <= 0)return;

    const nuevoCurso: Cursos = {
      id: Date.now(),
      nombre: this.nombre,
      duracion: this.duracion,
      nivel: this.nivel,
      estado: 'Activo'
    };
    this.cursoService.add(nuevoCurso);

    this.nombre = '';
    this.duracion = 0;
    this.nivel = 'Basico';
  }
}
