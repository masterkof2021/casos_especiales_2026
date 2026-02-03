import { type EstadoMateria, type MateriaProps } from "@src/types"
import { estadoMateriaColor } from "@src/interfaces"
import { Component } from "@components/index"
import { MallaCurricularBusiness } from '@business/index'

export class MateriaCard extends Component<HTMLDivElement> {
  readonly #materiaProps: MateriaProps

  constructor({ sigla, nombre, electiva, estado = 'noinscrita', prerequisitos = [] }: MateriaProps) {
    super('#cardMateria', '#containerCardMateria')
    this.#materiaProps = { sigla, nombre, electiva, estado, prerequisitos }

    this.#setAttributeData(sigla, electiva, estado, prerequisitos)
    this.#setMateria(nombre, sigla)

    this._component.addEventListener('click', () => {
      this.#materiaUpdating()
    })
  }

  #setAttributeData(sigla: string, electiva: boolean, estado: EstadoMateria, prerequisitos: string[]): void {
    this._component.setAttribute('id', sigla)
    this._component.setAttribute('data-electiva', String(electiva))
    this._component.setAttribute('data-prerequisito', prerequisitos.toString())
    this.#setMateriaEstado(estado)
  }

  #setMateriaEstado(estadoMateria: EstadoMateria): void {
    this._component.setAttribute('data-estado-materia', estadoMateria)

    if (estadoMateria !== 'noinscrita')
      this._component.classList.add(estadoMateriaColor.get(estadoMateria) ?? 'blue')
    else
      this._component.classList.remove('card-background-aprobada', 'card-background-inscrita', 'card-background-casoespecial')

    this.#materiaProps.estado = estadoMateria
  }

  #setMateria(nombre: string, sigla: string): void {
    const outMateriaNombre = this._component.querySelector<HTMLParagraphElement>('[data-materia-nombre]')
    outMateriaNombre !== null && (outMateriaNombre.textContent = nombre)

    const outMateriaSigla = this._component.querySelector<HTMLParagraphElement>('[data-materia-sigla]')
    outMateriaSigla !== null && (outMateriaSigla.textContent = sigla)
  }

  #materiaUpdating(): void {
    this.#loadEstadoMateria()
    const { estadoMateria, processed } = MallaCurricularBusiness.getInstance().procesarMateriaEstado(this.#materiaProps)
    processed && this.#setMateriaEstado(estadoMateria)
  }

  #loadEstadoMateria(): void {
    const estadoMateriaValue = this._component.getAttribute('data-estado-materia') ?? 'noinscrita'
    this.#materiaProps.estado !== null && (this.#materiaProps.estado = estadoMateriaValue as EstadoMateria)
  }
}
