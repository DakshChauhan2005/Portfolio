import {cpSync, existsSync, mkdirSync, writeFileSync} from 'node:fs'
import {profile as me, projects as catalog, skills, timeline} from './content.js'

const projects = catalog.filter(p=>p.featured!==false)
const byId = id=>catalog.find(p=>p.id===id)
const basePath = process.env.PAGES_BASE_PATH || ''

mkdirSync('dist',{recursive:true})
for (const item of ['assets','style.css','app.js']) cpSync(item,'dist/'+item,{recursive:true})

const pad = n=>String(n).padStart(2,'0')
const resume = me.resume && existsSync(me.resume) ? me.resume : null
const request = 'mailto:'+me.email+'?subject=R%C3%A9sum%C3%A9%20request'
const availability = me.availability ? `<span class="availability mono">${me.availability}</span>` : ''
const icons = {
  arrow:'M4 12h16m-7-7 7 7-7 7', out:'M5 19 19 5M6 5h13v13',down:'M12 2v19m-7-7 7 7 7-7',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22 18 17 18 7 12 2Z',
  plus:'M4 12h16M12 4v16'
}
const icon = id=>`<svg class="icon ${id}" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[id]}"/></svg>`
const link = (label,href,cls='bar',i='out')=>`<a href="${href}" class="${cls} mono">${label} ${icon(i)}</a>`
const sections = {index:'Home',about:'About',projects:'Projects',contact:'Contact'}
const logo = '<img class="logo" alt="Daksh Chauhan" src="assets/mark.svg" width="54" height="32">'
const portrait = `<img src="${me.portrait}" loading="lazy" alt="Illustrated portrait of Daksh Chauhan in a dark shirt against a painted circle" width="1254" height="1254">`
function page(file, title, desc, body, section=file){
  const home = file==='index'
  const nav = Object.entries(sections).map(([id,label])=>`<a href="${id}.html" ${id===section?'aria-current="page"':''}>${label}</a>`).join('')
  const res = resume?`href="${resume}" download`:`href="contact.html"`
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${file==='404'?'<meta name="robots" content="noindex">':''}
<title>${title} — ${home?me.role:me.name}</title><meta name="description" content="${desc}">
<meta name="theme-color" content="#050505"><link rel="icon" href="assets/mark.svg">
<style id="navigation-motion" media="(prefers-reduced-motion:no-preference)">@view-transition{navigation:auto}</style>
<script>try{if(localStorage.getItem('pause')==='true')document.getElementById('navigation-motion').media='not all'}catch{}</script>
<link rel="preload" href="assets/inter.woff2" as="font" type="font/woff2" crossorigin>
${home?['daksh-display','water-brush'].map(font=>`<link rel="preload" href="assets/${font}.woff2" as="font" type="font/woff2" crossorigin>`).join(''):''}
<link rel="stylesheet" href="style.css"><script defer src="app.js"></script>
<noscript><style>
  .toggle,.motion,.strip,.project-controls{display:none}
  #showcase article[hidden]{display:grid!important;margin-top:30px}
  .panel{grid-template-rows:1fr}.panel>div{opacity:1;transform:none}
  .skill button svg{display:none}
  @media(max-width:767px){nav{display:flex;top:100%;padding:0 var(--frame);height:44px;justify-content:space-between;gap:0}nav a{font:12px Inter,sans-serif;letter-spacing:0;padding:0;border:none}nav a:before{display:none}:root{scroll-padding-top:120px}}
</style></noscript>
</head><body class="${home?'homepage':file===section?'inner '+file:'reader'}">
<a class="skip" href="#main">Skip to content</a>
<header>
<a class="brand" href="index.html" aria-label="Daksh Chauhan home">${logo}</a>
<nav id="menu" aria-label="Primary">${nav}</nav>
<div class="actions"><a class="resume" ${res}><span>${resume?'Resume':'Contact'}</span>${icon(resume?'download':'out')}</a>
<button class="toggle mono" aria-expanded="false" aria-controls="menu">Menu ${icon('plus')}</button></div>
</header>
<main id="main">${body}</main>
<footer>
<div class="directory">
<div>${logo}<h3>${me.name}</h3><p>${me.role}<br>${me.city}</p></div>
${[['Navigate',nav],['Projects',projects.map(p=>`<a href="${p.id}.html">${p.name}</a>`).join('')],['Connect',Object.entries({GitHub:me.github,LinkedIn:me.linkedin,LeetCode:me.leetcode,Email:'mailto:'+me.email}).map(([k,v])=>`<a href="${v}">${k} ${icon('out')}</a>`).join('')],['Resources',`<a href="${resume||request}">${resume?'Résumé (PDF)':'Request résumé'}</a><a href="about.html#skills">Skills</a>`]].map(([title,links],i)=>`<details open><summary class="mono">0${i+1} / ${title}${icon('plus')}</summary><div>${links}</div></details>`).join('')}
</div>
<div class="legal mono"><span>© ${new Date().getFullYear()} ${me.name}</span>${link('Back to top',home?'#home':'#main','back','down')}</div>
</footer></body></html>`
  // Missing URLs can be several directories deep. Keep same-document anchors local.
  writeFileSync('dist/'+file+'.html',file==='404'
    ?html.replace(/(href|src)="(?=assets\/|[\w-]+\.(?:html|js|css))/g,`$1="${basePath}/`)
    :html)
}
const rail = (label,number,title,copy)=>`<aside class="rail" data-reveal><div class="mono">■ &nbsp;${number} / ${label}</div><h2>${title}</h2><p>${copy}</p>${icon('plus')}</aside>`
function art(project, placement='feature'){
  const path = 'assets/showcase-'+project.id+'-'
  const sizes = {
    feature: '(max-width: 1023px) 90vw, (max-width: 1700px) 46vw, 760px',
    thumb: '(max-width: 520px) 90vw, (max-width: 767px) 45vw, 300px',
    detail: '(max-width: 1000px) 90vw, 900px'
  }
  const sources = [480,960,1672].map(w=>path+w+'.webp '+w+'w').join(', ')
  return `<img loading="lazy" src="${path}960.webp" srcset="${sources}" sizes="${sizes[placement]}"
    alt="${placement==='thumb'?'':project.alt}" width="1672" height="941">`
}
const tags = ['Node.js','React','MongoDB','JavaScript','LangChain','Express','Java','Socket.IO','Git','Pinecone'].map(x=>`<span>${x}</span>`).join('')

function masthead(id,headline,copy,target,action){
  const number=pad(Object.keys(sections).indexOf(id)+1)
  return `<section class="mast">
    <img fetchpriority="high" src="assets/${id}.webp" alt="">
    <div class="mast-copy">
      <div class="mono">// &nbsp; ${number} / ${sections[id]}</div>
      <h1>${headline}</h1>
      <p>${copy}</p>
      ${link(action,'#'+target,'line','down')}
    </div>
    ${id==='about'?'<button class="motion" aria-label="Pause motion" title="Pause motion"><span></span></button>':''}
  </section>`
}

function showcase(preview=false){
  const items=preview?projects.slice(0,1):projects
  return `<section id="work" class="paper"><div class="chapter">
  ${rail('Selected work',preview?'03':'01',preview?'Featured':'Projects',preview?'A closer look at my AI chat workspace.':'Web apps, developer tools and experiments in AI.')}
  <div class="spread">
    <div class="eyebrow mono">// &nbsp; ${preview?items[0].name:'Featured project'}
      ${items.length>1?`<div class="project-controls">
        <button class="prev" aria-label="Previous project" aria-controls="showcase">${icon('arrow')}</button>
        <button class="next" aria-label="Next project" aria-controls="showcase">${icon('arrow')}</button>
      </div>`:''}
    </div>
    <div id="showcase" aria-live="polite">
    ${items.map((p,i)=>`<article class="project" id="project-${p.id}" ${i?'hidden':''}>
      <div class="project-visual">
        <a href="${p.id}.html" class="media">${art(p)}</a>
        <div class="project-caption mono"><span>${p.type}</span>${preview?'':`<span>${pad(i+1)} / ${pad(items.length)}</span>`}</div>
      </div>
      <div class="metadata">
        <div><small class="mono">01 &nbsp; / &nbsp; Project</small><h3>${p.name}</h3><p>${p.summary}</p></div>
        <div><small class="mono">02 &nbsp; / &nbsp; Features</small><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul></div>
      </div>
      <div class="facts">
        <div><small class="mono">My role</small>${p.role}</div>
        <div><small class="mono">Tools</small>${p.tools}</div>
      </div>
      <div class="project-actions">
        <a class="bar mono" href="${p.id}.html"><span><span class="verb">View </span>case study</span>${icon('out')}</a>
        ${link('GitHub',me.github+'/'+p.repo,'project-link')}
        ${p.live?link('Live demo',p.live,'project-link'):''}
      </div>
    </article>`).join('')}
    </div>
    ${items.length>1?`<div class="strip" data-reveal><div class="strip-top mono">// &nbsp; All projects</div>
      <div class="thumbs">${items.map((p,i)=>`<button class="thumb" data-id="${p.id}" aria-controls="project-${p.id}" aria-pressed="${i===0}"><span>${art(p,'thumb')}</span>${p.name}</button>`).join('')}</div></div>`:''}
    ${preview?link('All projects','projects.html','line','arrow'):''}
  </div>
</div></section>`
}

const invitation = `<section id="contact">
  <canvas id="terrain" aria-hidden="true"></canvas>
  <button class="motion" aria-label="Pause motion" title="Pause motion"><span></span></button>
  <div data-reveal><div class="mono">+ &nbsp; Contact</div><h2>Let’s build<br><span>together.</span></h2>
  ${availability}${link('Get in touch','contact.html','outline','arrow')}
  <a class="address" href="mailto:${me.email}">${me.email}</a></div>
</section>`

page('index',me.name,'Full-stack developer in Lucknow, India. Explore my backend systems, AI tools and interactive web projects.',`
<section id="home" class="hero">
  <div class="scene"><img src="assets/hero-silhouette.webp" width="1586" height="992" alt="" fetchpriority="high"></div>
  <canvas id="sky" aria-hidden="true"></canvas>
  <div class="hero-top mono"><div>Design.<br>Develop.<br>Deploy.</div>
  <div class="location">${icon('globe')}<div>${me.city}<br><span id="time">UTC +05:30</span></div></div></div>
  <div class="heading"><p>${me.role}</p><h1>${me.name}</h1></div>
  <div class="crosses" aria-hidden="true">${icon('plus')}${icon('plus')}</div>
  <div class="hero-foot mono">
    <span class="index">01 <b></b> <span>04</span></span>
    <a href="#intro">Scroll to explore ${icon('down')}</a>
    <button class="motion" aria-label="Pause motion" title="Pause motion"><span></span></button>
  </div>
</section>
<section id="intro" class="paper">
  <div class="intro-top mono">// &nbsp; Introduction <b></b> 02 / 04</div>
  <div class="intro-copy" data-reveal><h2>Full-Stack Developer<span>building tools<br>for real people.</span></h2>
  <p>I’m Daksh, a developer in Lucknow, India. I build web apps and the systems behind them, from live chat to tools that help developers find their way through code.</p>
  <div class="intro-actions">${link('Selected work','projects.html','line','arrow')}${link('About me','about.html','line','arrow')}</div></div>
  <figure class="portrait intro-portrait" data-reveal>${portrait}</figure>
  <div class="intro-bottom mono">${availability || `<span>${me.city}</span>`}${icon('plus')}<span>Backend &nbsp; / &nbsp; Web &nbsp; / &nbsp; AI</span></div>
</section>
${showcase(true)}
${invitation}`)

page('about','About','Get to know Daksh Chauhan, a full-stack developer and B.Tech student in Lucknow.',`
${masthead('about','About me.','I’m Daksh Chauhan, a full-stack developer in Lucknow, India. I build web apps, backend systems and AI tools.','skills','Explore my skills')}
<section id="skills"><div class="chapter">
  ${rail('Profile','01','Skills','Full-stack developer and B.Tech student at Babu Banarasi Das University.')}
  <div class="spread">
    <div class="eyebrow mono">// &nbsp; Technical skills</div>
    <div class="bio">
    <figure class="portrait" data-reveal>${portrait}<figcaption class="mono">DC &nbsp; / &nbsp; Lucknow</figcaption></figure>
    <div class="skills" data-reveal>${skills.map(([name,summary,copy,id],i)=>`<div class="skill">
      <button aria-expanded="false" aria-controls="skill-${i}"><small class="mono">${pad(i+1)}</small><span>${name}<small>${summary}</small></span>${icon('plus')}</button>
      <div id="skill-${i}" class="panel"><div><p>${copy}</p>${byId(id)?link(byId(id).name,id+'.html','line'):''}</div></div></div>`).join('')}</div>
    </div>
    <div class="story" data-reveal><div><h3>Backend systems<br><span>& AI tools.</span></h3>
    <p>I’m studying for a B.Tech at Babu Banarasi Das University in Lucknow. I like working on the parts of an app where the interface and server have to agree. When is a message saved? Can someone trace an AI answer back to the code?</p>
    <p>Those questions shaped SnapSeek and Codebase Chat. Away from the browser, I work through data structures and algorithms in Java and experiment with sensors and ESP32 boards.</p></div>
    <div class="emblem" aria-hidden="true">${logo}</div></div>
    <div class="ticker"><div><div>${tags}</div><div aria-hidden="true">${tags}</div></div></div>
  </div>
</div></section>
<section id="resume">
  <div class="cv">
    <div><span class="mono">// &nbsp; 02 / Résumé</span><h2 data-reveal>Experience<br>& education.</h2>
    <ol class="timeline">${timeline.map(item=>`
      <li data-reveal>
        <div class="mono">${item.date} &nbsp; / &nbsp; ${item.type}</div>
        <h3>${item.title}</h3><p>${item.detail}</p>
      </li>`).join('')}
    </ol>
    ${link(resume?'Download résumé (PDF)':'Request résumé',resume||request,'line',resume?'download':'out').replace('<a ',resume?'<a download ':'<a ')}</div>
    <aside aria-hidden="true"><span class="mono">02</span>${icon('plus')}<div class="dots">${Array.from({length:100},(_,i)=>`<i style="--delay:${i%10*90+Math.floor(i/10)*45}ms"></i>`).join('')}</div></aside>
  </div>
</section>
${invitation}`)

page('projects','Projects','Selected web applications, AI assistants and developer tools by Daksh Chauhan.',`
${masthead('projects','Selected<br>projects.','From a chat that streams replies to a desktop that runs in your browser.','work','Browse projects')}
${showcase()}
${invitation}`)

page('contact','Contact','Contact Daksh Chauhan about projects, job opportunities or technical questions.',`
${masthead('contact','Let’s talk.','Have a role in mind, a project to discuss or a question about my code?','connect','Get in touch')}
<section class="paper" id="connect">
  <div class="channels" data-reveal>
    <div class="mono">01 &nbsp; / &nbsp; Direct contact</div>
    <h2>Reach me</h2>
    ${link(me.email,'mailto:'+me.email,'direct')}
    ${link('LinkedIn',me.linkedin,'direct')}
    ${link('GitHub',me.github,'direct')}
    <p>${me.city} &nbsp; / &nbsp; IST (UTC +05:30)</p>${availability}
  </div>
  <form action="mailto:${me.email}" method="post" enctype="text/plain" data-reveal>
    <div class="mono">02 &nbsp; / &nbsp; Email</div>
    <h2>Start a message</h2>
    <label>Your name<input name="name" autocomplete="name" required maxlength="80"></label>
    <label>Subject<input name="subject" required maxlength="140"></label>
    <label>Message<textarea name="message" required rows="4" maxlength="1200"></textarea></label>
    <button class="bar mono" type="submit">Open email draft ${icon('out')}</button>
    <p>Review and send the draft in your email app.</p>
  </form>
</section>`)

page('404','Page not found','Return to Daksh Chauhan’s portfolio.',`
<section class="missing">
  <div class="error-code" aria-hidden="true">4<span></span>4</div>
  <h1><span class="mono">Error 404</span>Page not found.</h1>
  <div class="intro-actions">
    ${link('Back home','index.html','outline','arrow')}
    ${link('View projects','projects.html','line','arrow')}
  </div>
</section>`)

const streamFigure = `<figure class="stream" data-reveal>
  <figcaption class="mono">SnapSeek &nbsp; / &nbsp; Message flow</figcaption>
  <div class="endpoints mono"><span>Browser</span><span>Server</span></div>
  <ol>
    <li><span>Send question</span><small>HTTP POST</small></li>
    <li class="incoming"><span>Receive chat ID</span><small>202 Accepted</small></li>
    <li><span>Join chat room</span><small>Socket.IO</small></li>
    <li class="incoming"><span>Stream reply</span><small>token … done</small></li>
  </ol>
</figure>`

catalog.forEach((item,i)=>{
  const next=catalog[(i+1)%catalog.length]
  page(item.id,item.name,item.summary,`
    <article class="detail">
      <div class="detail-head">
        ${link('All projects','projects.html?project='+item.id+'#work','return','arrow')}
        <div class="mono">Case study &nbsp; / &nbsp; ${pad(i+1)} &nbsp; — &nbsp; ${item.type}</div>
        <h1>${item.name}</h1><p>${item.summary}</p>
      </div>
      <div class="paper"><div class="prose">
      <figure>${art(item,'detail')}<figcaption class="mono">${item.name} &nbsp; / &nbsp; ${item.caption}</figcaption></figure>
      ${item.sections.map(([title,copy],index)=>`<h2>${title}</h2><p>${copy}</p>
        ${item.id==='snapseek'&&index===1?streamFigure:''}`).join('')}
      ${item.screenshot?`<figure class="screenshot">
        <img loading="lazy" src="assets/${item.screenshot.file}" alt="${item.screenshot.alt}" width="${item.screenshot.width}" height="${item.screenshot.height}">
        <figcaption class="mono">${item.name} &nbsp; / &nbsp; Interface screenshot</figcaption>
      </figure>`:''}
      <p><strong>Built with</strong> &nbsp; ${item.tools}</p>
      ${item.live?link('Visit website',item.live,'line'):''}
      ${link('View repository',me.github+'/'+item.repo,'bar')}
      ${catalog.length>1?link('Next project / '+next.name,next.id+'.html','line','arrow'):''}
      </div></div>
    </article>`,'projects')
})
