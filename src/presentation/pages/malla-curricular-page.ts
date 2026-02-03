import { type EstadoMateria } from "@src/types"
import { estadoMateriaColor } from "@src/interfaces"
import { TemplateEngine } from "@utils/index"
import { Component, MateriaCard } from "@components/index"
import { Estudiante, Carrera, MallaCurricular, Config } from "@persistence/index"

export class MallaCurricularPage extends Component<HTMLDivElement> {
  readonly #inputValidacionPrerequisito: HTMLInputElement
  readonly #estadoMateriaContainer: HTMLDivElement
  readonly #semestresContainer: HTMLDivElement
  readonly #mallaCurricularPersistence: MallaCurricular
  readonly #configPersistence: Config

  constructor() {
    super('#mallacurricular', '#containerMallacurricular', 'Malla curricular')
    this.#semestresContainer = this._component.querySelector('#semestresContainer') ?? new HTMLDivElement()
    this.#estadoMateriaContainer = this._component.querySelector('#materiaEstado') ?? new HTMLDivElement()
    this.#inputValidacionPrerequisito = this._component.querySelector('#inputValidacionPrerequisito') ?? new HTMLInputElement()

    this.#mallaCurricularPersistence = MallaCurricular.getInstance()
    this.#configPersistence = Config.getInstance()

    const carreraProps = Carrera.getInstance().read()
    const estudianteProps = Estudiante.getInstance().read()
    if (estudianteProps === undefined || carreraProps === undefined) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar datos del estudiante')
      return
    }

    this.#mallaCurricularPersistence.loadSemestres()
    this.#loadConfig()
    this.#loadMallaCurricular()
    this.#initListener()
  }

  #initListener(): void {
    this.#inputValidacionPrerequisito.addEventListener('change', (evt: Event) => {
      const input = evt.target as HTMLInputElement
      this.#toggleValidationMateriasPrerequisito(input.checked)
    })

    this.#estadoMateriaContainer.addEventListener('click', (evt: MouseEvent) => {
      this.#setMateriaEstadoValue(evt.target as HTMLElement)
    })
  }

  #loadConfig(): void {
    const { enabledMateriasPrerequisitos, estadoMateria } = this.#configPersistence.config
    this.#inputValidacionPrerequisito.checked = enabledMateriasPrerequisitos
    this.#setCheckEstadoMateria(estadoMateria)
  }

  #setCheckEstadoMateria(estadoMateria: EstadoMateria): void {
    const inputCheckeds = this.#estadoMateriaContainer.querySelectorAll('input')
    inputCheckeds.forEach(input => {
      if (input.getAttribute('id') === estadoMateria) {
        input.checked = true
      }
    })
  }

  #toggleValidationMateriasPrerequisito(enabledMateriasPrerequisito: boolean): void {
    const estadosMateria: EstadoMateria [] = ['aprobada', 'inscrita', 'casoespecial']
    this.#cleanCardMateriasEstado(estadosMateria)
    this.#mallaCurricularPersistence.cleanMateriasEstado(estadosMateria)
    this.#configPersistence.setConfig('aprobada', enabledMateriasPrerequisito)
    this.#setCheckEstadoMateria('aprobada')
  }

  #setMateriaEstadoValue(estadoMateriaElement: HTMLElement): void {
    if (estadoMateriaElement.nodeName !== 'INPUT') { return }

    const estadoMateriaValue = (estadoMateriaElement as HTMLInputElement).value as EstadoMateria
    this.#configPersistence.setEstadoMateria(estadoMateriaValue)

    switch (estadoMateriaValue) {
      case 'aprobada': {
        const estadosMateria: EstadoMateria[] = ['inscrita', 'casoespecial']
        this.#mallaCurricularPersistence.cleanMateriasEstado(estadosMateria)
        this.#cleanCardMateriasEstado(estadosMateria)
      } break

      case 'inscrita': {
        const estadosMateria: EstadoMateria[] = ['casoespecial']
        this.#mallaCurricularPersistence.cleanMateriasEstado(estadosMateria)
        this.#cleanCardMateriasEstado(estadosMateria)
      } break
    }
  }

  #cleanCardMateriasEstado(estadosMateria: EstadoMateria[]): void {
    estadosMateria.forEach((estadoMateria) => {
      const cardMaterias = this._component.querySelectorAll(`div[data-estado-materia="${estadoMateria}"]`)
      cardMaterias.forEach(materia => {
        materia.setAttribute('data-estado-materia', 'noinscrita')
        materia.classList.remove(estadoMateriaColor.get(estadoMateria) ?? 'white')
      })
    })
  }

  #loadMallaCurricular(): void {
    const createSemestreContainer = (applyBackground: boolean): HTMLDivElement => {
      const divRowSemestre = document.createElement('div')
      divRowSemestre.classList.add('class', 'row', 'justify-content-center')

      applyBackground && divRowSemestre.classList.add('bg-body-secondary')
      return divRowSemestre
    }

    let applyBackground = false
    this.#mallaCurricularPersistence.semestres.forEach(semestreProps => {
      applyBackground = !applyBackground

      const divRowSemestre = createSemestreContainer(applyBackground)
      semestreProps.materias.forEach(materiaProps => {
        const cardMateria = new MateriaCard(materiaProps)
        divRowSemestre.append(cardMateria.componentElement)
      })
      this.#semestresContainer.append(divRowSemestre)
    })
  }
}
