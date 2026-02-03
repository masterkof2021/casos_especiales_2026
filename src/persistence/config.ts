import { type ConfigProps, type EstadoMateria } from "@src/types"
import { Data } from "@persistence/index"

export class Config extends Data<ConfigProps> {
  static #instance: Config
  #config: ConfigProps

  private constructor() {
    super('config')

    this.#config = {
      estadoMateria: 'aprobada',
      enabledMateriasPrerequisitos: true
    }
  }

  static getInstance(): Config {
    if (Config.#instance === undefined) {
      Config.#instance = new Config()
    }
    return Config.#instance
  }

  get config(): ConfigProps {
    const configData = this.read()
    if (configData === undefined) {
      this.#config = {
        estadoMateria: 'aprobada',
        enabledMateriasPrerequisitos: true
      }

      this.write(this.#config)
      return this.#config
    }

    this.#config = { ...configData }
    return this.#config
  }

  setEstadoMateria(estadoMateria: EstadoMateria): void {
    this.#config.estadoMateria = estadoMateria
    this.write(this.#config)
  }

  setValidacionPrerequisitos(validacionPrerequisitos: boolean): void {
    this.#config.enabledMateriasPrerequisitos = validacionPrerequisitos
    this.write(this.#config)
  }

  setConfig(estadoMateria: EstadoMateria, validacionPrerequisitos: boolean): void {
    if (estadoMateria !== this.#config.estadoMateria || validacionPrerequisitos !== this.#config.enabledMateriasPrerequisitos) {
      this.#config = {
        estadoMateria: estadoMateria,
        enabledMateriasPrerequisitos: validacionPrerequisitos
      }
      this.write(this.#config)
    }
  }
}
