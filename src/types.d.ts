export interface FacultadProps {
  readonly id: string;
  readonly sigla: string;
  readonly nombre: string;
  readonly carreras: CarreraProps[];
}

export interface FacultadInfoProps extends Omit<FacultadProps, 'carreras'> {
}

export interface EstudianteProps {
  nombres: string;
  apellidos: string;
  numeroCarnet: string;
  ppa?: string;
  numeroRegistro: string;
  numeroCelular: string;
}

export interface CarreraProps {
  readonly id: string;
  readonly nombre: string;
  readonly director: string;
  readonly semestres: SemestreProps[];
}

export interface CarreraInfoProps extends Omit<CarreraProps, 'semestres'> {
  director: string;
}

export interface MateriaProps {
  readonly nombre: string;
  readonly sigla: string;
  readonly electiva: boolean;
  estado?: EstadoMateria;
  prerequisitos: string[];
}

export interface MateriaCasoEspecialProps extends Omit<MateriaProps, 'electiva' | 'estado' | 'prerequisito'> {
  grupo: string;
}

export interface SemestreProps {
  readonly nivel: number;
  materias: MateriaProps[];
}

export interface ConfigProps {
  estadoMateria: EstadoMateria;
  enabledMateriasPrerequisitos: boolean;
}

export type EstadoMateria = 'aprobada' | 'inscrita' | 'casoespecial' | 'noinscrita';
