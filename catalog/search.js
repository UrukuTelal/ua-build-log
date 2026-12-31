(async()=>{
const el=id=>document.getElementById(id), form=el('filters'),hits=el('hits'),total=el('total')
const keys=['collection','participant','civilization','envelope','domain','relation','provenance']
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
function append(parent,tag,text,href){
 const n=document.createElement(tag)
 n.textContent=text
 if(href)n.href=href
 parent.append(n)
 return n
}
try{
 const response=await fetch('records.json')
 if(!response.ok)throw Error()
 const rows=await response.json(),byId=new Map(rows.map(r=>[r.id,r]))
 for(const k of keys){
  const name=k[0].toUpperCase()+k.slice(1)
  const sel=append(append(form,'label',name),'select','')
  sel.name=k
  sel.add(new Option('All',''))
  for(const v of [...new Set(rows.flatMap(r=>r[k]))].sort((a,b)=>a.localeCompare(b)))sel.add(new Option(v,v))
 }
 form.hidden=false
 const fields=['q',...keys],control=k=>form.elements.namedItem(k)
 function render(save){
  const p=new URLSearchParams()
  for(const k of fields)if(control(k).value.trim())p.set(k,control(k).value.trim())
  if(save)history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))
  const words=fold(p.get('q')||'').split(/\s+/)
  hits.replaceChildren()
  for(const r of rows){
   if(keys.some(k=>p.has(k)&&!r[k].includes(p.get(k))))continue
   const hay=fold([r.title,r.summary,r.id,...keys.flatMap(k=>r[k]),...Object.values(r.credits),...r.relations.map(x=>byId.get(x.target).title)].join(' '))
   if(!words.every(w=>hay.includes(w)))continue
   const card=append(hits,'article','')
   card.id='work-'+r.id
   append(card,'small',[...r.collection,...r.envelope].join(' · '))
   append(append(card,'h2',''),'a',r.title,'../'+r.path)
   append(card,'p',r.summary)
   append(card,'p',[...r.civilization,...r.domain,...r.provenance].join(' · ')).className='fine'
   for(const [n,role] of Object.entries(r.credits)){
    let line=append(card,'div','')
    line.className='fine'
    append(line,'a',n,'?participant='+encodeURIComponent(n))
    line.append(' · '+role)
   }
   for(const x of r.relations){
    const target=byId.get(x.target)
    append(append(card,'div',x.kind+' '),'a',target.title,'../'+target.path)
   }
  }
  total.textContent=hits.children.length+' of '+rows.length+' records'
  if(!hits.children.length)append(hits,'p','No matches. Try a shorter name or clear a filter.')
 }
 function read(){
  const p=new URLSearchParams(location.search)
  for(const k of fields)control(k).value=p.get(k)||''
  render(false)
 }
 form.oninput=()=>render(true)
 form.onchange=()=>render(true)
 form.onsubmit=e=>{e.preventDefault();render(true)}
 el('reset').onclick=()=>{form.reset();render(true);control('q').focus()}
 window.addEventListener('popstate',read)
 read()
}catch(err){total.textContent='Search unavailable. Open the public records below.';el('reset').hidden=true;document.querySelector('main details').open=true;console.error(err)}
})()
