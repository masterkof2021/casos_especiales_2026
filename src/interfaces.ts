import { type EstadoMateria, type EstudianteProps, type MateriaProps } from '@src/types'

export interface EstudianteFormValidData {
  readonly errors: Map<string, string>;
  readonly estudianteProps: EstudianteProps;
}

export interface MateriasDataStatisticData {
  readonly cantMateriasInscrita: number;
  readonly cantMateriasAprobada: number;
  readonly cantMateriasCasoEspecial: number;
  readonly cantMateriasNoInscrita: number;
}

export interface MateriaEstadoProcessedData {
  readonly processed: boolean;
  readonly estadoMateria: EstadoMateria;
}

export interface CasoEspecialValidData {
  readonly materiasPrerequisitoProps: MateriaProps[];
  readonly hasMateriasInscritas: boolean;
}

export const estadoMateriaColor = new Map<EstadoMateria, string>(
  [
    ['aprobada', 'card-background-aprobada'],
    ['inscrita', 'card-background-inscrita'],
    ['casoespecial', 'card-background-casoespecial'],
    ['noinscrita', 'card-background-noinscrita']
  ]
)
