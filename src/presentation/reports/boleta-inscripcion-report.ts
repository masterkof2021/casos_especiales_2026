import { type EstudianteProps, type MateriaCasoEspecialProps, type FacultadInfoProps } from "@src/types"
import { TemplateEngine } from "@utils/index"
import { Component } from "@components/index"
import { MateriaCasoEspecial, Estudiante, Carrera, Facultad } from "@persistence/index"

export class BoletaInscripcionReport extends Component<HTMLDivElement> {

  constructor() {
    super('#boletaInscripcion', '#containerBoletaInscripcion', 'Boleta de inscripcion')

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

    this.#setHeader(estudianteProps, facultadProps)
    this.#setBody(MateriaCasoEspecial.getInstance().readAll() ?? [])
    TemplateEngine.appendPrintButton(this._component, '#boletaInscripcionButtons')
  }

  #setHeader(estudianteProps: EstudianteProps, facultadProps: FacultadInfoProps): void {
    const outNombreFacultad = this._component.querySelector<HTMLParagraphElement>('#outNombreFacultad')
    const outEstudianteBoleta = this._component.querySelector<HTMLParagraphElement>('#outEstudianteBoleta')
    const outNumeroCarnetBoleta = this._component.querySelector<HTMLParagraphElement>('#outNumeroCarnetBoleta')

    outNombreFacultad !== null && (outNombreFacultad.textContent = facultadProps.nombre)
    outEstudianteBoleta !== null && (outEstudianteBoleta.textContent = `${estudianteProps.apellidos} ${estudianteProps.nombres}`)
    outNumeroCarnetBoleta !== null && (outNumeroCarnetBoleta.textContent = estudianteProps.numeroCarnet)

    this.#setNumeroRegistroInTable(estudianteProps.numeroRegistro)
  }

  #setBody(materiaCasosEspeciales: MateriaCasoEspecialProps[]): void {
    const createCell = (data: string): HTMLElement => {
      const td = document.createElement('td')
      td.classList.add('px-1', 'py-0')
      td.appendChild(document.createTextNode(data))
      return td
    }

    const createRow = (sigla: string, grupo: string, index: number): HTMLElement => {
      const tr = document.createElement('tr')
      tr.classList.add('text-center')

      const tdIndex = document.createElement('th')
      tdIndex.classList.add('px-1', 'py-0')
      tdIndex.setAttribute('scope', 'row')
      tdIndex.appendChild(document.createTextNode(String(index)))

      const [index0 = '', index1 = '', index2 = '', index3 = '', index4 = '', index5 = ''] = sigla
      const tdMateriaSigla0 = createCell(index0)
      const tdMateriaSigla1 = createCell(index1)
      const tdMateriaSigla2 = createCell(index2)
      const tdMateriaSigla3 = createCell(index3)
      const tdMateriaSigla4 = createCell(index4)
      const tdMateriaSigla5 = createCell(index5)
      const tdGrupo = createCell(grupo)

      tr.appendChild(tdIndex)
      tr.appendChild(tdMateriaSigla0)
      tr.appendChild(tdMateriaSigla1)
      tr.appendChild(tdMateriaSigla2)
      tr.appendChild(tdMateriaSigla3)
      tr.appendChild(tdMateriaSigla4)
      tr.appendChild(tdMateriaSigla5)
      tr.appendChild(tdGrupo)
      return tr
    }

    const tbody = document.createElement('tbody')
    const cantMateriasCasoEspecial = materiaCasosEspeciales.length
    for (let index = 0; index < 7; index++) {
      index < cantMateriasCasoEspecial ?
        tbody.appendChild(createRow(materiaCasosEspeciales[index].sigla, materiaCasosEspeciales[index].grupo, index + 1)) :
        tbody.appendChild(createRow('', '', index + 1))
    }

    const materiasTable = this._component.querySelector<HTMLTableElement>('#boletaInscripcionCasoEspecial')
    materiasTable !== null && materiasTable.append(tbody)
  }

  #setNumeroRegistroInTable(numeroRegistro: string): void {
    const createCell = (value: string): HTMLElement => {
      const td = document.createElement('td')
      td.classList.add('p-1')
      td.appendChild(document.createTextNode(value))
      return td
    }

    const tbody = document.createElement('tbody')
    const tr = document.createElement('tr')
    tr.classList.add('text-center')
    tbody.appendChild(tr)

    const numeros = numeroRegistro.split('')
    numeros.forEach(digito => {
      tr.appendChild(createCell(digito))
    })

    const table = this._component.querySelector<HTMLTableElement>('#outNumeroRegistroBoletaInscripcion')
    table !== null && table.append(tbody)
  }
}
