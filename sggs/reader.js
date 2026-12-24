const el=id=>document.getElementById(id);
const reader=el('reader'),stage=el('stage'),sheet=el('sheet'),jump=el('jump'),notice=el('notice');
const bytes=new Uint8Array(31481375),partSize=750000;
let pos=0, pdfURL, go, page=1;
jump.disabled=true;
if(document.fullscreenEnabled){
 el('expand').hidden=false;
 el('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():reader.requestFullscreen();
 document.onfullscreenchange=()=>el('expand').textContent=document.fullscreenElement?'Exit full screen':'Full screen';
}
async function loadPart(){
 while(pos<42){
  const n=pos++,offset=n*partSize;
  for(let attempt=0;attempt<3;attempt++){
   try{
    const res=await fetch('./edition/'+String(n).padStart(2,'0')+'.bin',{cache:attempt?'reload':'default'});
    if(!res.ok)throw Error('Part unavailable');
    const data=new Uint8Array(await res.arrayBuffer());
    if(data.length!==Math.min(partSize,bytes.length-offset))throw Error('Part incomplete');
    bytes.set(data,offset);el('progress').value+=data.length;break;
   }catch(e){if(attempt===2)throw e;await new Promise(done=>setTimeout(done,800*(attempt+1)))}
  }
 }
}
function native(){
 const frame=document.createElement('iframe');frame.title='Sri Guru Granth Sahib and Aìonia reading companion';
 go=p=>{page=p;frame.src=pdfURL+'#page='+p+'&view=Fit&pagemode=none'};
 go(page);stage.append(frame);notice.hidden=true;
}
function failed(){
 notice.hidden=false;el('progress').hidden=true;
 el('status').textContent='The reader could not open this edition. Reload the page or use Download PDF above.';
}
async function portable(){
 const base='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
 const lib=await import(base+'pdf.min.mjs');lib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';
 el('status').textContent='Preparing the first page…';
 const doc=await lib.getDocument({data:bytes,isEvalSupported:false}).promise;
 let scale=1,seq=0;const history=[];
 go=async(p,remember=true)=>{
  if(!Number.isInteger(p)||p<1||p>doc.numPages){el('num').value=page;return}
  if(remember&&p!==page)history.push(page);
  page=p;const ticket=++seq;
  el('num').value=p;el('prev').disabled=p===1;el('next').disabled=p===doc.numPages;el('back').disabled=!history.length;
  const pg=await doc.getPage(p),width=Math.min(stage.clientWidth,820)*scale;
  const v=pg.getViewport({scale:width/pg.getViewport({scale:1}).width});
  const pixel=Math.min(devicePixelRatio||1,2,2800/v.height);
  const canvas=document.createElement('canvas');canvas.width=Math.ceil(v.width*pixel);canvas.height=Math.ceil(v.height*pixel);
  canvas.setAttribute('aria-label','PDF page '+p);
  await pg.render({canvasContext:canvas.getContext('2d'),viewport:v,transform:[pixel,0,0,pixel,0,0]}).promise;
  const links=await pg.getAnnotations();if(ticket!==seq)return;
  sheet.style.width=width+'px';sheet.replaceChildren(canvas);
  for(const a of links){
   if(!a.dest&&!a.url)continue;
   const [x,y,X,Y]=v.convertToViewportRectangle(a.rect);
   const link=document.createElement('a');
   Object.assign(link.style,{left:Math.min(x,X)/v.width*100+'%',top:Math.min(y,Y)/v.height*100+'%',width:Math.abs(X-x)/v.width*100+'%',height:Math.abs(Y-y)/v.height*100+'%'});
   if(a.dest){
    const dest=typeof a.dest==='string'?await doc.getDestination(a.dest):a.dest;
    if(!dest)continue;
    const target=1+(Number.isInteger(dest[0])?dest[0]:await doc.getPageIndex(dest[0]));
    if(ticket!==seq)return;
    link.href='#page='+target;link.setAttribute('aria-label','Go to page '+target);link.onclick=e=>{e.preventDefault();go(target)};
   }else if(/^https?:/.test(a.url)){link.href=a.url;link.rel='noopener';link.target='_blank';link.setAttribute('aria-label',a.url)}else continue;
   sheet.append(link);
  }
  sheet.hidden=false;notice.hidden=true;stage.scrollTo(0,0);pg.cleanup();
  if(p!==1||location.hash.startsWith('#page='))window.history.replaceState(null,'','#page='+p);
 };
 el('back').onclick=()=>go(history.pop(),false);
 el('prev').onclick=()=>go(page-1);el('next').onclick=()=>go(page+1);
 el('num').onchange=e=>go(Number(e.target.value));
 for(const [id,step] of [['minus',-.25],['plus',.25]])el(id).onclick=()=>{scale=Math.min(3,Math.max(.75,scale+step));go(page,false)};
 el('controls').hidden=false;const start=Number(location.hash.match(/^#page=(\d+)$/)?.[1]);await go(start>=1&&start<=doc.numPages?start:1);
 let timer;window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>go(page,false),180)});
}
try{
 await Promise.all(Array.from({length:6},loadPart));
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
 if(digest!=='591efec84a47671e3278d16055002a7ed425e31f27b2e3b0792ebd2d1397dd00')throw Error('Checksum mismatch');
 pdfURL=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
 el('separate').href=pdfURL;el('separate').hidden=false;
 const useNative=navigator.pdfViewerEnabled&&location.search.includes('native')&&!location.search.includes('portable');
 if(!useNative){el('alternate').href='?native#reader';el('alternate').textContent='Browser reader';el('alternate').hidden=!navigator.pdfViewerEnabled}
 if(useNative)native();
 else try{await portable()}catch(e){el('controls').hidden=true;sheet.hidden=true;if(navigator.pdfViewerEnabled)native();else throw e}
 jump.disabled=false;jump.onchange=()=>{if(jump.value)go(Number(jump.value));jump.value=''};
}catch(e){failed()}
