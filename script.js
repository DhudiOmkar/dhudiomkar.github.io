const menuButton=document.querySelector('.menu');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')});navLinks.addEventListener('click',event=>{if(event.target.matches('a')){navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation menu')}})}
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
