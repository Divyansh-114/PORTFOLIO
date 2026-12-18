import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'
import { localAsset } from '../lib/links'

const TAU = Math.PI * 2
const tilts = [-0.61, 0.59, -0.11]
const sparks = Array.from({ length: 35 }, (_, index) => ({
  x: 25 + ((index * 79.21) % 474),
  y: 21 + ((index * 53.73) % 379),
  radius: index % 7 === 0 ? 1.65 : 0.78,
}))

export default function OrbitalVisual() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const node = canvas.current
    const ctx = node?.getContext('2d')
    const orbital = node?.parentElement
    if (!node || !ctx || !orbital) return
    let inView = false

    function paint() {
      if (!ctx || !node) return
      ctx.setTransform(node.width / 530, 0, 0, node.height / 440, 0, 0)
      ctx.clearRect(0, 0, 530, 440)
      const cx = 266
      const cy = 218
      const lightTheme = document.documentElement.dataset.theme === 'light'
      const blue = lightTheme ? '37,99,235' : '96,165,250'
      const ice = lightTheme ? '29,78,216' : '180,221,255'

      sparks.forEach(({ x, y, radius }, index) => {
        ctx.fillStyle = 'rgba(' + blue + ',' + (0.15 + 0.18 * (1 + Math.sin(index))) + ')'
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, TAU)
        ctx.fill()
      })

      ctx.lineWidth = 0.8
      for (const radius of [98, 126, 153, 185]) {
        ctx.strokeStyle = 'rgba(' + blue + ',0.19)'
        ctx.setLineDash(radius === 153 ? [2, 6] : [])
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, TAU)
        ctx.stroke()
      }
      ctx.setLineDash([])

      const nodeLocations = [[109, 109], [440, 109], [474, 254], [104, 343], [388, 335], [169, 64], [63, 224]]
      for (const [x, y] of nodeLocations) {
        const reach = Math.atan2(y - cy, x - cx)
        ctx.strokeStyle = 'rgba(' + blue + ',0.22)'
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(cx + Math.cos(reach) * 120, cy + Math.sin(reach) * 120)
        ctx.stroke()
        ctx.fillStyle = 'rgba(' + ice + ',0.67)'
        ctx.fillRect(x - 2, y - 2, 4, 4)
      }

      tilts.forEach((tilt, index) => {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(tilt)
        const radius = 197 + index * 9
        const height = 69 + index * 6
        ctx.lineWidth = index === 2 ? 0.8 : 1.1
        ctx.strokeStyle = 'rgba(' + blue + ',' + (index === 2 ? 0.32 : 0.58) + ')'
        ctx.beginPath()
        ctx.ellipse(0, 0, radius, height, 0, 0, TAU)
        ctx.stroke()

        const phase = index * 2.4
        const gradient = ctx.createLinearGradient(-radius, 0, radius, 0)
        gradient.addColorStop(0, 'rgba(' + blue + ',0.12)')
        gradient.addColorStop(0.5, 'rgba(' + ice + ',0.65)')
        gradient.addColorStop(1, 'rgba(' + ice + ',0.98)')
        ctx.strokeStyle = gradient
        ctx.lineWidth = 1.9
        ctx.beginPath()
        ctx.ellipse(0, 0, radius, height, 0, phase - 0.64, phase)
        ctx.stroke()
        ctx.restore()
      })
    }

    const dimensions = new ResizeObserver(([entry]) => {
      const dpr = Math.min(devicePixelRatio, 1.6)
      const width = Math.round(Math.max(entry.contentRect.width, 1) * dpr)
      const height = Math.round(Math.max(entry.contentRect.height, 1) * dpr)
      if (node.width === width && node.height === height) return
      node.width = width
      node.height = height
      if (inView) paint()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      orbital.toggleAttribute('data-orbit-visible', inView)
      if (inView) paint()
    })
    const theme = new MutationObserver(() => { if (inView) paint() })
    dimensions.observe(node)
    visibility.observe(orbital)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      dimensions.disconnect()
      visibility.disconnect()
      theme.disconnect()
    }
  }, [])

  const photo = localAsset(profile.photo)
  return <div className="orbital" onPointerMove={event => {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px')
    event.currentTarget.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px')
  }} onPointerLeave={event => {
    event.currentTarget.style.removeProperty('--spot-x')
    event.currentTarget.style.removeProperty('--spot-y')
  }}>
    <div className="orbital-grid" aria-hidden="true" />
    <canvas ref={canvas} aria-hidden="true" />
    <div className="orbital-signals" aria-hidden="true">
      {[0, 1, 2].map(orbit => <span key={orbit}><span><i /></span></span>)}
    </div>
    <div className="orbital-corners" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="orbital-core">
      <i className="orbital-beam" aria-hidden="true" />
      {photo ? <img src={photo} alt={profile.name} width={180} height={180} /> : <span aria-hidden="true">{profile.monogram}</span>}
    </div>
  </div>
}
