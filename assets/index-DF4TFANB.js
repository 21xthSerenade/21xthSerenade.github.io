(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=document.getElementById(`starsContainer`);if(e){e.innerHTML=``;for(let t=0;t<60;t++){let t=document.createElement(`div`);t.className=`star`;let n=Math.random()*2+`px`;t.style.width=n,t.style.height=n,t.style.left=Math.random()*100+`%`,t.style.top=Math.random()*100+`%`,t.style.setProperty(`--duration`,Math.random()*3+2+`s`),e.appendChild(t)}}}function t(){window.addEventListener(`mousemove`,e=>{let t=e.clientX/window.innerWidth*100+`%`,n=e.clientY/window.innerHeight*100+`%`;document.documentElement.style.setProperty(`--cursor-x`,t),document.documentElement.style.setProperty(`--cursor-y`,n)})}function n(){let e=document.querySelectorAll(`section`),t=document.querySelectorAll(`.nav-btn`);window.addEventListener(`scroll`,()=>{let n=``;e.forEach(e=>{let t=e.offsetTop;window.scrollY>=t-250&&(n=e.getAttribute(`id`))}),t.forEach(e=>{e.classList.remove(`text-galaxy`,`underline`,`decoration-2`,`underline-offset-8`),e.classList.add(`text-slate-400`),e.getAttribute(`href`).includes(n)&&(e.classList.add(`text-galaxy`,`underline`,`decoration-2`,`underline-offset-8`),e.classList.remove(`text-slate-400`))})})}var r=`en`;function i(){a(),window.toggleLanguage=()=>{r=r===`en`?`jp`:`en`;let e=document.getElementById(`langBtn`);e&&(e.innerText=r===`en`?`Switch to JP`:`EN に戻す`),document.querySelectorAll(`[data-en]`).forEach(e=>{let t=e.getAttribute(`data-${r}`);t&&(e.innerText=t)}),a()}}function a(){let e=new Date().getHours(),t=document.getElementById(`greeting`);if(!t)return;let n,i;e<12?(n=`> Good Morning, Traveler`,i=`> おはよう、旅人さん`):e<18?(n=`> Good Afternoon, Traveler`,i=`> こんにちは、旅人さん`):(n=`> Good Evening, Traveler`,i=`> こんばんは、旅人さん`),t.setAttribute(`data-en`,n),t.setAttribute(`data-jp`,i),t.innerText=r===`en`?n:i}function o(){let e=null,t=!1,n=()=>{let t=document.getElementById(`scPlayer`);return!t||!window.SC?!1:(e=window.SC.Widget(t),e.bind(window.SC.Widget.Events.FINISH,()=>{e.seekTo(0),e.play()}),!0)};window.toggleMusic=()=>{let r=document.getElementById(`playIcon`),i=document.getElementById(`playerNode`);!e&&!n()||(t?(e.pause(),r.classList.replace(`fa-pause`,`fa-play`),i.classList.remove(`playing`)):(e.play(),r.classList.replace(`fa-play`,`fa-pause`),i.classList.add(`playing`)),t=!t)};let r=setInterval(()=>{n()&&clearInterval(r)},500)}function s(){let e=document.getElementById(`terminalInput`),t=document.getElementById(`terminalOutput`);!e||!t||e.addEventListener(`keydown`,function(n){if(n.key===`Enter`){let n=e.value.trim().toLowerCase();if(n===``)return;t.insertAdjacentHTML(`beforeend`,`<span class="text-miku font-bold">guest@takayuki:~$</span> ${n}\n`),c(n,t),e.value=``,setTimeout(()=>{e.scrollIntoView({behavior:`smooth`,block:`end`})},10)}})}function c(e,t){let n=``;switch(e){case`help`:n=`Available commands:
  <span class="text-white">whoami</span>    - Display current user identity
  <span class="text-white">neofetch</span>  - Show system information
  <span class="text-white">clear</span>     - Clear terminal output
  <span class="text-white">exit</span>      - Close terminal

`;break;case`clear`:t.innerHTML=``;return;case`exit`:window.toggleSudo();return;case`whoami`:n=`<span class="text-galaxy font-bold">Alias:</span> Sixth Serenade
<span class="text-galaxy font-bold">Role:</span> Hybrid Developer & Threat Hunter
<span class="text-galaxy font-bold">Status:</span> Connected.

`;break;case`neofetch`:n=`
<div class="flex flex-col md:flex-row gap-4 my-2">
<div class="text-miku hidden md:block leading-tight">
          /:-------------:\\
       :-------------------::
     :-----------<span class="text-white">/shhOHbmp</span>---:\\
   /-----------<span class="text-white">omMMMNNNMMD</span>  ---:
  :-----------<span class="text-white">sMMMMNMNMND</span>    ---:
 :-----------<span class="text-white">:MMMdP-------</span>    ---\\
,------------<span class="text-white">:MMMd--------</span>    ---:
:------------<span class="text-white">:MMMd-------</span>    .---:
:-----------<span class="text-white">/MMMd------</span>    .---:
 \\-----------<span class="text-white">mMMNd----</span>   .---:
  \\----------<span class="text-white">sMMMMNd</span>   .---/
    :---------<span class="text-white">/oMM/</span>  .---:
      :-------<span class="text-white">...</span> .---:
        \\-----------/
</div>
<div>
<span class="text-white font-bold">guest</span>@<span class="text-galaxy font-bold">takayuki</span>
-----------------
<span class="text-miku font-bold">OS</span>: Kali Linux x86_64
<span class="text-miku font-bold">Host</span>: Custom Desktop PC
<span class="text-miku font-bold">CPU</span>: AMD Ryzen 7 9700X
<span class="text-miku font-bold">Monitors</span>: KTC 34" Curved + KTC 27" (Vertical)
<span class="text-miku font-bold">Desk</span>: Custom L-shaped with RGB + Mechanical Keyboard + Mechanical Mouse
<span class="text-miku font-bold">Location</span>: Tokyo, Japan
</div>
</div>
`;break;default:n=`<span class="text-red-500">bash: ${e}: command not found</span>\n\n`}t.insertAdjacentHTML(`beforeend`,n)}function l(){document.querySelectorAll(`.log-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.nextElementSibling,n=e.querySelector(`i`);t.classList.toggle(`hidden`),t.classList.contains(`hidden`)?n.classList.remove(`rotate-180`):n.classList.add(`rotate-180`)})})}var u=!1;window.toggleSudo=()=>{u=!u;let e=document.body,t=document.getElementById(`terminalOverlay`),n=document.getElementById(`terminalInput`);e.classList.toggle(`matrix-mode`,u),u?(t.classList.remove(`hidden`),setTimeout(()=>{t.classList.remove(`opacity-0`),n.focus()},50)):(t.classList.add(`opacity-0`),setTimeout(()=>{t.classList.add(`hidden`)},300))},window.toggleSudo=()=>{u=!u;let e=document.body,t=document.getElementById(`terminalOverlay`),n=document.getElementById(`terminalInput`);e.classList.toggle(`matrix-mode`,u),u?(e.style.overflow=`hidden`,t.classList.remove(`hidden`),setTimeout(()=>{t.classList.remove(`opacity-0`),n.focus()},50)):(e.style.overflow=``,t.classList.add(`opacity-0`),setTimeout(()=>{t.classList.add(`hidden`)},300))},document.addEventListener(`DOMContentLoaded`,()=>{e(),t(),n(),i(),o(),s(),l()});function d(){let e=document.getElementById(`darkModeToggle`),t=document.documentElement;localStorage.theme===`dark`||!(`theme`in localStorage)&&window.matchMedia(`(prefers-color-scheme: dark)`).matches?t.classList.add(`dark`):t.classList.remove(`dark`),e.addEventListener(`click`,()=>{t.classList.contains(`dark`)?(t.classList.remove(`dark`),localStorage.theme=`light`):(t.classList.add(`dark`),localStorage.theme=`dark`)})}document.addEventListener(`DOMContentLoaded`,()=>{d()});var f=document.querySelectorAll(`section`),p=document.querySelectorAll(`nav a[href^='#']`);window.addEventListener(`scroll`,()=>{let e=``;f.forEach(t=>{let n=t.offsetTop;scrollY>=n-100&&(e=t.getAttribute(`id`))}),p.forEach(t=>{t.classList.remove(`text-galaxy`,`border-b-2`,`border-galaxy`),t.getAttribute(`href`)===`#${e}`&&t.classList.add(`text-galaxy`,`border-b-2`,`border-galaxy`)})});