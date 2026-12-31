// Node 22+. This parser targets the two included SVG worksheets only.
// The center of each square is offset by 10 units on a 20-unit grid.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

function solve(name, size) {
  const svg = readFileSync(new URL(name + '.svg', import.meta.url), 'utf8')
  const walls = new Set()
  for (const [,x,y,u,v] of svg.matchAll(/<line x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="(\d+)"/g)) {
    walls.add((Number(x)+Number(u))/2 + ',' + (Number(y)+Number(v))/2)
  }
  assert(walls.size > size)
  const markers = [...svg.matchAll(/<circle data-marker="(entrance|exit)" cx="(\d+)" cy="(\d+)"/g)]
  const {entrance,exit} = Object.fromEntries(markers.map(([,key,x,y])=>[key,[+x,+y]]))
  const seen = new Set([entrance.join(',')])
  const queue = [[...entrance, '']]
  // Breadth-first search visits each square first via a shortest route.
  for (const [x,y,path] of queue) {
    if (x === exit[0] && y === exit[1]) return path
    for (const [dx,dy,direction] of [[20,0,'R'],[0,20,'D'],[-20,0,'L'],[0,-20,'U']]) {
      const nx = x+dx, ny = y+dy, key = nx+','+ny
      if (Math.min(nx,ny)<0 || Math.max(nx,ny)>=20*size || seen.has(key)) continue
      if (walls.has((x+dx/2)+','+(y+dy/2))) continue
      seen.add(key)
      queue.push([nx,ny,path+direction])
    }
  }
  throw new Error('No path to exit')
}

for (const [name,size,moves] of [['preschool',6,12],['kids',7,13]]) {
  const path = solve(name,size)
  assert.equal(path.length,moves)
  console.log(name, moves, path)
}
