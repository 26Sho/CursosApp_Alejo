export interface Cursos {
    nombre: string;
    duracion: number;
    nivel: 'Basico'|'Intermedio'|'Avanzado';
    estado: 'Activo'|'Inactivo';
}