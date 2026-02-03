import { Config } from "@src/persistence/index"

export const renderLayoutContainer = (...htmlElement: HTMLElement[]): void => {
  const $root = document.querySelector<HTMLDivElement>('#app-root') ?? new HTMLDivElement()
  $root.innerHTML = ''

  htmlElement.forEach(element => {
    $root.appendChild(element)
  })
}

export const renderLayoutContainerLazy = (...htmlElement: HTMLElement[]): void => {
  const $root = document.querySelector<HTMLDivElement>('.app-root') ?? new HTMLDivElement()
  htmlElement.forEach(element => {
    $root.appendChild(element)
  })
}

export const appendPrintButton = (parentElement: HTMLDivElement, id: string): void => {
  const buttonPrint = document.createElement('button')
  buttonPrint.classList.add('btn', 'btn-sm', 'btn-primary', 'ms-1', 'd-print-none')
  buttonPrint.textContent = 'Imprimir'
  buttonPrint.addEventListener('click', () => {
    if (window.print !== undefined) {
      window.print()
    }
  })

  const container = parentElement.querySelector(id) ?? new HTMLDivElement()
  container.appendChild(buttonPrint)
}

export const getMessageParagraph = (message: string): HTMLParagraphElement => {
  const p = document.createElement('p')
  p.classList.add('text-center')
  p.textContent = message
  return p
}

export const stringParagraphBoldTextCenter = (textContet: string): string => {
  return `<p class="fw-bold text-center mt-4">${textContet}</p>`
}

export const boletaInscripcionReportBeforePrint = (): void => {
  const divContainer = document.querySelector<HTMLDivElement>('#containerBoletaInscripcion')
  divContainer !== null && divContainer.setAttribute('class', 'container-fluid')

  const divContainerRow = document.querySelector<HTMLDivElement>('#areaContainerPrint')
  divContainerRow !== null && divContainerRow.setAttribute('class', 'col-6 border rounded pt-2')
}

export const boletaInscripcionReportAfterPrint = (): void => {
  const divContainerRow = document.querySelector<HTMLDivElement>('#areaContainerPrint')
  divContainerRow !== null && divContainerRow.setAttribute('class', 'col-12 col-md-8 offset-md-2 col-lg-6 offset-lg-3 border rounded pt-2')

  const divContainer = document.querySelector<HTMLDivElement>('#containerBoletaInscripcion')
  divContainer !== null && divContainer.setAttribute('class', 'container')
}

export const cartaReportBeforePrint = (): void => {
  const divContainer = document.querySelector<HTMLDivElement>('#containerCarta')
  if (divContainer !== null) {
    divContainer.classList.remove('container')
    divContainer.classList.add('container-fluid', 'px-5', 'pt-3')
  }
}

export const cartaReportAfterPrint = (): void => {
  const divContainer = document.querySelector<HTMLDivElement>('#containerCarta')
  if (divContainer !== null) {
    divContainer.classList.remove('container-fluid', 'px-5', 'pt-3')
    divContainer.classList.add('container')
  }
}

export const mallaCurricularReportBeforePrint = (): void => {
  const { enabledMateriasPrerequisitos } = Config.getInstance().config
  if (enabledMateriasPrerequisitos) { return }

  const divContainer = document.createElement('div')
  divContainer.classList.add('d-flex', 'justify-content-center', 'print-color')
  divContainer.setAttribute('id', 'validacionPreriquisito')

  const messageSpan = document.createElement('span')
  messageSpan.classList.add('badge', 'text-bg-danger')
  messageSpan.textContent = 'Procesado sin validación de prerequisitos'
  divContainer.appendChild(messageSpan)

  const container = document.querySelector<HTMLDivElement>('#containerMallacurricularReporte')
  if (container !== null) {
    container.appendChild(divContainer)
  }
}

export const mallaCurricularReportAfterPrint = (): void => {
  const container = document.querySelector<HTMLDivElement>('#containerMallacurricularReporte')
  if (container !== null) {
    const divContainer = container.querySelector<HTMLDivElement>('#validacionPreriquisito')
    divContainer !== null && divContainer.remove()
  }
}
