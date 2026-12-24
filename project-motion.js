// As demonstrações usam o mesmo relógio para a ilustração e seus textos.
function orbySequence(tl) {
  const flight = document.querySelector('.demo-orby .route')
  const plane = document.querySelector('.demo-orby .plane')
  const length = flight.getTotalLength()
  const progress = { distance: 0 }
  function sendDocument() {
    const { x, y } = flight.getPointAtLength(progress.distance)
    const next = flight.getPointAtLength(progress.distance + 1)
    const angle = (Math.atan2(next.y - y, next.x - x) * 180) / Math.PI
    plane.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`)
  }

  // Os dois pontos percorrem lados opostos da elipse da marca.
  const track = { angle: 0 }
  const satellites = gsap.utils.toArray('.demo-orby .satellite')
  tl.to(
    track,
    {
      angle: Math.PI * 2,
      duration: 12,
      ease: 'none',
      onUpdate() {
        const dx = 285 * Math.cos(track.angle)
        const dy = 94 * Math.sin(track.angle)
        satellites.forEach((dot, index) => {
          const sign = index ? 1 : -1
          dot.setAttribute('x', 320 + sign * dx)
          dot.setAttribute('y', 192 + sign * dy)
        })
      },
    },
    0
  )

  function caption(from, to, at) {
    tl.to(from, { y: -12, opacity: 0, duration: 0.22, ease: 'power2.in' }, at).fromTo(
      to,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.36, immediateRender: false },
      at + 0.2
    )
  }

  tl.set('.issued', { opacity: 1 }, 0)
    .set('.signed, .seal', { opacity: 0 }, 0)
    .set('.signature', { strokeDashoffset: 1 }, 0)
    .from('.sheet', { attr: { transform: 'rotate(0 320 270)' }, duration: 0.8, stagger: 0.12 }, 0)
    .to('.signature', { strokeDashoffset: 0, duration: 1.45, ease: 'power1.inOut' }, 1.05)
    .fromTo(
      '.seal',
      { scale: 1.75, rotation: -16, svgOrigin: '402 262' },
      { opacity: 1, scale: 1, rotation: 0, ease: 'power3.in', duration: 0.42 },
      2.22
    )
    .to('.packet', { y: 5, duration: 0.1, repeat: 1, yoyo: true }, 2.64)
  caption('.issued', '.signed', 2.4)

  tl.to(
    '.packet',
    { x: -190, scale: 0.71, svgOrigin: '320 190', duration: 1, ease: 'power3.inOut' },
    4.05
  )
    .fromTo('.chamber', { x: 110, y: 48 }, { x: 0, y: 0, opacity: 1, duration: 0.87 }, 4.39)
    .to('.route', { opacity: 1, duration: 0.4 }, 4.94)
    .to('.plane', { opacity: 1, duration: 0.26 }, 5)
    .to(
      progress,
      { distance: length - 1, onUpdate: sendDocument, duration: 2.1, ease: 'power1.inOut' },
      5
    )
    .to('.plane', { opacity: 0, duration: 0.25 }, 6.86)
  caption('.signed', '.sent', 5.27)

  tl.set('.received', { opacity: 1 }, 7.55)
    .fromTo(
      '.echo',
      { opacity: 0.8, scale: 0.6, svgOrigin: '502 235' },
      { scale: 2.1, opacity: 0, duration: 1.15 },
      7.55
    )
    .from(
      '.accepted',
      { scale: 0.3, opacity: 0, svgOrigin: '502 235', duration: 0.52, ease: 'back.out(1.5)' },
      7.55
    )
    .from('.tick', { strokeDashoffset: 1, duration: 0.47 }, 7.82)
  caption('.sent', '.done', 7.65)

  tl.to('.received, .route, .seal, .signature', { opacity: 0, duration: 0.38 }, 10.76)
    .to('.chamber', { opacity: 0, x: 95, duration: 0.5, ease: 'power2.in' }, 10.83)
    .to('.packet', { x: 0, scale: 1, duration: 0.98, ease: 'power3.inOut' }, 11)
    .to('.sheet', { attr: { transform: 'rotate(0 320 270)' }, duration: 0.55 }, 11.38)
  caption('.done', '.issued', 11.25)
}

function gojusSequence(tl) {
  // As duas capturas convergem no mesmo despacho.
  tl.from('.source', { x: -20, opacity: 0.42, stagger: 0.28, duration: 0.65 }, 0)
    .from(
      '.feed',
      { strokeDashoffset: 1, duration: 0.85, stagger: 0.22, ease: 'power1.inOut' },
      0.45
    )
    .from('.merge', { scale: 0, svgOrigin: '263 227', duration: 0.4, ease: 'back.out(1.45)' }, 1.15)
    .from('.double-check', { opacity: 0, y: 10, duration: 0.46 }, 1.53)
    .from(
      '.highlight',
      { scaleX: 0, svgOrigin: '320 250', duration: 0.74, ease: 'power2.inOut' },
      2.14
    )

  // Revisão da tarefa sugerida. Só segue para a agenda depois da validação.
  tl.to('.inbox', { x: -80, opacity: 0, duration: 0.48, ease: 'power2.in' }, 3.79)
    .fromTo(
      '.task',
      { x: 130, scale: 0.94, svgOrigin: '320 227' },
      { opacity: 1, x: 0, scale: 1, duration: 0.7 },
      4.04
    )
    .from('.validate, .pending', { opacity: 0, y: 8, duration: 0.38 }, 4.46)
    .fromTo(
      '.pointer',
      { x: 565, y: 366 },
      { x: 482, y: 317, opacity: 1, duration: 0.91, ease: 'power2.inOut' },
      5.64
    )
    .to(
      '.validate',
      { scale: 0.95, svgOrigin: '445 312', duration: 0.12, repeat: 1, yoyo: true },
      6.69
    )
    .fromTo(
      '.click',
      { scale: 0.1, svgOrigin: '0 0' },
      { scale: 1.7, opacity: 0, duration: 0.55 },
      6.74
    )
    .to('.pointer', { x: 493, y: 329, opacity: 0, duration: 0.31 }, 7.01)

  // A mesma tarefa encolhe até ocupar o dia do vencimento interno.
  tl.to('.review, .inbox-title', { opacity: 0, duration: 0.25 }, 7.21)
    .fromTo('.calendar', { y: 50 }, { opacity: 1, y: 0, duration: 0.58 }, 7.42)
    .to('.agenda-title', { opacity: 1, duration: 0.4 }, 7.5)
    .to(
      '.task-bg',
      {
        attr: { x: 151, y: 188, width: 338, height: 132 },
        fill: '#d1f8e9',
        stroke: '#44c69d',
        strokeWidth: 2,
        duration: 0.7,
        ease: 'power3.inOut',
      },
      7.28
    )
    .to(
      '.task-name',
      { attr: { x: 228, y: 228, 'font-size': 24 }, duration: 0.7, ease: 'power3.inOut' },
      7.28
    )
    .to('.task-object', { opacity: 0, duration: 0.16 }, 7.26)
    .set('.task-object', { attr: { x: 228, y: 257 } }, 7.8)
    .to('.task-object', { opacity: 1, duration: 0.3 }, 7.83)
    .to('.validated', { opacity: 1, duration: 0.44 }, 7.86)

  tl.to('.task, .agenda-title', { y: -14, opacity: 0, duration: 0.33, ease: 'power2.in' }, 11.04)
    .to('.calendar', { opacity: 0, duration: 0.42 }, 11.14)
    .to('.inbox-title', { opacity: 1, duration: 0.35 }, 11.49)
    .set('.source', { x: -20, opacity: 0.42 }, 11.5)
    .set('.merge, .double-check, .highlight, .feed', { opacity: 0 }, 11.5)
    .fromTo('.inbox', { x: 32 }, { x: 0, opacity: 1, duration: 0.5, immediateRender: false }, 11.5)
}

function setupProjectMovie(
  name,
  build,
  preview = document.querySelector('.demo-' + name.toLowerCase())
) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'project-playback'
  button.hidden = true
  preview.append(button)
  let paused = false
  function updateControl() {
    const action = paused ? 'Retomar' : 'Pausar'
    button.title = action + ' animação do ' + name
    button.setAttribute('aria-label', button.title)
    const icon = paused ? 'M6 3v18l15-9Z' : 'M5 4h5v16H5zm9 0h5v16h-5z'
    button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icon}"/></svg>`
  }
  updateControl()

  gsap.matchMedia().add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const tl = gsap.timeline({
        id: name,
        repeat: -1,
        paused: true,
        defaults: { ease: 'power3.out' },
      })
      const restoreFrame = build(tl, preview)
      let visible = false
      function sync() {
        tl.paused(!visible || paused || document.hidden)
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.intersectionRatio >= 0.45
          sync()
        },
        { threshold: [0, 0.45] }
      )
      observer.observe(preview)
      document.addEventListener('visibilitychange', sync)
      button.hidden = false
      button.onclick = () => {
        // O clique explícito também permite retomar uma prévia parcialmente visível.
        visible = true
        paused = !paused
        updateControl()
        sync()
      }
      return () => {
        restoreFrame?.()
        observer.disconnect()
        document.removeEventListener('visibilitychange', sync)
        button.hidden = true
        button.onclick = null
      }
    },
    preview
  )
}

if (window.gsap && 'IntersectionObserver' in window) {
  setupProjectMovie('Orby', orbySequence)
  setupProjectMovie('Gojus', gojusSequence)
}
