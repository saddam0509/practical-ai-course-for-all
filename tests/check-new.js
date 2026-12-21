// Checks the course's newer pieces: the builder and contract animations, and the basics test.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');const root=path.join(__dirname,'..');
function make(lang){let html=fs.readFileSync(root+'/index.html','utf8');
  html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,p)=>'<script>'+fs.readFileSync(root+'/'+p.split('?')[0],'utf8')+'<\/script>');
  const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.test/',virtualConsole:vc,pretendToBeVisual:true,beforeParse(w){w.scrollTo=()=>{};w.print=()=>{};w.localStorage.setItem('atb1.lang',JSON.stringify(lang));}});
  return {dom,errors};}
let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++;};
const txt=el=>{const c=el.cloneNode(true);c.querySelectorAll('script').forEach(e=>e.remove());return c.textContent;};
for(const lang of ['en','bn']){
  // builder in 1.2
  {const {dom,errors}=make(lang);const w=dom.window,d=w.document,q=s=>d.querySelector(s);
   q('[data-act=openCh][data-n="102"]').click();
   const idx=w.TBYT.chapters[102].screens.findIndex(s=>s.anim==='builder');for(let i=0;i<idx;i++){const s=w.TBYT.chapters[102].screens[i];if(s.type!=='scene')break;q('[data-act=next]').click();}
   ok(!!q('#anim [data-act=bChip]'),lang+' builder shown');
   const m0=q('#anim').textContent;d.querySelectorAll('#anim [data-act=bChip]').forEach(b=>b.click());
   ok(q('#anim .gmeter.low')||/0/.test(q('#anim').textContent),lang+' builder meter drops');
   ok(!/undefined|NaN|\[object/.test(q('#anim').textContent),lang+' builder text clean');
   q('#anim [data-act=bReset]').click();ok(q('#anim').textContent.length>0,lang+' builder reset');ok(!errors.length,lang+' builder no errors '+errors.join('|'));}
  // contract in 3.10
  {const {dom,errors}=make(lang);const w=dom.window,d=w.document,q=s=>d.querySelector(s);
   q('[data-act=openCh][data-n="310"]').click();const S=w.TBYT_ENGINE.state();
   const ch=w.TBYT.chapters[310];const idx=ch.screens.findIndex(s=>s.anim==='contract');
   // play decision 1 then move on
   q('[data-act=next]').click();q('[data-act=opt][data-id="contract"]').click();q('[data-act=next]').click();
   ok(w.TBYT_ENGINE.state().i===idx&&!!q('#anim [data-act=cRen]'),lang+' contract shown');
   const A=()=>q('#anim');const web=()=>q('#cWeb').textContent,app=()=>q('#cApp').textContent;
   ok(/1,240|১,২৪০|1240/.test(web()),lang+' web base total '+web().slice(0,80));
   q('#anim [data-act=cRen]').click();ok(q('#cWeb').className.match(/red/)&&q('#cApp').className.match(/red/),lang+' gen rename → both red');
   ok(/TS2339/.test(web())&&/getter 'total'/.test(app()),lang+' gen rename errors');
   q('#anim [data-act=cSt]').click();ok(/TS2741/.test(web()),lang+' gen status error');
   q('#anim [data-act=cFix]').click();ok(!q('#cWeb').className.match(/red|warn/)&&!q('#cApp').className.match(/red|warn/),lang+' gen fixed');
   q('#anim [data-act=cReset]').click();q('#anim [data-act=cMode][data-m="hand"]').click();
   q('#anim [data-act=cRen]').click();ok(/NaN/.test(web())&&q('#cApp').className.match(/warn/),lang+' hand rename → wrong screen '+web().slice(0,120));
   q('#anim [data-act=cFix]').click();ok(!/NaN/.test(web()),lang+' hand fixed');
   ok(!/undefined|\[object/.test(A().textContent),lang+' contract text clean');ok(!errors.length,lang+' contract no errors '+errors.join('|'));}
  // basics test
  {const {dom,errors}=make(lang);const w=dom.window,d=w.document,q=s=>d.querySelector(s),G=w.TBYT.gate;
   q('[data-act=gate]').click();ok(d.querySelectorAll('.gq').length===12,lang+' gate 12 questions');
   ok(q('[data-act=gDone]').disabled,lang+' gate submit disabled until all answered');
   // answer: git and sql right, others wrong
   const qs=w.TBYT_ENGINE.gate().qs;
   qs.forEach(id=>{const [t,k]=id.split(':');const a=G.topics.find(x=>x.id===t).qs[+k].a;const pick=['git','sql'].includes(t)?a:(a+1)%G.topics.find(x=>x.id===t).qs[+k].o.length;q(`[data-act=gAns][data-q="${id}"][data-o="${pick}"]`).click();});
   q('[data-act=gDone]').click();const t1=txt(q('main'));
   ok(d.querySelectorAll('.gres.bad').length===4&&d.querySelectorAll('.gres.good').length===2,lang+' gate result 2 pass 4 miss');
   ok(d.querySelectorAll('.gres.bad .learn a').length===8,lang+' refresher links shown');
   ok(!/undefined|NaN|\[object Object/.test(t1),lang+' gate result clean '+((t1.match(/.{40}(undefined|NaN|\[object Object).{20}/)||[''])[0]));
   q('[data-act=gRetest]').click();const qs2=w.TBYT_ENGINE.gate().qs;ok(qs2.length===8&&qs2.every(id=>!qs.includes(id)),lang+' retest has 8 new questions');
   qs2.forEach(id=>{const [t,k]=id.split(':');q(`[data-act=gAns][data-q="${id}"][data-o="${G.topics.find(x=>x.id===t).qs[+k].a}"]`).click();});
   q('[data-act=gDone]').click();ok(w.TBYT_ENGINE.gate().ok&&!!q('[data-act=openCh][data-n="310"]'),lang+' gate passed, lab link shown');
   q('[data-act=home]').click();ok(/🔓/.test(txt(d.body)),lang+' home shows labs open');
   ok(!errors.length,lang+' gate no errors '+errors.join('|'));}
}
console.log(fail?fail+' FAILED':'all passed');setTimeout(()=>process.exit(fail?1:0),50);
