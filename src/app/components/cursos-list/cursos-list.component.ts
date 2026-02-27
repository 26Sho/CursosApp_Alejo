import { Component, OnInit } from '@angular/core';
import { Cursos, CursosService } from '../../services/cursos.service';

@Component({
  selector: 'app-cursos-list',
  templateUrl: './cursos-list.component.html',
  styleUrl: './cursos-list.component.scss'
})
export class CursosListComponent implements OnInit{
  constructor(private cursoService : CursosService){}

  cursos: Cursos[] = [];

  ngOnInit(): void {
    this.cursos = this.cursoService.getCursos();
  }

  delete(index: number){
    this.cursoService.delete(index);
  }

  cambiarEstado(id: number): void {
    this.cursoService.cambiarEstado(id);
  }
}
