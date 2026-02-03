import { type MateriaCasoEspecialProps } from "@src/types"
import { Data, MallaCurricular } from '@persistence/index'

export class MateriaCasoEspecial extends Data<MateriaCasoEspecialProps> {
  static #instance: MateriaCasoEspecial
  #materias: MateriaCasoEspecialProps[] = []

  private constructor() {
    super('materia_casoespecial')
  }

  static getInstance(): MateriaCasoEspecial {
    if (MateriaCasoEspecial.#instance === undefined) {
      MateriaCasoEspecial.#instance = new MateriaCasoEspecial()
    }
    return MateriaCasoEspecial.#instance
  }

  get materias(): MateriaCasoEspecialProps[] {
    return this.#materias
  }

  loadMaterias(): void {
    const materiasCasoEspecial: MateriaCasoEspecialProps[] = []

    const mallaCurricularPersistence = MallaCurricular.getInstance()
    mallaCurricularPersistence.loadSemestres()

    mallaCurricularPersistence.semestres.forEach(semestreProps => {
      semestreProps.materias.forEach(materiaProps => {
        if (materiaProps.estado === 'casoespecial') {
          materiasCasoEspecial.push({
            sigla: materiaProps.sigla,
            nombre: materiaProps.nombre,
            grupo: '',
            prerequisitos: materiaProps.prerequisitos
          })
        }
      })
    })

    const materiasCasoEspecialStorage = this.readAll() ?? []

    materiasCasoEspecial.forEach(materiaProps => {
      const materiaCasoEspecial = materiasCasoEspecialStorage.find(materia => materia.sigla === materiaProps.sigla)
      if (materiaCasoEspecial !== undefined) {
        materiaProps.grupo = materiaCasoEspecial.grupo
      }
    })

    this.writeAll(materiasCasoEspecial, true)
    this.#materias = structuredClone(materiasCasoEspecial)
  }

  materiaGruposValidos(): boolean {
    const materia = this.#materias.find((materiaProps) => {
      return materiaProps.grupo === ''
    })

    return this.#materias.length > 0 && materia === undefined
  }

  remove(): void {
    this.#materias = []
    super.removeDatas()
  }
}
