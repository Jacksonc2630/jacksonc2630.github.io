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

document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.querySelector('dialog')
  if (dialog?.showModal) {
    for (const node of document.querySelectorAll('.node')) {
      node.setAttribute('aria-haspopup', 'dialog')
      node.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        dialog.querySelector('h2').textContent = node.querySelector('strong').textContent
        dialog.querySelector('p').textContent = node.dataset.description
        dialog.querySelector('a').href = node.href
        dialog.showModal()
      })
    }
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
    })
  }

  const filters = document.querySelector('.filters')
  if (!filters) return
  filters.hidden = false
  const type = filters.querySelector('#type')
  const skill = filters.querySelector('#skill')
  function refresh() {
    let count = 0
    for (const group of document.querySelectorAll('.archive section')) {
      for (const item of group.querySelectorAll('.project')) {
        const stack = item.querySelector('.meta span').textContent.split(' · ')
        item.hidden = !!((type.value && type.value !== item.dataset.type) ||
          (skill.value && !stack.includes(skill.value)))
        if (!item.hidden) count++
      }
      group.hidden = !group.querySelector('.project:not([hidden])')
    }
    filters.querySelector('[role=status]').textContent = count
      ? count + (count === 1 ? ' project' : ' projects')
      : 'No matches. Try a different type or skill.'
  }
  filters.addEventListener('change', refresh)
  filters.querySelector('button').addEventListener('click', () => {
    type.selectedIndex = skill.selectedIndex = 0
    refresh()
  })
  window.addEventListener('pageshow', refresh)
  refresh()
})
