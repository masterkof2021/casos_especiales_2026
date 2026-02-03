import { type EstadoMateria, type MateriaProps } from "@src/types"
import { estadoMateriaColor } from "@src/interfaces"
import { Component } from "@components/index"

export class MateriaCardReporte extends Component<HTMLDivElement> {

  constructor({ nombre, sigla, estado = 'noinscrita' }: MateriaProps, itIsCardSmall: boolean = false) {
    super('#cardMateriaReporte', '#containerCardMateriaReporte')

    this.#setMateria(nombre, sigla)
    this.#setMateriaEstado(estado, itIsCardSmall)
  }

  #setMateria(nombre: string, sigla: string): void {
    const outMateriaNombre = this._component.querySelector<HTMLParagraphElement>('[data-materia-nombre]')
    outMateriaNombre !== null && (outMateriaNombre.textContent = nombre)

    const outMateriaSigla = this._component.querySelector<HTMLParagraphElement>('[data-materia-sigla]')
    outMateriaSigla !== null && (outMateriaSigla.textContent = sigla)
  }

  #setMateriaEstado(estadoMateria: EstadoMateria, itIsCardSmall: boolean): void {
    const cardSize = itIsCardSmall ? 'card-materia-reporte-7' : 'card-materia-reporte-5'
    this._component.classList.add('card', 'card-materia-reporte', cardSize)

    estadoMateria !== 'noinscrita' && this._component.classList.add(estadoMateriaColor.get(estadoMateria) ?? 'white')
  }
}
