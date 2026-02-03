import { type CarreraInfoProps } from '@src/types'
import { StorageManager } from '@database/index'
import { Data, Facultad } from '@persistence/index'

export class Carrera extends Data<CarreraInfoProps> {
  static #instance: Carrera
  #carreras: CarreraInfoProps[] = []

  private constructor() {
    super('carrera')
  }

  static getInstance(): Carrera {
    if (Carrera.#instance === undefined) {
      Carrera.#instance = new Carrera()
    }
    return Carrera.#instance
  }

  get carreras(): CarreraInfoProps[] {
    if (this.#carreras.length > 0 && StorageManager.itExistTable(this._listTableName))
      return this.#carreras

    if (StorageManager.itExistTable(this._listTableName)) {
      this.#carreras = this.readAll() ?? []
      return this.#carreras
    }

    const facultadData = Facultad.getInstance()
    const carreras = facultadData.getCarreras()
    this.writeAll(carreras)

    return this.#carreras = [...carreras]
  }

  write(model: CarreraInfoProps): void {
    const carrera = this.read()
    if (carrera === undefined) {
      super.write(model)
      return
    }

    if (carrera.id !== model.id) {
      super.write(model)
      return
    }

    if (carrera.id === model.id && carrera.director !== model.director) {
      super.write(model)
      return
    }
  }

  getCarreraId(): string {
    const carrera = this.read()
    return carrera !== undefined ? carrera.id : ''
  }

  setDirector(nombresApellidosDirector: string): void {
    const carrera = this.read()
    if (carrera === undefined) { return }

    carrera.director = nombresApellidosDirector
    this.write(carrera)
  }

  getDirector(): string {
    const carrera = this.read()
    return carrera !== undefined ? carrera.director : ''
  }
}
