/* Pantalla PC: reparte la UI en alto (arriba pegado al borde superior, abajo al inferior) en todas las pantallas */
(function(){
const st=document.createElement('style');
st.textContent=':root{--ex:0px}.fsb{translate:0 calc(var(--ex)/2)}.fst{translate:0 calc(var(--ex)/-2)}';
document.head.appendChild(st);
function run(){
 document.querySelectorAll('.screen[data-screen=shop],.screen[data-screen=vbucks]').forEach(sc=>{
  [...sc.children].forEach(e=>{
   if(e.dataset.fs||e.classList.contains('full')||e.tagName==='CANVAS'||e.tagName==='VIDEO')return;
   const t=parseFloat(e.style.top);if(isNaN(t)||e.style.position==='fixed')return;
   e.dataset.fs=1;
   if(t>=640)e.classList.add('fsb');else if(t<=150)e.classList.add('fst')})})}
run();setInterval(run,800);
})();
