function morphdocSequence(tl) {
  tl.set('.doc-mask', { attr: { height: 69 } })
    .set('.doc-selection, .doc-new, .doc-caret', { opacity: 0 })
    .set('.doc-old', { opacity: 1 })
    .from('.doc-arrow', { x: -12, opacity: 0, duration: 0.48 }, 0.45)
    .to('.doc-scan', { opacity: 1, duration: 0.2 }, 0.88)
    .to('.doc-scan', { y: 204, ease: 'power1.inOut', duration: 1.65 }, 1)
    .to('.doc-mask', { attr: { height: 273 }, ease: 'power1.inOut', duration: 1.65 }, 1)
    .to('.doc-scan', { opacity: 0, duration: 0.25 }, 2.58)
    .to('.doc-selection', { opacity: 1, duration: 0.3 }, 3.15)
    .set('.doc-old, .doc-selection', { opacity: 0 }, 4.05)
    .set('.doc-new, .doc-caret', { opacity: 1 }, 4.05)
    .to('.doc-caret', { opacity: 0, duration: 0.42, repeat: 4, yoyo: true }, 4.1)
    .to('.doc-mask', { attr: { height: 69 }, ease: 'power2.inOut', duration: 0.6 }, 7)
    .to('.doc-arrow', { x: 12, opacity: 0, duration: 0.3 }, 7.3)
}

function concurzaSequence(tl) {
  tl.set('.query-mask', { attr: { width: 0 } })
    .to('.query-mask', { attr: { width: 85 }, duration: 1.1, ease: 'steps(8)' }, 0.35)
    .from('.contest-state', { opacity: 0, y: -5, duration: 0.35 }, 1.65)
    .to(
      '.contest-go',
      { scale: 0.9, svgOrigin: '520 64', duration: 0.16, repeat: 1, yoyo: true },
      2.2
    )
    .from('.contest-results', { opacity: 0, y: 16, duration: 0.6 }, 2.5)
    .from('.contest-facts', { opacity: 0, duration: 0.5 }, 3.25)
    .from('.contest-mark', { scaleX: 0, svgOrigin: '337 305', duration: 0.65 }, 4)
    .to('.contest-results, .contest-state', { opacity: 0, duration: 0.36 }, 7.4)
    .to('.query-mask', { attr: { width: 0 }, duration: 0.32 }, 7.45)
}

function ascendSequence(tl, preview) {
  const height = preview.querySelector('.summit-height')
  const trail = preview.querySelector('.summit-trail')
  const length = trail.getTotalLength()
  const marker = preview.querySelector('.summit-marker')
  const initialHeight = height.textContent
  const climb = { progress: 0 }
  function updateAltitude() {
    const { x, y } = trail.getPointAtLength(length * climb.progress)
    marker.setAttribute('transform', `translate(${x - 422} ${y - 180})`)
    height.textContent = (1240 + Math.round(10 * climb.progress)).toLocaleString('pt-BR')
  }
  // A posição e o texto são calculados fora do GSAP e precisam voltar juntos a cada volta.
  function resetClimb() {
    climb.progress = 0
    updateAltitude()
  }
  resetClimb()
  tl.eventCallback('onRepeat', resetClimb)
  tl.set('.summit-trail', { strokeDashoffset: 1 })
    .from('.summit-check', { scale: 0, svgOrigin: '76 331', duration: 0.4 }, 1.1)
    .from('.summit-reward', { opacity: 0, y: 8, duration: 0.45 }, 1.34)
    .from('.summit-sun', { y: 34, duration: 3.6, ease: 'power1.inOut' }, 0.5)
    .to('.summit-trail', { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, 1.75)
    .to(climb, { progress: 1, onUpdate: updateAltitude, duration: 2, ease: 'power2.inOut' }, 1.75)
    .to(
      '.summit-marker, .summit-trail, .summit-check, .summit-reward, .summit-height',
      { opacity: 0, duration: 0.35 },
      6.65
    )
    .from('.summit-marker, .summit-height', { opacity: 0, duration: 0.28 }, 0)
    .to('.summit-sun', { y: 34, duration: 1.8, ease: 'power1.inOut' }, 5.2)
  return () => {
    marker.removeAttribute('transform')
    height.textContent = initialHeight
  }
}

function animelandSequence(tl, preview) {
  const episode = preview.querySelector('.anime-episode')
  tl.set(episode, { textContent: '7' })
    .set('.anime-mask', { attr: { width: 0 } })
    .to('.anime-mask', { attr: { width: 130 }, duration: 1.3, ease: 'steps(11)' }, 0.45)
    .fromTo('.anime-train', { x: 755 }, { x: -540, duration: 9, ease: 'none' }, 0)
    .to('.anime-clouds', { x: -25, duration: 4.5, ease: 'power1.inOut', repeat: 1, yoyo: true }, 0)
    .from('.anime-bookmark', { fill: '#16172c', duration: 0.35 }, 2.42)
    .from('.anime-saved', { opacity: 0, x: 8, duration: 0.42 }, 2.55)
    .to('.anime-star', { opacity: 1, duration: 0.1 }, 3.5)
    .to('.anime-star', { opacity: 0, x: -215, y: 105, duration: 1.05 }, 3.6)
    .to(episode, { opacity: 0, duration: 0.2 }, 4.6)
    .set(episode, { textContent: '8' }, 4.81)
    .to(episode, { opacity: 1, duration: 0.25 }, 4.81)
    .from('.anime-new', { scale: 0, svgOrigin: '302 312', duration: 0.45 }, 4.9)
    .to('.anime-new, .anime-saved', { opacity: 0, duration: 0.36 }, 8.45)
    .to('.anime-bookmark', { fill: '#16172c', duration: 0.35 }, 8.5)
    .to('.anime-mask', { attr: { width: 0 }, duration: 0.4 }, 8.6)
}

function setupPersonalProjects() {
  const list = document.querySelector('.personal-list')
  const movies = {
    morphdoc: morphdocSequence,
    concurza: concurzaSequence,
    ascend: ascendSequence,
    animeland: animelandSequence,
  }
  const projects = Array.from(list.children, (article) => {
    const heading = article.querySelector('h4')
    const panel = article.querySelector('.personal-panel')
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-controls', panel.id)
    const name = heading.querySelector('span').textContent
    button.append(...heading.childNodes)
    heading.append(button)
    button.addEventListener('click', () => {
      selectProject(button)
      if (matchMedia('(max-width: 900px)').matches) {
        article.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    })
    return { button, panel, name }
  })

  function selectProject(selected) {
    for (const { button, panel } of projects) {
      const active = button === selected
      button.setAttribute('aria-pressed', String(active))
      panel.hidden = !active
    }
  }
  list.classList.add('is-interactive')
  selectProject(projects[0].button)

  if (window.gsap && 'IntersectionObserver' in window && typeof setupProjectMovie === 'function') {
    for (const { name, panel } of projects) {
      setupProjectMovie(name, movies[panel.id], panel.querySelector('.pc-demo'))
    }
  }
}

setupPersonalProjects()
