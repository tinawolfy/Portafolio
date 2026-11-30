// Navegación entre inicio y perfiles usando el hash de la URL
const ids=['inicio','valentina','diana','frida'];

function go(){
let h=location.hash.slice(1);
if(!ids.includes(h))h='inicio';

ids.forEach(i=>document.getElementById(i).classList.toggle('on',i===h));

document.getElementById('home').classList.toggle('hide',h==='inicio');
scrollTo(0,0)}
addEventListener('hashchange',go);
go();
