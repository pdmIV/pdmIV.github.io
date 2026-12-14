const date = new Date();
const stamp = document.querySelector('#today');
const eastern = {timeZone:'America/New_York'};
stamp.textContent = new Intl.DateTimeFormat('en-US',{...eastern,weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(date);
stamp.dateTime = new Intl.DateTimeFormat('sv-SE',eastern).format(date);

const tabs = [...document.querySelectorAll('nav a')];
const sections = tabs.slice(1).map(link=>document.querySelector(link.hash));
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const cover = document.querySelector('.cover');
const clamp = n => Math.min(1, Math.max(0,n));
let frame = 0;
let current = 0;
function highlight() {
  let next = 0;
  const edge = window.innerHeight * .28;
  const tops = sections.map(item=>item.getBoundingClientRect().top);
  if (motion.matches) {
    const travel = clamp(scrollY / Math.max(400,cover.offsetHeight));
    cover.style.setProperty('--turn', travel.toFixed(3));
    sections.forEach((item,i)=>{
      const entered = clamp((innerHeight - tops[i]) / Math.min(245,innerHeight*.34));
      const distance = (1-entered)**2;
      item.style.setProperty('--rule',(1-.52*distance).toFixed(3));
      item.style.setProperty('--rise',(10*distance).toFixed(2)+'px');
    });
  }
  tops.forEach((top,i)=>{
    if (top <= edge) next = i+1;
  });
  if (window.scrollY+innerHeight >= document.documentElement.scrollHeight-2) {
    next = location.hash === '#writing' ? 4 : 5;
  }
  if(current === next) return;
  tabs[current].removeAttribute('aria-current');
  tabs[next].setAttribute('aria-current','location');
  current=next;
}
function reveal() {
  if (location.hash === '#harp' || location.hash === '#ignite') {
    const project = document.querySelector(location.hash);
    project.querySelector('details').open=true;
    project.scrollIntoView({block:'start'});
  }
  highlight();
}
document.querySelectorAll('aside a').forEach(link=>link.addEventListener('click',()=>{
  if(link.hash === location.hash) reveal();
}));
window.addEventListener('hashchange',reveal);
function refresh() {
  if (!frame) frame=requestAnimationFrame(()=>{frame=0;highlight()});
}
motion.addEventListener('change',refresh);
window.addEventListener('scroll',refresh,{passive:true});
window.addEventListener('resize',refresh);
document.addEventListener('toggle',refresh,true);
window.addEventListener('load',reveal);
reveal();
