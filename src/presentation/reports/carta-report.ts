import { TemplateEngine } from "@utils/index"
import { type MateriaCasoEspecialProps, type EstudianteProps, type CarreraInfoProps, type FacultadInfoProps } from "@src/types"
import { Component } from "@components/index"
import { Estudiante, Carrera, MateriaCasoEspecial, Facultad } from '@persistence/index'

export class CartaReport extends Component<HTMLDivElement> {

  constructor() {
    super('#carta', '#containerCarta', 'Carta a director de carrera')

    const carreraProps = Carrera.getInstance().read()
    const estudianteProps = Estudiante.getInstance().read()
    const facultadProps = Facultad.getInstance().read()

    if (carreraProps === undefined || estudianteProps === undefined || facultadProps === undefined) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar datos del estudiante')
      return
    }

    MateriaCasoEspecial.getInstance().loadMaterias()

    if (!MateriaCasoEspecial.getInstance().materiaGruposValidos()) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar materias')
      return
    }

    this.#setHeaderValues(facultadProps, carreraProps)
    this.#setFooterValues(estudianteProps)
    this.#createBoletaInscripcion()

    TemplateEngine.appendPrintButton(this._component, '#cartaButtons')
  }

  #setHeaderValues({ sigla: facultadSigla }: FacultadInfoProps, { nombre: carrera, director }: CarreraInfoProps): void {
    const outCarreraDirector = this._component.querySelector<HTMLParagraphElement>('#outCarreraDirector')
    outCarreraDirector !== null && (outCarreraDirector.textContent = director)

    const outCarreraNombre = this._component.querySelector<HTMLParagraphElement>('#outCarreraNombre')
    const carreraNombreNode = document.createTextNode(carrera)
    outCarreraNombre !== null && (outCarreraNombre.append(carreraNombreNode))

    const outCarreraSigla = this._component.querySelector<HTMLParagraphElement>('#outCarreraSigla')
    const carreraSiglaNode = document.createTextNode(`${facultadSigla} - UAGRM`)
    outCarreraSigla !== null && (outCarreraSigla.append(carreraSiglaNode))

    const outLugarFecha = this._component.querySelector<HTMLParagraphElement>('#outLugarFecha')
    const localDate = new Date().toLocaleDateString('es-BO', { year: 'numeric', month: 'long', day: 'numeric' })
    const lugarFechaNode = document.createTextNode(localDate)
    outLugarFecha !== null && (outLugarFecha.append(lugarFechaNode))
  }

  #createBoletaInscripcion(): void {
    const createCell = (value: string, textCenter: boolean = true): HTMLElement => {
      const td = document.createElement('td')
      textCenter && td.classList.add('text-center')
      td.appendChild(document.createTextNode(value))
      return td
    }

    const createRow = ({ nombre: materia, sigla, grupo = '' }: MateriaCasoEspecialProps, index: number): HTMLElement => {
      const tr = document.createElement('tr')
      const tdIndex = document.createElement('th')
      tdIndex.setAttribute('scope', 'row')
      tdIndex.appendChild(document.createTextNode(String(index)))

      const tdNombre = createCell(materia, false)
      const tdSigla = createCell(sigla)
      const tdGrupo = createCell(grupo)

      tr.appendChild(tdIndex)
      tr.appendChild(tdNombre)
      tr.appendChild(tdSigla)
      tr.appendChild(tdGrupo)

      return tr
    }

    const tbody = document.createElement('tbody')
    const materiasCasoEspecialProps = MateriaCasoEspecial.getInstance().readAll() ?? []

    materiasCasoEspecialProps.forEach((materiaProps, index) => {
      const tr = createRow(materiaProps, index + 1)
      tbody.appendChild(tr)
    })

    const tableBoletaInscripcion = this._component.querySelector<HTMLTableElement>('#boletaInscripcionCarta')
    tableBoletaInscripcion !== null && tableBoletaInscripcion.append(tbody)
  }

  #setFooterValues(estudiante: EstudianteProps): void {
    const outEstudianteCarta = this._component.querySelector<HTMLParagraphElement>('#outEstudianteCarta')
    const nombreCompletoNode = document.createTextNode(`${estudiante.nombres} ${estudiante.apellidos}`)
    outEstudianteCarta !== null && (outEstudianteCarta.append(nombreCompletoNode))

    const outRegistroCarta = this._component.querySelector<HTMLParagraphElement>('#outRegistroCarta')
    const numeroRegistroNode = document.createTextNode(estudiante.numeroRegistro)
    outRegistroCarta !== null && (outRegistroCarta.append(numeroRegistroNode))

    const outCelularCarta = this._component.querySelector<HTMLParagraphElement>('#outCelularCarta')
    const numeroCelularNode = document.createTextNode(estudiante.numeroCelular)
    outCelularCarta !== null && (outCelularCarta.append(numeroCelularNode))

    const outCarnetCarta = this._component.querySelector<HTMLParagraphElement>('#outCarnetCarta')
    const numeroCarnetNode = document.createTextNode(estudiante.numeroCarnet)
    outCarnetCarta !== null && (outCarnetCarta.append(numeroCarnetNode))
  }
}
