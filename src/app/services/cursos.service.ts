import { Injectable } from '@angular/core';

export interface Cursos {
  id: number;
  nombre: string;
  duracion: number;
  nivel: 'Basico' | 'Intermedio' | 'Avanzado';
  estado: 'Activo' | 'Inactivo';
}

@Injectable({
  providedIn: 'root'
})
export class CursosService {

  private cursos: Cursos[] = [];
  private _Activo = false;

  add(cursos: Cursos): void {
    this.cursos.push(cursos);
  }

  getCursos(): Cursos[] {
    return this.cursos;
  }

  delete(index: number): void {
    this.cursos.splice(index, 1);
  }

  cambiarEstado(id: number): void {
    const curso = this.cursos.find(curso => curso.id === id);

    if (curso) {
      if (curso.estado === 'Activo') {
        curso.estado = 'Inactivo';
      } else {
        curso.estado = 'Activo';
      }
    }
  }
}
