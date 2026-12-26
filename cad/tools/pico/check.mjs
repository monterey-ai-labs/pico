// Run with node tools/pico/check.mjs. Static estimates only.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const { parts } = JSON.parse(readFileSync(new URL('../../src/pico-parts.json', import.meta.url)))
const sum = field => parts.reduce((total, row) => total + row[field], 0)
for (const p of parts) {
  assert.ok(p.qty > 0 && Number.isSafeInteger(p.qty) && Number.isSafeInteger(p.cents) && p.cents > 0 && p.grams > 0)
  assert.ok(p.source ? new URL(p.source).protocol === 'https:' : p.estimate)
  assert.ok(['Case','Legs','Arms'].includes(p.section))
}
const grams = 221 + sum('grams')
const weight = grams*9.80665/1000
const torqueGuide = 0.20*0.76
const kneeOffset = 45*Math.sin(15*Math.PI/180)
const worstArm = ((36+28)/2/1000)*9.80665*0.092
const fullStallLegs = 10*0.61
const fullStallArms = 6*0.58
const assumedLogicW = 4
const batteryWorstA = (9*fullStallLegs+6*fullStallArms+assumedLogicW)/(13.2*0.85)
const usableWh = 0.55*14.8*0.75
assert.equal(sum('cents'),180256)
assert.ok(Math.abs(grams-834.2)<0.01)
assert.ok(worstArm < 0.04)
assert.ok(weight*kneeOffset/1000 < torqueGuide && weight*23/1000 > torqueGuide)
console.log({
  USD: sum('cents')/100, grams, weight, torqueGuide,
  ankleLimitMm: 1000*torqueGuide/weight, unshiftedSingleLegNm: weight*23/1000,
  shiftedSingleLegNm: weight*8/1000, kneeOffset, singleSupportKneeNm: weight*kneeOffset/1000,
  worstArm, fullStallLegs, fullStallArms, batteryWorstA,
  usableWh, minutesAt20W: usableWh*60/20, minutesAt40W: usableWh*60/40
})
