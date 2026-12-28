export type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'candelar-theme'

function getStoragedTheme(): Theme | null {
  const storaged = localStorage.getItem(THEME_STORAGE_KEY)

  return storaged === 'light' || storaged === 'dark' ? (storaged as Theme) : null
}

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function setStorageTheme(value: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, value)
}

export function useTheme() {
  const theme = useState<Theme>('theme', () => 'light')

  function setAppTheme() {
    const root = document.documentElement

    root.classList.toggle('dark', theme.value === 'dark')
    root.style.colorScheme = theme.value
  }

  function initializeTheme() {
    const preset = getStoragedTheme() ?? getSystemTheme()

    theme.value = preset
    setAppTheme()
  }

  function setTheme(nextTheme: Theme) {
    theme.value = nextTheme

    setStorageTheme(nextTheme)
    setAppTheme()
  }

  function toggleTheme() {
    setTheme(theme.value === 'light' ? 'dark' : 'light')
  }

  return {
    theme,
    toggleTheme,
    initializeTheme,
  }
}
