const $=i=>document.getElementById(i),b=$('in'),ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,and=/Android/.test(ua),dentro=/; wv\)|FBAN|FBAV|Instagram|Line\//.test(ua),puesta=matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches||navigator.standalone===true;let ev=null;
if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{});
const manual=()=>{if(ev)return;b.hidden=true;$(ios?'ios':'and').hidden=false};
const lista=()=>{b.hidden=false;b.disabled=false;b.textContent='Instalar';$('and').hidden=$('ios').hidden=true};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;lista()});
addEventListener('appinstalled',()=>{b.hidden=true;$('and').hidden=true;$('tx').textContent='Listo. Búscalo en tu pantalla de inicio como Guerra de dioses.'});
b.onclick=async()=>{if(!ev)return;const e=ev;ev=null;e.prompt();const r=await e.userChoice;if(r.outcome!=='accepted'){b.textContent='Instalar';manual()}};
if(puesta){b.hidden=true;$('tx').textContent='Ya lo tienes instalado. Se actualiza solo cada vez que lo abres con internet.'}
else if(dentro&&and){b.hidden=true;const c=$('cr');c.hidden=false;c.href='intent://'+location.host+'/instalar.html#Intent;scheme=https;package=com.android.chrome;end';$('tx').textContent='Esta ventana no deja instalar. Ábrelo en Chrome y toca Instalar.'}
else if(ios)manual();else setTimeout(manual,3500);
