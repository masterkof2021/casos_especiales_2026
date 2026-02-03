import './style.css'
import { Route, Theme, TemplateEngine } from '@utils/index'

window.addEventListener('load', () => {
  Theme.loadTheme()
  Route.onSetListenerRoute()
  Theme.onSetListenerChangeTheme()

  addEventListener('beforeprint', (evt: Event): void => {
    const documentElement = evt.target as Document
    const hash = documentElement.location.hash

    if (hash == '#/boletainscripcion') {
      TemplateEngine.boletaInscripcionReportBeforePrint()
    }

    if (hash == '#/carta') {
      TemplateEngine.cartaReportBeforePrint()
    }

    if (hash == '#/mallacurricularreporte') {
      TemplateEngine.mallaCurricularReportBeforePrint()
    }

    window.matchMedia('(prefers-color-scheme: dark)').matches &&
    window.document.documentElement.setAttribute('data-bs-theme', 'light')
  })

  addEventListener('afterprint', (evt: Event): void => {
    const documentElement = evt.target as Document
    const hash = documentElement.location.hash
    
    if (hash == '#/boletainscripcion') {
      TemplateEngine.boletaInscripcionReportAfterPrint()
    }

    if (hash == '#/carta') {
      TemplateEngine.cartaReportAfterPrint()
    }

    if (hash == '#/mallacurricularreporte') {
      TemplateEngine.mallaCurricularReportAfterPrint()
    }

    window.matchMedia('(prefers-color-scheme: dark)').matches &&
    window.document.documentElement.setAttribute('data-bs-theme', 'dark')
  })
})
