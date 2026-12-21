const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const path=require('path');const root=path.join(__dirname,'..');
let html=fs.readFileSync(root+'/index.html','utf8');html=html.replace(/<script src="([^"]+)"><\/script>/g,(m,p)=>'<script>'+fs.readFileSync(root+'/'+p.split('?')[0],'utf8')+'<\/script>');
for(const lang of ['en','bn']){
const vc=new VirtualConsole();vc.on('jsdomError',e=>console.log('JSERR',e.message));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.test/',virtualConsole:vc,beforeParse(w){w.scrollTo=()=>{};w.print=()=>{};w.localStorage.setItem('atb1.lang',JSON.stringify(lang));w.localStorage.setItem('atb1.done',JSON.stringify(Object.fromEntries(fs.readdirSync(root+'/data').filter(f=>/^ch\d+\.js$/.test(f)).map(f=>parseInt(f.slice(2))).map(n=>[n,{ask:80,check:60,protect:90,decide:100,avg:82}]))));}});
const d=dom.window.document,q=s=>d.querySelector(s);
const chk=(name)=>{const _b=d.body.cloneNode(true);_b.querySelectorAll('script').forEach(e=>e.remove());const t=_b.textContent;const m=t.match(/.{40}(undefined|\[object Object\]|NaN).{20}/);console.log(lang,name,m?'BAD '+m[0]:'ok',t.length);};
chk('home');q('[data-act=final]').click();chk('final');q('[data-act=cert]').click();chk('cert');q('[data-act=home]')?0:0;
q('[data-act=home]').click();q('[data-act=guide]').click();chk('guide');q('[data-act=gloss]').click();chk('gloss');
dom.window.close();}
setTimeout(()=>process.exit(0),50);
