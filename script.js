const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const b=document.querySelector('.burger'),u=document.querySelector('nav ul');
b&&b.addEventListener('click',()=>u.classList.toggle('open'));
u&&u.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>u.classList.remove('open')));
const links=[...document.querySelectorAll('nav a')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{let i=0;secs.forEach((s,k)=>{if(s&&s.getBoundingClientRect().top<140)i=k});links.forEach((a,k)=>a.classList.toggle('on',k===i))},{passive:true});
