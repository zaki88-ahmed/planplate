const K='planplate.v1',DIETS=['None','Vegetarian','Vegan','Gluten-free','Dairy-free'],AVOID=['chicken','beef','fish','egg','legume'],AL={chicken:'Chicken',beef:'Red meat',fish:'Fish',egg:'Eggs',legume:'Beans & lentils'};
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],MEALS=['breakfast','lunch','dinner'];
let S=JSON.parse(localStorage.getItem(K)||'null')||{size:2,diet:'None',avoid:[],dislikes:'',plan:null,checked:{}};
if(!S.lang)S.lang=(new URLSearchParams(location.search).get('lang'))||((navigator.language||'en').startsWith('ar')?'ar':'en');
const X=()=>S.lang==='ar'?AR:EN,U=()=>X().ui,tr=(g,k)=>X()[g][k]||k;
function applyLang(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';document.title='PlanPlate';const n=document.querySelectorAll('nav button');n[0].textContent=U().nav_setup;n[1].textContent=U().nav_plan;n[2].textContent=U().nav_list;}
let tab=S.plan?'plan':'setup';const save=()=>localStorage.setItem(K,JSON.stringify(S));
const q=i=>document.getElementById(i);const app=document.getElementById('app');
function ok(r){const[,m,t,ing]=r;if(S.diet==='Vegetarian'&&!t.includes('veg'))return false;if(S.diet==='Vegan'&&!t.includes('vegan'))return false;
 if(S.diet==='Gluten-free'&&!t.includes('gf'))return false;if(S.diet==='Dairy-free'&&!t.includes('df')&&!t.includes('vegan'))return false;
 if(S.avoid.some(a=>t.includes(a)))return false;
 const d=S.dislikes.toLowerCase().split(/[,\n]/).map(x=>x.trim()).filter(Boolean);
 return !d.some(x=>[r[0],AR.r[r[0]]||''].some(n=>n.toLowerCase().includes(x))||ing.some(i=>[i[0],AR.i[i[0]]||''].some(n=>n.toLowerCase().includes(x))));}
function pool(m){return R.map((r,i)=>[r,i]).filter(([r])=>r[1]===m&&ok(r)).map(x=>x[1]);}
function pick(m,exclude){const p=pool(m);if(!p.length)return null;const f=p.filter(i=>!exclude.includes(i));const a=f.length?f:p;return a[Math.floor(Math.random()*a.length)];}
function generate(){const used={breakfast:[],lunch:[],dinner:[]};S.plan=DAYS.map(()=>MEALS.map(m=>{const i=pick(m,used[m]);if(i!=null)used[m].push(i);return i;}));S.checked={};save();}
function swap(d,m){const cur=S.plan[d][m];S.plan[d][m]=pick(MEALS[m],[cur,...S.plan.map(p=>p[m])]);S.checked={};save();render();}
function groceries(){const g={};S.plan.flat().forEach(i=>{if(i==null)return;R[i][3].forEach(([n,q,u,s])=>{const k=s+'|'+n+'|'+u;g[k]=(g[k]||0)+q*S.size;});});
 const by={};Object.entries(g).forEach(([k,q])=>{const[s,n,u]=k.split('|');(by[s]=by[s]||[]).push({k,n,q,u});});return by;}
function fmt(q,u){q=Math.round(q*10)/10;const x=U();if(u==='g'&&q>=1000)return(q/1000).toFixed(1).replace('.0','')+' '+(x.kg||'kg');if(u==='ml'&&q>=1000)return(q/1000).toFixed(1).replace('.0','')+' '+(x.L||'L');
 if(u==='pc')return Math.ceil(q-.01)+'';if(u==='slice'||u==='clove')return Math.ceil(q)+' '+x.unit[u];return q+' '+x.unit[u];}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function render(){applyLang();document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 if(tab==='setup')return setup();if(tab==='plan')return plan();list();}
const rn=i=>S.lang==='ar'?(AR.r[R[i][0]]||R[i][0]):R[i][0],inm=n=>S.lang==='ar'?(AR.i[n]||n):n;
function setup(){const u=U();app.innerHTML=`<div class="row"><h1>PlanPlate</h1><button class="sw" id="lg">${u.lang}</button></div><p class="sub">${u.tagline}</p>
<h2>${u.household}</h2><div class="card row"><span>${u.people}</span><div class="stepper"><button id="m">−</button><b>${S.size}</b><button id="p">+</button></div></div>
<h2>${u.diet}</h2><div class="chips">${DIETS.map(d=>`<button class="chip ${S.diet===d?'on':''}" data-d="${d}">${u.d[d]}</button>`).join('')}</div>
<h2>${u.skip}</h2><div class="chips">${AVOID.map(a=>`<button class="chip ${S.avoid.includes(a)?'on':''}" data-a="${a}">${u.a[a]}</button>`).join('')}</div>
<h2>${u.other}</h2><input type="text" id="dl" placeholder="${u.ph}" value="${esc(S.dislikes)}">
<button class="cta" id="go">${u.gen}</button>`;
 q('lg').onclick=()=>{S.lang=S.lang==='ar'?'en':'ar';save();render()};
 q('m').onclick=()=>{S.size=Math.max(1,S.size-1);save();setup()};q('p').onclick=()=>{S.size=Math.min(12,S.size+1);save();setup()};
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.diet=b.dataset.d;save();setup()});
 document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;S.avoid=S.avoid.includes(a)?S.avoid.filter(x=>x!==a):[...S.avoid,a];save();setup()});
 q('dl').oninput=()=>{S.dislikes=q('dl').value;save()};
 q('go').onclick=()=>{generate();tab='plan';render();scrollTo(0,0)};}
function plan(){const u=U();if(!S.plan){app.innerHTML=`<div class="empty">${u.noplan}</div>`;return;}
 app.innerHTML=`<h1>${u.week}</h1><p class="sub">${S.size} ${S.lang==='ar'?u.person:(S.size>1?'people':'person')} · ${u.d[S.diet]}</p>`+u.days.map((d,di)=>`<div class="card"><b>${d}</b>`+MEALS.map((m,mi)=>{const i=S.plan[di][mi];
 return `<div class="meal"><div><small>${u[m]}</small>${i==null?u.nomatch:esc(rn(i))}</div>${i==null?'':`<button class="sw" data-s="${di},${mi}" aria-label="Swap">⟳</button>`}</div>`}).join('')+`</div>`).join('')+
 `<button class="cta" id="re">${u.regen}</button><button class="cta ghost" id="gl">${u.viewlist}</button>`;
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const[x,y]=b.dataset.s.split(',');swap(+x,+y)});
 q('re').onclick=()=>{generate();render()};q('gl').onclick=()=>{tab='list';render();scrollTo(0,0)};}
function list(){const u=U();if(!S.plan){app.innerHTML=`<div class="empty">${u.nolist}</div>`;return;}
 const by=groceries(),order=["Produce","Meat & Fish","Dairy & Eggs","Bakery","Pantry & Grains","Frozen"],sn=s=>S.lang==='ar'?AR.ui.sec[s]:s;let tot=0,dn=0;
 app.innerHTML=`<h1>${u.groceries}</h1><p class="sub" id="cnt"></p>`+order.filter(s=>by[s]).map(s=>`<h2>${sn(s)}</h2><div class="card">`+by[s].sort((a,b)=>inm(a.n).localeCompare(inm(b.n),S.lang)).map(i=>{tot++;const c=!!S.checked[i.k];dn+=c;
 return `<label class="item ${c?'done':''}"><input type="checkbox" data-k="${esc(i.k)}" ${c?'checked':''}><span>${esc(inm(i.n))}</span><em>${fmt(i.q,i.u)}</em></label>`}).join('')+`</div>`).join('')+
 `<button class="cta ghost" id="sh">${u.share}</button><button class="cta ghost" id="cl">${u.clear}</button>`;
 q('cnt').textContent=u.ticked(dn,tot);
 document.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{S.checked[c.dataset.k]=c.checked;save();list()});
 q('cl').onclick=()=>{S.checked={};save();list()};
 q('sh').onclick=()=>{const t=order.filter(s=>by[s]).map(s=>sn(s)+'\n'+by[s].map(i=>'- '+inm(i.n)+' '+fmt(i.q,i.u)).join('\n')).join('\n\n');
  navigator.share?navigator.share({title:u.groceries,text:t}):navigator.clipboard.writeText(t).then(()=>alert(u.copied));};}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render();scrollTo(0,0)});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');render();
