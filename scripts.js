const THEMES = {
  day: {
    buttonLabel: 'Ativar tema escuro',
    themeColor: '#edf6fc',
    sound: 'sounds/hollow-knight.mp3',
  },
  night: { buttonLabel: 'Ativar tema claro', themeColor: '#041020', sound: 'sounds/radiance.mp3' },
}

function runThemeScript() {
  const button = document.querySelector('#pc-switch-theme')
  const themeColor = document.querySelector('meta[name="theme-color"]')
  let theme = document.body.dataset.theme
  const syncSound = setupSound(() => theme)
  let transition

  function applyTheme() {
    document.body.dataset.theme = theme
    button.setAttribute('aria-label', THEMES[theme].buttonLabel)
    button.title = THEMES[theme].buttonLabel
    themeColor.content = THEMES[theme].themeColor
    showHallownestArea(document.body.dataset.depth, transition?.finished)
  }

  applyTheme()
  button.addEventListener('click', () => {
    theme = theme === 'night' ? 'day' : 'night'
    transition?.skipTransition()
    if (document.startViewTransition && !motionPreference.matches) {
      const rect = button.getBoundingClientRect()
      const x = rect.x + rect.width / 2
      const y = rect.y + rect.height / 2
      const width = innerWidth
      const height = innerHeight
      const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
      const style = document.documentElement.style
      style.setProperty('--light-origin', `${x}px ${y}px`)
      style.setProperty('--light-radius', `${Math.ceil(radius)}px`)
      transition = document.startViewTransition(applyTheme)
      // O navegador descarta a captura ao redimensionar a janela ou iniciar outra troca.
      // A atualização do tema continua válida mesmo sem a animação.
      transition.ready.catch((error) => {
        if (error.name === 'AbortError' || width !== innerWidth || height !== innerHeight) return
        console.warn('Transição de tema indisponível', error)
      })
    } else {
      applyTheme()
    }
    try {
      localStorage.setItem('THEME', theme)
    } catch {
      // A preferência continua válida nesta aba quando o navegador bloqueia o armazenamento.
    }
    syncSound(theme)
  })
}

function setupSound(getTheme) {
  const button = document.querySelector('#pc-switch-sound')
  const audio = document.querySelector('#pc-background-sound')
  const message = document.querySelector('#pc-sound-status')
  let enabled = false
  let request = 0
  let messageTimer

  function updateButton() {
    button.setAttribute('aria-pressed', String(enabled))
    button.setAttribute('aria-label', enabled ? 'Pausar música' : 'Ativar música')
    button.title = button.getAttribute('aria-label')
  }

  async function sync(theme) {
    const id = ++request
    clearTimeout(messageTimer)
    message.textContent = ''
    updateButton()
    if (!enabled) {
      audio.pause()
      return
    }

    if (audio.error || audio.getAttribute('src') !== THEMES[theme].sound) {
      audio.src = THEMES[theme].sound
      audio.volume = 0.075
    }
    try {
      await audio.play()
    } catch {
      if (request !== id) return
      enabled = false
      updateButton()
      message.textContent = 'Não foi possível tocar a música. Tente de novo.'
      messageTimer = setTimeout(() => (message.textContent = ''), 4500)
    }
  }

  button.addEventListener('click', () => {
    enabled = !enabled
    sync(getTheme())
  })
  return sync
}

function runNavigation() {
  const sections = [...document.querySelectorAll('section[data-depth]')]
  const links = [...document.querySelectorAll('.pc-header-link')]
  const header = document.querySelector('.pc-header')
  let current
  let frame

  function update() {
    frame = null
    const marker = header.offsetHeight + Math.min(innerHeight * 0.3, 240)
    const active =
      sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1) ||
      sections[0]
    document.body.toggleAttribute('data-top', scrollY < 12)
    if (current === active) return
    current = active
    for (const link of links) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
    showHallownestArea(active.dataset.depth)
  }

  function schedule() {
    frame ??= requestAnimationFrame(update)
  }

  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  window.addEventListener('pageshow', schedule)
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule)
    sections.forEach((section) => observer.observe(section))
  }
}

function runProjectMotion() {
  if (!('IntersectionObserver' in window)) return

  // Uma passagem por visita à prévia. Só reinicia após sair completamente da tela.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio, isIntersecting } of entries) {
        if (!isIntersecting) {
          target.classList.remove('is-playing', 'is-queued')
          continue
        }
        if (!target.classList.contains('is-playing'))
          target.classList.add('is-playing', 'is-queued')
        if (intersectionRatio >= 0.35) target.classList.remove('is-queued')
      }
    },
    { threshold: [0, 0.35] }
  )
  document
    .querySelectorAll('.pc-project-history .pc-demo')
    .forEach((demo) => observer.observe(demo))
}

runNavigation()
runThemeScript()
runProjectMotion()
document.querySelector('#pc-current-year').textContent = new Date().getFullYear()
