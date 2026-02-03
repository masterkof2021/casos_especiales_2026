import { type EstadoMateria, type MateriaProps } from "@src/types"
import { type MateriaEstadoProcessedData, type CasoEspecialValidData } from "@src/interfaces"
import { Modal } from "@utils/index"
import { Carrera, Config, MallaCurricular } from "@persistence/index"

export class MallaCurricularBusiness {
  static #instance: MallaCurricularBusiness
  readonly #mallaCurricularPersistence: MallaCurricular

  private constructor() {
    this.#mallaCurricularPersistence = MallaCurricular.getInstance()
  }

  static getInstance(): MallaCurricularBusiness {
    if (MallaCurricularBusiness.#instance === undefined) {
      MallaCurricularBusiness.#instance = new MallaCurricularBusiness()
    }
    return MallaCurricularBusiness.#instance
  }

  #sePuedeActualizarMateriaEstado(estadoMateria: EstadoMateria, materiaProps: MateriaProps): boolean {
    return (estadoMateria !== materiaProps.estado && materiaProps.estado !== 'noinscrita')
  }

  #sePuedeInscribirMateriaElectivaComoCasoEspecial(estadoMateria: EstadoMateria, materiaProps: MateriaProps): boolean {
    return (estadoMateria == 'casoespecial' && materiaProps.electiva)
  }

  #superaCantidadDeMateriasAInscribir(estadoMateria: EstadoMateria, materiaProps: MateriaProps): boolean {
    return materiaProps.estado !== estadoMateria && !this.#superaLimiteDeMateriasAInscribir(estadoMateria)
  }

  procesarMateriaEstado(materiaProps: MateriaProps): MateriaEstadoProcessedData {
    const { estadoMateria, enabledMateriasPrerequisitos } = Config.getInstance().config

    if (this.#sePuedeActualizarMateriaEstado(estadoMateria, materiaProps)) {
      Modal.showMessage('Mensaje', 'noinscrita')
      return { processed: false, estadoMateria }
    }

    if (this.#sePuedeInscribirMateriaElectivaComoCasoEspecial(estadoMateria, materiaProps)) {
      Modal.showMessage('Mensaje', 'Inscripción normal')
      return { processed: false, estadoMateria }
    }

    if (this.#superaCantidadDeMateriasAInscribir(estadoMateria, materiaProps)) {
      Modal.showMessage('Mensaje', 'No puede inscribir mas de 7 materias')
      return { processed: false, estadoMateria }
    }

    if ((estadoMateria == 'inscrita' || estadoMateria == 'aprobada') && enabledMateriasPrerequisitos) {
      const materiasPrerequisitos = this.#materiasRequisitosFaltantesParaInscripcion(materiaProps.prerequisitos)
      if (materiasPrerequisitos.length > 0) {
        Modal.showMateriasPrerequisito(materiasPrerequisitos)
        return { processed: false, estadoMateria }
      }
    }

    if (estadoMateria == 'casoespecial' && enabledMateriasPrerequisitos) {
      const nivel: number = this.#mallaCurricularPersistence.getMateriaNivel(materiaProps.sigla)
      const { materiasPrerequisitoProps, hasMateriasInscritas } = this.#materiasRequisitosFaltantesParaCasoEspecial(materiaProps.prerequisitos)

      if (nivel < 4) {
        Modal.showMessage('Mensaje', 'Solo materias a partir de 4to semestre')
        return { processed: false, estadoMateria }
      }

      if (materiasPrerequisitoProps.length > 0 && nivel < 9) {
        Modal.showMateriasPrerequisito(materiasPrerequisitoProps)
        return { processed: false, estadoMateria }
      }

      if (materiasPrerequisitoProps.length == 0 && !hasMateriasInscritas) {
        Modal.showMessage('Mensaje', 'Inscripción normal')
        return { processed: false, estadoMateria }
      }

      if (nivel === 9 && materiasPrerequisitoProps.length == 4) {
        Modal.showMessage('Mensaje', 'Debe tener minimo 1 materia aprobadas de 8vo semestre', false)
        return { processed: false, estadoMateria }
      }
    }

    let toogleEstadoMateria: EstadoMateria = 'inscrita'
    if (this.#isToogleMateriaEstado(estadoMateria, materiaProps)) {
      toogleEstadoMateria = 'noinscrita'
    }

    if (this.#isUpdateMateriaEstado(estadoMateria, materiaProps)) {
      toogleEstadoMateria = estadoMateria
    }

    if (materiaProps.estado !== toogleEstadoMateria) {
      this.#actualizarMateriaEstadoPersistence(materiaProps.sigla, toogleEstadoMateria)
      const carrera = Carrera.getInstance().read()
      this.#mallaCurricularPersistence.writeAllData(carrera?.id ?? '', this.#mallaCurricularPersistence.semestres, true)
      return { processed: true, estadoMateria: toogleEstadoMateria }
    }

    return { processed: false, estadoMateria: toogleEstadoMateria }
  }

  #isToogleMateriaEstado(estadoMateria: EstadoMateria, materiaProps: MateriaProps): boolean {
    return estadoMateria === materiaProps.estado
  }

  #isUpdateMateriaEstado(estadoMateria: EstadoMateria, materiaProps: MateriaProps): boolean {
    return materiaProps.estado === 'noinscrita' && materiaProps.estado !== estadoMateria
  }

  #superaLimiteDeMateriasAInscribir(estadoMateria: EstadoMateria): boolean {
    const materiaInscrita = estadoMateria == 'inscrita' ? 1 : 0
    const materiaCasoEspecial = estadoMateria == 'casoespecial' ? 1 : 0

    const { cantMateriasInscrita: inscrita, cantMateriasCasoEspecial: casoespecial } = this.#mallaCurricularPersistence.cantidadDeMaterias()
    const cantidadMateriasInscritas = inscrita + materiaInscrita
    const cantidadCasosEspeciales = casoespecial + materiaCasoEspecial

    return ((cantidadCasosEspeciales <= MallaCurricular.CANTIDAD_CASOS_ESPECIALES) &&
      ((cantidadCasosEspeciales + cantidadMateriasInscritas) <= MallaCurricular.CANTIDAD_MATERIAS_MAXIMA)
    )
  }

  #actualizarMateriaEstadoPersistence(materiaSigla: string, estadoMateria: EstadoMateria): void {
    this.#mallaCurricularPersistence.semestres.forEach(semestreProps => {
      semestreProps.materias.forEach(materiaProps => {
        if (materiaSigla == materiaProps.sigla) {
          materiaProps.estado = estadoMateria
        }
      })
    })
  }

  #materiasRequisitosFaltantesParaCasoEspecial(materiaSiglaPrerequisitos: string[]): CasoEspecialValidData {
    const materiasPrerequisitos: MateriaProps[] = []

    this.#mallaCurricularPersistence.semestres.forEach(semestreProps => {
      semestreProps.materias.forEach(materiaProps => {
        if ((materiaProps.estado == 'inscrita' || materiaProps.estado == 'aprobada') &&
          materiaSiglaPrerequisitos.includes(materiaProps.sigla)
        ) {
          materiaSiglaPrerequisitos = materiaSiglaPrerequisitos.filter(sigla => sigla != materiaProps.sigla)
          materiasPrerequisitos.push(materiaProps)
        }
      })
    })

    return {
      materiasPrerequisitoProps: this.#getMaterias(materiaSiglaPrerequisitos),
      hasMateriasInscritas: materiasPrerequisitos.find(materia => materia.estado == 'inscrita') !== undefined
    }
  }

  #materiasRequisitosFaltantesParaInscripcion(materiaSiglaPrerequisitos: string[]): MateriaProps[] {
    const materiasPrerequisitos: MateriaProps[] = []

    this.#mallaCurricularPersistence.semestres.forEach(semestreProps => {
      semestreProps.materias.forEach(materiaProps => {
        if (materiaProps.estado === 'aprobada' && materiaSiglaPrerequisitos.includes(materiaProps.sigla)) {
          materiaSiglaPrerequisitos = materiaSiglaPrerequisitos.filter(sigla => sigla != materiaProps.sigla)
          materiasPrerequisitos.push(materiaProps)
        }
      })
    })

    return this.#getMaterias(materiaSiglaPrerequisitos)
  }

  #getMaterias(materiaSiglas: string[]): MateriaProps[] {
    const materiasProps: MateriaProps[] = []

    this.#mallaCurricularPersistence.semestres.forEach(semestreProps => {
      semestreProps.materias.forEach(materiaProps => {
        if (materiaSiglas.includes(materiaProps.sigla))
          materiasProps.push(materiaProps)
      })
    })

    return materiasProps
  }
}
