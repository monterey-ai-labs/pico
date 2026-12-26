import { build } from './model.js'
import { launch, clamp, mix } from './studio.js'

const { sin, cos, PI, atan2, acos } = Math
function make({ shadow, shadowOnFoot }) {
  const { root, sides } = build()
  let focusX = 0,
    focusY = 0,
    gazeX = 0,
    gazeY = 0
  const canvas = document.querySelector('canvas')
  canvas.addEventListener('pointermove', (e) => {
    focusX = 6 * (e.clientX / innerWidth - 0.5)
    focusY = 7 * (0.5 - e.clientY / innerHeight)
  })
  canvas.addEventListener('pointerleave', () => {
    focusX = focusY = 0
  })
  for (const side of sides) side.contact = shadowOnFoot(side.foot, 81, 114, 25)
  function pose(t, { Walk, Wave }, reduce) {
    gazeX = mix(gazeX, focusX, 0.12)
    gazeY = mix(gazeY, focusY, 0.12)
    const phase = t * 1.02
    const theta = phase * PI * 2
    const sway = -Walk * 19 * sin(theta - 0.21)
    const height = 211 + Walk * (1.8 * cos(2 * theta) - 1) + (reduce ? 0 : 1.15 * sin(t * 2.9))
    root.position.set(sway, height, 0)
    shadow.position.x = sway
    shadow.material.opacity = 0.22
    for (const { s, eye, hipRoll, hip, knee, ankle, foot, roll, shoulder, elbow, hand, contact } of sides) {
      const u = (phase + (s > 0 ? 0 : 0.5)) % 1
      const v = clamp((u - 0.58) / 0.42, 0, 1)
      const rise = 12 * sin(PI * v) ** 2 * Walk
      const step = Walk * (u < 0.58 ? 16 - (32 * u) / 0.58 : -16 * cos(PI * v))
      // Move the pelvis over the supporting foot and keep the sole level.
      const down = height - 127 - rise
      const vertical = Math.hypot(down, sway)
      const a = acos(clamp(Math.hypot(vertical, step) / 90, -1, 1))
      hipRoll.rotation.z = atan2(-sway, down)
      hip.rotation.x = -a - atan2(step, vertical)
      knee.rotation.x = 2 * a
      ankle.rotation.x = -hip.rotation.x - knee.rotation.x
      foot.rotation.z = -hipRoll.rotation.z
      const wave = s > 0 ? Wave : 0
      shoulder.rotation.x = mix(0.03 - 0.43 * s * Walk * cos(theta), -0.24, wave)
      roll.rotation.z = s * mix(0.11 + 0.055 * Walk * sin(theta), 2.18 + 0.25 * sin(t * 7.8), wave)
      elbow.rotation.x = mix(-0.35 - 0.15 * Walk * cos(theta), -0.56, wave)
      hand.rotation.z = wave * (0.26 + 0.33 * cos(t * 7.8))
      const blink = reduce ? 1 : 1 - 0.925 * Math.pow(Math.max(0, cos(2 * t - 2)), 172)
      eye.scale.y = blink
      eye.position.x = s * 14.75 + (reduce ? 0 : 1.85 * sin(1.6 * t) + gazeX) + Wave * 3
      eye.position.y = 32 + Wave * 2.2 + (reduce ? 0 : 1.12 * cos(2.3 * t) + gazeY)
      contact()
    }
    return { y: 148 + Wave * 17, scale: 1 + Wave * 0.115 }
  }
  return { root, pose }
}
launch({
  id: 'pico',
  make,
  cameraPosition: [0.52, 0.28, 1],
  center: 148,
  baseHeight: 338,
  fullWidth: 270,
  shadowSpan: [258, 180],
})
