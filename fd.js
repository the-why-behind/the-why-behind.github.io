(function(){
const st=document.querySelector('.story');if(!st)return;
const f=[...st.querySelectorAll('.sf')],caps=[...st.querySelectorAll('.st-cap .c')],chips=[...st.querySelectorAll('.chip')],bar=st.querySelector('.st-bar i');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const seg=(p,a,b)=>ease(cl((p-a)/(b-a)));
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
// stacked -> spread
const S=[{x:-30,y:30,r:-8},{x:0,y:0,r:3},{x:30,y:-30,r:9}], P=[{x:0,y:40,r:-2},{x:-380,y:40,r:-4},{x:380,y:40,r:4}];
function draw(){
 if(!document.body.classList.contains('fd'))return;
 const r=st.getBoundingClientRect(),tot=st.offsetHeight-innerHeight;
 let p=red?0.5:cl(-r.top/tot);
 const sp=seg(p,0.02,0.2);           // spread folders
 const act=p<0.45?0:p<0.72?1:2;        // active stage
 f.forEach((el,i)=>{const j=[0,1,2][i];// sf3,sf2,sf1 order in DOM -> map
  const idx=[2,1,0][i];
  const a=S[idx],b=P[idx];
  const isAct=idx===act&&sp>0.95;
  const lift=isAct?seg(p,[0.22,0.47,0.74][idx],[0.32,0.56,0.83][idx]):0;
  el.style.transform=`translate(${lerp(a.x,b.x,sp)}px,${lerp(a.y,b.y,sp)+(isAct?-24:0)}px) rotate(${lerp(a.r,b.r,sp)}deg) scale(${isAct?1.08:1-0.04*(sp>0.95?1:0)})`;
  el.style.zIndex=isAct?5:3-idx;
  el.querySelector('img').style.transform=`translateY(${-80*lift}px) rotate(${(idx-1)*-3*lift}deg) scale(${1+.1*lift})`;
  el.style.opacity=sp>0.95&&!isAct?.55:1;
 });
 caps.forEach((c,i)=>{c.classList.toggle('on',i===act&&p>0.05)});
 chips.forEach(c=>{const g=+c.dataset.g-1;const t=g===act&&sp>0.95?1:0;
  c.style.opacity=t;c.style.transform=`translate(${c.dataset.x*t}px,${c.dataset.y*t}px) scale(${.6+.4*t})`;});
 bar.style.transform=`scaleX(${p})`;
}
addEventListener('scroll',()=>requestAnimationFrame(draw),{passive:true});addEventListener('resize',draw);draw();
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.section .card,.result-card,.section-head').forEach(el=>{el.classList.add('rv');io.observe(el)});
})();
(function(){function cs(){var s=Math.min(.82,Math.max(.45,(innerHeight-560)/540));document.documentElement.style.setProperty('--cs',s.toFixed(3));}cs();addEventListener('resize',cs);})();
