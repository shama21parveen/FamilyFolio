import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Sikkon ke 3D stacks. Mouse se ghumte hain.
export default function Coins3D() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 6, 12)
    camera.lookAt(0, 1.2, 0)
    scene.add(new THREE.AmbientLight(0xffffff, 1.3))
    const sun = new THREE.DirectionalLight(0xffffff, 2.4)
    sun.position.set(4, 8, 6)
    scene.add(sun)

    const group = new THREE.Group()
    scene.add(group)
    const geo = new THREE.CylinderGeometry(0.9, 0.9, 0.22, 48)
    const rimGeo = new THREE.TorusGeometry(0.66, 0.045, 8, 48)
    const stacks = [
      { x: -2.4, z: 0.6, n: 6, color: 0xc9a45c },
      { x: 0, z: -0.6, n: 12, color: 0xc9a45c },
      { x: 2.4, z: 0.4, n: 9, color: 0xd8dde0 },
      { x: 0.6, z: 2.1, n: 3, color: 0x9a7440 },
    ]
    const coins = []
    stacks.forEach((s, si) => {
      const mat = new THREE.MeshStandardMaterial({ color: s.color, metalness: 0.55, roughness: 0.35 })
      for (let i = 0; i < s.n; i++) {
        const coin = new THREE.Group()
        coin.add(new THREE.Mesh(geo, mat))
        const rim = new THREE.Mesh(rimGeo, mat)
        rim.rotation.x = Math.PI / 2
        rim.position.y = 0.12
        coin.add(rim)
        coin.position.set(s.x + Math.sin(i * 2.3) * 0.06, i * 0.27, s.z)
        coin.userData = { y: i * 0.27, delay: si * 0.2 + i * 0.09 }
        group.add(coin)
        coins.push(coin)
      }
    })
    group.position.y = -0.6

    const resize = () => {
      const { clientWidth: w, clientHeight: hh } = el
      renderer.setSize(w, hh)
      camera.aspect = w / hh
      camera.position.z = w < 500 ? 15 : 12
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let mx = 0
    const move = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 1.2 }
    window.addEventListener('pointermove', move)

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t0 = performance.now()
    let frame
    const tick = () => {
      const t = (performance.now() - t0) / 1000
      coins.forEach((c) => {
        const p = still ? 1 : Math.min(Math.max((t - c.userData.delay) / 0.6, 0), 1)
        c.visible = p > 0
        c.position.y = c.userData.y + Math.pow(1 - p, 3) * 6
      })
      group.rotation.y += (mx - group.rotation.y) * 0.05
      renderer.render(scene, camera)
      frame = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('pointermove', move)
      geo.dispose(); rimGeo.dispose(); renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])
  return <div ref={ref} className="h-full w-full" role="img" aria-label="3D stacks of coins showing family savings" />
}
