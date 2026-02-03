import { TemplateEngine, Route, Modal } from '@utils/index'
import { MateriaCasoEspecialForm, Component } from '@components/index'
import { Estudiante, Carrera, MateriaCasoEspecial } from "@persistence/index"

export class CasoEspecialPage extends Component<HTMLDivElement> {
  readonly #casoEspecialPersistence: MateriaCasoEspecial

  constructor() {
    super('#materiaCasosEspeciales', '#containerMateriaCasosEspeciales', 'Materias caso especial')

    this.#casoEspecialPersistence = MateriaCasoEspecial.getInstance()

    const estudianteProps = Estudiante.getInstance().read()
    const carreraProps = Carrera.getInstance().read()
    if (estudianteProps === undefined || carreraProps === undefined) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar estudiante')
      return
    }

    this.#casoEspecialPersistence.loadMaterias()
    if (this.#casoEspecialPersistence.materias.length === 0) {
      this._component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar materias')
      return
    }

    this.#createItems()
    this.#initListener()
  }

  #createItems(): void {
    const cardMateriaCasoEspecial = this._component.querySelector<HTMLDivElement>('#cardMateriaCasoEspecial')

    this.#casoEspecialPersistence.materias.forEach(materiaCasoEspecialProps => {
      const formularioMateriaCasoEspecial = new MateriaCasoEspecialForm(materiaCasoEspecialProps)
      cardMateriaCasoEspecial !== null && cardMateriaCasoEspecial.append(formularioMateriaCasoEspecial.componentElement)
    })
  }

  #initListener(): void {
    const btnGuardarCasosEspeciales = this._component.querySelector<HTMLButtonElement>('#btnGuardarCasosEspeciales')
    btnGuardarCasosEspeciales !== null &&
      btnGuardarCasosEspeciales.addEventListener('click', () => {
        this.#guardar()
      })
  }

  #guardar(): void {
    if (!this.#casoEspecialPersistence.materiaGruposValidos()) {
      Modal.showMessage('Datos no validos', 'Insertar datos validos')
      return
    }
    
    this.#casoEspecialPersistence.writeAll(this.#casoEspecialPersistence.materias, true)
    Route.redirect('/carta')
  }
}
