import {test} from 'node:test'
import assert from 'node:assert/strict'
import {edges,evidence,advance,review} from './case.js'
test('all branches lead to manual review',()=>{
 const seen=new Set([0])
 for(const [a,b] of edges){
  assert.ok(seen.has(a)&&a<b)
  seen.add(b)
 }
 assert.equal(seen.size,evidence.length)
 assert.deepEqual(edges.filter(e=>e[1]===5).map(e=>e[0]),[2,3,4])
 assert.equal(evidence.at(-1)[0],'Human review')
})
test('draft cites each observation',()=>{
 assert.deepEqual(evidence[6][2].match(/\[\d+\]/g),['[03]','[04]','[05]'])
})
test('automatic steps stop at human review',()=>assert.equal(advance(advance(6)),7))
test('notes cannot submit or clear a case',()=>{
 assert.throws(()=>review('  '))
 assert.deepEqual(review(' Who controls the wallet? '),{status:'Pending clarification',question:'Who controls the wallet?'})
})
