import { type EstudianteProps, type MateriaProps, type CarreraInfoProps } from "@src/types"
import { TemplateEngine } from "@utils/index"
import { Component, MateriaCardReporte } from "@components/index"
import { Carrera, Estudiante, MallaCurricular, MateriaCasoEspecial } from "@persistence/index"

export class MallaCurrilarReport extends Component<HTMLDivElement> {
  constructor() {
    super('#mallacurricularReporte', '#containerMallacurricularReporte', 'Malla curricular de materias')

    const carreraProps = Carrera.getInstance().read()
    const estudianteProps = Estudiante.getInstance().read()

    if (carreraProps === undefined || estudianteProps === undefined) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar datos del estudiante')
      return
    }

    MateriaCasoEspecial.getInstance().loadMaterias()

    if (!MateriaCasoEspecial.getInstance().materiaGruposValidos()) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar materias')
      return
    }

    this.#setHeader(carreraProps, estudianteProps)
    this.#renderMallaCurricular()
    TemplateEngine.appendPrintButton(this._component, '#mallacurricularReporteButtons')
  }

  #renderMallaCurricular(): void {
    const divContainer = this._component.querySelector<HTMLDivElement>('#containerRowsReporte')
    if (divContainer === null) { return }

    const createSemestre = (materiasProps: MateriaProps[]): HTMLDivElement => {
      const divRowSemestre = document.createElement('div')
      divRowSemestre.classList.add('row', 'justify-content-center', 'd-sm-flex-nowrap')

      const itIsCardSmall = materiasProps.length > 5
      materiasProps.forEach(materiaProps => {
        const divCardElement = new MateriaCardReporte(materiaProps, itIsCardSmall)
        divRowSemestre.append(divCardElement.componentElement)
      })
      return divRowSemestre
    }

    const mallaCurricularPersistence = MallaCurricular.getInstance()
    mallaCurricularPersistence.loadSemestres()

    mallaCurricularPersistence.semestres.forEach(semestreProps => {
      const divRowSemestre = createSemestre(semestreProps.materias)
      divContainer.append(divRowSemestre)
    })
  }

  #setHeader({ nombre: carrera }: CarreraInfoProps, { nombres, apellidos }: EstudianteProps): void {
    const outCarreraNombre = this._component.querySelector<HTMLParagraphElement>('#outCarreraNombreReporte')
    outCarreraNombre !== null && (outCarreraNombre.textContent = carrera)

    const outNombresApellidos = this._component.querySelector<HTMLParagraphElement>('#outEstudianteReporte')
    outNombresApellidos !== null && (outNombresApellidos.textContent = `${nombres} ${apellidos}`)
  }
}
