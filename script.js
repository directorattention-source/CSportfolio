const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const b=document.querySelector('.burger'),u=document.querySelector('nav ul');
b&&b.addEventListener('click',()=>u.classList.toggle('open'));
u&&u.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>u.classList.remove('open')));
const links=[...document.querySelectorAll('nav a')].filter(a=>a.getAttribute('href').charAt(0)==='#');
const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{let i=0;secs.forEach((s,k)=>{if(s&&s.getBoundingClientRect().top<140)i=k});links.forEach((a,k)=>a.classList.toggle('on',k===i))},{passive:true});

(function(){var vs=document.querySelectorAll('button.vid');if(!vs.length)return;
var chips=document.querySelectorAll('.chip'),intros=document.querySelectorAll('.bintro');
function show(f){document.getElementById('ads').classList.toggle('is-top',f==='top');vs.forEach(function(v){v.hidden=f==='top'?!v.dataset.top:v.dataset.b!==f});intros.forEach(function(p){p.hidden=p.dataset.b!==f});document.querySelectorAll('.grp').forEach(function(g){g.hidden=!g.querySelector('.vid:not([hidden])')})}
chips.forEach(function(c){c.onclick=function(){chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');show(c.dataset.f)}});show('top');
var lb=document.getElementById('lb'),inn=lb.querySelector('.lbin');
function close(){lb.hidden=true;inn.innerHTML=''}
vs.forEach(function(v){v.onclick=function(){var t=v.dataset.type,s=v.dataset.src,h;
if(t==='mp4')h='<video src="'+s+'" controls autoplay playsinline></video>';
else if(t==='img')h='<img src="'+s+'" alt="">';
else h='<iframe src="'+s+'" allow="autoplay" allowfullscreen></iframe>';
inn.innerHTML=h;lb.hidden=false}});
lb.querySelector('.lbx').onclick=close;lb.onclick=function(e){if(e.target===lb)close()};
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
