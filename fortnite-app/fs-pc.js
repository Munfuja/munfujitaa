/* Pantalla PC: reparte la UI en alto (arriba pegado al borde superior, abajo al inferior) en todas las pantallas */
(function(){
const st=document.createElement('style');
st.textContent=':root{--ex:0px}.fsb{translate:0 calc(var(--ex)/2)}.fst{translate:0 calc(var(--ex)/-2)}';
st.textContent+='.screen[data-screen=passes]>.full,.screen[data-screen=locker]>.full{position:absolute!important;left:0!important;top:calc(var(--ex)/-2)!important;width:2000px!important;height:calc(921px + var(--ex))!important;object-fit:cover;object-position:50% 14%}.screen[data-screen=locker]>.full{object-fit:fill}.screen[data-screen=lobby] .gl[style*="100,95,85"]{display:none!important}body[data-screen=passes] #bgfx{background-image:url(assets/new/pass_bg.jpg)!important}';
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
