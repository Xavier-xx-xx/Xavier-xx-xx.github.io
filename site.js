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
}
 // Local wish board: stored only in this browser.
 const wishesBox=document.querySelector('#wish-list');
 const wishInput=document.querySelector('#wish-input');
 const wishStatus=document.querySelector('#wish-status');
 const wishKey='xavier-wishes-v1';
 const readWishes=()=>{try{return JSON.parse(localStorage.getItem(wishKey)||'[]')}catch(e){return []}};
 const paintWishes=()=>{if(!wishesBox)return;wishesBox.replaceChildren();readWishes().forEach((wish,index)=>{const li=document.createElement('li');const span=document.createElement('span');span.textContent='✦ '+wish;const del=document.createElement('button');del.type='button';del.textContent='移除';del.setAttribute('aria-label','移除这条愿望');del.addEventListener('click',()=>{const next=readWishes();next.splice(index,1);localStorage.setItem(wishKey,JSON.stringify(next));paintWishes()});li.append(span,del);wishesBox.append(li)})};
 const wishSave=document.querySelector('#wish-save');
 if(wishSave&&wishInput){paintWishes();wishSave.addEventListener('click',()=>{const value=wishInput.value.trim();if(!value){wishStatus.textContent='先写下一件小愿望吧。';return}const list=readWishes();list.unshift(value);localStorage.setItem(wishKey,JSON.stringify(list.slice(0,30)));wishInput.value='';wishStatus.textContent='星星挂好啦 · 仅保存在当前浏览器';paintWishes()})}
 const characterSpecs={
  xiaoxuan:{name:'周小萱',fixed:'银白色长卷发、浅紫色眼睛、浅色优雅弯角、淡紫色蝙蝠龙翼、修长龙尾；白色与淡紫色为主的优雅梦幻龙娘。'},
  xiaomei:{name:'周小美',fixed:'金色长发、吸血鬼气质、黑色与酒红色哥特风格、暗金属配饰与蝙蝠元素；神秘、自信、略带傲娇。'},
  xiaoyu:{name:'周小鱼',fixed:'深海蓝色长发、鲸鱼主题头饰与鲸尾特征、蓝白配色；精致女仆风格，聪明认真、偶尔小傲娇。'},
  xiaomu:{name:'周小沐',fixed:'天空蓝渐变长发、白色到薄荷绿渐变的九条蓬松狐尾、现代奇幻公主裙；灵动温暖、自然治愈。'}
 };
 const promptCharacter=document.querySelector('#prompt-character');
 const promptOutfit=document.querySelector('#prompt-outfit');
 const promptPose=document.querySelector('#prompt-pose');
 const promptScene=document.querySelector('#prompt-scene');
 const promptResult=document.querySelector('#prompt-result');
 const promptStatus=document.querySelector('#prompt-status');
 const makePrompt=()=>{if(!promptResult||!promptCharacter)return;const c=characterSpecs[promptCharacter.value];promptResult.value='以「'+c.name+'」的标准角色设定为唯一身份基准。固定外观：'+c.fixed+'服装方向：'+promptOutfit.value+'。动作与构图：'+promptPose.value+'。场景：'+promptScene.value+'。画面要求：高质量精致幻想角色插画，完整全身构图，身体比例自然，手部与足部结构准确，服装层次和材质清晰，发丝与配饰细节丰富，光影统一，角色面部稳定且具有辨识度。严格保持角色固定发色、瞳色、种族特征、尾巴/翅膀数量与形态，不混入其他姐妹的特征。参考图原则：多视角细节拼图仅用于理解结构、材质与背面设计，最终成图与网站展示使用独立正式立绘。避免错误尾巴数量、缺失翅膀/角/鲸尾、额外肢体、手指畸形、身体比例失衡及角色特征串用。';};
 [promptCharacter,promptOutfit,promptPose,promptScene].forEach(el=>el&&el.addEventListener('change',makePrompt));
 if(promptResult){makePrompt();const copy=document.querySelector('#prompt-copy');if(copy)copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(promptResult.value);promptStatus.textContent='复制成功，可以去生成图片啦。'}catch(e){promptResult.focus();promptResult.select();promptStatus.textContent='浏览器未允许自动复制，请手动复制选中的文字。'}})}
})();
