const $=q=>document.querySelector(q),page=$('#page'),tg=window.Telegram?.WebApp
tg?.ready();tg?.expand()
const key='orbita.v1.'+(tg?.initDataUnsafe?.user?.id||'guest')
let S={stars:0,ends:[],items:[],places:{},log:[],read:[],chapters:{},films:[],level:3,pet:0,likes:{},art:[]},stored=true
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch{stored=false}
let cleanup=()=>{},timer,actions=[]
function save(){
 try{localStorage.setItem(key,JSON.stringify(S))}catch{stored=false}
 $('#stars').textContent='⭐ '+S.stars
 if(!stored)toast('Сохранение недоступно. Разреши хранение данных в браузере.')
}
function toast(line){clearTimeout(timer);$('output').textContent=line;timer=setTimeout(()=>$('output').textContent='',2900)}
const pick=a=>a[Math.floor(Math.random()*a.length)]
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(line,fn,cls='')=>`<button class="${cls}" data-act="${actions.push(fn)-1}">${line}</button>`
const stack=(...rows)=>'<div class="stack">'+rows.join('')+'</div>'
const title=(a,b)=>'<p class="badge">'+a+'</p><h1>'+b+'</h1>'
const img=name=>'<img class="photo" src="'+name+'.jpg" alt="">'
const art=i=>`<div class="cover" style="background-position:${i%2*100}% ${Math.floor(i/2)*100}%"></div>`
const clip=name=>'<video src="'+name+'.mp4" autoplay muted playsinline loop></video>'
page.onclick=e=>{const el=e.target.closest('[data-act]');if(el)actions[el.dataset.act]?.()}
function view(tab,html,full=false){
 catSounds.stop();cleanup();cleanup=()=>{}
 clearTimeout(timer);$('output').textContent=''
 const old=actions
 actions=[]
 page.innerHTML=full?html:'<div class="pad">'+html+'</div>'
 for(const el of page.querySelectorAll('[data-act]'))el.dataset.act=actions.push(old[el.dataset.act])-1
 page.scrollTop=0
 document.querySelectorAll('nav button').forEach((el,i)=>el.classList.toggle('on',i===tab))
 if(tg?.isVersionAtLeast('6.1'))tg.BackButton[full?'hide':'show']()
 save()
}
tg?.BackButton?.onClick(home)
function record(skill,ok,id=null){
 S.log.push({skill,ok,id,day:new Date().toLocaleDateString('ru')});save()
}
function purr(){
 catSounds.sound('purr');S.pet++;save()
 $('.bubble').textContent=pick(['Мур-р-р. Включаю обогрев коленок!','Ещё за ушком. Левее… Нет, моим левее!','Я не спал. Я проверял веки изнутри.','Погладь ещё раз, и я прощу тебе закрытую дверь.','Капитан Катя, ты пахнешь приключениями!','Мурчу на частоте 42 котогерца.'])
 tg?.HapticFeedback?.impactOccurred('soft')
}
const goods=[['🧶','Клубок',5,9,65],['🧺','Лежанка',15,74,71],['🩷','Розовый скафандр Искры',25,78,25],['🐠','Аквариум',40,8,32],['🌌','Полярное сияние',100,38,12]]
function home(){
 const line=S.pet?pick(['Подозреваю, что у меня за спиной хвост.','Катя, давай в кино? Я там сам делал трюки!','На кнопке было написано «Пуск». Я прочитал «Кусь».','У меня есть план. И запасной сон.']):'Привет, Катя! Почешешь меня за ушком?'
 view(0,`<div class="room" style="${S.items.includes(4)?'background-image:linear-gradient(145deg,#2cfcce55,transparent 36%,#ed75ff44),url(room.png)':''}">
 ${S.items.includes(2)?'<div class="suit"></div>':''}
 <button class="hot" aria-label="Искра" onclick="spark()"></button>
 <button class="daily" onclick="daily()">☀️ Задание дня</button><div class="bubble">${line}</div>${kitten()}
 ${S.items.filter(i=>i!==4&&i!==2).map(i=>{let [icon,name,,x,y]=goods[i];[x,y]=S.places[i]||[x,y];return `<button class="loot" data-id="${i}" style="left:${x}%;top:${y}%" aria-label="${name}">${i===3?'🫧🐠':icon}</button>`}).join('')}
 <div class="start">${btn('<span>🚀 Кто нажал «Пуск»?</span><span>'+S.ends.length+'/3 ›</span>',intro,'primary')}</div></div>`,true)
 puppet();catSounds.room()
 for(const el of page.querySelectorAll('.loot')){
  const id=+el.dataset.id
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId)}
  el.onpointermove=e=>{if(!el.hasPointerCapture(e.pointerId))return
   const r=el.parentNode.getBoundingClientRect(),x=Math.max(0,Math.min(100-el.offsetWidth/r.width*100,(e.clientX-r.left-el.offsetWidth/2)/r.width*100)),y=Math.max(0,Math.min(75,(e.clientY-r.top-22)/r.height*100))
   el.style.left=x+'%';el.style.top=y+'%';S.places[id]=[x,y]}
  el.onpointerup=()=>{save();$('.bubble').textContent=['Я размотал клубок. Он был слишком собранным.','Ложись со мной, только хвост подвинь.','Розовый — цвет скорости!','Рыбка смотрит на меня как на телевизор.'][id]}
 }
}
function spark(){
 const favorite=Object.keys(S.likes).sort((a,b)=>S.likes[b]-S.likes[a])[0]
 view(0,title('На связи Искра','Куда сегодня?')+clip('idle')+'<p>Пока Тёма считает звёзды с закрытыми глазами, сыграем вместе?</p>'+stack(btn('🎲 Сюрприз',surprise,'primary'),favorite?btn('Ещё раз · '+favorite,()=>play(games.find(g=>g[0]===favorite))):'',btn('К Тёме',home)))
}
function shop(){
 view(4,title('На счету '+S.stars+' ⭐','Лавка чудес')+'<p>Получай звёзды за игры. Покупки можно двигать пальцем в комнате.</p>'+stack(...goods.map(([icon,name,cost],i)=>btn(icon+' '+name+' · '+(S.items.includes(i)?'Дома ✓':cost+' ⭐'),()=>{
 if(S.items.includes(i))return home()
 if(S.stars<cost)return toast('Не хватает '+(cost-S.stars)+' ⭐. Загляни в игры!')
 S.stars-=cost;S.items.push(i);home();toast('Обновка дома!')
 }))))
}
const endings=[['Капитан коробки','Ты вывела корабль к планете Зефир. Местные пилоты выдали Тёме личный самолёт. Коробка от него понравилась ему ещё больше.'],['Орден чайной ложки','Мотор снова урчит! Ты нашла нужную деталь, а Тёма починил самую важную вещь на борту. Теперь банка с кормом открывается сама.'],['Король пропавших носков','За дверцей шкафа обнаружилось целое королевство! Тёма вернул все левые носки и назначил тебя министром правых.']]
function intro(){
 view(1,art(0)+title('Глава 1 · '+S.ends.length+' из 3 финалов','Кто нажал «Пуск»?')+'<p>Бр-р-рум! Корабль взлетел. Из рюкзака высунулся Тёма. «Я только хотел подогреть лапку!» В моторе что-то звякнуло. Кот исчез…</p>'+stack(...['🕹 Взять штурвал','🔧 Заглянуть в мотор','🐾 Найти Тёму'].map((l,i)=>btn(l+(S.ends.includes(i)?' ✓':''),()=>branch(i),S.ends.includes(i)?'':'primary'))))
}
function finale(i){
 const fresh=!S.ends.includes(i)
 if(fresh){S.ends.push(i);S.stars+=8}
 view(1,art(i+1)+title('Финал '+(i+1)+(fresh?' · +8 ⭐':''),endings[i][0])+'<p>'+endings[i][1]+'</p>'+stack(btn(S.ends.length===3?'🎬 В кино':'А если иначе?',S.ends.length===3?films:intro,'primary'),btn('В комнату',home)))
}
function mapPage(){
 view(1,title('Карта полётов','Выбери историю')+stack(btn('🐾 Кто нажал «Пуск»? · '+S.ends.length+'/3',intro,'primary'))+'<h2>Экспедиции Искры</h2><div class="grid">'+stories.map((s,i)=>btn('<img src="q'+i+'-0.jpg" alt=""><span>'+s.title+' '+(S.read.includes(i)?'✓':(S.chapters[i]||0)+'/3')+'</span>',()=>chapter(i),'tile')).join('')+'</div>')
}
function journal(){
 const groups={}
 for(const r of S.log){let a=groups[r.skill]??=[0,0];a[0]+=Number(r.ok);a[1]++}
 view(-1,title('Дневник · на этом устройстве','Как идут дела')+`<div class="card">Финалы ${S.ends.length}/3 · Экспедиции ${S.read.length}/6<br>Фильмы ${S.films.length}/2 · Поглаживания ${S.pet}</div>`+S.ends.map(i=>'<p>🏅 '+endings[i][0]+'</p>').join('')+'<h2>Для родителей</h2><p class="muted">Успехи с первой попытки. Советы появляются после трёх заданий по теме. Тренировки и ответы в чате учитываются отдельно.</p>'+(S.log.length?Object.entries(groups).map(([skill,[a,n]])=>`<div class="card">${skill} · ${a}/${n}<progress value="${a}" max="${n}"></progress>${n>=3&&a/n<.7?'Стоит потренироваться ещё':''}</div>`).join(''):'Сыграйте в первую игру вместе.')+stack(btn('К заданиям',lab)))
}
