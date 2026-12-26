// Materials and small building blocks, and the phone itself. Sizes are in millimetres.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const pi = Math.PI
const deg = pi / 180
const materials = {}
function mat(name, color, metalness = 0.5, roughness = 0.33, extra = {}) {
  const m = new T.MeshStandardMaterial({ name, color, metalness, roughness, ...extra })
  materials[name] = m
  return m
}
const pearl = mat('Vapor titanium', 0xc4c3be, 0.67, 0.29)
const light = mat('Palladium', 0xecece7, 0.6, 0.26)
const gun = mat('Brushed tungsten', 0x494b50, 0.8, 0.28)
const deep = mat('Graphite', 0x25292d, 0.48, 0.32)
const black = mat('Carbon', 0x14171a, 0.24, 0.38)
const glass = mat('Black sapphire', 0x06090e, 0.2, 0.11)
const dark = mat('Night optical coating', 0x171e3b, 0.57, 0.13)
const rubber = mat('Elastomer', 0x17191a, 0.07, 0.78)
const orange = mat('Signal orange', 0xf35312, 0.17, 0.31)
const bright = mat('Status', 0xcce2ec, 0.1, 0.31, { emissive: 0xcaeeff, emissiveIntensity: 1.6 })
const go = mat('Navigation', 0x39efac, 0.1, 0.25, { emissive: 0x3af996, emissiveIntensity: 1.8 })
const cache = new Map()
function geom(key, create) {
  const k = key.join('|')
  if (!cache.has(k)) cache.set(k, create())
  return cache.get(k)
}
function child(parent, obj, name, x = 0, y = 0, z = 0) {
  obj.name = name
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
const joint = (p, n, x, y, z) => child(p, new T.Group(), n, x, y, z)
function mesh(p, g, m, x, y, z, n = m.name) {
  const obj = child(p, new T.Mesh(g, m), n, x, y, z)
  obj.castShadow = true
  obj.receiveShadow = true
  return obj
}
function box(p, m, w, h, d, x, y, z, r = 0, n) {
  return mesh(
    p,
    geom(['b', w, h, d, r], () => (r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d))),
    m,
    x,
    y,
    z,
    n,
  )
}
function rounded(w, h, r) {
  const s = new T.Shape(),
    l = -w / 2,
    b = -h / 2
  s.moveTo(l + r, b)
  s.lineTo(-l - r, b)
  s.absarc(-l - r, b + r, r, -pi / 2, 0)
  s.lineTo(-l, -b - r)
  s.absarc(-l - r, -b - r, r, 0, pi / 2)
  s.lineTo(l + r, -b)
  s.absarc(l + r, -b - r, r, pi / 2, pi)
  s.lineTo(l, b + r)
  s.absarc(l + r, b + r, r, pi, pi * 1.5)
  s.closePath()
  return s
}
// All round plates are centered in the XZ plane. The radius and thickness
// are the final dimensions following the tiny machined edge bevel.
function plate(p, m, w, h, d, r, x, y, z, bev = 0.25, n) {
  const g = geom(['p', w, h, d, r, bev], () => {
    const a = new T.ExtrudeGeometry(rounded(w - 2 * bev, d - 2 * bev, r - bev), {
      depth: h - 2 * bev,
      bevelSegments: 3,
      bevelThickness: bev,
      bevelSize: bev,
      curveSegments: 8,
    })
    return a.translate(0, 0, -(h - 2 * bev) / 2).rotateX(-pi / 2)
  })
  return mesh(p, g, m, x, y, z, n)
}
function cyl(p, m, r, h, x, y, z, axis = 'y', segments = 40, r2 = r, n) {
  const g = geom(['c', r, r2, h, segments, axis], () => {
    const c = new T.CylinderGeometry(r, r2, h, segments)
    return axis === 'z' ? c.rotateX(pi / 2) : axis === 'x' ? c.rotateZ(-pi / 2) : c
  })
  return mesh(p, g, m, x, y, z, n)
}
function screen() {
  const c = document.createElement('canvas')
  c.width = 954
  c.height = 2048
  const ctx = c.getContext('2d')
  ctx.scale(c.width / 430, c.height / 926)
  const bg = ctx.createLinearGradient(0, 0, 250, 926)
  bg.addColorStop(0, '#081227')
  bg.addColorStop(0.46, '#122e69')
  bg.addColorStop(1, '#030818')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 430, 926)
  for (const [x, y, r, h, rot, colors] of [
    [430, 485, 506, 197, -0.85, ['#253c91', '#5588ea', '#aecbff', '#000c39', '#0d1648']],
    [73, 668, 531, 158, -0.87, ['#070e26', '#081962', '#5282fc', '#122267', '#091346']],
    [397, 871, 519, 256, -1.03, ['#020523', '#274cce', '#c5eafa', '#153bbb', '#030622']],
    [441, 935, 418, 170, -0.92, ['#2059d7', '#416dff', '#2a38a9', '#08172a', '#060e24']],
  ]) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.scale(r, h)
    const grad = ctx.createRadialGradient(0.02, 0.37, 0.06, 0.02, 0.07, 1.08)
    colors.forEach((col, i) => grad.addColorStop([0, 0.59, 0.833, 0.85, 1][i], col))
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(0, 0, 1, 0, 2 * pi)
    ctx.fill()
    ctx.restore()
  }
  ctx.fillStyle = '#f3f6ff'
  ctx.textAlign = 'center'
  ctx.font = '500 20px -apple-system,Arial'
  ctx.fillText('Thursday, June 18', 215, 101)
  ctx.font = '600 99px -apple-system,Arial'
  ctx.letterSpacing = '-4px'
  ctx.fillText('9:41', 215, 191)
  ctx.fillStyle = '#d9e7ff'
  ctx.font = '600 15px Arial'
  ctx.textAlign = 'left'
  ctx.letterSpacing = '0px'
  ctx.fillText('5G', 340, 31)
  for (let i = 0; i < 4; i++) ctx.fillRect(312 + i * 5, 31 - (i + 1) * 3, 3.5, (i + 1) * 3)
  ctx.fillRect(369, 20, 23, 11)
  ctx.fillRect(393, 23, 2, 5)
  ctx.fillStyle = '#f7f8fc'
  ctx.beginPath()
  ctx.roundRect(141, 907, 148, 5, 3)
  ctx.fill()
  for (const x of [60, 370]) {
    ctx.fillStyle = '#141827aa'
    ctx.beginPath()
    ctx.arc(x, 843, 25, 0, pi * 2)
    ctx.fill()
  }
  ctx.fillStyle = '#fdfaff'
  ctx.fillRect(57, 839, 6, 13)
  ctx.fillRect(54, 834, 12, 5)
  ctx.beginPath()
  ctx.roundRect(358, 836, 24, 15, 3)
  ctx.fill()
  ctx.fillRect(365, 833, 10, 4)
  ctx.fillStyle = '#37394c'
  ctx.beginPath()
  ctx.arc(370, 843, 5, 0, pi * 2)
  ctx.fill()
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}
function phone(p, face = false) {
  plate(p, gun, 81, 11.5, 164, 15, 0, -0.45, 0, 0.82, 'Bumper')
  plate(p, deep, 79.9, 10.9, 162.9, 14.4, 0, -0.09, 0, 0.8)
  plate(p, pearl, 76.73, 8.25, 159.86, 13.5, 0, 0, 0, 0.73, 'Titanium chassis')
  plate(p, glass, 76.15, 1.1, 159.48, 13.25, 0, 4.84, 0, 0.42, 'Glass')
  const g = new T.ShapeGeometry(rounded(72.45, 155.72, 11.35), 12)
  const uv = g.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 72.45 + 0.5, uv.getY(i) / 155.72 + 0.5)
  const tex = face ? null : screen()
  const panel = face
    ? mat('OLED', 0x071121, 0.03, 0.24, { emissive: 0x081322, emissiveIntensity: 0.23 })
    : mat('OLED', 0x969696, 0.05, 0.23, {
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.48,
        envMapIntensity: 0.21,
      })
  mesh(p, g.rotateX(-pi / 2), panel, 0, 5.412, 0, 'Display')
  plate(p, glass, 21.4, 0.14, 6.1, 3, 0, 5.5, -73, 0.04, 'Island')
  cyl(p, dark, 1.45, 0.06, 7.55, 5.59, -73)
  box(p, black, 15, 0.35, 0.45, 0, 5.26, -79, 0.17)
  for (const x of [-1, 1]) {
    for (const z of [-56, 56]) box(p, black, 0.38, 8, 1.52, x * 40.43, 0.04, z, 0.15)
    for (let j = 0; j < 6; j++) cyl(p, black, 0.74, 0.6, x * (10.4 + j * 2.35), -0.56, 81.92, 'z', 16)
  }
  box(p, black, 12, 4, 0.6, 0, -0.55, 82, 1.8)
  box(p, pearl, 8, 0.62, 0.8, 0, -0.55, 82, 0.25)
  for (const [s, z, len, m] of [
    [1, -22, 16, pearl],
    [-1, -49, 7, orange],
    [-1, -31, 12, pearl],
    [-1, -15, 12, pearl],
  ]) {
    box(p, black, 0.65, 4.1, len + 1, s * 40.56, 0.3, z, 1)
    box(p, m, 0.94, 3, len, s * 40.9, 0.3, z, 0.8)
  }
  plate(p, deep, 37, 2, 39, 10, 18.4, -6.6, -57, 0.8, 'Camera platform')
  for (const [x, z] of [
    [26, -66],
    [26, -48],
    [10, -57],
  ]) {
    cyl(p, pearl, 8.1, 2.4, x, -9, z)
    cyl(p, gun, 7.7, 1.1, x, -10.3, z)
    cyl(p, glass, 7.25, 0.56, x, -11, z)
    cyl(p, dark, 4.8, 0.36, x, -11.39, z)
    cyl(p, glass, 3.6, 0.14, x, -11.61, z)
    cyl(p, dark, 2.4, 0.07, x, -11.76, z)
  }
  cyl(p, light, 2.6, 1, 10, -8.8, -70)
  cyl(p, glass, 2.8, 1, 10, -8.8, -44)
}
export {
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
}
