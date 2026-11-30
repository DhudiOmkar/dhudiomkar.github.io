const menuButton=document.querySelector('.menu');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')});navLinks.addEventListener('click',event=>{if(event.target.matches('a')){navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation menu')}})}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
let installPrompt;const installButton=document.querySelector('#install-app');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;if(installButton)installButton.hidden=false});
if(installButton){installButton.addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true})}
if(!document.querySelector('script[src="analytics.js"]')){const analytics=document.createElement('script');analytics.src='analytics.js';document.head.appendChild(analytics)}

