// Essai d'ombres et de lumiere pour The Last Deal. three.js 0.187, MeshLambertMaterial, WebGLRenderer.
// Chaque fonction est independante : prends seulement celles qui t'interessent.
import * as THREE from 'three'

// 1. Soleil chaud, ciel bleu, sol orange. Remplace tes deux lumieres actuelles, ne les ajoute pas.
export function lumieres(scene) {
  const ciel = new THREE.HemisphereLight('#b4cdf0', '#b07848', 1.45)
  const soleil = new THREE.DirectionalLight('#ffe6c4', 3.3)
  soleil.position.set(-4, 7, -2.3)
  scene.add(ciel, soleil, soleil.target)
  return { ciel, soleil }
}

// 2. Lisere clair sur le haut des silhouettes. A appeler une fois par materiau, avant le premier affichage.
export function lisere(material, couleur = '#ffe6bd', force = 2.6) {
  const uL = { value: new THREE.Color(couleur).multiplyScalar(force) }
  material.onBeforeCompile = s => {
    s.uniforms.uL = uL
    s.fragmentShader = 'uniform vec3 uL;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 hautL = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
      float bordL = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 1.2);
      outgoingLight += uL * smoothstep(.35, 1., bordL) * smoothstep(-.4, .6, dot(normal, hautL)) * (.10 + diffuseColor.rgb);
      #include <opaque_fragment>`)
  }
  material.customProgramCacheKey = () => 'lisere'
  material.needsUpdate = true
}

// 3. Une tache floue sous chaque perso, en un seul appel de dessin pour tout le monde.
//    A chaque image : taches.place([{ x, y, z }, ...]) avec la position des pieds.
export function taches(scene, max = 200, opacite = 1) {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  d.addColorStop(0, 'rgba(20,14,12,.72)'); d.addColorStop(.45, 'rgba(20,14,12,.5)'); d.addColorStop(1, 'rgba(20,14,12,0)')
  g.fillStyle = d; g.fillRect(0, 0, 128, 128)
  const forme = new THREE.PlaneGeometry(1.25, 1.0).rotateX(-Math.PI / 2)
  const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, opacity: opacite })
  const mesh = new THREE.InstancedMesh(forme, m, max)
  mesh.frustumCulled = false; mesh.count = 0; scene.add(mesh)
  const M = new THREE.Matrix4()
  return { mesh, place(pieds) {
    mesh.count = Math.min(max, pieds.length)
    for (let i = 0; i < mesh.count; i++) mesh.setMatrixAt(i, M.makeTranslation(pieds[i].x, pieds[i].y + .02, pieds[i].z))
    mesh.instanceMatrix.needsUpdate = true
  } }
}

// 4. Vraie ombre portee, seulement autour du joueur. Met castShadow = true sur le joueur et quelques proches, pas sur les autres.
//    A chaque image : ombre.suis(joueur.position)
export function ombreProche(renderer, soleil, zone = 4, carte = 1024) {
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  soleil.castShadow = true
  const s = soleil.shadow, ecart = soleil.position.clone().sub(soleil.target.position)
  Object.assign(s.camera, { left: -zone, right: zone, top: zone, bottom: -zone, near: .5, far: 20 })
  s.camera.updateProjectionMatrix()
  s.mapSize.set(carte, carte); s.bias = -.0006; s.normalBias = .02; s.intensity = .6
  return { suis(p) { soleil.target.position.copy(p); soleil.position.copy(p).add(ecart); soleil.target.updateMatrixWorld() } }
}
