// Simulator: needs zz_sim.html, a copy of index.html with window.__X exposing setupWorld, update, tdef, stat, upCost, nextTarget, R, P, keys, JOY, SHIPS, K, S, setMode, SEG, PZ.
const {chromium}=require('playwright');
const cfgs=JSON.parse(process.argv[2]),trials=+process.argv[3]||3,skill=process.argv[4]||'good';
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>localStorage.setItem('sprinkle-save-2',JSON.stringify({ver:2,races:5,tut:1,tips:31})));
await p.goto('http://localhost:8765/zz_sim.html');await p.waitForSelector('#tap',{timeout:30000});await p.waitForTimeout(500);
const out=await p.evaluate(([cfgs,trials,skill])=>{const X=__X,res=[];
 for(const c of cfgs){for(let tr=0;tr<trials;tr++){const S=X.S;S.ship=c.ship;S.lv[c.ship]=c.lvl;X.setMode('race');
  const d=X.tdef(c.w,c.t);X.setupWorld(d,1);const R=X.R,P=X.P,keys=X.keys,J=X.JOY;let steps=0,lapse=0,noise=0;
  while(!R.done&&steps<60*400){const K=X.K,len=K.len,segs=K.segs,n=segs.length,pz=(P.pos+X.PZ)%len,si=Math.floor(pz/X.SEG);
   let tgt=0;
   for(let j=2;j<40;j++){const sg=segs[(si+j)%n];if(sg.buff){tgt=sg.buff.off;break}if(sg.star&&j<14){tgt=sg.star.off;break}}
   for(const car of R.cars){let dd=car.z-pz;if(dd<-len/2)dd+=len;if(dd>0&&dd<X.SEG*8&&Math.abs(car.off-tgt)<.3&&car.speed<P.speed)tgt=car.off>0?car.off-.45:car.off+.45}
   if(skill=='kid'){if(Math.random()<1/240)lapse=60+Math.random()*60;if(lapse>0){lapse--;tgt=P.x}noise+=(Math.random()-.5)*.08;noise*=.98;tgt+=noise}
   const curve=segs[si].curve;J.on=1;J.x=Math.max(-1,Math.min(1,(tgt-P.x)*3+curve*.25));
   keys.B=skill=='kid'?(Math.floor(steps/90)%2):1;
   X.update(1/60);steps++}
  res.push({...c,rank:R.rank,time:+R.t.toFixed(1),stars:R.stars,need:X.K.goalStars,bonks:R.bonks})}}
 X.setMode('home');return res},[cfgs,trials,skill]);
console.log(JSON.stringify(out));if(errs.length)console.error(errs.slice(0,3));await b.close()})();
