import { type MateriaCasoEspecialProps } from "@src/types"
import { Component } from "@components/index"
import { MateriaCasoEspecial } from '@persistence/index'

export class MateriaCasoEspecialForm extends Component<HTMLDivElement> {

  constructor(materiaCasoEspecialProps: MateriaCasoEspecialProps) {
    super('#divMateriaCasoEspecialForm', '#containerMateriaCasoEspecialForm')
    const { nombre, sigla, grupo = '' } = materiaCasoEspecialProps
    this.#setMateria(nombre, sigla, grupo)
  }

  #setMateria(nombre: string, sigla: string, grupo: string): void {
    const outMateria = this._component.querySelector<HTMLParagraphElement>('#outMateriaCasoEspecial')
    outMateria !== null && (outMateria.textContent = nombre)

    const inputGrupo = this._component.querySelector<HTMLInputElement>('#inputGrupoCasoEspecial')
    if (inputGrupo === null)  { return }

    inputGrupo.setAttribute('id', sigla)
    inputGrupo.value = grupo

    inputGrupo.addEventListener('blur', (evt: FocusEvent) => {
      this.#guardar(evt.target as HTMLInputElement)
    })
  }

  #guardar(inputGrupo: HTMLInputElement): void {
    const valueMateriaSigla = inputGrupo.getAttribute('id') ?? ''
    const valueMateriaGrupo = inputGrupo.value.trim()

    const materiaCasoEspecialPersistence = MateriaCasoEspecial.getInstance()
    materiaCasoEspecialPersistence.materias.forEach(materiaProps => {
      if (materiaProps.sigla == valueMateriaSigla) {
        materiaProps.grupo = valueMateriaGrupo.toUpperCase()
      }
    })
  }
}
