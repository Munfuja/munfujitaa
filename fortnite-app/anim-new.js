/* Entrada a PASSES (copiada del video): arranca oscuro con neblina, se aclara; textos aparecen y las tarjetas suben una a una.
   Reutiliza el mecanismo existente (.scr3.play + --d) y solo redefine las animaciones. */
(function(){
const st=document.createElement('style');
st.textContent=`
@keyframes p3img{0%{filter:brightness(.2) saturate(.45) contrast(1.15)}45%{filter:brightness(.55) saturate(.8)}100%{filter:none}}
@keyframes p3shade{0%{opacity:.85}55%{opacity:.4}100%{opacity:0}}
@keyframes p3in{0%{opacity:0;translate:var(--tx,0) var(--ty,14px)}100%{opacity:1;translate:0 0}}
@keyframes p3fog{0%{opacity:1}55%{opacity:.7}100%{opacity:0}}
.scr3.play::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse 90% 70% at 50% 100%,rgba(205,130,150,.85),rgba(130,75,125,.5) 45%,rgba(60,20,90,.2) 75%);animation:p3fog 1.25s ease-out both}
.scr3 img.pl[src*="pl_card"]{--ty:54px}
/* contenido nuevo (Infinite Season 1): fondo recortado del juego, alineado a la izquierda a la altura de la pantalla; los lados se rellenan con el fondo difuminado */
.screen[data-screen=passes]>.full{content:url(assets/new/pass_bg_wide.jpg)}
.screen[data-screen=passes]>img.pl,.screen[data-screen=passes]>.t3,.screen[data-screen=passes]>.b3,.screen[data-screen=passes]>i.rg,.screen[data-screen=passes]>img.pl{display:none!important}
body[data-screen="passes"] #bgfx{background-image:url(assets/new/pass_bg_wide.jpg)!important}
`;
document.head.appendChild(st);
})();
