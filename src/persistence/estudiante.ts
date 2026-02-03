import { type EstudianteProps } from "@src/types"
import { type EstudianteFormValidData } from "@src/interfaces"
import { Data } from '@persistence/index'

export class Estudiante extends Data<EstudianteProps> {
  static #instance: Estudiante
  #estudianteProps: EstudianteProps

  private constructor() {
    super('estudiante')

    this.#estudianteProps = {
      nombres: '',
      apellidos: '',
      numeroCarnet: '',
      numeroRegistro: '',
      numeroCelular: '',
      ppa: ''
    }
  }

  static getInstance(): Estudiante {
    if (Estudiante.#instance === undefined) {
      Estudiante.#instance = new Estudiante()
    }
    return Estudiante.#instance
  }

  setData(estudiante: EstudianteProps): void {
    this.#estudianteProps = {
      nombres: estudiante.nombres.trim().toUpperCase(),
      apellidos: estudiante.apellidos.trim().toUpperCase(),
      numeroCarnet: estudiante.numeroCarnet.trim(),
      numeroRegistro: estudiante.numeroRegistro.trim(),
      numeroCelular: estudiante.numeroCelular.trim(),
      ppa: estudiante.ppa?.trim()
    }
  }

  validData(): EstudianteFormValidData {
    const errors = new Map<string, string>()

    let length = this.#estudianteProps.nombres.length
    if (length < 1 || length > 30)
      errors.set('Nombres', `Letras min ${1}, max ${30}`)

    length = this.#estudianteProps.apellidos.length
    if (length < 1 || length > 30)
      errors.set('Apellidos', `Letras min ${1}, max ${30}`)

    length = this.#estudianteProps.numeroCarnet.length
    if (length < 6 || length > 9)
      errors.set('Carnet', `Letras min ${6}, max ${9}`)

    length = this.#estudianteProps.numeroRegistro.length
    if (length < 6 || length > 9)
      errors.set('Nro Registro', `Letras min ${6}, max ${9}`)

    length = this.#estudianteProps.numeroCelular.length
    if (length < 8 || length > 9)
      errors.set('Celular', `Letras min ${8}, max ${9}`)

    return { errors, estudianteProps: this.#estudianteProps }
  }

  getPPA(): number {
    const estudianteProps = this.read()
    if (estudianteProps === undefined) { return 0 }
    return estudianteProps.ppa !== undefined ? Number(estudianteProps.ppa) : 0
  }
}
