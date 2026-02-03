import Swal from "sweetalert2"
import { type MateriaProps } from "../types"

const createTitleParagraph = (text: string): HTMLParagraphElement => {
  const paragraphTitle = document.createElement('p')
  paragraphTitle.classList.add('fw-bold', 'text-truncate')
  paragraphTitle.textContent = text
  return paragraphTitle
}

const createMessageParagraph = (text: string, textTruncate: boolean = true): HTMLParagraphElement => {
  const paragraphMessage = document.createElement('p')
  paragraphMessage.classList.add('mt-0', 'mb-0', 'text-center')
  textTruncate && paragraphMessage.classList.add('text-truncate')
  paragraphMessage.textContent = text
  return paragraphMessage
}

export const showMateriasPrerequisito = (materias: MateriaProps[]): void => {
  if (materias.length === 0) return

  const createMateria = ({ nombre, sigla }: MateriaProps): HTMLParagraphElement => {
    const paragraphMessage = document.createElement('p')
    paragraphMessage.classList.add('mt-0', 'mb-0', 'text-truncate', 'text-start')

    const spanSigla = document.createElement('span')
    spanSigla.classList.add('fw-bold')
    spanSigla.textContent = sigla

    paragraphMessage.appendChild(spanSigla)
    paragraphMessage.appendChild(document.createTextNode(' - '))
    paragraphMessage.appendChild(document.createTextNode(nombre))

    return paragraphMessage
  }

  const container = document.createElement('div')
  container.appendChild(createTitleParagraph('Materias prerequisito'))

  materias.forEach(materia => {
    container.appendChild(createMateria(materia))
  })

  Swal.fire({
    html: container,
    showCancelButton: false,
    focusCancel: false
  }).then(() => { }).catch(() => { })
}

export const showErrorRegistroEstudiante = (errors: Map<string, string>): void => {
  const createMessageError = (key: string, value: string): HTMLDivElement => {
    const container = document.createElement('div')

    const paragraphTitle = document.createElement('p')
    paragraphTitle.classList.add('fw-bold', 'mt-0', 'mb-0', 'text-start')
    paragraphTitle.textContent = key

    const paragraphMessage = document.createElement('p')
    paragraphMessage.classList.add('mt-0', 'mb-0', 'text-start')
    paragraphMessage.textContent = value

    container.appendChild(paragraphTitle)
    container.appendChild(paragraphMessage)

    return container
  }

  const divContainer = document.createElement('div')

  const paragraphTitle = document.createElement('p')
  paragraphTitle.classList.add('fw-bold', 'text-truncate')
  paragraphTitle.textContent = 'Datos no validos'

  divContainer.appendChild(paragraphTitle)
  for (const [key, value] of errors) {
    divContainer.appendChild(createMessageError(key, value))
  }

  Swal.fire({
    html: divContainer,
    showCancelButton: false,
    focusCancel: false
  }).then(() => { }).catch(() => { })
}

export const showMessage = (titulo: string, mensaje: string, textTruncate: boolean = true): void => {
  const paragraphTitle = document.createElement('p')
  paragraphTitle.classList.add('fw-bold')
  paragraphTitle.textContent = titulo

  const container = document.createElement('div')
  container.appendChild(paragraphTitle)
  container.appendChild(createMessageParagraph(mensaje, textTruncate))
  
  Swal.fire({
    html: container,
    showCancelButton: false,
    focusCancel: false
  }).then(() => { }).catch(() => { })
}

export const showMessageError = (): void => {
  Swal.fire({
    html: createMessageParagraph('Datos no validos'),
    icon: 'error',
    showCancelButton: false,
    focusCancel: false
  }).then(() => { }).catch(() => { })
}
