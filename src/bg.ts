import * as THREE from 'three'

try {
  // create canvas and attach to body
  const canvas = document.createElement('canvas')
  canvas.id = 'bg-canvas'
  canvas.style.position = 'fixed'
  canvas.style.left = '0'
  canvas.style.top = '0'
  canvas.style.width = '100%'
  canvas.style.height = '100%'
  canvas.style.zIndex = '-1'
  canvas.style.pointerEvents = 'none'
  document.body.appendChild(canvas)

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 80

  // create particle field
  const count = 900
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    positions[i3 + 0] = (Math.random() - 0.5) * 200
    positions[i3 + 1] = (Math.random() - 0.5) * 120
    positions[i3 + 2] = (Math.random() - 0.5) * 200
    const t = Math.random() * 0.6 + 0.4
    colors[i3 + 0] = 0.42 * t + 0.2 // bluish
    colors[i3 + 1] = 0.45 * t
    colors[i3 + 2] = 0.9 * t
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const material = new THREE.PointsMaterial({
    size: 2.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  })

  const points = new THREE.Points(geometry, material)
  scene.add(points)

  // subtle motion: rotate group
  const group = new THREE.Group()
  group.add(points)
  scene.add(group)

  let then = 0
  function animate(t: number) {
    const time = t * 0.001
    const dt = Math.min(0.06, (time - then))
    then = time

    // slow rotation
    group.rotation.y += dt * 0.05
    group.rotation.x = Math.sin(time * 0.2) * 0.05

    // small pulsate
    const s = 1 + Math.sin(time * 0.8) * 0.03
    group.scale.set(s, s, s)

    renderer.render(scene, camera)
    requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)

  function onResize() {
    const w = window.innerWidth
    const h = window.innerHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }
  window.addEventListener('resize', onResize)

  // make canvas adapt to dark/light by adjusting material color slightly based on body background
  function applyTheme() {
    const isLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    if (isLight) {
      material.color.setRGB(0.15, 0.2, 0.6)
      material.opacity = 0.9
    } else {
      material.color.setRGB(0.5, 0.55, 1)
      material.opacity = 0.9
    }
  }
  applyTheme()
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme)
  }
} catch (err) {
  // If WebGL isn't available or initialization fails, silently remove canvas and continue.
  // This prevents the whole page from breaking on devices without WebGL.
  console.warn('3D background init failed:', err)
  const el = document.getElementById('bg-canvas')
  if (el && el.parentNode) el.parentNode.removeChild(el)
}
