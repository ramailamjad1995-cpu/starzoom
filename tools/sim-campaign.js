// Simulator: needs zz_sim.html, a copy of index.html with window.__X exposing setupWorld, update, tdef, stat, upCost, nextTarget, R, P, keys, JOY, SHIPS, K, S, setMode, SEG, PZ.
const {chromium}=require('playwright');
const runs=JSON.parse(process.argv[2]);// [{L0,LS,LB,skill,n}]
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/zz_sim.html');await p.waitForSelector('#tap',{timeout:30000});await p.waitForTimeout(500);
const out=await p.evaluate((runs)=>{const X=__X,all=[];
 function race(w,t,skill){const S=X.S,R=X.R,P=X.P,keys=X.keys,J=X.JOY;X.setMode('race');X.setupWorld(X.tdef(w,t),1);let steps=0,lapse=0,noise=0;
  while(!R.done&&steps<60*400){const K=X.K,len=K.len,segs=K.segs,n=segs.length,pz=(P.pos+X.PZ)%len,si=Math.floor(pz/X.SEG);let tgt=0;
   for(let j=2;j<40;j++){const sg=segs[(si+j)%n];if(sg.buff){tgt=sg.buff.off;break}if(sg.star&&j<14){tgt=sg.star.off;break}}
   for(let j=2;j<18;j++){const sg=segs[(si+j)%n];if(sg.obs&&!sg.obs.hit&&Math.abs(sg.obs.off-tgt)<.35){tgt=sg.obs.off>0?sg.obs.off-.5:sg.obs.off+.5;break}}
   for(const car of R.cars){let dd=car.z-pz;if(dd<-len/2)dd+=len;if(dd>0&&dd<X.SEG*8&&Math.abs(car.off-tgt)<.3&&car.speed<P.speed)tgt=car.off>0?car.off-.45:car.off+.45}
   if(skill=='kid'){if(Math.random()<1/240)lapse=60+Math.random()*60;if(lapse>0){lapse--;tgt=P.x}noise+=(Math.random()-.5)*.08;noise*=.98;tgt+=noise}
   J.on=1;J.x=Math.max(-1,Math.min(1,(tgt-P.x)*3+segs[si].curve*.25));keys.B=skill=='kid'?(Math.floor(steps/90)%2):1;X.update(1/60);steps++}
  return R.result}
 for(const cfg of runs){window.__L0=cfg.L0;window.__RF=cfg.RF;window.__LS=cfg.LS;window.__LB=cfg.LB;
  for(let k=0;k<cfg.n;k++){const S=X.S;Object.assign(S,{cr:0,gm:0,own:[0],ship:0,lv:S.lv.map(()=>0),prog:[0,0,0],st:S.st.map(()=>0),chest:0,champ:0});
   let races=0,streak=0,maxStreak=0,log=[],last='';
   while(!S.champ&&races<200){const [w,t]=X.nextTarget();const key=w*3+t;const r=race(w,t,cfg.skill);races++;
    if(key+''===last&&!r.won)streak++;else streak=r.won?0:1;last=key+'';maxStreak=Math.max(maxStreak,streak);
    if(S.chest>=10){S.chest-=10;S.cr+=300;S.gm+=5}
    // shop: upgrade current ship; when maxed, buy next better ship
    for(;;){const i=S.ship,st=X.stat(i);if(st.lvl<st.maxL){const c=X.upCost(i,st.lvl);if(S.cr>=c){S.cr-=c;S.lv[i]++;continue}break}
     const nx=i+1;if(nx<X.SHIPS.length&&!X.SHIPS[nx].usd&&S.cr>=X.SHIPS[nx].price){S.cr-=X.SHIPS[nx].price;S.own.push(nx);S.ship=nx;continue}break}
    log.push(key+(r.won?'W':'L'+r.rank)+'/'+X.SHIPS[S.ship].n[0]+S.lv[S.ship])}
   all.push({cfg,races,maxStreak,log:log.join(' ')})}}
 return all},runs);
for(const o of out)console.log(JSON.stringify(o));if(errs.length)console.error(errs.slice(0,3));await b.close()})();
