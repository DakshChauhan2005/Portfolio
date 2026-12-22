const $ = selector=>document.querySelector(selector)
const all = selector=>[...document.querySelectorAll(selector)]
const root=document.documentElement
const mobile=matchMedia('(max-width:767px)')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const header=$('header')
const menu=$('.toggle')
const nav=$('nav')

function toggleMenu(open) {
  document.body.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.firstChild.nodeValue=open?'Close ':'Menu '
  for (const el of all('main,footer,.brand,.resume,.skip')) el.inert=open
  header.classList.remove('hide')
  if(open) nav.querySelector('a').focus()
  else if(mobile.matches) menu.focus({preventScroll:true})
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true')
nav.onclick=e=>{if(mobile.matches && e.target.closest('a')) toggleMenu(false)}
document.addEventListener('keydown',e=>{
  if(!document.body.classList.contains('open')) return
  if(e.key==='Escape') toggleMenu(false)
  if(e.key==='Tab'){
    const first=nav.querySelector('a')
    if(e.shiftKey && document.activeElement===first){ e.preventDefault();menu.focus() }
    else if(!e.shiftKey && document.activeElement===menu){ e.preventDefault();first.focus() }
  }
})
function directory(){
  if(!mobile.matches)toggleMenu(false)
  for(const item of all('footer details')){
    item.open=!mobile.matches
    item.querySelector('summary').inert=!mobile.matches
  }
}
directory()
mobile.addEventListener('change',directory)

let lastY=0
function track(){
  header.classList.toggle('solid',scrollY>20)
  if(Math.abs(scrollY-lastY)>5||scrollY<10){
    header.classList.toggle('hide',mobile.matches && scrollY>lastY && scrollY>100 && !document.body.classList.contains('open'))
    lastY=scrollY
  }
}
window.addEventListener('scroll',track,{passive:true})
window.addEventListener('resize',track)
track()

function work(){
  const cards=all('.project'), thumbs=all('.thumb')
  if(!thumbs.length)return
  const showcase=$('#showcase')
  const controls=$('.project-controls')
  let selected=0
  function choose(index,direction=0){
    selected=index
    if(direction)showcase.dataset.direction=direction>0?'next':'prev'
    thumbs.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===selected))
      cards[i].hidden=i!==selected
    })
    if(direction){
      const url=new URL(location.href)
      url.searchParams.set('project',thumbs[index].dataset.id)
      history.replaceState(history.state,'',url)
    }
  }
  function step(delta){
    choose((selected+delta+cards.length)%cards.length,delta)
  }
  const initial=new URLSearchParams(location.search).get('project')
  choose(Math.max(0,thumbs.findIndex(b=>b.dataset.id===initial)))
  $('.prev').onclick=()=>step(-1)
  $('.next').onclick=()=>step(1)
  controls.onkeydown=event=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
      event.preventDefault()
      step(event.key==='ArrowRight'?1:-1)
    }
  }
  thumbs.forEach((b,i)=>b.onclick=()=>{
    choose(i,i-selected)
    if(controls.getBoundingClientRect().top<header.offsetHeight){
      controls.scrollIntoView({block:'start'})
      controls.querySelector('.next').focus({preventScroll:true})
    }
  })

  // Leave vertical scrolling and multi-touch zoom to the browser.
  let start
  showcase.addEventListener('touchstart',event=>{
    start=event.touches.length===1?event.touches[0]:null
  },{passive:true})
  showcase.addEventListener('touchcancel',()=>{start=null})
  showcase.addEventListener('touchend',event=>{
    if(!start)return
    const end=event.changedTouches[0]
    const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
    start=null
    if(Math.abs(dx)<48||Math.abs(dx)<1.6*Math.abs(dy))return
    if(event.cancelable)event.preventDefault()
    step(dx<0?1:-1)
  },{passive:false})
}
function disclosures(){
  const buttons=all('.skill button')
  for(const button of buttons)button.nextElementSibling.inert=true
  buttons.forEach(button=>button.onclick=()=>{
    const opening=button.getAttribute('aria-expanded')!=='true'
    buttons.forEach(b=>{
      const open=b===button&&opening
      b.setAttribute('aria-expanded',String(open))
      b.nextElementSibling.inert=!open
    })
  })
}
function composeEmail(event){
  event.preventDefault()
  const form = event.currentTarget
  const fields = new FormData(form)
  const subject = encodeURIComponent(fields.get('subject').trim())
  const body = encodeURIComponent(fields.get('message').trim()+'\n\n'+fields.get('name').trim())
  location.href = form.action+'?subject='+subject+'&body='+body
}

// Run each canvas only while it is on screen. Keep its phase across pauses.
function canvasMotion(canvas,createScene){
  if(!canvas)return
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const draw=createScene(ctx)
  let paused=true,visible=!window.IntersectionObserver,frame=0,elapsed=0,last=0
  let w,h,ratio
  function render(){
    ctx.clearRect(0,0,w,h)
    draw(elapsed,w,h,paused)
  }
  function paint(now){
    frame=requestAnimationFrame(paint)
    if(now-last<32)return
    elapsed+=Math.min(now-last,80)/1000
    last=now
    render()
  }
  function resize(){
    const scale=Math.min(devicePixelRatio,2)
    if(w===canvas.clientWidth&&h===canvas.clientHeight&&ratio===scale)return
    w=canvas.clientWidth;h=canvas.clientHeight;ratio=scale
    canvas.width=Math.round(w*ratio)
    canvas.height=Math.round(h*ratio)
    ctx.scale(ratio,ratio)
    render()
  }
  function sync(){
    cancelAnimationFrame(frame)
    if(!paused&&visible&&!document.hidden){
      last=performance.now()
      frame=requestAnimationFrame(paint)
    }
  }

  resize()
  if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas)
  window.addEventListener('resize',resize)
  document.addEventListener('visibilitychange',sync)
  if(window.IntersectionObserver){
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      sync()
    }).observe(canvas)
  }
  return value=>{paused=value;sync();if(paused)render()}
}

// Keep the poster still. Only the faint points of light drift upward.
function heroSky(ctx){
  const stars=Array.from({length:230},()=>({
    x:Math.random(), y:Math.random(), speed:Math.random()*.02+.004,
    radius:Math.random()**3*1.1+.25, phase:Math.random()*Math.PI*2
  }))
  return (elapsed,w,h,paused)=>{
    if(paused)return
    ctx.fillStyle='white'
    for(const star of stars){
      const t=(star.y+elapsed*star.speed)%1
      const y=(1-t)*h
      const x=star.x*w+Math.sin(star.phase+elapsed*.26)*15
      const fade=Math.min(1,t*6,(1-t)*5)
      ctx.globalAlpha=fade*(.38+.29*Math.sin(star.phase+elapsed*1.6))
      ctx.beginPath()
      ctx.arc(x,y,star.radius,0,Math.PI*2)
      ctx.fill()
    }
  }
}

function magneticLinks(){
  const precise=matchMedia('(hover:hover) and (pointer:fine)')
  for(const el of all('.bar,.line,.outline,.resume')){
    let box
    function reset(){
      box=null
      el.style.removeProperty('translate')
    }
    el.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse'||!precise.matches||reduce.matches||!root.classList.contains('playing'))return
      box??=el.getBoundingClientRect()
      const x=(event.clientX-box.left)/box.width-.5
      const y=(event.clientY-box.top)/box.height-.5
      el.style.translate=`${x*12}px ${y*7}px`
    })
    for(const type of ['pointerleave','pointercancel','pointerdown','focus'])el.addEventListener(type,reset)
    precise.addEventListener('change',reset)
    reduce.addEventListener('change',reset)
  }
}

function motion(){
  const buttons=all('.motion')
  const pauseSky=canvasMotion($('#sky'),heroSky)
  const pauseTerrain=canvasMotion($('#terrain'),terrain)
  let paused
  const observer=window.IntersectionObserver && Element.prototype.animate && new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      observer.unobserve(target)
      if(paused)continue
      const portrait=target.classList.contains('portrait')
      const text=target.matches('h2,h3,p,.timeline li')
      const start=portrait?'translateY(3%) scale(.97)':text?'translateY(20px)':'translateY(12px)'
      const frames=[{opacity:0,transform:start},{opacity:1,transform:'none'}]
      if(target.matches('h2,h3')){
        frames[0].clipPath='inset(-10% -5% 100%)'
        frames[1].clipPath='inset(-10% -5% -10%)'
      }
      target.animate(frames,{duration:portrait?1050:text?720:540,easing:'cubic-bezier(.22,1,.36,1)'})
    }
  },{rootMargin:'0px 0px -5% 0px'})
  if(observer){
    const reveals=all('[data-reveal],.prose h2,.prose p,.homepage .metadata h3,.homepage .metadata p').flatMap(el=>
      el.matches('.intro-copy,.story,#contact>div')?[...el.querySelectorAll('h2,h3,p')]:[el])
    reveals.forEach(el=>observer.observe(el))
  }
  function setPaused(value){
    paused=value
    root.classList.toggle('paused',value)
    root.classList.toggle('playing',!value)
    $('#navigation-motion').media=value?'not all':'(prefers-reduced-motion:no-preference)'
    for(const button of buttons){
      button.title=value?'Play motion':'Pause motion'
      button.setAttribute('aria-label',button.title)
    }
    if(value){
      for(const el of all('.bar,.line,.outline,.resume'))el.style.removeProperty('translate')
      document.getAnimations().forEach(a=>a.cancel())
    }
    pauseSky?.(value)
    pauseTerrain?.(value)
  }
  let preference
  try{preference=localStorage.getItem('pause')}catch{}
  setPaused(reduce.matches||preference==='true')
  for(const button of buttons)button.onclick=()=>{
    setPaused(!paused)
    preference=String(paused)
    try{localStorage.setItem('pause',String(paused))}catch{}
  }
  reduce.addEventListener('change',e=>setPaused(e.matches||preference==='true'))
  if(!window.IntersectionObserver)return
  const loops=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.classList.toggle('offscreen',!entry.isIntersecting)
  })
  for(const el of all('.ticker,.dots,.hero-foot'))loops.observe(el)
}

function terrain(c){
  // Keep the jagged profile fixed in each contour's local coordinates.
  // Extra samples at both edges allow the ridges to drift without gaps.
  const hill=(x,mid,width)=>Math.exp(-(((x-mid)/width)**2))
  const ridges=Array.from({length:60},(_,layer)=>{
    const z=layer/60,depth=(1-z)**1.3
    const points=Array.from({length:157},(_,i)=>{
      const x=(i-4)/148
      const a=x+z*.1
      const mountain=.44*hill(a,.56,.075)+.34*hill(a,.97,.09)+.21*hill(a,.42,.07)+.14*hill(a,.73,.09)
      const detail=.028*Math.sin(a*66+z*8)+.01*Math.sin(a*211+z*22)+.024*Math.sin(a*32-z*8)
      return {x,altitude:.18-z*.25+(mountain+detail)*depth}
    })
    return {z,depth,points,color:'rgba(217,217,217,'+(.22+.57*(1-z))+')'}
  })

  return (time,w,h)=>{
    const small=w<768,height=small?310:h
    const radius=Math.min(height*.124,w*.09)
    const cx=w*.75,cy=h-height*.67
    c.strokeStyle='#eee8';c.lineWidth=.6
    for(let i=-11;i<=11;i++){
      const n=i/12,r=radius*Math.sqrt(1-n*n)
      c.beginPath();c.ellipse(cx,cy+radius*n,r,r*.10,0,0,Math.PI*2);c.stroke()
      c.beginPath();c.ellipse(cx,cy,Math.abs(n)*radius,radius,0,0,Math.PI*2);c.stroke()
    }
    c.fillStyle='#050505'
    for(const {z,depth,points,color} of ridges){
      // Phase delays carry the wave from the skyline toward the foreground.
      const phase=time*.72-z*5
      const drift=.016*Math.sin(phase)+.006*Math.sin(time*.43-z*8)
      const swell=time*1.08-z*9
      c.beginPath()
      for(const {x,altitude} of points){
        const wave=.032*Math.sin(phase-x*13)+.012*Math.sin(swell-x*29)
        c.lineTo((x+drift)*w,h-height*(altitude+wave*depth))
      }
      c.lineTo(w,h);c.lineTo(0,h);c.fill()
      c.strokeStyle=color;c.stroke()
    }
    if(!small){
      const mask=c.createLinearGradient(0,0,w*.65,0)
      mask.addColorStop(0,'#050505');mask.addColorStop(Math.max(.53,310/(w*.65)),'#050505f2');mask.addColorStop(1,'#05050500')
      c.fillStyle=mask;c.fillRect(0,0,w,h)
    }
  }
}
work()
disclosures()
$('#connect form')?.addEventListener('submit',composeEmail)
if($('#time')){
  const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'})
  const tick=()=>{$('#time').textContent=time.format(new Date())+' IST'}
  tick()
  setInterval(tick,1000)
}
motion()
magneticLinks()
