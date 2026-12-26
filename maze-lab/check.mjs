import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const lines = name => readFileSync(new URL(name, import.meta.url), 'utf8')
  .replace(/\r?\n$/, '').split(/\r?\n/)
const route = lines('route.jsonl').map(s => JSON.parse(s))
assert.equal(route.length, 55)
assert.deepEqual(route[0], {step: 0, x: 0, y: 0})
assert.deepEqual(route.at(-1), {step: 54, x: 14, y: 16})
const visited = new Set()
for (const [i, {step, x, y}] of route.entries()) {
  assert.equal(step, i)
  assert.ok(Number.isInteger(x) && x >= 0 && x < 15)
  assert.ok(Number.isInteger(y) && y >= 0 && y < 17)
  if (i) {
    const prev = route[i - 1]
    assert.equal(Math.abs(x - prev.x) + Math.abs(y - prev.y), 1)
  }
  visited.add(x + ',' + y)
}
assert.equal(visited.size, route.length)
const errors = []
const broken = lines('broken.jsonl')
assert.equal(broken.length, 10)
for (const [i, line] of broken.entries()) {
  let value
  try { value = JSON.parse(line) } catch { errors.push(i + 1); continue }
  assert.deepEqual(value, route[i])
}
assert.deepEqual(errors, [3, 6, 9])
console.log('54 moves, 55 cells. Invalid lines:', errors)
