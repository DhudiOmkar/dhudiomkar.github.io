/* Privacy-first analytics hook. Add <meta name="cf-beacon-token" content="TOKEN"> after enabling free Cloudflare Web Analytics. No analytics, cookies or personal data are collected until a token is supplied. */
const beaconToken=document.querySelector('meta[name="cf-beacon-token"]')?.content;
if(beaconToken){const beacon=document.createElement('script');beacon.defer=true;beacon.src='https://static.cloudflareinsights.com/beacon.min.js';beacon.dataset.cfBeacon=JSON.stringify({token:beaconToken,spa:false});document.head.appendChild(beacon)}

