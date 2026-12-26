const anagrams=`ТЕЛЕСКОП|Подтягивает к глазам далёкие звёзды.|Тёма посмотрел в него с другой стороны. Теперь до миски три километра.
ПЫЛЕСОС|Домашний ураган с длинным хоботом.|Тёма назвал его Драконом Ковровым. Победить можно одной кнопкой.
БУМЕРАНГ|Его бросают именно затем, чтобы он вернулся.|Вот бы с домашней работой было наоборот.
ПАРАШЮТ|Купол, который замедляет падение.|Тёма проверил на булочке. Булочка приземлилась маслом на кота.
ХАМЕЛЕОН|Ящерица, способная менять цвет кожи.|Сыграл с Тёмой в прятки. Тёма до сих пор водит.
КАЛЕНДАРЬ|В нём можно найти и пятницу, и февраль.|Кот исправил все дни на «кормитьник».
БУТЕРБРОД|Съедобная конструкция с фундаментом из хлеба.|Тёма провёл раскопки. Найден древний слой колбасы.
ЛАБИРИНТ|Место, где даже правильный поворот может вести в тупик.|Тёма прошёл его за три секунды. По стенкам сверху.
БИНОКЛЬ|Две маленькие подзорные трубы для одной пары глаз.|Наконец-то видно, кто в соседнем доме открывает холодильник!
ТЕРМОМЕТР|Прибор, который скажет, насколько жарко, но сам не вспотеет.|У супа высокая температура. Тёма прописал ему постельный режим.
ПЕРИСКОП|Глаз подлодки, который выглядывает из воды.|Тёма просит такой же, чтобы следить за столом из-под стола.
КАРУСЕЛЬ|На ней можно долго ехать и вернуться точно туда же.|Тёма догонял свой хвост. Поездка обошлась бесплатно.
ЗЕРКАЛО|В нём левое ухо твоего двойника кажется правым.|Тёма познакомился с очень красивым котом. Смущает, что тот передразнивает.
ДИНОЗАВР|Древний ящер, у которого не было шанса сделать селфи.|Зато в музей он попал даже без билета.
МИКРОСКОП|С ним можно увидеть, например, клетки кожицы лука.|Искра нашла под ним долю секунды, когда Тёма не хотел есть.
НЕВЕСОМОСТЬ|Состояние, в котором даже гиря не давит на ладонь.|Уборка отменяется. Пыль выше пылесоса.
КОНСТРУКТОР|И создатель машин, и набор деталей для сборки.|Тёма собрал ракету. Остались лишние детали. Двигатель и ракета.
ЭКСПЕДИЦИЯ|Путешествие с исследовательской целью.|Отряд ушёл под диван и вернулся с двумя носками разных эпох.
ГОЛОВОЛОМКА|Задача, над которой приходится хорошенько подумать.|Как влезть в коробку вдвое меньше тебя? Тёма решил. Коробка не выдержала.
ФОТОАППАРАТ|У него есть объектив, а вместо воспоминаний — снимки.|Из 40 семейных снимков 39 — крупный план кошачьего носа.
СЕКУНДОМЕР|Его запускают на старте и останавливают на финише.|От кухни до миски за 0,3 секунды. Повторить рекорд мешает сытость.
ХОЛОДИЛЬНИК|Место, где продукты хранятся благодаря низкой температуре.|Тёма открыл дверь 12 раз. Меню так и не обновилось.
КЛАВИАТУРА|Бывает и у пианино, и у компьютера.|Тёма написал первый роман. Называется «Ыыыыыыыыыы».
КАНИКУЛЫ|Перерыв в учёбе, который почему-то короче, чем кажется.|Искра вычислила, что июль длится примерно три вторника.`.split('\n').map(l=>l.split('|'))
const nests=`КОСМОНАВТ|МОСТ|Соединяет берега|ТАНК|Бронемашина с башней|ВОСК|Из него пчёлы строят соты
ЭЛЕКТРОСТАНЦИЯ|ЛЕНТА|Её вплетают в косу|СЕТКА|Полотно из ячеек|РАЦИЯ|Переносной прибор для переговоров по радио
ПУТЕШЕСТВИЕ|ПЕСТ|Толкушка для ступки|ШЕСТ|Длинная палка для прыжков|ТЕСТ|Проверка знаний или испытание прибора
КАРТОФЕЛИНА|ФОНАРИ|Они освещают улицу ночью|КАРТА|На ней ищут города|ТАРЕЛКА|Посуда для второго блюда
АВТОМОБИЛЬ|ЛОТО|Игра с бочонками и числами|БИТВА|Сражение двух армий|МОЛОТ|Тяжёлый инструмент кузнеца
САМОКАТ|МАСКА|Скрывает лицо на карнавале|СКАТ|Плоская морская рыба|АТОМ|Частица с крошечным ядром
БИБЛИОТЕКА|БЕЛКА|Рыжая любительница орехов|БОКАЛ|Стеклянный сосуд на ножке|БАЛЕТ|Спектакль на языке танца
ПРОСТОКВАША|СТРОКА|Один ряд букв в тексте|СПОРТ|Общее название для тенниса и футбола|ШТОРА|Её задёргивают на окне
ШОКОЛАДКА|ШКОЛА|Там перемены объявляют звонком|ЛОДКА|Плывёт на вёслах|КЛАД|Зарытые сокровища
АККОРДЕОН|ДРАКОН|Огнедышащий герой сказок|КРОНА|Верхушка дерева с ветвями|ОРДЕН|Награда за заслуги
ЭКСКАВАТОР|СОВА|Ночная птица с бесшумным полётом|АВТОР|Создатель книги или песни|ВАТА|Пушистый материал из волокон хлопка
ТРАНСПОРТ|СПОР|Словесное состязание мнений|ТРОПА|Узкая лесная дорожка|ПОСТ|Место часового`.split('\n').map(l=>l.split('|'))


const wordModes=['Анаграммы','Слова из слова','Кроссворды']
const jokes=['Кот проверил ответ лапой. Печать немного мохнатая.','Тёма съел запятую. Говорит, на вкус как пауза.','Искра, запиши! У Кати мозг работает быстрее, чем я бегу на звук пакета.','Я тоже знаю длинное слово. Мяяяяяяяяяяяу!','Собрал из букв слово «диета». Разобрал обратно.','Вчера учил падежи. Сегодня падаю с дивана по всем правилам.','Учитель спросил, где подлежащее. Тёма лёг под стол.','Нашёл корень слова. Поливаю третий день.']
const W=S.wordClub??={done:{},help:{},current:{},visits:0}
function setOf(m,i){
 if(m===0)return [{word:anagrams[i][0],clue:anagrams[i][1]}]
 if(m===1)return [1,3,5].map(k=>({word:nests[i][k],clue:nests[i][k+1]}))
 return grids[i].list
}
const packs=m=>[anagrams,nests,grids][m]
const solved=(m,i,j)=>!!W.done[[m,i,j]]
const countPack=(m,i)=>setOf(m,i).filter((_,j)=>solved(m,i,j)).length
const complete=(m,i)=>countPack(m,i)===setOf(m,i).length
const left=m=>packs(m).map((_,i)=>i).filter(i=>!complete(m,i))
function club(){
 view(2,'<div class="whero"><div class="badge">9–11 лет · без таймера</div><h1>Словесная орбита</h1><p>«Я сел на словарь. Теперь я кот с большим словарным запасом».</p></div>'+stack(...wordModes.map((name,m)=>btn('<b>'+['🌀','🧩','✏️'][m]+' '+name+'</b><small>'+['Распутай буквы по загадке','Найди три слова в одном','Заполняй слова на пересечениях'][m]+'</small><span>'+(packs(m).length-left(m).length)+' / '+packs(m).length+' ›</span>',()=>chooseMode(m),'woption')),btn('← Все игры',lab)))
}
function chooseMode(m){
 const free=left(m)
 if(!free.length)return view(2,title('Коллекция собрана',wordModes[m]+' ✓')+'<p>Все задания разгаданы. Тёма требует внести слово «мурчательно» в словарь!</p>'+stack(btn('Другие режимы',club,'primary')))
 if(m===0)return startPack(m,free.includes(W.current[m])?W.current[m]:pick(free))
 view(2,title('Словесная орбита',wordModes[m])+stack(...packs(m).map((pack,i)=>btn((m===1?pack[0]:pack.icon+' '+pack.name)+' · '+countPack(m,i)+'/'+setOf(m,i).length+(complete(m,i)?' ✓':''),()=>complete(m,i)?toast('Уже разгадано!'):startPack(m,i),W.current[m]===i&&!complete(m,i)?'primary':'')),btn('← К словам',club)))
}
function startPack(m,i){
 W.current[m]=i
 const list=setOf(m,i)
 const j=list.findIndex((_,k)=>!solved(m,i,k))
 if(j>=0)round(m,i,j)
 else chooseMode(m)
}
const coord=(r,k)=>[r.x+(r.v?0:k),r.y+(r.v?k:0)].join()
function boardHTML(i,j){
 const list=grids[i].list, cells={}
 let width=0,height=0
 list.forEach((r,n)=>[...r.word].forEach((c,k)=>{
  const key=coord(r,k),[x,y]=key.split(',').map(Number)
  width=Math.max(width,x+1);height=Math.max(height,y+1)
  const cell=cells[key]??={x,y,nums:[],letter:'',ids:[]}
  if(!k)cell.nums.push(n+1)
  if(solved(2,i,n))cell.letter=c
  else cell.ids.push(n)
  if(n===j)cell.active=k
 }))
 const html=Object.values(cells).map(({x,y,nums,letter,ids,active})=>{
  const target=ids.find(n=>n!==j)
  return `<button style="grid-area:${y+1}/${x+1}" class="${active!=null?'focus':''} ${letter?'fixed':''}" ${active!=null?'data-slot="'+active+'"':''} ${target!=null?'data-switch="'+target+'"':''} aria-label="Столбец ${x+1}, строка ${y+1}"><sup>${nums.join('/')}</sup><b>${letter}</b></button>`
 }).join('')
 return '<div class="cross" style="--width:'+width+';--height:'+height+'">'+html+'</div>'
}
function laugh(){
 return `<button class="katya" type="button" aria-label="Катя хохочет. Повторить смех" onclick="replayLaugh(this)">
 <span class="katya-frame"><img src="katya.png" alt="" onload="replayLaugh(this.closest('button'))"></span>
 <i aria-hidden="true">Ха!</i><i aria-hidden="true">Хи-хи!</i><em aria-hidden="true">↻</em></button>`
}
function replayLaugh(button){
 if(!button)return
 button.classList.remove('laughing')
 void button.offsetWidth
 button.classList.add('laughing')
}
function peek(){
 const el=document.createElement('aside')
 el.className='peek';el.setAttribute('aria-hidden','true')
 el.innerHTML=kitten()+'<b>'+pick(['Кусь!','Мяу?!','Я всё видел!','Тут рыба?','Апчхи!'])+'</b>'
 el.querySelector('.cat').removeAttribute('tabindex')
 page.append(el);catSounds.sound('meow')
 setTimeout(()=>el.remove(),2300)
}
function round(m,i,j){
 const list=setOf(m,i),r=list[j],id=[m,i,j].join(),answer=r.word
 if(solved(m,i,j))return startPack(m,i)
 const known={}
 if(m===2)list.forEach((a,n)=>{if(solved(m,i,n))[...a.word].forEach((c,k)=>known[coord(a,k)]=c)})
 const base=[...answer].map((c,k)=>m===2?known[coord(r,k)]||'':'')
 const missing=[...answer].filter((_,k)=>!base[k])
 const source=m===1?[...nests[i][0]]:[...missing]
 if(m===2)source.push(...mix([...'АБВГДЕЖЗИКЛМНОПРСТУХЧШЯ'].filter(c=>!answer.includes(c))).slice(0,2))
 let tiles=mix(source),chosen=[]
 if(m===0&&tiles.join('')===missing.join(''))tiles.push(tiles.shift())
 const other=list.map((_,n)=>n).filter(n=>n!==j&&!solved(m,i,n))
 const heading=m===0?'Анаграмма':m===1?nests[i][0]:grids[i].name
 const progress=countPack(m,i)
 const caption=m===0?(anagrams.length-left(0).length)+' / '+anagrams.length:progress+' / '+list.length
 const clue=(m===2?(j+1)+(r.v?' ↓ ':' → '):'')+r.clue
 const board=m===2?boardHTML(i,j):''
 view(2,`<div class="round"><div class="wtop">${btn('‹ Слова',club)} <strong>${heading}</strong><small>${caption}</small></div>
 ${board}
 <div class="wclue">${clue}</div>
 <div class="slots" style="--n:${answer.length}">${base.map((c,k)=>'<button class="'+(c?'given':'')+'" data-index="'+k+'">'+c+'</button>').join('')}</div>
 <div class="rack"></div>
 <div class="wtools"><button id="undo">⌫</button><button id="hint">💡 Буква</button><button id="shuffle">🔀</button>${other.length?btn('Другая ›',()=>round(m,i,other.find(n=>n>j)??other[0])):''}</div>
 <button class="primary verify">Проверить</button>
 <div class="wmsg" role="status">${['Используй все буквы.','Выбери только нужные буквы. После разгадки они вернутся.','Две буквы лишние. Загадку можно сменить в сетке.'][m]}</div></div>`)
 const msg=$('.wmsg')
 const slots=[...page.querySelectorAll('.slots button')]
 const filled=()=>{let n=0;return base.map(c=>c||tiles[chosen[n++]]||'')}
 function draw(){
  const chars=filled()
  slots.forEach((s,k)=>{
   if(s.textContent!==chars[k]){
    s.textContent=chars[k]
    if(chars[k]&&!matchMedia('(prefers-reduced-motion: reduce)').matches)s.animate([{transform:'translateY(14px) scale(.6)'},{transform:'scale(1.12)'},{transform:'none'}],{duration:240})
   }
   const cell=page.querySelector('[data-slot="'+k+'"] b')
   if(cell)cell.textContent=chars[k]
  })
  page.querySelectorAll('.rack button').forEach((el,k)=>el.disabled=chosen.includes(k))
  $('.verify').disabled=chosen.length!==missing.length
 }
 function rack(){
  $('.rack').innerHTML=tiles.map((c,k)=>'<button style="--k:'+k+'">'+c+'</button>').join('')
  page.querySelectorAll('.rack button').forEach((el,k)=>el.onclick=()=>{
   if(chosen.length>=missing.length){msg.textContent='Нажми на букву в ответе, чтобы убрать её.';return}
   chosen.push(k);msg.textContent='';draw()
  })
  draw()
 }
 slots.forEach((el,k)=>el.onclick=()=>{if(!base[k]){chosen.splice(base.slice(0,k).filter(c=>!c).length,1);draw()}})
 page.querySelectorAll('[data-switch]').forEach(el=>el.onclick=()=>round(m,i,+el.dataset.switch))
 $('#undo').onclick=()=>{chosen.pop();draw()}
 $('#shuffle').onclick=()=>{
  const order=mix(tiles.map((_,k)=>k))
  tiles=order.map(k=>tiles[k]);chosen=chosen.map(k=>order.indexOf(k));rack()
 }
 $('#hint').onclick=()=>{
  const k=missing.findIndex((c,n)=>tiles[chosen[n]]!==c)
  if(k<0){msg.textContent='Можно проверять!';return}
  chosen.length=k
  chosen.push(tiles.findIndex((c,n)=>c===missing[k]&&!chosen.includes(n)))
  W.help[id]=true;save();draw();msg.textContent='Искра показала следующую букву.'
 }
 $('.verify').onclick=()=>{
  if(filled().join('')!==answer){
   W.help[id]=true;save()
   const k=missing.findIndex((c,n)=>tiles[chosen[n]]!==c)
   chosen.length=k;draw()
   msg.textContent=k?'Начало верное! Тёма стряхнул лишние буквы лапой.':'Буквы сыграли в прятки. Начни с другой буквы или открой подсказку.'
   return
  }
  if(W.done[id])return
  W.done[id]=true
  const end=complete(m,i),bonus=3+(m===2&&end?7:m===1&&end?2:0)
  S.stars+=bonus;record(wordModes[m],!W.help[id],'w'+id)
  const punch=m===0?anagrams[i][2]:pick(jokes.filter(s=>s!==W.lastJoke))
  W.lastJoke=punch
  const next=()=>end?chooseMode(m):startPack(m,i)
  view(2,`<div class="solved">${title('+'+bonus+' ⭐ · '+(end&&m!==0?'Всё разгадано!':'Слово найдено!'),[...answer].map((c,k)=>'<span style="--k:'+k+'">'+c+'</span>').join(''))}
  ${m===2&&end?boardHTML(i,j):laugh()}<div class="card">${punch}</div>
  ${stack(btn(end?(m===0?'Следующая анаграмма ›':'К выбору заданий'):'Следующее слово ›',next,'primary'),btn('Все игры со словами',club))}</div>`)
 }
 rack()
 W.visits++;save()
 if(W.visits===2||Math.random()<.2){
  const t=setTimeout(peek,1300+Math.random()*1800)
  cleanup=()=>clearTimeout(t)
 }
}
function katyaPreview(){
 view(2,'<div class="solved">'+title('Словесная орбита','Катя и Тёма')+laugh()+'<div class="card">Тёма написал первый роман на клавиатуре. Называется «Ыыыыыыыыыы».</div><p class="muted">Нажми на Катю, чтобы рассмешить её ещё раз.</p>'+stack(btn('Играть со словами',club,'primary'),btn('К Тёме',home))+'</div>')
}
