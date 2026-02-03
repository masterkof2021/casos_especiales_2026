const setThemeSelected = (isDarkTheme: boolean = false): void => {
  const theme = isDarkTheme ? 'dark' : 'light'
  window.document.documentElement.setAttribute('data-bs-theme', theme)
}

export const onSetListenerChangeTheme = (): void => {
  if (window.matchMedia === undefined) return

  window.matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', event => {
      setThemeSelected(event.matches)
    })
}

export const loadTheme = (): void => {
  if (window.matchMedia === undefined) return

  const isDarktheme = window.matchMedia('(prefers-color-scheme: dark)').matches
  setThemeSelected(isDarktheme)
}
