// node demo.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const lines = readFileSync(new URL('./orders.jsonl',import.meta.url),'utf8').trimEnd().split(/\r?\n/)
const seen = new Set()
const kept = lines.map(line=>JSON.parse(line)).filter(row=>{
  const id = row.order?.id
  if (id === undefined) return true
  if (seen.has(id)) return false
  seen.add(id)
  return true
})
assert.deepEqual(kept.map(x=>x.seq), [1,2,4,5])
console.log('保留的记录', kept)

// S、T、. 可走，# 为墙。每步只能沿上下左右走一格。
function shortest(grid) {
  const queue = [[0,0,0]]
  const visited = new Set(['0,0'])
  for (let i=0; i<queue.length; i++) {
    const [r,c,d] = queue[i]
    if (grid[r][c] === 'T') return d
    for (const [y,x] of [[r-1,c],[r+1,c],[r,c-1],[r,c+1]]) {
      const cell = grid[y]?.[x]
      const key = y+','+x
      if (!cell || cell === '#' || visited.has(key)) continue
      visited.add(key)
      queue.push([y,x,d+1])
    }
  }
  return -1
}
const grid = ['S.#.T','..#..','.....']
assert.equal(shortest(grid),8)
assert.equal(shortest(['S...T','..#..','.....']),4)
assert.equal(shortest(['S.#.T','..#..','..#..']),-1)
console.log('迷宫最短步数',shortest(grid))
