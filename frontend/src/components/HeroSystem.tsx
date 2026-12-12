import { useEffect, useRef } from 'react'

type Three = typeof import('three')

/** Yörüngelerdeki hizmet düğümleri: çekirdekten her birine veri paketi akar */
const NODES = [
  { label: 'Web', ring: 0, angle: 0.3 },
  { label: 'ERP', ring: 0, angle: 3.4 },
  { label: 'BT Destek', ring: 1, angle: 1.4 },
  { label: 'Kamera', ring: 1, angle: 4.6 },
  { label: 'Network', ring: 2, angle: 2.4 },
  { label: 'Güvenlik', ring: 2, angle: 5.5 },
]
const RINGS = [
  { r: 2.2, tilt: [1.25, 0, 0.25], speed: 0.32 },
  { r: 2.95, tilt: [1.45, 0.55, -0.35], speed: -0.22 },
  { r: 3.7, tilt: [1.0, -0.6, 0.5], speed: 0.15 },
] as const

/**
 * Ana sayfa hero'sundaki etkileşimli 3D "sistem".
 * three.js ilk boyamayı geciktirmesin diye sonradan yüklenir; fare ve kaydırmayla döner,
 * ekran dışındayken durur, hareket azaltma tercihinde tek kare çizer.
 */
export default function HeroSystem() {
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let disposed = false
    let stop = () => {}
    Promise.all([import('three'), document.fonts?.load('600 40px Poppins').catch(() => null)]).then(([THREE]) => {
      if (!disposed && wrap.current) stop = start(THREE, wrap.current)
    })
    return () => {
      disposed = true
      stop()
    }
  }, [])
  return <div ref={wrap} className="hero-3d" aria-hidden="true" />
}

function labelTexture(THREE: Three, text: string) {
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')!
  ctx.font = '600 40px Poppins, system-ui, sans-serif'
  const w = Math.ceil(ctx.measureText(text).width) + 56
  c.width = w
  c.height = 72
  ctx.font = '600 40px Poppins, system-ui, sans-serif'
  ctx.fillStyle = 'rgba(11,18,32,0.82)'
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(2, 2, w - 4, 68, 34)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#ffffff'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 28, 38)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return { tex, aspect: w / 72 }
}

function glowTexture(THREE: Three, inner: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, inner)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

function start(THREE: Three, el: HTMLDivElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
  camera.position.set(0, 0.4, 12.6)
  const root = new THREE.Group()
  scene.add(root)

  scene.add(new THREE.AmbientLight(0x8fa3d9, 0.7))
  const key = new THREE.DirectionalLight(0xbfdbfe, 1.6)
  key.position.set(4, 6, 6)
  scene.add(key)
  const coreLight = new THREE.PointLight(0xf28c1c, 40, 14, 1.6)
  root.add(coreLight)

  // ── Çekirdek: dolu yüzlü kristal + dış tel kafes + ışıma
  const core = new THREE.Group()
  root.add(core)
  const coreSolid = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.72, 0),
    new THREE.MeshStandardMaterial({ color: 0xf28c1c, emissive: 0xb45309, emissiveIntensity: 0.7, metalness: 0.35, roughness: 0.3, flatShading: true }),
  )
  core.add(coreSolid)
  const coreWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.12, 1)),
    new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.5 }),
  )
  core.add(coreWire)
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(THREE, 'rgba(242,140,28,0.55)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
  glow.scale.setScalar(4.2)
  core.add(glow)

  // ── Yörüngeler ve düğümler
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.28 })
  const pivots = RINGS.map((def) => {
    const tilt = new THREE.Group()
    tilt.rotation.set(def.tilt[0], def.tilt[1], def.tilt[2])
    root.add(tilt)
    tilt.add(new THREE.Mesh(new THREE.TorusGeometry(def.r, 0.01, 6, 200), ringMat))
    // Halka üzerinde noktalı iz
    const pts: number[] = []
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2
      pts.push(Math.cos(a) * def.r, Math.sin(a) * def.r, 0)
    }
    const dotsGeo = new THREE.BufferGeometry()
    dotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    tilt.add(new THREE.Points(dotsGeo, new THREE.PointsMaterial({ color: 0xbfdbfe, size: 0.045, transparent: true, opacity: 0.7 })))
    const pivot = new THREE.Group()
    tilt.add(pivot)
    return pivot
  })

  const nodeGeo = new THREE.BoxGeometry(0.5, 0.34, 0.1)
  const nodeEdges = new THREE.EdgesGeometry(nodeGeo)
  const nodeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35, emissive: 0x1d4ed8, emissiveIntensity: 0.25 })
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x60a5fa })
  const linkMat = new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.35 })
  const packetMat = new THREE.SpriteMaterial({ map: glowTexture(THREE, 'rgba(255,196,120,1)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })

  const nodes = NODES.map((n, i) => {
    const r = RINGS[n.ring].r
    const holder = new THREE.Group()
    holder.position.set(Math.cos(n.angle) * r, Math.sin(n.angle) * r, 0)
    pivots[n.ring].add(holder)
    const box = new THREE.Mesh(nodeGeo, nodeMat)
    box.add(new THREE.LineSegments(nodeEdges, edgeMat))
    // Ekran gibi görünen küçük ışık şeridi
    const led = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.04), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x34d399 : 0xf2a33a }))
    led.position.set(0, -0.06, 0.051)
    box.add(led)
    holder.add(box)
    const { tex, aspect } = labelTexture(THREE, n.label)
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }))
    label.scale.set(0.36 * aspect, 0.36, 1)
    label.position.set(0, 0.42, 0)
    label.renderOrder = 10
    holder.add(label)

    const linkGeo = new THREE.BufferGeometry()
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3))
    const link = new THREE.Line(linkGeo, linkMat)
    root.add(link)
    const packet = new THREE.Sprite(packetMat)
    packet.scale.setScalar(0.32)
    root.add(packet)
    return { holder, box, link, packet, offset: i / NODES.length }
  })

  // ── Arka plan parçacıkları
  const starPos: number[] = []
  for (let i = 0; i < 520; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(5 + Math.random() * 5)
    starPos.push(v.x, v.y, v.z)
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.035, transparent: true, opacity: 0.65 }))
  scene.add(stars)

  // ── Etkileşim: fare eğer, kaydırma döndürür
  let targetX = 0
  let targetY = 0
  const onPointer = (e: PointerEvent) => {
    targetX = (e.clientY / window.innerHeight - 0.5) * 0.6
    targetY = (e.clientX / window.innerWidth - 0.5) * 1.1
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  const tmp = new THREE.Vector3()
  let t = 0
  const update = (dt: number) => {
    t += dt
    pivots.forEach((p, i) => (p.rotation.z += RINGS[i].speed * dt))
    core.rotation.y += dt * 0.5
    core.rotation.x += dt * 0.2
    coreWire.rotation.y -= dt * 0.35
    const pulse = 1 + Math.sin(t * 2.2) * 0.04
    coreSolid.scale.setScalar(pulse)
    glow.material.opacity = 0.75 + Math.sin(t * 2.2) * 0.2

    const scrollRot = window.scrollY * 0.0035
    root.rotation.x += (targetX + 0.12 - root.rotation.x) * Math.min(dt * 3, 1)
    const wantY = targetY + t * 0.12 + scrollRot
    root.rotation.y += (wantY - root.rotation.y) * Math.min(dt * 3, 1)
    stars.rotation.y = t * 0.02 + scrollRot * 0.3

    root.updateMatrixWorld(true)
    for (const n of nodes) {
      n.box.rotation.y += dt * 0.8
      n.holder.getWorldPosition(tmp)
      root.worldToLocal(tmp)
      const attr = n.link.geometry.getAttribute('position') as InstanceType<Three['BufferAttribute']>
      attr.setXYZ(1, tmp.x, tmp.y, tmp.z)
      attr.needsUpdate = true
      const k = (t * 0.45 + n.offset) % 1
      n.packet.position.copy(tmp).multiplyScalar(k)
      n.packet.material.opacity = Math.sin(k * Math.PI)
    }
  }

  const resize = () => {
    const w = el.clientWidth
    const h = el.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.z = w < 520 ? 11.2 : 12.6
    camera.updateProjectionMatrix()
    if (reduce) renderer.render(scene, camera)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  let raf = 0
  let visible = true
  let last = performance.now()
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop)
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    if (!visible || document.hidden) return
    update(dt)
    renderer.render(scene, camera)
  }
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(el)

  if (reduce) {
    update(0)
    renderer.render(scene, camera)
  } else {
    raf = requestAnimationFrame(loop)
  }
  el.classList.add('is-ready')

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onPointer)
    ro.disconnect()
    io.disconnect()
    scene.traverse((o) => {
      const m = o as InstanceType<Three['Mesh']>
      m.geometry?.dispose()
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
      mats.forEach((mat) => {
        ;(mat as InstanceType<Three['MeshBasicMaterial']>).map?.dispose()
        mat.dispose()
      })
    })
    renderer.dispose()
    renderer.domElement.remove()
  }
}
