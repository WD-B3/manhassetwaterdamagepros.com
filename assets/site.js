(function(){
var BP=900;
var tg=document.querySelector('.navtoggle'),nl=document.getElementById('site-menu');
if(tg&&nl){tg.addEventListener('click',function(){var o=nl.classList.toggle('is-open');tg.setAttribute('aria-expanded',o?'true':'false');tg.textContent=o?'\u2715':'\u2630';});}
var drops=document.querySelectorAll('.has-drop>button.navlink');
for(var i=0;i<drops.length;i++){drops[i].addEventListener('click',function(e){var li=this.parentNode;var o=li.classList.toggle('is-open');this.setAttribute('aria-expanded',o?'true':'false');});}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelectorAll('.has-drop.is-open');for(var i=0;i<o.length;i++){o[i].classList.remove('is-open');}}});
var qs=document.querySelectorAll('.faq-q');
for(var j=0;j<qs.length;j++){qs[j].addEventListener('click',function(){var it=this.closest('.faq-item');var o=it.classList.toggle('is-open');this.setAttribute('aria-expanded',o?'true':'false');});}
})();
