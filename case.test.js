import {test} from 'node:test'
import assert from 'node:assert/strict'
import {edges,cases,build,advance,review} from './case.js'
const evidence=build(cases[0])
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

test('all cases have matching citations, ledger amounts and manual review',()=>{
 assert.equal(new Set(cases.map(c=>c.id)).size,3)
 for(const c of cases){
  const steps=build(c)
  assert.equal(steps.length,8)
  assert.ok(steps[0][2].includes(c.amount))
  assert.ok(steps[6][2].includes(c.amount))
  assert.deepEqual(steps[6][2].match(/\[\d+\]/g),['[03]','[04]','[05]'])
  assert.equal(steps[7][2],c.review)
 }
})
test('matched examples share amount but have different evidence',()=>{
 const [a,b]=cases
 assert.equal(a.amount,b.amount)
 assert.notDeepEqual(a.customer,b.customer)
 assert.notDeepEqual(a.review,b.review)
})
