(()=>{
 const body=document.body;
 try{if(localStorage.getItem('xavier-theme')==='dark')body.classList.add('theme-dark')}catch(e){}
 const theme=document.querySelector('[data-theme-toggle]');
 const paint=()=>{if(theme){const dark=body.classList.contains('theme-dark');theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-label',dark?'切换到浅色主题':'切换到深色主题')}};
 if(theme){paint();theme.addEventListener('click',()=>{body.classList.toggle('theme-dark');try{localStorage.setItem('xavier-theme',body.classList.contains('theme-dark')?'dark':'light')}catch(e){}paint()})}
 const top=document.querySelector('.back-top');
 if(top){const update=()=>top.classList.toggle('show',scrollY>420);addEventListener('scroll',update,{passive:true});update();top.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});items.forEach(x=>io.observe(x))}else items.forEach(x=>x.classList.add('visible'));
 const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
 const clock=document.querySelector('[data-date]');if(clock)clock.textContent=new Intl.DateTimeFormat('zh-CN',{dateStyle:'long'}).format(new Date());
 // Keyboard helpers: T toggles theme; Home returns to page top. Ignore typing contexts.
 addEventListener('keydown',e=>{const el=e.target;const typing=el&&(el.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(el.tagName));if(typing||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key.toLowerCase()==='t'&&theme){theme.click()}if(e.key==='Home'&&el===document.body){scrollTo({top:0,behavior:'smooth'})}});
})();
