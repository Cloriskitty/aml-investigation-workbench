import {cases,build,edges,advance,review} from './case.js'
const $=s=>document.querySelector(s)
const map=$('#map'),view=$('#window'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let step=0,timer=null,zoom=1
let evidence=build(cases[0])
let selectedCase=0
const notes=new Map()
const pos=[[14,137],[206,137],[398,14],[398,137],[398,260],[590,137],[782,137],[974,137]]
const paths=edges.map(([a,b])=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path')
 const x=pos[a][0]+162,y=pos[a][1]+53,u=pos[b][0],v=pos[b][1]+53
 p.setAttribute('d', 'M'+x+' '+y+' C'+(x+20)+' '+y+' '+(u-20)+' '+v+' '+u+' '+v)
 $('svg').append(p)
 return p
})
const nodes=evidence.map(([name,, ,fact,note],i)=>{
 const el=document.createElement('button')
 el.className='node'
 el.style.left=pos[i][0]+'px'
 el.style.top=pos[i][1]+'px'
 el.innerHTML='<b><em>'+String(i+1).padStart(2,'0')+'</em>'+name+'</b><span>'+fact+'</span><small>'+note+'</small>'
 el.onclick=()=>select(i)
 map.append(el)
 return el
})
function setCase(idx){
 notes.set(selectedCase,[$('input').value,$('output').textContent])
 selectedCase=idx
 const data=cases[idx]
 evidence=build(data)
 $('h1').textContent=data.title
 $('#lead').textContent=data.lead
 $('#caseID').textContent=data.id
 nodes.forEach((node,i)=>{
  node.querySelector('span').textContent=evidence[i][3]
  node.querySelector('small').textContent=evidence[i][4]
 })
 $('input').value=notes.get(idx)?.[0]||''
 $('output').textContent=notes.get(idx)?.[1]||''
 document.querySelectorAll('#cases button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)))
 $('#sar details').open=false
 select(0)
}
cases.forEach((item,i)=>{
 const b=document.createElement('button')
 b.textContent=item.name
 b.onclick=()=>setCase(i)
 $('#cases').append(b)
})
function show(i){
 step=i
 nodes.forEach((el,j)=>{
  el.classList.toggle('done',j<i)
  el.setAttribute('aria-current',String(j===i))
 })
 paths.forEach((p,j)=>p.setAttribute('class',edges[j][1]===i?'live':edges[j][1]<i?'done':''))
 const [name,source,description]=evidence[i]
 $('#counter').textContent=(i+1)+' / 8 · '+name
 $('#source').textContent=source
 $('#title').textContent=name
 $('#text').textContent=''
 for(const part of description.split(/(\[0[345]\])/)){
  if(!/^\[0[345]\]$/.test(part)) $('#text').append(part)
  else{
   const ref=document.createElement('button')
   ref.textContent=part
   ref.onclick=()=>{select(Number(part.slice(1,3))-1);nodes[step].focus({preventScroll:true})}
   ref.setAttribute('aria-label','View source '+evidence[Number(part.slice(1,3))-1][0])
   $('#text').append(ref)
  }
 }
 $('form').hidden=i!==7
 $('#sar').hidden=i!==7
 $('#return').hidden=i<2 || i>4
 $('#prev').disabled=i===0
 $('#next').disabled=i===7
 if(i===7)pause()
 view.scrollTo({left:(pos[i][0]+81)*zoom-view.clientWidth/2,behavior:reduce?'instant':'smooth'})
}
function pause(){
 clearInterval(timer)
 timer=null
 map.classList.remove('running')
 $('#play').textContent=step===7?'Replay':'Play'
}
function select(i){show(i);pause()}
function play(){
 if(timer)return pause()
 if(step===7)show(0)
 map.classList.add('running')
 $('#play').textContent='Pause'
 timer=setInterval(()=>show(advance(step)),4200)
}
function resize(z){
 zoom=Math.max(Math.min(.68,view.clientWidth/1150),Math.min(1.6,z))
 $('#minus').disabled=zoom<=Math.min(.68,view.clientWidth/1150)
 $('#plus').disabled=zoom>=1.6
 map.style.transform='scale('+zoom+')'
 $('#scale').style.cssText='width:'+1150*zoom+'px;height:'+380*zoom+'px;overflow:clip'
 show(step)
}
$('#return').onclick=()=>{select(6);$('#text button').focus({preventScroll:true})}
$('#prev').onclick=()=>select(Math.max(0,step-1))
$('#next').onclick=()=>select(advance(step))
$('#play').onclick=play
$('#minus').onclick=()=>resize(zoom-.15)
$('#plus').onclick=()=>resize(zoom+.15)
$('#fit').onclick=()=>resize(view.clientWidth/1150)
// Zoom changes height. Reset to the default only when the viewport width changes.
let lastWidth=0
new ResizeObserver(()=>{
 if(lastWidth===view.clientWidth || !view.clientWidth)return
 lastWidth=view.clientWidth
 resize(Math.max(.85,lastWidth/1150))
}).observe(view)
$('form').onsubmit=e=>{
 e.preventDefault()
 try{const r=review($('input').value);$('output').textContent=r.status+' · '+r.question}
 catch(error){$('output').textContent=error.message}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
setCase(0)
if(!reduce)play()
