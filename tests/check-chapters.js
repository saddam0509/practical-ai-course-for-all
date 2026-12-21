const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const path=require('path');const root=path.join(__dirname,'..');
function make(store){
  let html=fs.readFileSync(root+'/index.html','utf8');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,p)=>'<script>'+fs.readFileSync(root+'/'+p.split('?')[0],'utf8')+'<\/script>');
  const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message+' '+(e.detail&&e.detail.stack||'')));vc.on('error',e=>errors.push(String(e)));
  const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.test/',virtualConsole:vc,pretendToBeVisual:true,beforeParse(w){w.scrollTo=()=>{};w.print=()=>{};if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});
  return {dom,errors};
}
// lint data
{const {dom,errors}=make();const D=dom.window.TBYT;const miss=[];
 (function walk(o,p){if(o&&typeof o==='object'){if(!Array.isArray(o)&&('en' in o||'bn' in o)&&typeof o.en==='string'){if(!o.bn||!o.en)miss.push(p);return;}for(const k in o)walk(o[k],p+'.'+k);}})(D,'TBYT');
 console.log('lint missing en/bn:',miss.length,miss.slice(0,15));if(errors.length)console.log('ERR',errors);}
const report={};
function play(n,mode,lang){
  const {dom,errors}=make(lang==='bn'?{'atb1.lang':'"bn"'}:null);const w=dom.window,d=w.document,D=w.TBYT,ch=D.chapters[n];
  const q=s=>d.querySelector(s),click=s=>{const el=typeof s==='string'?q(s):s;if(!el)throw new Error(`ch${n} ${mode} missing ${s} at screen ${w.TBYT_ENGINE.state().i}`);el.click();};
  click(`[data-act=openCh][data-n="${n}"]`);
  const bad=[];
  ch.screens.forEach((s,i)=>{
    const txt=()=>q('main').textContent;
    if(s.type==='pick'){s.items.forEach((it,j)=>{if(mode==='best'?it.k==='yes':it.k!=='yes')click(`[data-act=pick][data-i="${j}"]`);});click('[data-act=pickDone]');}
    if(s.type==='write'){if(mode==='best'){q('#wtext').value=dom.window.TBYT_ENGINE&&( (s.strong[lang]||s.strong.en));click('[data-act=wCheck]');}else click('[data-act=wSkip]');}
    if(s.type==='claims'){if(s.conf!==false){const c=q('#conf');if(!c)throw new Error('noconf '+n+' '+i+' cur='+w.TBYT_ENGINE.state().i+' '+q('.screen').className+' '+q('main').textContent.slice(0,300));c.value=mode==='best'?'50':'100';c.dispatchEvent(new w.Event('input',{bubbles:true}));click('[data-act=lock]');}
      if(mode==='worst'&&s.skipBtn)click('[data-act=claimsSkip]');else{const keys=(s.opts||[{k:'ok'},{k:'wrong'},{k:'none'}]).map(o=>o.k);
        s.claims.forEach((c,j)=>{click(`[data-act=open][data-i="${j}"]`);const k=mode==='best'?c.a:keys.find(x=>x!==c.a);click(`[data-act=ans][data-i="${j}"][data-k="${k}"]`);});click('[data-act=claimsDone]');}}
    if(s.type==='choice'){const o=s.opts.slice().sort((a,b)=>mode==='best'?b.s-a.s:a.s-b.s)[0];click(`[data-act=opt][data-id="${o.id}"]`);}
    const _c=q('#app').cloneNode(true);_c.querySelectorAll('.codem,.termm,code').forEach(e=>e.remove());const t=_c.textContent;if(/undefined|\[object Object\]|NaN/.test(t))bad.push(i+':'+s.type+':'+(t.match(/.{30}(undefined|\[object Object\]|NaN).{20}/)||[''])[0]);
    if(lang==='bn'&&s.type!=='hood'){const cl=q('#app').cloneNode(true);cl.querySelectorAll('.codem,.termm,code').forEach(e=>e.remove());const t2=cl.textContent;const lat=(t2.match(/[A-Za-z]{4,}/g)||[]).length,ben=(t2.match(/[\u0980-\u09FF]+/g)||[]).length;if(lat>ben*0.6)bad.push(i+':mostly-latin '+lat+'/'+ben);}
    if(s.type!=='end'){const nx=q('[data-act=next]');if(nx.disabled)throw new Error(`ch${n} next disabled at ${i} ${s.type}`);click(nx);}
  });
  const done=w.TBYT_ENGINE.done()[n];
  w.close();report[`${n}/${mode}/${lang}`]={score:done,bad,errors:errors.slice(0,3)};
  return {dom,w,d,click,q};
}
const built=process.argv[2]?process.argv[2].split(',').map(Number):Object.keys(make().dom.window.TBYT.chapters).map(Number);
for(const n of built)for(const m of ['best','worst'])for(const l of ['en','bn'])play(n,m,l);
for(const k in report){const r=report[k];console.log(k,JSON.stringify(r.score),r.bad.length?'BAD '+r.bad.join(' | '):'',r.errors.length?'ERR '+r.errors.join(' || '):'');}
// views
{const {dom,errors}=make();const w=dom.window,d=w.document,q=s=>d.querySelector(s);
 for(const a of ['final','home','guide','home','ws','final','cert','lang','home','gloss']){const el=q(`[data-act=${a}]`);if(!el){console.log('no view btn',a);continue;}el.click();}
 const _b=d.body.cloneNode(true);_b.querySelectorAll('script').forEach(e=>e.remove());const t=_b.textContent;console.log('views ok', /undefined|\[object Object\]/.test(t)?'BAD':'', errors);
 console.log('planned count', d.querySelectorAll('.chap:not(.live)').length,'live',d.querySelectorAll('.chap.live').length);}
setTimeout(()=>process.exit(0),100);
