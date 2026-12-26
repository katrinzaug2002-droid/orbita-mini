const games=[['Курс на Зефир','🚀',route],['Эхо мотора','🎵',memory],['Что изменилось?','🔎',difference],['Завтрак экипажа','🛒',budget],['Мастерская','🎨',studio],['Кошачья логика','🧠',logic],['Словесная орбита','🔤',club]]
function lab(){
 view(2,title('Без таймера · можно подумать','Игротека')+stack(btn('🎲 Удиви меня!',surprise,'primary'))+btn('🔤 Словесная орбита ›<small>Слова и кроссворды</small>',()=>play(games[6]),'wordlink')+'<div class="grid">'+games.slice(0,6).map(g=>btn('<span class="big">'+g[1]+'</span><br>'+g[0],()=>play(g))).join('')+'</div><h2>Школьные планеты</h2>'+stack(...subjects.map(([name,icon,ts],i)=>btn(icon+' '+name+' · '+unused(ts).length+' новых',()=>school(i)))))
}
function play(g){S.likes[g[0]]=(S.likes[g[0]]||0)+1;S.last=g[0];g[2]()}
function surprise(){play(pick(games.filter(g=>g[0]!==S.last)))}
function daily(){
 const day=new Date().toLocaleDateString('ru')
 if(S.daily===day)return view(2,title('До завтра','Задание дня выполнено!')+clip('heart')+stack(btn('Свободная игра',lab)))
 const names=['Навигация','Память','Внимание']
 const scores=names.map(skill=>{
  const rows=S.log.filter(r=>r.skill===skill).slice(-5)
  return (rows.filter(r=>r.ok).length+1)/(rows.length+2)
 })
 if(S.schedule?.day!==day){
  const options=mix([0,1,2].filter(i=>i!==S.schedule?.i))
  S.schedule={day,i:options.sort((a,b)=>scores[a]-scores[b])[0]}
 }
 const g=games[S.schedule.i]
 view(2,title('Сегодня · '+names[S.schedule.i],g[1]+' '+g[0])+clip('idle')+'<p>Искра подобрала тебе короткую тренировку. За неё получишь ещё 2 звезды.</p>'+stack(btn('Начать',()=>g[2](()=>{
  if(S.daily!==day){S.daily=day;S.stars+=2}
  home();toast('Задание дня выполнено! +2 ⭐')
 }),'primary')))
}
function branch(i){games[i][2](()=>finale(i))}
function win(skill,first,line,next,amount=3){
 record(skill,first);S.stars+=amount
 view(next?1:2,title('Искра · +'+amount+' ⭐',first?'Есть контакт!':'Получилось!')+clip('jump')+'<p>'+line+'</p>'+stack(btn(next?'Что случилось дальше?':'Другая игра',next||surprise,'primary'),btn('Все игры',lab)))
}
function route(next){
 const path=pick([[0,1,2,5,8],[6,3,4,1,2],[8,7,4,3,0],[2,5,4,7,6],[0,3,6,7,8],[6,7,8,5,2]])
 let track=[path[0]],first=true
 function draw(){
  const cur=track.at(-1)
  view(next?1:2,title('Навигация','Курс на Зефир')+'<p>Касайся соседних клеток по горизонтали или вертикали. Доберись до планеты, облетая камни.</p><div class="board">'+Array.from({length:9},(_,i)=>btn(i===cur?'🚀':i===path.at(-1)?'🪐':track.includes(i)?'✨':path.includes(i)?'·':'🪨',()=>{
   if(i===cur)return
   if(Math.abs(i%3-cur%3)+Math.abs(Math.floor(i/3)-Math.floor(cur/3))!==1)return toast('Один шаг за раз. Диагонали не работают.')
   if(!path.includes(i)){first=false;return toast('Астероид! Поищи свободный путь.')}
   if(i===path.at(-1))return win('Навигация',first,'Четыре шага! Тёма просил ещё один круг. Он не успел пристегнуть усы.',next)
   if(track.includes(i))track=track.slice(0,track.indexOf(i)+1);else track.push(i)
   draw()
  },cur===i?'lit':'')).join('')+'</div>'+stack(btn('↶ В начало',()=>{track=[path[0]];draw()})))
 }
 draw()
}
function memory(next){
 const icons=mix(['🧲','🔧','⚡','💎','🌀','🔋']),code=mix(icons).slice(0,S.level)
 let first=true,seq=[]
 function draw(show){
 view(next?1:2,title('Память · '+code.length+' сигнала','Эхо мотора')+'<p>'+(show?'Запомни порядок деталей. Скроем их, когда будешь готова.':'Восстанови сигнал слева направо.')+'</p><div class="card big">'+(show?code:code.map((v,i)=>seq[i]||'·')).join(' ')+'</div>'+(show?stack(btn('Запомнила!',()=>draw(false),'primary')):'<div class="board">'+icons.map(v=>btn(v,()=>{
 if(v!==code[seq.length]){first=false;seq=[];draw(true);return toast('Сигнал зашипел. Посмотрим ещё раз.')}
 seq.push(v)
 if(seq.length===code.length){S.level=Math.max(3,Math.min(5,S.level+(first?1:-1)));return win('Память',first,'Мотор отозвался! Звук «мур-мур» шёл из динамика. Кажется, Тёма записал свой голос вместо гудка.',next)}
 draw(false)
 })).join('')+'</div>'+stack(btn('Подсмотреть',()=>{first=false;seq=[];draw(true)}))))
 }
 draw(true)
}
function difference(next){
 const symbols=mix(['🧤','🧦','🌂','👓','🪥','🧢','🧸','🧵','🎒','👟','🪮','🧣','🎀']),a=symbols.slice(0,9),changed=pick([0,1,2,3,4,5,6,7,8])
 let first=true
 view(next?1:2,title('Внимание','Чужая вещь')+'<p>Камера сняла шкаф до и после побега Тёмы. Найди подмену на нижнем снимке.</p><div class="board">'+a.map(v=>'<div class="cell">'+v+'</div>').join('')+'</div><div class="board">'+a.map((v,i)=>btn(i===changed?symbols[9]:v,()=>{
 if(i!==changed){first=false;return toast('Здесь всё на месте. Сверяй ряд за рядом.')}
 win('Внимание',first,'Вместо '+a[i]+' теперь '+symbols[9]+'. И почему из шкафа доносится храп?',next)
 })).join('')+'</div>')
}
function budget(){
 const prices=mix([15,20,25,30,35,40]).slice(0,4),total=prices[0]+prices[1],order=mix([0,1,2,3])
 let basket=[],first=true
 function draw(){
 const cost=basket.reduce((n,i)=>n+prices[i],0)
 view(2,title('Покупки','Завтрак экипажа')+'<p>Выбери два разных продукта ровно на '+total+' ₽. Касайся повторно, чтобы убрать.</p><div class="card">В корзине '+cost+' ₽ · '+(cost<=total?'Осталось '+(total-cost):'Лишних '+(cost-total))+' ₽</div><div class="grid">'+order.map(i=>btn(['🥐','🍎','🥛','🥪'][i]+' '+prices[i]+' ₽',()=>{if(basket.includes(i))basket=basket.filter(v=>v!==i);else if(basket.length<2)basket.push(i);else return toast('В корзине два места');draw()},basket.includes(i)?'lit':'')).join('')+'</div>'+stack(btn('Проверить чек',()=>{
 if(cost===total&&basket.length===2)return win('Покупки',first,'Чек сошёлся! Тёма просил купить дырку от бублика. Уложились бы мы в бюджет, если она бесплатная?')
 first=false;toast('Попробуй заменить один продукт.')
 },'primary')))
 }
 draw()
}
function studio(){
 let icons=mix(['🪐','🍩','🐈‍⬛','🐳','🎩','🌈','🛸','🍓','🌵','🧦','🦋','👑']).slice(0,6),story=[]
 function draw(){
 view(2,title('Фантазия','Режиссёр Катя')+'<p>Собери из значков три кадра. Придумай вслух, как герой попал в переделку и что его спасло.</p><div class="card big">'+[0,1,2].map(i=>story[i]||'◌').join(' → ')+'</div><div class="board">'+icons.map(v=>btn(v,()=>{if(story.length<3)story.push(v);draw()})).join('')+'</div>'+stack(btn('↶ Убрать кадр',()=>{story.pop();draw()}),btn('В альбом',()=>{if(story.length!==3)return toast('Добавь три кадра');S.art.unshift(story.join(' → '));S.art.length=Math.min(12,S.art.length);story=[];draw();toast('А теперь расскажи от лица злодея!')},'primary'))+S.art.map(v=>'<div class="card big">'+v+'</div>').join(''))
 }
 draw()
}
const puzzles=[
 ['Тёма сел между Искрой и рюкзаком. Рюкзак справа от Тёмы. Кто крайний слева?','Искра','Тёма','Рюкзак','Слева направо сидят Искра, Тёма и рюкзак.'],
 ['В шкафу вперемешку синие и красные носки. Сколько надо достать в темноте, чтобы точно нашлись два одного цвета?','3','2','4 пары','Первые два могут быть разными. Третий совпадёт с одним из них.'],
 ['Тёма расстроен и спрятался. Как узнать, хочет ли он компании, не вытаскивая его силой?','Сесть рядом и подождать','Громко позвать весь экипаж','Потрясти коробку','Оставь ему выбор подойти самому.'],
 ['В рецепте на 4 оладьи нужно 2 ложки муки. Сколько ложек нужно на 10 таких оладий?','5','4','8','Одной ложки хватает на две оладьи.'],
 ['Тёма утверждает, что все коробки пусты. Как проще всего доказать, что он ошибся?','Показать коробку с котом','Найти сто пустых коробок','Взвесить кота','Одного примера с котом хватит, чтобы опровергнуть слово «все».']
]
function logic(){
 const i=pick(puzzles.map((_,i)=>i).filter(i=>!S.log.some(r=>r.id==='p'+i)))
 if(i===undefined)return view(2,title('Логика','Все загадки разгаданы!')+stack(btn('Сыграть во что-то другое',surprise)))
 const [q,a,b,c,why]=puzzles[i]
 ask({skill:'Житейские задачи',prompt:q,items:[a,b,c],answer:a,why},'p'+i,'',logic)
}
function unused(ts){return bank.filter(q=>ts.includes(q.t)&&!S.log.some(r=>r.id===q.id))}
function school(i){
 const list=unused(subjects[i][2])
 if(!list.length)return view(2,title(subjects[i][0],'Планета изучена!')+stack(btn('К другим планетам',lab)))
 const q=pick(list)
 ask({skill:topics[q.t],prompt:q.q,items:q.options,answer:q.a,why:q.why},q.id,q.photo?img(q.photo):'',()=>school(i))
}
function chapter(i){
 const s=stories[i],n=S.chapters[i]||0
 if(n>=s.tasks.length){
 if(!S.read.includes(i)){S.read.push(i);S.stars+=5}
 return view(1,title('Находка · '+s.reward,s.title)+img('q'+i+'-2')+'<p>'+s.end+'</p><div class="card"><h2>Учёные выяснили</h2><p>'+s.fact+'</p><a href="'+s.source+'" target="_blank" rel="noopener noreferrer">Исследование ↗</a></div><p>'+s.off+'</p>'+stack(btn('Карта полётов',mapPage)))
 }
 ask(s.tasks[n],'s'+i+'-'+n,img('q'+i+'-'+n),()=>chapter(i),()=>S.chapters[i]=n+1)
}
function ask(t,id,photo,next,advance){
 const tab=advance?1:2,words=[]
 function check(value){
 if(!value)return toast('Сначала добавь ответ')
 const ok=value===t.answer
 record(t.skill,ok,id);advance?.()
 if(ok)S.stars+=3
 view(tab,title(t.skill,ok?'Точно! +3 ⭐':'Разберём вместе')+clip(ok?'jump':'nod')+'<div class="card"><p>'+t.prompt+'</p><p>Твой ответ — '+escapeText(value)+'</p><b>Верный ответ — '+t.answer+'</b></div><p>'+t.why+'</p>'+stack(btn('Дальше →',next,'primary'),btn('Передохнуть',home)))
 }
 let controls
 if(t.type==='number')controls='<input id="answer" inputmode="numeric" maxlength="6" placeholder="Введи число">'+stack(btn('Проверить',()=>check($('#answer').value.trim()),'primary'))
 else if(t.type==='build')controls='<div id="words" class="card">Нажимай по порядку</div><div class="grid">'+t.items.map(v=>btn(v,()=>{if(words.length<8)words.push(v);$('#words').textContent=words.join(' ')})).join('')+'</div>'+stack(btn('Стереть',()=>{words.length=0;$('#words').textContent='…'}),btn('Готово',()=>check(words.join(' ')),'primary'))
 else controls=stack(...mix(t.items).map(v=>btn(v,()=>check(v))))
 view(tab,title(t.skill,advance?'Экспедиция':'Твой ход')+photo+'<p>'+t.prompt+'</p>'+controls+(t.hint?btn('💡 Подсказка',()=>toast(t.hint)):''))
}
