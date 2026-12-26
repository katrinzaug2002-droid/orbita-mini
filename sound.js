// Unlock sound on a real gesture, including in Telegram's mobile webview.
const catSounds=(()=>{
 let ctx,active,nextMeow=0,roomTimer,version=0
 const files={},button=$('#sound')
 function refresh(){
  button.textContent=S.muted?'🔇':'🔊'
  button.setAttribute('aria-label',S.muted?'Включить звуки':'Выключить звуки')
  button.setAttribute('aria-pressed',String(!S.muted))
 }
 function unlock(){
  if(S.muted||document.hidden)return
  try{
   if(!ctx&&location.protocol!=='file:'){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    for(const name of ['purr','meow'])files[name]=fetch(name+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).catch(()=>null)
   }
   if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})
  }catch{ctx=null}
 }
 function stop(){
  version++
  clearTimeout(roomTimer)
  if(active){active.stop();active=null}
 }
 async function sound(name){
  if(S.muted||document.hidden)return
  const purring=name==='purr'
  if(active&&(active.name===name||!purring))return
  if(!purring&&performance.now()<nextMeow)return
  stop()
  const token=version
  const item=active={name,stop(){}}
  const end=()=>{if(active===item)active=null}
  const volume=purring?.93:.38
  const buffer=await files[name]
  if(token!==version||document.hidden)return
  if(buffer&&ctx.state==='running'){
   const src=ctx.createBufferSource(),gain=ctx.createGain(),t=ctx.currentTime
   src.buffer=buffer
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(volume,t+(purring?.35:.02))
   gain.gain.setValueAtTime(volume,t+buffer.duration-(purring?.4:.08))
   gain.gain.linearRampToValueAtTime(0,t+buffer.duration)
   src.connect(gain).connect(ctx.destination);src.onended=end;src.start()
   item.stop=()=>{gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setTargetAtTime(0,ctx.currentTime,.01);src.stop(ctx.currentTime+.05)}
  }else{
   const clip=new Audio(name+'.mp3')
   clip.volume=volume;clip.onended=end;clip.onerror=end
   item.stop=()=>clip.pause()
   try{await clip.play()}catch{end();return}
  }
  nextMeow=performance.now()+(purring?12000:30000)
 }
 function room(){
  clearTimeout(roomTimer)
  if(S.muted||document.hidden||!$('.room')||Math.random()>.45)return
  roomTimer=setTimeout(()=>{if($('.room')&&ctx?.state==='running')sound('meow')},9000+Math.random()*16000)
 }
 button.onclick=()=>{
  S.muted=!S.muted;stop();refresh();save()
  if(!S.muted){unlock();nextMeow=0;sound('meow')}
 }
 for(const evt of ['pointerdown','click','keydown'])document.addEventListener(evt,unlock,true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 refresh()
 return {stop,room,sound}
})()
