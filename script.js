const menuButton=document.querySelector('.menu');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){
  const setMenuOpen=open=>{
    navLinks.classList.toggle('open',open);
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
  };
  menuButton.addEventListener('click',()=>setMenuOpen(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click',event=>{if(event.target.closest('a'))setMenuOpen(false)});
  menuButton.closest('nav')?.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&navLinks.classList.contains('open')){
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
let installPrompt;const installButton=document.querySelector('#install-app');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;if(installButton)installButton.hidden=false});
if(installButton){installButton.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true})}
if(!document.querySelector('script[src="analytics.js"]')){const analytics=document.createElement('script');analytics.src='analytics.js';document.head.appendChild(analytics)}
const savedTheme=localStorage.getItem('portfolio-theme');
if(savedTheme==='light')document.documentElement.dataset.theme='light';
const nav=document.querySelector('.nav');
if(nav){const themeButton=document.createElement('button');themeButton.className='theme-toggle';themeButton.type='button';const paintThemeButton=()=>{const light=document.documentElement.dataset.theme==='light';themeButton.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');themeButton.setAttribute('aria-pressed',String(light));themeButton.innerHTML=`<span class="theme-icon" aria-hidden="true">${light?'☾':'☀'}</span><span class="theme-label">${light?'Dark':'Light'}</span>`};paintThemeButton();themeButton.addEventListener('click',()=>{const light=document.documentElement.dataset.theme!=='light';document.documentElement.dataset.theme=light?'light':'dark';localStorage.setItem('portfolio-theme',light?'light':'dark');paintThemeButton()});nav.appendChild(themeButton)}
const revealItems=[...document.querySelectorAll('.project,.quick-card,.current-grid article,.timeline-item,.evidence-card,.contact-card,.calm-lab-card,.calm-project,.calm-expertise-list>div')];
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){revealItems.forEach(item=>item.classList.add('reveal'));const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item))}

// Keep the two MMM tools together and expose them through one clear navigation item.
document.querySelectorAll('a[href="mmm-demo.html"]').forEach(link=>link.href='mmm-lab.html#budget');
document.querySelectorAll('a[href="diagnostics-demo.html"]').forEach(link=>link.href='mmm-lab.html#diagnostics');
const primaryNav=document.querySelector('#nav-links');
if(primaryNav&&!primaryNav.querySelector('a[href="products.html"]')){
  const productsLink=document.createElement('a');
  productsLink.href='products.html';
  productsLink.textContent='Products';
  const demoLink=primaryNav.querySelector('a[href="https://mmm-studio-demo.pages.dev/"]');
  primaryNav.insertBefore(productsLink,demoLink||primaryNav.querySelector('.contact-link'));
}
if(primaryNav&&!primaryNav.querySelector('a[href^="mmm-lab.html"]')){
  const labLink=document.createElement('a');
  labLink.href='mmm-lab.html';
  labLink.textContent='MMM Lab';
  const contactLink=primaryNav.querySelector('.contact-link');
  primaryNav.insertBefore(labLink,contactLink||null);
}

// Offer the polished case study as a recruiter-friendly download.
if(location.pathname.endsWith('/case-study-mmm.html')||location.pathname.endsWith('case-study-mmm.html')){
  const caseActions=document.querySelector('.case-body .actions');
  if(caseActions&&!caseActions.querySelector('[href="Dhudi-Omkar-MMM-Case-Study.pdf"]')){
    const download=document.createElement('a');
    download.className='button';
    download.href='Dhudi-Omkar-MMM-Case-Study.pdf';
    download.download='Dhudi-Omkar-MMM-Case-Study.pdf';
    download.textContent='Download case study PDF ↓';
    caseActions.appendChild(download);
  }
}

// Make privacy information available from every standard footer.
document.querySelectorAll('.footer .socials').forEach(group=>{
  if(!group.querySelector('a[href="privacy.html"]')){
    const privacy=document.createElement('a');
    privacy.href='privacy.html';
    privacy.textContent='Privacy';
    group.appendChild(privacy);
  }
});

// Keep the recruiter journey discoverable without crowding the primary navigation.
if(location.pathname.endsWith('/index.html')||location.pathname.endsWith('/')||location.pathname===''){
  const homeSocials=document.querySelector('.footer .socials');
  if(homeSocials&&!homeSocials.querySelector('a[href="start-here.html"]')){
    const start=document.createElement('a');start.href='start-here.html';start.textContent='Start here';
    const recruiter=document.createElement('a');recruiter.href='recruiter.html';recruiter.textContent='Recruiter view';
    homeSocials.prepend(recruiter);homeSocials.prepend(start);
  }
}

// Full keyboard behaviour for the MMM Lab tab interface.
const labTabs=[...document.querySelectorAll('[role="tab"]')];
labTabs.forEach((tab,index)=>tab.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  let next=index;
  if(event.key==='ArrowRight')next=(index+1)%labTabs.length;
  if(event.key==='ArrowLeft')next=(index-1+labTabs.length)%labTabs.length;
  if(event.key==='Home')next=0;
  if(event.key==='End')next=labTabs.length-1;
  labTabs[next].focus();
  labTabs[next].click();
}));

// Rich structured data for portfolio content and interactive tools.
const pageName=location.pathname.split('/').pop()||'index.html';
const schemaByPage={
  'projects.html':{'@context':'https://schema.org','@type':'CollectionPage',name:'Selected analytics projects',description:'Marketing mix modelling and predictive analytics case studies by Dhudi Omkar',url:'https://dhudiomkar.github.io/projects.html'},
  'case-study-mmm.html':{'@context':'https://schema.org','@type':'CreativeWork',name:'Marketing Mix Modelling case study',author:{'@type':'Person',name:'Dhudi Omkar'},about:['Marketing Mix Modelling','Media measurement','Budget allocation'],url:'https://dhudiomkar.github.io/case-study-mmm.html'},
  'case-study-persistence.html':{'@context':'https://schema.org','@type':'CreativeWork',name:'Drug persistence predictive modelling case study',author:{'@type':'Person',name:'Dhudi Omkar'},about:['Predictive modelling','Healthcare analytics'],url:'https://dhudiomkar.github.io/case-study-persistence.html'},
  'mmm-lab.html':{'@context':'https://schema.org','@type':'SoftwareApplication',name:'MMM Lab',applicationCategory:'BusinessApplication',operatingSystem:'Web',isAccessibleForFree:true,description:'Synthetic budget planning and model diagnostics tools for marketing mix modelling',url:'https://dhudiomkar.github.io/mmm-lab.html'},
  'article-adstock-saturation.html':{'@context':'https://schema.org','@type':'Article',headline:'How adstock and saturation work in MMM',author:{'@type':'Person',name:'Dhudi Omkar'},url:'https://dhudiomkar.github.io/article-adstock-saturation.html'},
  'article-budget-allocation.html':{'@context':'https://schema.org','@type':'Article',headline:'From MMM results to budget allocation',author:{'@type':'Person',name:'Dhudi Omkar'},url:'https://dhudiomkar.github.io/article-budget-allocation.html'}
};
if(schemaByPage[pageName]&&!document.querySelector('script[data-page-schema]')){
  const schema=document.createElement('script');
  schema.type='application/ld+json';
  schema.dataset.pageSchema='true';
  schema.textContent=JSON.stringify(schemaByPage[pageName]);
  document.head.appendChild(schema);
}

// Notify visitors when a new offline-capable version is ready.
if('serviceWorker' in navigator){
  navigator.serviceWorker.ready.then(registration=>{
    registration.addEventListener('updatefound',()=>{
      const worker=registration.installing;
      worker?.addEventListener('statechange',()=>{
        if(worker.state==='installed'&&navigator.serviceWorker.controller&&!document.querySelector('.update-toast')){
          const toast=document.createElement('div');
          toast.className='update-toast';
          toast.setAttribute('role','status');
          toast.innerHTML='<span>A fresh website version is ready.</span><button type="button">Update</button>';
          toast.querySelector('button').addEventListener('click',()=>location.reload());
          document.body.appendChild(toast);
        }
      });
    });
    registration.update();
  });
}
