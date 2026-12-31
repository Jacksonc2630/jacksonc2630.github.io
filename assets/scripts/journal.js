// Keep the system pointer and let a short trail dissolve behind it.
const motion = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
let lastX = -100
let lastY = -100
document.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType !== 'mouse' || !Element.prototype.animate) return
  const { clientX: x, clientY: y } = event
  if (Math.hypot(x-lastX, y-lastY) < 9) return
  lastX = x
  lastY = y
  const dot = document.createElement('span')
  dot.className = 'trace'
  dot.style.cssText = `left:${x-3}px;top:${y-3}px;width:6px;height:6px`
  document.body.append(dot)
  dot.animate([{opacity: .8}, {opacity: 0, transform: 'scale(.1)'}], 200)
    .onfinish = () => dot.remove()
})
