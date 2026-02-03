import { type EstudianteProps, type CarreraInfoProps } from "@src/types"
import { Route, Modal } from "@utils/index"
import { Component } from "@components/index"
import { Carrera, Estudiante, Config, MateriaCasoEspecial, MallaCurricular } from "@persistence/index"

export class EstudiantePage extends Component<HTMLDivElement> {
  readonly #inputNombres: HTMLInputElement
  readonly #inputApellidos: HTMLInputElement
  readonly #inputCarnet: HTMLInputElement
  readonly #inputPPA: HTMLInputElement
  readonly #inputRegistro: HTMLInputElement
  readonly #inputCelular: HTMLInputElement
  readonly #selectCarreras: HTMLSelectElement
  readonly #inputDirectorCarrera: HTMLInputElement
  readonly #btnNuevoEstudiante: HTMLButtonElement
  readonly #btnGuardarEstudiante: HTMLButtonElement
  readonly #estudiantePersistence: Estudiante
  readonly #carreraPersistence: Carrera

  constructor() {
    super('#formularioEstudiante', '#containerFormularioEstudiante', 'Hacker')

    this.#inputNombres = this._component.querySelector<HTMLInputElement>('#inputNombres') ?? new HTMLInputElement()
    this.#inputApellidos = this._component.querySelector('#inputApellidos') ?? new HTMLInputElement()
    this.#inputCarnet = this._component.querySelector('#inputCarnet') ?? new HTMLInputElement()
    this.#inputPPA = this._component.querySelector('#inputPPA') ?? new HTMLInputElement()
    this.#inputRegistro = this._component.querySelector('#inputRegistro') ?? new HTMLInputElement()
    this.#inputCelular = this._component.querySelector('#inputCelular') ?? new HTMLInputElement()
    this.#selectCarreras = this._component.querySelector('#selectCarreras') ?? new HTMLSelectElement()
    this.#inputDirectorCarrera = this._component.querySelector('#inputDirectorCarrera') ?? new HTMLInputElement()
    this.#btnGuardarEstudiante = this._component.querySelector('#btnGuardarEstudiante') ?? new HTMLButtonElement()
    this.#btnNuevoEstudiante = this._component.querySelector('#btnNuevoEstudiante') ?? new HTMLButtonElement()

    this.#estudiantePersistence = Estudiante.getInstance()
    this.#carreraPersistence = Carrera.getInstance()

    this.#loadCarreras()
    this.#loadEstudiante()
    this.#initListener()
  }

  #initListener(): void {
    this.#btnGuardarEstudiante.addEventListener('click', () => {
      this.#saveFormData()
    })

    this.#btnNuevoEstudiante.addEventListener('click', () => {
      this.#newFormData()
    })

    this.#selectCarreras.addEventListener('change', (evt: Event) => {
      const inputSelected = evt.target as HTMLSelectElement
      this.#setCarreraSelected(inputSelected.value)
    })
  }

  #newFormData(): void {
    this.#inputNombres.value = ''
    this.#inputApellidos.value = ''
    this.#inputCarnet.value = ''
    this.#inputRegistro.value = ''
    this.#inputCelular.value = ''
    this.#inputPPA.value = ''

    this.#estudiantePersistence.removeData()
    
    MateriaCasoEspecial.getInstance().remove()
    MallaCurricular.getInstance().remove()
    MallaCurricular.getInstance().loadSemestres()
    Config.getInstance().setEstadoMateria('aprobada')
  }

  #setCarreraSelected(carreraPropsId: string): void {
    const carreraProps = this.#carreraPersistence.read()
    if (carreraProps !== undefined && carreraProps.id === carreraPropsId) {
      this.#inputDirectorCarrera.value = carreraProps.director
      return
    }

    const foundCarreraProps = this.#carreraPersistence.carreras.find(
      carreraProps => carreraProps.id == carreraPropsId
    )

    if (foundCarreraProps == undefined) {
      this.#inputDirectorCarrera.value = ''
      return
    }

    MateriaCasoEspecial.getInstance().remove()
    MallaCurricular.getInstance().remove()

    this.#carreraPersistence.write(foundCarreraProps)
    this.#inputDirectorCarrera.value = foundCarreraProps.director
    MallaCurricular.getInstance().loadSemestres()
  }

  #loadCarreras(): void {
    const createOptionItem = ({ id, nombre }: CarreraInfoProps, carreraId: string): HTMLOptionElement => {
      const optionElement: HTMLOptionElement = document.createElement('option')
      optionElement.value = id
      optionElement.text = nombre

      if (carreraId === id) {
        optionElement.selected = true
        this.#inputDirectorCarrera.value = this.#carreraPersistence.getDirector()
      }

      return optionElement
    }

    const carreraId = this.#carreraPersistence.getCarreraId()

    const carrerasProps = this.#carreraPersistence.carreras
    carrerasProps.forEach(carreraProps => {
      this.#selectCarreras.appendChild(createOptionItem(carreraProps, carreraId))
    })

    if (carreraId === '' && carrerasProps.length > 0) {
      this.#carreraPersistence.write((carrerasProps[0]))
      this.#inputDirectorCarrera.value = carrerasProps[0].director
    }
  }

  #saveFormData(): void {
    const formData: EstudianteProps = {
      nombres: this.#inputNombres.value,
      apellidos: this.#inputApellidos.value,
      numeroCarnet: this.#inputCarnet.value,
      numeroRegistro: this.#inputRegistro.value,
      numeroCelular: this.#inputCelular.value,
      ppa: this.#inputPPA.value
    }

    this.#estudiantePersistence.setData(formData)
    const { errors, estudianteProps } = this.#estudiantePersistence.validData()

    if (errors.size > 0) {
      Modal.showErrorRegistroEstudiante(errors)
      return
    }

    this.#estudiantePersistence.write(estudianteProps)
    this.#carreraPersistence.setDirector(this.#inputDirectorCarrera.value)
    Route.redirect('/mallacurricular')
  }

  #loadEstudiante(): void {
    const estudianteProps = this.#estudiantePersistence.read()
    if (estudianteProps === undefined) { return }

    this.#inputNombres.value = estudianteProps.nombres
    this.#inputApellidos.value = estudianteProps.apellidos
    this.#inputCarnet.value = estudianteProps.numeroCarnet
    this.#inputRegistro.value = estudianteProps.numeroRegistro
    this.#inputCelular.value = estudianteProps.numeroCelular
    this.#inputDirectorCarrera.value = this.#carreraPersistence.getDirector()
  }
}
