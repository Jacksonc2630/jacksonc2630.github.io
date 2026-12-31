// Project a sampled height field from back to front. Each filled row hides
// the mesh behind it. Only redraw when the visitor requests a new study.
const terrain = document.querySelector('.terrain')
const ctx = terrain.querySelector('canvas').getContext('2d')
ctx.scale(2, 2)
let study = 0

function draw() {
  ctx.clearRect(0, 0, 600, 380)
  const n = 48
  let peak = [0, 0, 0]
  let previous
  for (let i = 0; i <= n; i++) {
    const y = i / n
    const row = []
    for (let j = 0; j <= n; j++) {
      const x = j / n
      const hill = (a, b, width) => Math.exp(-((x-a)**2 + (y-b)**2) / width)
      const height = (156 * hill(.57 + .16*Math.sin(study), .38, .025)
        + 94 * hill(.24, .57 + .16*Math.sin(study), .025)
        + 78 * hill(.76, .7, .022)
        + 12 * Math.sin(16*x + study) * Math.cos(11*y - study))
      const point = [300 + 299*(x-y), 81 + 141*(x+y) - height, height]
      if (height > peak[2]) peak = point
      row.push(point)
    }
    if (previous) {
      ctx.lineWidth = .9
      ctx.strokeStyle = '#252522'
      ctx.fillStyle = '#faf9f4'
      ctx.beginPath()
      for (const [x,y] of previous) ctx.lineTo(x,y)
      for (const [x,y] of row.slice().reverse()) ctx.lineTo(x,y)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.beginPath()
      row.forEach(([x,y], k) => {
        ctx.moveTo(previous[k][0], previous[k][1])
        ctx.lineTo(x,y)
      })
      ctx.stroke()
    }
    previous = row
  }
  ctx.fillStyle = '#ef501e'
  ctx.beginPath()
  ctx.arc(peak[0],peak[1],7,0,Math.PI*2)
  ctx.fill()
  terrain.querySelector('b').textContent = String(++study).padStart(2,'0')
}
terrain.hidden = false
terrain.addEventListener('click', draw)
draw()
