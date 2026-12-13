const el=id=>document.getElementById(id)
const examples=[
 ['018','New York Marriott Marquis','How tall is this building?','574 feet','Height'],
 ['012','Steam locomotive','What is the source of energy of this vehicle?','Coal','Source of energy'],
 ['009','Kessock Bridge','Which road, railway or canal does this bridge carry?','A9 road','Carries'],
 ['000','Rundāle Palace','Who is the main building contractor of this building?','Ernst Johann von Biron','Main building contractor'],
 ['015','First Umpqua River Light','In which year was this lighthouse built?','1855','Construction year'],
 ['021','Savannah sparrow','What is the flight call of this bird?','A thin seep','Flight call']
]
examples.forEach(([id,subject,q,answer,property],i)=>{
 const b=document.createElement('button'),img=new Image()
 b.setAttribute('aria-label','Show example with '+subject)
 b.setAttribute('aria-pressed',String(i===0))
 b.title=subject
 img.src='sample-'+id+'.jpg'
 img.alt=''
 b.append(img)
 el('picks').append(b)
 b.onclick=()=>{
  for(const item of el('picks').children)item.setAttribute('aria-pressed',String(item===b))
  el('scene').src=img.src
  el('scene').alt=subject
  el('q').textContent=q
  el('ans').textContent=answer
  el('fact').textContent=subject+' · '+property
  el('count').textContent=(i+1)+' / '+examples.length
 }
})
const data=[
 [[63.33,39.50],[60.90,47.70],[33.18,25.52]],
 [[60.18,38.10],[59.45,46.83],[28.31,19.95]],
 [[57.13,37.73],[53.07,39.97],[26.91,19.26]]
]
const labels=['InfoSeek · Official split','Encyclopedic VQA · Single-hop','Encyclopedic VQA · Two-hop']
function results(){
 el('plot').innerHTML=data[el('model').selectedIndex].map(([v,ref],i)=>
  '<div class="metric">'+labels[i]+'</div>'+[v,ref].map((x,k)=>
   '<div class="score '+(k?'base':'')+'"><span>'+(k?'OMGM':'F²ACT-VQA')+'</span><div class="track"><div style="width:'+x+'%"></div></div><span>'+x.toFixed(2)+'%</span></div>'
  ).join('')).join('')
}
el('model').onchange=results
results()
el('copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(el('bib').textContent)
  el('copy').textContent='Copied!'
  setTimeout(()=>{el('copy').textContent='Copy BibTeX'},2000)
 }catch{
  const r=document.createRange()
  r.selectNodeContents(el('bib'))
  const s=window.getSelection()
  s.removeAllRanges()
  s.addRange(r)
  el('status').textContent='Citation selected. Press Ctrl+C or ⌘C to copy.'
 }
}
