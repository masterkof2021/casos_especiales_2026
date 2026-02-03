export abstract class Component<T> {
  protected _component!: T

  constructor(selectorCSSTemplate: string, selectorCSSContainer: string, documentTitle: string = '') {
    const $template = document.querySelector<HTMLTemplateElement>(selectorCSSTemplate)
    const $templateContent = $template?.content.querySelector<HTMLElement>(selectorCSSContainer)
    this._component = $templateContent?.cloneNode(true) as T

    if (documentTitle.length > 0) document.title = documentTitle + ' FICCT 💻'
  }

  get componentElement(): T {
    return this._component
  }
}
