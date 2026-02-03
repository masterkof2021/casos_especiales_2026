import { type CarreraInfoProps, type FacultadInfoProps } from "@src/types"
import { RawData } from "@database/index"
import { Data } from '@persistence/index'

export class Facultad extends Data<FacultadInfoProps> {
  static #instance: Facultad

  private constructor() {
    super('facultad')
  }

  static getInstance(): Facultad {
    if (Facultad.#instance === undefined) {
      Facultad.#instance = new Facultad()
    }
    return Facultad.#instance
  }

  getCarreras(): CarreraInfoProps[] {
    const facultad = this.read()
    if (facultad === undefined) {
      const { id, nombre, sigla } = RawData.facultadDatabase
      this.write({ id, nombre, sigla })
    }

    const carreras: CarreraInfoProps[] = []
    RawData.facultadDatabase.carreras.forEach(carrera => {
      carreras.push(
        { id: carrera.id, nombre: carrera.nombre, director: carrera.director }
      )
    })

    return carreras
  }
}
