import { TemplateEngine } from './index'
import { MallaCurrilarReport, BoletaInscripcionReport, CartaReport, CasoEspecialPage, EstudiantePage, MallaCurricularPage } from '../presentation/index'

export const renderRoute = (locationHash: string): void => {
  let component!: HTMLElement

  switch (locationHash) {
    case '#/mallacurricular': {
      component = new MallaCurricularPage().componentElement
    }
      break
    case '#/boletacasoespecial':
      component = new CasoEspecialPage().componentElement
      break
    case '#/carta':
      component = new CartaReport().componentElement
      break
    case '#/boletainscripcion':
      component = new BoletaInscripcionReport().componentElement
      break
    case '#/mallacurricularreporte':
      component = new MallaCurrilarReport().componentElement
      break

    default:
      component = new EstudiantePage().componentElement
      break
  }

  TemplateEngine.renderLayoutContainer(component)
}

export const redirect = (url: string): void => {
  window.location.hash = `#${url}`
}

export const onSetListenerRoute = (): void => {
  renderRoute(window.location.hash)
  window.addEventListener('hashchange', () => {
    renderRoute(window.location.hash)
  })
}
