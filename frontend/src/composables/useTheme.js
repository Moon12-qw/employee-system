import { ref, watch, onMounted } from 'vue'

export function useTheme() {
  const theme = ref(localStorage.getItem('theme') || 'light')
  const compactSidebar = ref(localStorage.getItem('compactSidebar') === 'true')
  const fontSize = ref(localStorage.getItem('fontSize') || 'medium')

  const applyTheme = (newTheme) => {
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const applyCompactSidebar = (isCompact) => {
    if (isCompact) {
      document.documentElement.classList.add('sidebar-compact')
    } else {
      document.documentElement.classList.remove('sidebar-compact')
    }
  }

  const applyFontSize = (size) => {
    const fontSizes = {
      small: '12px',
      medium: '14px',
      large: '16px'
    }
    document.documentElement.style.setProperty('--base-font-size', fontSizes[size] || '14px')
  }

  watch(theme, (newTheme) => {
    localStorage.setItem('theme', newTheme)
    applyTheme(newTheme)
  })

  watch(compactSidebar, (isCompact) => {
    localStorage.setItem('compactSidebar', isCompact)
    applyCompactSidebar(isCompact)
  })

  watch(fontSize, (newSize) => {
    localStorage.setItem('fontSize', newSize)
    applyFontSize(newSize)
  })

  onMounted(() => {
    applyTheme(theme.value)
    applyCompactSidebar(compactSidebar.value)
    applyFontSize(fontSize.value)
  })

  return {
    theme,
    compactSidebar,
    fontSize,
    applyTheme,
    applyCompactSidebar,
    applyFontSize
  }
}
