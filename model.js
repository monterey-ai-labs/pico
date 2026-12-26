import * as T from 'three'
import {
  mat,
  joint,
  box,
  plate,
  cyl,
  mesh,
  phone,
  black,
  deep,
  gun,
  rubber,
  pearl,
  light,
  glass,
  orange,
  go,
  bright,
} from './shapes.js'

const snow = mat('Porcelain', 0xf3f1e9, 0.12, 0.295)
const ice = mat('Ceramic', 0xcacbc6, 0.35, 0.31)
const pupil = mat('Aquamarine OLED', 0x64e9eb, 0.05, 0.3, { emissive: 0x2eeada, emissiveIntensity: 1.15 })
const status = mat('Teal', 0x14a79f, 0.24, 0.36)
const led = mat('Peach OLED', 0xff815e, 0.12, 0.3, { emissive: 0xff6859, emissiveIntensity: 0.6 })

function cheeks(p) {
  for (let k = 0; k < 3; k++) box(p, led, 1.1, 3, 0.22, -2.4 + 2.4 * k, 0, 0, 0.1).rotation.z = -0.29
}
function face(p, id, s) {
  const eye = joint(p, id + '_eye', s * 14.75, 32, 5.69)
  const pupilShape = plate(eye, pupil, 10.6, 0.16, 17.4, 5.28, 0, 0, 0, 0.06)
  pupilShape.rotation.x = Math.PI / 2
  cheeks(joint(p, id + '_cheek', s * 23.4, 20, 5.65))
  return eye
}
function bezel(p, r, x, y, z, axis = 'x', side = 1) {
  for (const [m, rad, h, d] of [
    [deep, 1, 2.2, 0],
    [ice, 0.84, 1.7, 1.5],
    [snow, 0.7, 1.35, 2.4],
    [gun, 0.29, 1, 3],
    [black, 0.17, 0.75, 3.3],
  ]) {
    cyl(
      p,
      m,
      r * rad,
      h,
      x + (axis === 'x' ? side * d : 0),
      y,
      z + (axis === 'z' ? side * d : 0),
      axis,
      rad < 0.22 ? 6 : 40,
    )
  }
}
function torso(p) {
  const base = joint(p, 'Phone')
  base.rotation.x = Math.PI / 2
  phone(base, true)
  plate(base, snow, 84.5, 9, 167, 16.5, 0, -2.45, 0, 1.4, 'Porcelain case')
  // Raised perimeter leaving an unbroken clear area over the camera lenses.
  plate(base, deep, 78, 3.2, 98, 14, 0, -7.6, 19, 1.3, 'Rear support')
  plate(base, ice, 72, 19, 113, 11, 0, -16.5, 23.5, 2, 'Power sled')
  plate(base, snow, 69, 7, 109, 10, 0, -27.5, 23.5, 1.65)
  for (let i = -4; i <= 4; i++) box(base, deep, 2, 1.2, 18, i * 4.8, -30.86, 36, 0.56)
  plate(base, black, 25, 0.5, 7, 3, 0, -31.11, -8, 0.22)
  for (let i = -1; i <= 1; i++) cyl(base, i === 1 ? black : go, 1.3, 0.4, i * 5, -31.43, -8)
  for (const s of [-1, 1]) {
    box(p, gun, 5, 58, 14, s * 39, -45, -9, 2.15)
    box(p, ice, 4, 51, 12, s * 40, -43, -9, 1.9)
    box(p, orange, 4.5, 6, 12.5, s * 40, -61, -9, 1.5)
    box(p, deep, 12, 19, 14, s * 42, 38, -10, 4)
  }
  // Central shell ties shoulder and hip joints into the rear support.
  box(p, gun, 76, 16, 22, 0, -80, -10, 5)
  box(p, snow, 85, 15, 29, 0, -84, -8, 5.75)
  box(p, black, 35, 5, 4, 0, -83.9, 5, 1.9)
  for (let i = 0; i < 3; i++) box(p, i === 2 ? ice : status, 6.5, 2, 1, i * 8.9 - 8.9, -83.9, 7, 0.46)
  // Edge of the OLED. All expression graphics are on its surface.
  box(p, ice, 22, 0.65, 0.14, 0, -74.8, 5.55, 0.064)
  const smile = new T.CatmullRomCurve3([
    new T.Vector3(-4.2, 20, 5.59),
    new T.Vector3(0, 18.6, 5.59),
    new T.Vector3(4.2, 20, 5.59),
  ])
  mesh(p, new T.TubeGeometry(smile, 22, 0.68, 12, false), pupil, 0, 0, 0, 'Smile')
  for (let i = 0; i < 5; i++) box(p, i === 4 ? gun : status, 2, 3.5, 0.16, 3 * i - 6, -58, 5.55, 0.06)
}
function arm(p, id, s) {
  const shoulder = joint(p, id + '_shoulderPitch', 54 * s, 38, -8)
  const roll = joint(shoulder, id + '_shoulderRoll')
  const elbow = joint(roll, id + '_elbow', 0, -47, 0)
  box(shoulder, black, 21, 20, 20, 0, 0, 0, 8)
  cyl(shoulder, gun, 11.5, 15.25, 0, 0, 0, 'x')
  bezel(shoulder, 10.6, 8.1 * s, 0, 0, 'x', s)
  box(roll, gun, 13.5, 29, 13.5, 0, -17, 0, 6.1)
  box(roll, snow, 21, 33, 20, 0, -19, 0, 9.5)
  box(roll, deep, 14, 18, 14, 0, -35, 0, 5.25)
  box(roll, orange, 15.8, 4, 15.8, 0, -36, 0, 1.9)
  box(roll, deep, 17.2, 16.7, 17, 0, -47, 0, 7.3)
  bezel(roll, 8.6, 8.5 * s, -47, 0, 'x', s)
  box(elbow, gun, 13, 25, 14, 0, -12, 0, 5.7)
  box(elbow, snow, 20, 29, 21, 0, -21, 0, 9.75)
  box(elbow, black, 15, 8, 15, 0, -36, 0, 3.8)
  box(elbow, ice, 15.5, 3, 16, 0, -38, 0, 1.46)
  const hand = joint(elbow, id + '_hand', 0, -45, 0)
  box(hand, deep, 17.5, 19, 18, 0, -2, 0, 8.5)
  box(hand, snow, 17, 19, 17, s * 1, -1.4, -1, 8.4)
  box(hand, gun, 9, 14, 10, -6 * s, -0.7, 7, 4.4).rotation.x = -0.52
  for (let i = 0; i < 3; i++) box(hand, deep, 10, 11, 5, -1 * s, -9.7, -6 + 5.4 * i, 2.48)
  return { shoulder, roll, elbow, hand }
}
function leg(p, id, s) {
  const hipRoll = joint(p, id + '_hipRoll', s * 23, -102, -8)
  const hip = joint(hipRoll, id + '_hipPitch')
  const knee = joint(hip, id + '_knee', 0, -45, 0)
  const ankle = joint(knee, id + '_anklePitch', 0, -45, 0)
  const foot = joint(ankle, id + '_ankleRoll')
  // Upright roll drives sit behind the pitch links.
  box(hipRoll, gun, 24, 32, 23, 0, 4, -14, 4.4)
  bezel(hipRoll, 10, 0, 0, -25.9, 'z', -1)
  box(hipRoll, black, 29, 22, 25, 0, -2, 0, 8.7)
  bezel(hipRoll, 12, 14.75 * s, 0, 0, 'x', s)
  box(hip, gun, 20, 33, 20, 0, -20, 0, 6)
  box(hip, snow, 29, 28, 29, 0, -22.5, 0, 10)
  box(hip, black, 25, 13, 23, 0, -36, 0, 4.8)
  box(hip, deep, 28, 23.2, 26, 0, -45, 0, 9)
  bezel(hip, 12, 14.6 * s, -45, 0, 'x', s)
  box(knee, gun, 20, 32, 20, 0, -19, 0, 6)
  box(knee, snow, 29, 28, 30, 0, -22.5, 1, 10)
  box(knee, deep, 25, 13, 24, 0, -36, 0, 4.8)
  box(knee, orange, 25.5, 3.7, 24.5, 0, -35, 0, 1.75)
  box(ankle, black, 29, 22, 27, 0, -2, 0, 9)
  bezel(ankle, 11.5, 14.75 * s, 0, 0, 'x', s)
  box(foot, gun, 21, 25, 25, 0, -4, -13, 4.1)
  bezel(foot, 9, 0, -2, -26, 'z', -1)
  box(foot, ice, 32, 11, 40, 0, -14, 0, 5.4)
  plate(foot, rubber, 42, 3.5, 76, 15, 0, -23.25, 6, 1.1, 'Outsole')
  plate(foot, gun, 41.9, 2.3, 76, 15, 0, -21.1, 6, 0.8)
  plate(foot, snow, 42, 5.9, 75.5, 15, 0, -18.95, 6, 2.2)
  box(foot, snow, 37, 12, 41, 0, -14.8, 20, 5.8)
  box(foot, deep, 14, 2.2, 2.4, 0, -14.8, 40, 1)
  box(foot, bright, 8, 1.1, 1.5, 0, -14.8, 41, 0.5)
  return { hipRoll, hip, knee, ankle, foot }
}
export function build() {
  const root = new T.Group()
  root.name = 'Pico'
  root.scale.setScalar(0.001)
  torso(root)
  const sides = []
  for (const s of [-1, 1]) {
    const id = s < 0 ? 'L' : 'R'
    sides.push({ s, id, eye: face(root, id, s), ...arm(root, id, s), ...leg(root, id, s) })
  }
  return { root, sides }
}
