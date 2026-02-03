import { type SemestreProps, type EstadoMateria } from '@src/types'
import { type MateriasDataStatisticData } from '@src/interfaces'
import { RawData, StorageManager } from '@database/index'
import { Carrera, Data } from '@persistence/index'

export class MallaCurricular extends Data<SemestreProps> {
  static #instance: MallaCurricular
  #semestres: SemestreProps[] = []
  static readonly CANTIDAD_MATERIAS_MAXIMA = 7
  static readonly CANTIDAD_CASOS_ESPECIALES = 6

  private constructor() {
    super('semestre')
  }

  static getInstance(): MallaCurricular {
    if (MallaCurricular.#instance === undefined) {
      MallaCurricular.#instance = new MallaCurricular()
    }
    return MallaCurricular.#instance
  }

  get semestres(): SemestreProps[] {
    return this.#semestres
  }

  private set semestres(semestres: SemestreProps[]) {
    this.#semestres = semestres
  }

  loadSemestres(): void {
    const carreraPropsId = Carrera.getInstance().getCarreraId()
    
    if (this.#semestres.length > 0 && StorageManager.itExistTable(carreraPropsId))
      return
    
    if (StorageManager.itExistTable(carreraPropsId)) {
      this.#semestres = this.readAllData(carreraPropsId) ?? []
      return
    }

    const carrera = RawData.facultadDatabase.carreras.find(item => item.id === carreraPropsId)
    if (carrera === undefined) {
      this.#semestres = []
      return
    }

    const semestres = StorageManager.sortBySemestreDesc(carrera.semestres ?? [])
    this.writeAllData(carreraPropsId, semestres)
    this.#semestres = structuredClone(semestres)
  }

  cantidadDeMaterias(): MateriasDataStatisticData {
    let cantMateriasInscrita = 0
    let cantMateriasAprobada = 0
    let cantMateriasCasoEspecial = 0
    let cantMateriasNoInscrita = 0

    this.semestres.forEach(semestre => {
      semestre.materias.forEach(materia => {
        if (materia.estado === 'inscrita') {
          cantMateriasInscrita += 1
        }

        if (materia.estado === 'aprobada') {
          cantMateriasAprobada += 1
        }

        if (materia.estado === 'casoespecial') {
          cantMateriasCasoEspecial += 1
        }

        if (materia.estado === 'noinscrita') {
          cantMateriasNoInscrita += 1
        }
      })
    })

    return {
      cantMateriasInscrita,
      cantMateriasAprobada,
      cantMateriasCasoEspecial,
      cantMateriasNoInscrita
    }
  }

  cleanMateriasEstado(materiasEstado: EstadoMateria[]): void {
    const carreraPropsId = Carrera.getInstance().getCarreraId()
    if (carreraPropsId === undefined || materiasEstado.length === 0) { return }

    this.semestres.forEach(semestreData => {
      semestreData.materias.forEach(materiaData => {
        if (materiasEstado.includes(materiaData.estado ?? materiasEstado[0]))
          materiaData.estado = 'noinscrita'
      })
    })

    this.writeAllData(carreraPropsId, this.#semestres, true)
  }

  remove(): void {
    const carreraPropsId = Carrera.getInstance().getCarreraId()
    super.removeDataName(carreraPropsId)
    this.#semestres = []
  }

  getMateriaNivel(materiaSigla: string): number {
    let nivel = 0
    this.semestres.forEach(semestreData => {
      semestreData.materias.forEach(materiaData => {
        if (materiaData.sigla === materiaSigla)
          nivel = semestreData.nivel
      })
    })
    return nivel
  }
}
