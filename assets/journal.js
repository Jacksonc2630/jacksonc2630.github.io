// Apply the saved preference before the first paint. Storage can be disabled.
const root = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')
try {
  const saved = localStorage.getItem('theme')
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#theme')
  const next = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark'
    ? 'light' : 'dark'
  function update() {
    button.textContent = next() === 'dark' ? 'Dark mode' : 'Light mode'
  }
  update()
  button.hidden = false
  system.addEventListener('change', update)
  button.addEventListener('click', () => {
    root.dataset.theme = next()
    try { localStorage.setItem('theme', root.dataset.theme) } catch {}
    update()
  })
})

// Leave the native pointer visible and fade each point independently.
const motion = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
let lastX = -100
let lastY = -100
document.addEventListener('pointermove', event => {
  if (!document.body || !motion.matches || event.pointerType !== 'mouse' || !Element.prototype.animate) return
  const { clientX: x, clientY: y } = event
  if (Math.hypot(x-lastX, y-lastY) < 12) return
  lastX = x
  lastY = y
  const dot = document.createElement('span')
  dot.className = 'trace'
  dot.style.left = x + 'px'
  dot.style.top = y + 'px'
  document.body.append(dot)
  dot.animate([{opacity: .6}, {opacity: 0, transform: 'scale(.1)'}], 145)
    .onfinish = () => dot.remove()
})
