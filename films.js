const reels=[
 ['Носок на орбите',['Тёма, только не трогай гравитацию…','А если одним коготком?','Ой. Я теперь воздушный кот!','Поймаю носок и спущусь по нему.','Искра, верни притяжение!','Итак, шапка есть. Осталось найти второй носок.'],'Что первым оторвалось от пола?',['Носок','Тёма','Клубок']],
 ['Охота на Луну',['В моей комнате завелась Луна.','Она маленькая. Я справлюсь.','Прыжок номер один… Разминка!','Прыжок номер два. Попалась!','Минуточку. Из Луны торчит нитка?','Катя, я случайно размотал космос.'],'С какой попытки Тёма поймал «Луну»?',['Со второй','С первой','С третьей']]
]
function films(){
 view(3,title('Мультфильмы · по 18 секунд','Кинотеатр Тёмы')+'<p>Смотри внимательно. В конце Искра спросит про одну деталь.</p>'+reels.map(([name],i)=>'<div class="card">'+art(i?1:3)+'<h2>'+name+'</h2>'+stack(btn((S.films.includes(i)?'↻ Ещё раз':'▶ Смотреть'),()=>movie(i),'primary'))+'</div>').join(''))
}
function movie(i){
 const [name,lines,question,answers]=reels[i]
 let time=0,last=performance.now(),paused=false,done=false
 view(3,title('Серия '+(i+1),name)+'<div class="screen"><div class="bubble"></div>'+kitten()+'<div class="prop"></div><div class="prop"></div></div><progress max="18" value="0"></progress><div class="row">'+btn('Ⅱ Пауза',()=>{paused=!paused;$('.row button').textContent=paused?'▶ Дальше':'Ⅱ Пауза'})+btn('↻ Сначала',()=>movie(i))+'</div><div id="quiz"></div>')
 $('.cat').removeAttribute('tabindex')
 const [one,two]=page.querySelectorAll('.prop'),line=$('.bubble'),bar=$('progress')
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(1-Math.cos(Math.PI*clamp(x)))/2
 const arc=x=>4*clamp(x)*(1-clamp(x))
 function prop(el,value,x,y,angle=0,scale=1){
  if(el.textContent!==value)el.textContent=value
  el.style.left=x+'%';el.style.top=y+'%';el.style.transform='translate(-50%,-50%) rotate('+angle+'deg) scale('+scale+')'
 }
 function finish(){
  done=true
  $('.row button').disabled=true
  $('#quiz').innerHTML='<h2>'+question+'</h2>'+stack(...mix(answers).map(a=>btn(a,()=>{
   if(a!==answers[0])return toast('Вспомни ещё раз или пересмотри сценку.')
   if(!S.films.includes(i)){S.films.push(i);S.stars+=4;save();films();toast('Точно! +4 ⭐')}
   else{films();toast('Верно!')}
  })))
  $('#quiz').scrollIntoView({block:'nearest'})
 }
 puppet(now=>{
  if(!paused&&!done&&!document.hidden)time+=Math.min(.1,(now-last)/1000)
  last=now
  const t=Math.min(time,18),beat=Math.min(5,Math.floor(t/3))
  if(line.textContent!==lines[beat])line.textContent=lines[beat]
  bar.value=t
  if(t===18&&!done)finish()
  if(!i){
   const rise=ease((t-5.8)/2),fall=clamp((t-12.5)/1.2)**2,h=rise-fall
   const sock=ease((t-3.6)/2),landing=clamp((t-13.2)/1.5)**2
   prop(one,'🧦',20+60*ease((t-6)/5)-29*ease((t-11)/2),82-61*sock+24*landing,270*sock+60*landing,1+.3*landing)
   prop(two,'🧶',82-65*ease((t-8)/5),83-40*ease((t-8)/2)+40*fall,300*h)
   return {y:-105*h,roll:18*h*Math.sin(t*2),wave:beat===1?-71:beat===3?-100:0,left:-55*h,gaze:Math.sin(t),up:-1,happy:t>15}
  }
  const jump=arc((t-6)/1.6)+arc((t-9)/1.7)
  const caught=ease((t-9.65)/.95)
  prop(one,t<12?'🌕':'🧶',t<9.65?49+29*Math.cos(t*1.35):75-9*caught, t<9.65?31+6*Math.sin(t*2):33+44*caught,60*t)
  prop(two,'〰️',55-22*ease((t-12)/4),81,10,2*ease((t-12)/4))
  return {x:jump*35,y:-120*jump,gaze:t<9.65?Math.cos(t*1.35):1,up:t<10?-1:1,wave:-95*jump-32*caught,tilt:t>12?-15:jump*12,happy:t>15}
 })
}
