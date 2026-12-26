// The same articulated puppet acts in the cabin and on the cinema stage.
function kitten(){
const pair=f=>[-1,1].map(s=>'<g transform="scale('+s+' 1)">'+f(s)+'</g>').join('')
return `<div class="cat" role="button" aria-label="Погладить Тёму" tabindex="0">
<svg viewBox="-180 -170 360 340" xmlns="http://www.w3.org/2000/svg">
<defs>
${[['fur','#484257','#211c2c','#100f1a'],['bib','#fffefa','#fff2e4','#ceabc0'],['ear','#ffc0a8','#d97987','#57344c'],['gold','#fff58f','#ffae34','#79401e'],['nose','#765161','#372636','#180f21']].map(([id,...colors])=>`<radialGradient id="${id}" cx=".37" cy=".2" r=".79">${colors.map((c,i)=>'<stop offset="'+[0,.62,1][i]+'" stop-color="'+c+'"/>').join('')}</radialGradient>`).join('')}
<radialGradient id="shade"><stop stop-color="#25112b" stop-opacity=".7"/><stop offset="1" stop-color="#391d50" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cy="141" rx="150" ry="25" fill="url(#shade)"/>
<g id="body">
<path id="tail" fill="none" stroke="#241c2f" stroke-linecap="round" stroke-width="26"/>
${pair(()=>'<ellipse cx="57" cy="106" rx="43" ry="38" fill="url(#fur)"/><ellipse cx="76" cy="132" rx="25" ry="14" fill="url(#bib)"/>')}
<ellipse cy="65" rx="78" ry="88" fill="url(#fur)"/>
<path d="M-65 25 Q-39 97 0 135 Q48 95 64 25" fill="url(#bib)"/>
${pair(s=>`<g id="paw${s}"><path d="M20 74 Q17 106 21 132 Q35 150 61 134 L64 75" fill="url(#bib)"/>
<ellipse cx="42" cy="76" rx="23" ry="20" fill="url(#fur)"/>
<ellipse cx="42" cy="135" rx="26" ry="17" fill="url(#bib)"/>
<path d="M32 148 l2 -7 M47 150 l1 -7" stroke="#ccacbf" stroke-linecap="round" stroke-width="2"/></g>`)}
<ellipse cy="53" rx="74" ry="22" fill="url(#shade)"/>
<g id="face">
${pair(s=>`<g id="ear${s}"><path d="M29 -92 Q69 -137 94 -144 Q111 -148 102 -54 L80 -31Z" fill="url(#fur)" stroke="#b48cb1" stroke-width="3"/><path d="M46 -87 Q75 -122 92 -128 Q98 -109 91 -62 L78 -77 L79 -64Z" fill="url(#ear)"/></g>`)}
<path d="M-102 -41 C-100 -129 95 -146 103 -42 Q118 57 0 65 Q-114 55 -102 -41" fill="url(#fur)"/>
<path d="M-102 -10 Q-93 7 -57 0 Q-35 -5 -20 9 L14 13 Q40 -4 67 -3 Q90 0 103 -20 C104 84 -95 94 -102 -10" fill="url(#bib)"/>
<path d="M-28 -99 Q-5 -81 6 -29 Q21 -65 -28 -99" fill="url(#bib)"/>
<path d="M-20 27 Q-17 55 0 50 Q18 53 24 26" fill="#211929"/>
${pair(s=>`<g transform="translate(46 -29)"><path d="M-24 0 Q0 -11 24 0" fill="none" stroke="#110e1a" stroke-width="6" stroke-linecap="round"/>
<g id="eye${s}"><circle r="28" fill="#100e1a"/><circle cy="2" r="24" fill="url(#gold)"/><g id="look${s}"><ellipse rx="17" ry="22" fill="#110e19"/><circle cx="${-7*s}" cy="-10" r="6" fill="white"/><circle cx="${9*s}" cy="6" r="2.8" fill="#fff5ec"/></g></g></g>
<ellipse cx="61" cy="11" rx="16" ry="6" fill="#ff9d98" opacity=".47"/>
<g stroke="#fff9ee" stroke-width="1.7" fill="none" opacity=".9"><path d="M37 14 Q88 5 133 -7 M38 19 Q90 14 139 26 M35 23 Q87 25 120 47"/></g>`)}
<ellipse id="tongue" cy="29" rx="10" ry="12" fill="#ef8390"/>
${pair(()=>'<ellipse cx="19" cy="17" rx="24" ry="15" fill="#fff5eb"/><path d="M0 13 Q2 34 24 24" fill="none" stroke="#492939" stroke-width="3" stroke-linecap="round"/>')}
<path d="M-15 2 Q-13 -6 0 -4 Q24 -5 10 8 Q0 21 -10 8Z" fill="url(#nose)"/>
</g></g></svg></div>`
}
function puppet(scene){
 const el=document.querySelector('.cat'),get=id=>el.querySelector('#'+id)
 const tr=(id,v)=>get(id).setAttribute('transform',v)
 let x=0,y=0,pet=0,frame,prev=0
 const move=e=>{const b=el.getBoundingClientRect();x=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1));y=Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1))}
 const stroke=()=>{if(scene)return;pet=performance.now()+1450;purr()}
 if(!scene){page.addEventListener('pointermove',move);el.onclick=stroke;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')stroke()}}
 const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
 function tick(now){
  frame=requestAnimationFrame(tick)
  if(now-prev<32)return
  prev=now
  const t=now/1000,m=scene?.(now)||{},happy=now<pet||m.happy
  const sin=Math.sin,a=quiet?0:sin(t*2.7),g=m.gaze??x,blink=happy?.055:Math.max(.05,Math.min(1,Math.abs((t+.1)%3.8-1.9)*10))
  tr('body',`translate(${m.x||0} ${m.y||0}) rotate(${m.roll||0} 0 60)`)
  tr('face',`translate(${g*6} ${a*2+(happy?6:0)}) rotate(${m.tilt??(g*7+a*2+(happy?-12:0))} 0 16)`)
  get('tail').setAttribute('d',`M68 127 Q150 150 139 75 Q125 14 ${150+a*15} ${32+12*a}`)
  get('tongue').style.visibility=happy?'visible':'hidden'
  for(const s of [-1,1]){
   tr('look'+s,`translate(${g*s*5} ${(m.up??y)*3})`)
   tr('eye'+s,'scale(1 '+blink+')')
   tr('ear'+s,`rotate(${(happy?16:0)+Math.max(0,sin(t*4+s)-.9)*105} 70 -76)`)
   tr('paw'+s,`rotate(${s===1?(m.wave??(happy?-62+a*12:0)):m.left||0} 41 73)`)
  }
 }
 tick(performance.now())
 cleanup=()=>{cancelAnimationFrame(frame);page.removeEventListener('pointermove',move)}
}
