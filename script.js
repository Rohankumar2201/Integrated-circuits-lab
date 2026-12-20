const $=s=>document.querySelector(s),sv=$('#sv'),NS='http://www.w3.org/2000/svg';
let parts=[],tool='wire',pend=null,pr={1:null,2:null},on=true;
/* ---------- geometry ---------- */
const X=c=>40+c*18,Y=r=>r<5?90+16*r:186+16*(r-5),RY=[40,54,280,294];
const TERM={};[['xC1P','CH1+','#d33',0],['xC1N','CH1−','#333',0],['xGND','GND','#2a8',0],['xC2P','CH2+','#d33',0],['xC2N','CH2−','#333',0],['xFG','FG','#e0c040',0],
['x5P','+5V','#d86',1],['x12P','+12V','#d86',1],['x12N','−12V','#38c',1],['x15P','+15V','#d86',1],['x15N','−15V','#38c',1],['x5N','−5V','#38c',1],
['xK1','1Hz','#cc4',2],['xK10','10Hz','#cc4',2],['xK1k','1kHz','#cc4',2],['xK100k','100k','#cc4',2],['xP','PLS','#4c4',2],['xPb','PLS̄','#c44',2]].forEach(([i,l,c,r],n)=>TERM[i]=[40+(n%6)*95,[14,330,360][r],l,c]);
for(let k=0;k<10;k++){TERM['xS'+k]=[40+k*57,390,'S'+k,'#48c'];TERM['xL'+k]=[40+k*57,420,'L'+k,'#c44']}
function pos(id){if(TERM[id])return TERM[id];const p=id.split('-');return p[0]=='h'?[X(+p[1]),Y(+p[2])]:[X(+p[2]),RY[+p[1]]]}
function key(id){const p=id.split('-');if(p[0]=='h')return 's'+p[1]+(+p[2]<5?'T':'B');if(p[0]=='r')return 'r'+p[1];return id}
/* ---------- values ---------- */
function pv(s){const m=/^([\d.]+)\s*([pnuµmkMG]?)/.exec(String(s).trim());return m?+m[1]*({p:1e-12,n:1e-9,u:1e-6,'µ':1e-6,m:1e-3,k:1e3,M:1e6,G:1e9}[m[2]]||1):NaN}
function fv(v){const a=Math.abs(v);for(const[s,c]of[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p']])if(a>=s*.9999)return+(v/s).toPrecision(3)+c;return'0'}
const say=s=>$('#msg').textContent=s||'';
/* ---------- drawing ---------- */
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||sv).appendChild(e);return e}
let ghost=null;
const HINT={wire:'WIRE: click a start hole or terminal (V+, V−, GND, FG), then the end hole.',R:'RESISTOR: set the value in the box above, click one hole, then another.',C:'CAPACITOR: set the value above, click one hole, then another.',D:'DIODE: click the anode hole first, then the cathode hole.',ic:'µA741: click any hole; the chip is placed across the centre gap with pin 1 at that column.',p1:'CH1 probe: click the hole/terminal to measure.',p2:'CH2 probe: click the hole/terminal to measure.',edit:'SET VALUE: type a value above, then click a resistor/capacitor.',del:'DELETE: click a part to remove it.'};
function hit(id){const[x,y]=pos(id);el('circle',{cx:x,cy:y,r:8,fill:'none','pointer-events':'all','data-id':id,class:'h'})}
function hint(){$('#hint').textContent=pend?'Now click the END point (click the same point again to cancel).':HINT[tool]}
sv.onmousemove=e=>{if(!ghost)return;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());ghost.setAttribute('x2',q.x);ghost.setAttribute('y2',q.y)};
function draw(){
 sv.innerHTML='';ghost=null;hint();const hk=pend?key(pend):null,pe=(tool=='del'||tool=='edit')?'all':'none';
 el('rect',{x:20,y:30,width:570,height:276,fill:'#2b2f2d',stroke:'#444b47'});
 el('rect',{x:20,y:Y(4)+8,width:570,height:Y(5)-Y(4)-16,fill:'#1d201f'});
 for(let k=0;k<4;k++){el('line',{x1:30,x2:580,y1:RY[k]-8,y2:RY[k]-8,stroke:k%2?'#38c':'#d33','stroke-width':.6});
  for(let c=0;c<30;c++)if(c%6!=5){const id=`r-${k}-${c}`;el('circle',{cx:X(c),cy:RY[k],r:3.5,fill:hk==key(id)?'#6fcf8a':'#0d0f0e','data-id':id});hit(id)}}
 for(let c=0;c<30;c++){if(c%5==4||c==0)el('text',{x:X(c)-3,y:Y(0)-12,fill:'#777','font-size':8},sv).textContent=c+1;
  for(let r=0;r<10;r++){const id=`h-${c}-${r}`;el('circle',{cx:X(c),cy:Y(r),r:3.5,fill:hk==key(id)?'#6fcf8a':'#0d0f0e','data-id':id});hit(id)}}
 'abcdefghij'.split('').forEach((l,r)=>el('text',{x:24,y:Y(r)+3,fill:'#777','font-size':8}).textContent=l);
 for(const id in TERM){const[x,y,l,c]=TERM[id];el('circle',{cx:x,cy:y,r:7,fill:c,stroke:'#000','data-id':id});el('text',{x:x+11,y:y+4,fill:'#e8e4d8','font-size':11}).textContent=l}
 [[318,'TRAINER FIXED / VARIABLE SUPPLIES (GND is common)'],[348,'CLOCKS · PULSER'],[378,'LOGIC LEVEL SWITCHES'],[408,'LOGIC INDICATORS (light when HIGH)']].forEach(([y,t])=>el('text',{x:20,y,fill:'#777','font-size':8}).textContent=t);
 const wc=['#d9534f','#4a90d9','#e0b84a','#5cb85c','#e8e4d8','#b07cd8'];
 parts.forEach((p,i)=>{
  if(['dic','sw','led','lp','ck'].includes(p.t)){drawD(p,i,pe);return}
  if(p.t=='741'){const x=X(p.c)-9,y=Y(4)-9;el('rect',{x,y,width:3*18+18,height:Y(5)-Y(4)+18,fill:'#111',stroke:'#555','data-i':i,'pointer-events':pe});
   el('path',{d:`M${x},${y+20} a6,6 0 0 1 0,12`,fill:'none',stroke:'#777'});
   el('text',{x:x+16,y:y+29,fill:'#bbb','font-size':9,'pointer-events':'none'}).textContent='µA741';
   const NM=['NULL','IN−','IN+','V−','NULL','OUT','V+','NC'];[[0,4],[1,4],[2,4],[3,4],[3,5],[2,5],[1,5],[0,5]].forEach(([dc,r],j)=>{el('circle',{cx:X(p.c+dc),cy:Y(r),r:4.5,fill:j==0?'#fff':'#ccc','pointer-events':'none'});el('text',{x:X(p.c+dc)-3,y:Y(r)+(r==4?-12:20),fill:'#e0b84a','font-size':10,'font-weight':'bold','pointer-events':'none'}).textContent=j+1;el('text',{x:X(p.c+dc)-8,y:Y(r)+(r==4?12:-6),fill:'#8fd9a8','font-size':7,'pointer-events':'none'}).textContent=NM[j]});return}
  const[x1,y1]=pos(p.a),[x2,y2]=pos(p.b),col=p.t=='wire'?wc[i%6]:{R:'#c9a36b',C:'#6aa7c9',D:'#bbb'}[p.t];
  el('line',{x1,y1,x2,y2,stroke:col,'stroke-width':p.t=='wire'?3:7,'stroke-linecap':'round','data-i':i,'pointer-events':pe});
  if(p.t!='wire')el('text',{x:(x1+x2)/2+4,y:(y1+y2)/2-6,fill:'#fff','font-size':9,'pointer-events':'none'}).textContent=p.t=='D'?'D ▶':fv(p.v)+(p.t=='R'?'Ω':'F')});
 if(pend){const[gx,gy]=pos(pend);ghost=el('line',{x1:gx,y1:gy,x2:gx,y2:gy,stroke:'#6fcf8a','stroke-width':2,'stroke-dasharray':'4 3','pointer-events':'none'})}
 [1,2].forEach(n=>{if(pr[n]){const[x,y]=pos(pr[n]);el('circle',{cx:x,cy:y,r:7,fill:'none',stroke:n==1?'#e0c040':'#40d0e0','stroke-width':2,'pointer-events':'none'});el('text',{x:x+8,y:y-8,fill:n==1?'#e0c040':'#40d0e0','font-size':9,'pointer-events':'none'}).textContent='CH'+n}});
}
sv.onclick=e=>{const d=e.target.dataset;
 if(d.i!=null&&parts[d.i].t=='sw'&&tool!='del'){parts[d.i].s^=1;draw();run();return}
 if(d.i!=null){const i=+d.i;if(tool=='del')parts.splice(i,1);else if(tool=='edit'&&parts[i].v!=null){const v=pv($('#val').value);if(isNaN(v))return say('Enter a value first');parts[i].v=v}draw();run();return}
 if(d.id)hole(d.id)};
function hole(id){
 if(tool=='ic'){const p=id.split('-');if(p[0]!='h')return say('Click any breadboard hole in columns 1–27: pin 1 goes at that column.');const cc=Math.min(+p[1],26);if(!fit(cc,4))return say('That would overlap another IC.');parts.push({t:'741',c:cc})}
 else if(tool=='dic'){const p=id.split('-');if(p[0]!='h')return say('Click a breadboard hole (columns 1–24).');const cc=Math.min(+p[1],23);if(!fit(cc,7))return say('That would overlap another IC.');parts.push({t:'dic',ic:$('#ict').value,c:cc})}
 else if(['sw','ck','lp'].includes(tool))parts.push({t:tool,a:id,s:0})
 else if(tool=='p1'||tool=='p2')pr[tool[1]]=id;
 else if(['wire','R','C','D','led'].includes(tool)){
  if(!pend){pend=id;draw();return}if(pend==id){pend=null;draw();return}
  let v;if(tool=='R'||tool=='C'){v=pv($('#val').value);if(!(v>0))return say('Enter a valid value (e.g. 10k, 100n)')}
  parts.push({t:tool,a:pend,b:id,v});pend=null}
 else return;
 say();draw();run()}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;pend=null;document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x==b));draw()});
/* ---------- circuit solver (modified nodal analysis, backward Euler, Newton) ---------- */
const A0=2e5,W=2*Math.PI*5,RO=75;   // 741: open-loop gain 2e5, dominant pole 5 Hz (GBW ≈ 1 MHz), Rout 75 Ω
function build(){
 const P={},f=k=>{if(P[k]==null)P[k]=k;while(P[k]!=k){P[k]=P[P[k]];k=P[k]}return k};
 parts.filter(p=>p.t=='wire').forEach(p=>P[f(key(p.a))]=f(key(p.b)));
 const idx={},c={n:1};idx[f('xGND')]=0;
 const N=k=>{k=f(k);if(idx[k]==null)idx[k]=c.n++;return idx[k]},E={R:[],C:[],D:[],V:[],O:[]};
 parts.forEach(p=>{
  if(p.t=='R')E.R.push([N(key(p.a)),N(key(p.b)),1/Math.max(p.v,1e-3)]);
  if(p.t=='C')E.C.push({a:N(key(p.a)),b:N(key(p.b)),C:p.v,vp:0});
  if(p.t=='D')E.D.push({a:N(key(p.a)),b:N(key(p.b))});
  if(p.t=='741'){const s=(d,h)=>N('s'+(p.c+d)+h),e={n:s(1,'T'),p:s(2,'T'),o:s(2,'B'),cc:s(1,'B'),ee:s(3,'T'),ve:0};
   E.O.push(e);E.R.push([e.p,e.n,1/2e6],[e.cc,e.ee,1/14e3])}});   // 2 MΩ input resistance, ~1.7 mA quiescent
 const am=+$('#am').value,fr=+$('#fr').value,w=$('#wv').value;
 const fg=t=>{const ph=(t*fr)%1;return w=='dc'?am:w=='sine'?am*Math.sin(2*Math.PI*ph):w=='square'?(ph<.5?am:-am):am*(ph<.25?4*ph:ph<.75?2-4*ph:4*ph-4)};
 const ch=(p,m,v,tag)=>{const a=N(p),b=N(m);if(a!=b)E.V.push({a,b,f:()=>v,tag})};
 ch('xC1P','xC1N',on?+$('#vp').value:0,'c1');ch('xC2P','xC2N',on?+$('#vn').value:0,'c2');
 const tv=+$('#vt').value;[['x5P',5],['x12P',12],['x12N',-12],['x5N',-5],['x15P',tv],['x15N',-tv]].forEach(([k,v])=>ch(k,'xGND',tOn?v:0,'t'));
 const fi=c.n++;E.V.push({a:fi,f:fg,tag:'fg'});E.R.push([fi,N('xFG'),1/50]);
 return{E,n:c.n,pn:[1,2].map(k=>pr[k]?N(key(pr[k])):null)}}
function gauss(A,b){const n=b.length;for(let i=0;i<n;i++){let m=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;if(Math.abs(A[m][i])<1e-18)return null;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];
 for(let r=i+1;r<n;r++){const f=A[r][i]/A[i][i];if(f){for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}}
 const x=Array(n);for(let i=n-1;i>=0;i--){let s=b[i];for(let c=i+1;c<n;c++)s-=A[i][c]*x[c];x[i]=s/A[i][i]}return x}
function step(S,x,t,dt){   // dt=0 → DC operating point (capacitors open, full DC gain)
 const{E,n}=S,M=n-1+E.V.length,v=i=>i?x[i-1]:0;let ok=false;
 for(let it=0;it<200&&!ok;it++){
  const A=Array.from({length:M},()=>Array(M).fill(0)),b=Array(M).fill(0);
  const G=(a,c,g)=>{if(a)A[a-1][a-1]+=g;if(c)A[c-1][c-1]+=g;if(a&&c){A[a-1][c-1]-=g;A[c-1][a-1]-=g}},I=(a,i)=>{if(a)b[a-1]+=i};
  for(let i=0;i<n-1;i++)A[i][i]+=1e-9;
  E.R.forEach(([a,c,g])=>G(a,c,g));
  E.C.forEach(e=>{const g=dt?e.C/dt:1e-12;G(e.a,e.b,g);I(e.a,g*e.vp);I(e.b,-g*e.vp)});
  E.D.forEach(e=>{const vv=Math.min(v(e.a)-v(e.b),1),ex=Math.exp(vv/.0452),id=2.7e-9*(ex-1),g=2.7e-9/.0452*ex+1e-12;G(e.a,e.b,g);I(e.a,-(id-g*vv));I(e.b,id-g*vv)});
  E.O.forEach(e=>{const vd=v(e.p)-v(e.n),cc=v(e.cc),ee=v(e.ee),vm=(cc+ee)/2,vh=Math.max((cc-ee)/2-1.5,.05);
   const k1=dt?e.ve/(1+dt*W):0,k2=dt?dt*W*A0/(1+dt*W):A0,th=Math.tanh((k1+k2*vd)/vh),f0=vm+vh*th,df=k2*(1-th*th)+1e-9,o=e.o;
   A[o-1][o-1]+=1/RO;if(e.p)A[o-1][e.p-1]-=df/RO;if(e.n)A[o-1][e.n-1]+=df/RO;b[o-1]+=(f0-df*vd)/RO});
  E.V.forEach((s,k)=>{const r=n-1+k;if(s.a){A[s.a-1][r]+=1;A[r][s.a-1]+=1}if(s.b){A[s.b-1][r]-=1;A[r][s.b-1]-=1}b[r]=s.f(t)});
  const nx=gauss(A,b);if(!nx)return false;
  let m=0;for(let i=0;i<n-1;i++)m=Math.max(m,Math.abs(nx[i]-x[i]));const sc=m>3?3/m:1;
  for(let i=0;i<M;i++)x[i]+=sc*(nx[i]-x[i]);ok=sc==1&&m<1e-6}
 if(!ok)return false;
 E.C.forEach(e=>e.vp=v(e.a)-v(e.b));
 E.O.forEach(e=>{const vd=v(e.p)-v(e.n),vh=Math.max((v(e.cc)-v(e.ee))/2-1.5,.05),k1=dt?e.ve/(1+dt*W):0,k2=dt?dt*W*A0/(1+dt*W):A0;e.ve=Math.max(-2.5*vh,Math.min(2.5*vh,k1+k2*vd))});
 return true}
/* ---------- run + scope ---------- */
const NN=600;let rec=null;
function run(){
 const S=build(),x=Array(S.n-1+S.E.V.length).fill(0);
 if(!step(S,x,0,0)){say('Solver did not converge: check for shorted supplies, floating nodes or a missing GND wire.');return}
 const td=+$('#td').value,dt=td*10/NN,d=[[],[]],v=i=>i?x[i-1]:0;
 for(let k=0;k<3*NN;k++){if(!step(S,x,k*dt,dt)){say('Transient solve failed at t='+fv(k*dt)+'s.');return}
  [0,1].forEach(j=>d[j].push(S.pn[j]==null?0:v(S.pn[j])))}
 const cur=tag=>{const k=S.E.V.findIndex(s=>s.tag==tag);return k<0?0:-x[S.n-1+k]*1000};
 const ip=cur('c1'),im=cur('c2');$('#dip').textContent='CH1 '+ip.toFixed(1)+' mA';$('#dim').textContent='CH2 '+Math.abs(im).toFixed(1)+' mA';
 $('#oc').classList.toggle('r',Math.max(Math.abs(ip),Math.abs(im))>+$('#il').value);
 rec={d,dt};scope()}
function scope(){
 if(!rec)return;const{d,dt}=rec,cv=$('#scope'),g=cv.getContext('2d'),W_=cv.width,H=cv.height,dx=W_/10,dy=H/8;
 g.fillStyle='#0b130e';g.fillRect(0,0,W_,H);g.strokeStyle='#1f3a28';g.lineWidth=1;
 for(let i=0;i<=10;i++){g.beginPath();g.moveTo(i*dx,0);g.lineTo(i*dx,H);g.stroke()}for(let j=0;j<=8;j++){g.beginPath();g.moveTo(0,j*dy);g.lineTo(W_,j*dy);g.stroke()}
 g.strokeStyle='#2f5a3e';g.beginPath();g.moveTo(W_/2,0);g.lineTo(W_/2,H);g.moveTo(0,H/2);g.lineTo(W_,H/2);g.stroke();
 const tl=+$('#tl').value;let s0=NN;{const rf=d[+$('#tsrc').value],sl=+$('#ts').value;for(let i=NN;i<2*NN;i++)if(sl>0?(rf[i-1]<tl&&rf[i]>=tl):(rf[i-1]>tl&&rf[i]<=tl)){s0=i;break}}
 const vd=[+$('#v1').value,+$('#v2').value],cp=[$('#c1').value,$('#c2').value],col=['#e0c040','#40d0e0'],m=[];
 [0,1].forEach(j=>{if(!rec||(j==0?pr[1]:pr[2])==null)return;
  const seg=d[j].slice(NN),mean=seg.reduce((a,b)=>a+b,0)/seg.length,off=cp[j]=='AC'?mean:0,y=d[j].map(v=>cp[j]=='GND'?0:v-off);
  g.strokeStyle=col[j];g.lineWidth=1.6;g.beginPath();
  for(let i=0;i<NN;i++){const px=i/NN*W_,py=H/2-y[s0+i]/vd[j]*dy;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();
  const w=y.slice(s0,s0+NN),mx=Math.max(...w),mn=Math.min(...w),mu=y.slice(NN).reduce((a,b)=>a+b,0)/(2*NN),cr=[];
  for(let i=NN+1;i<3*NN;i++)if(y[i-1]<mu&&y[i]>=mu)cr.push((i-1+(mu-y[i-1])/(y[i]-y[i-1]))*dt);
  const f=cr.length>1?(cr.length-1)/(cr[cr.length-1]-cr[0]):0;m[j]={mx,mn,f,cr,rms:Math.sqrt(w.reduce((a,b)=>a+b*b,0)/w.length)}});
 let t='';[0,1].forEach(j=>{const q=m[j];if(!q)return;t+=`CH${j+1}  Vpp ${fv(q.mx-q.mn)}V  Vmax ${fv(q.mx)}V  Vmin ${fv(q.mn)}V  Vrms ${fv(q.rms)}V\n      f ${q.f?fv(q.f)+'Hz':'--'}  T ${q.f?fv(1/q.f)+'s':'--'}\n`});
 if(m[0]&&m[1]&&m[0].f&&m[1].cr.length){const T=1/m[0].f,c1=m[0].cr[0],c2=m[1].cr.find(c=>c>=c1);if(c2!=null)t+=`Phase: CH2 lags CH1 by ${(360*(c2-c1)/T).toFixed(0)}°\n`}
 $('#meas').textContent=t||'Place CH1/CH2 probes on the board to see traces.'}
/* ---------- controls ---------- */
[['#v1',[.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20],1],['#v2',[.005,.01,.02,.05,.1,.2,.5,1,2,5,10,20],5],['#td',[5e-5,1e-4,2e-4,5e-4,1e-3,2e-3,5e-3,1e-2],5e-4]].forEach(([s,a,d])=>{$(s).innerHTML=a.map(x=>`<option value="${x}" ${x==d?'selected':''}>${fv(x)}${s=='#td'?'s':'V'}</option>`).join('')});
const disp=()=>{$('#dvp').textContent=(+$('#vp').value).toFixed(1)+' V';$('#dvn').textContent=(+$('#vn').value).toFixed(1)+' V';$('#dil').textContent=$('#il').value+' mA'};
['#vp','#vn','#il','#wv','#am','#fr','#td'].forEach(s=>$(s).oninput=()=>{disp();run()});
['#v1','#v2','#c1','#c2','#tl','#tsrc','#ts'].forEach(s=>$(s).oninput=scope);
$('#pw').onclick=()=>{on=!on;$('#pw').classList.toggle('on',on);$('#pw').textContent='OUTPUT '+(on?'ON':'OFF');run()};
$('#reset').onclick=()=>{parts=[];pr={1:null,2:null};pend=null;rec=null;say();draw();$('#meas').textContent='';$('#dip').textContent='CH1 0 mA';$('#dim').textContent='CH2 0 mA'};
$('#save').onclick=()=>{try{localStorage.setItem('vlab1',JSON.stringify({parts,pr}));say('Circuit saved in this browser.')}catch(e){say('Saving blocked by the browser.')}};
$('#load').onclick=()=>{try{const s=JSON.parse(localStorage.getItem('vlab1'));parts=s.parts;pr=s.pr;draw();run();say('Circuit loaded.')}catch(e){say('Nothing saved yet.')}};
$('#demo').onclick=()=>{parts=[{t:'741',c:10},{t:'wire',a:'xFG',b:'h-5-0'},{t:'R',a:'h-5-1',b:'h-11-0',v:1e4},{t:'R',a:'h-11-1',b:'h-12-9',v:1e5},
 {t:'wire',a:'xC1P',b:'h-11-5'},{t:'wire',a:'xC2N',b:'h-13-1'},{t:'wire',a:'xC1N',b:'xGND'},{t:'wire',a:'xC2P',b:'xGND'},{t:'wire',a:'xGND',b:'h-12-0'}];pr={1:'h-5-2',2:'h-12-8'};
 $('#wv').value='sine';$('#am').value=1;$('#fr').value=1000;$('#td').value=5e-4;$('#v1').value=1;$('#v2').value=5;disp();draw();run();
 say('Inverting amplifier: Rin 10k, Rf 100k, ±12 V supply. Expect gain −Rf/Rin = −10 and a 180° phase shift. Raise the FG amplitude above ~1.05 V to see clipping near ±10.5 V.')};
disp();draw();
/* ---------- DIGITAL LAYER: behavioural 3-state model (0,1,2=UNKNOWN), not transistor-level ---------- */
const AND=(a,b)=>a==0||b==0?0:a==2||b==2?2:1,OR=(a,b)=>a==1||b==1?1:a==2||b==2?2:0,NOT=a=>a==2?2:1-a,XOR=(a,b)=>a==2||b==2?2:a^b;
const std=[[1,2,3],[4,5,6],[9,10,8],[12,13,11]];
const G={'7400':{f:(a,b)=>NOT(AND(a,b)),p:std},'7408':{f:AND,p:std},'7432':{f:OR,p:std},'7486':{f:XOR,p:std},'74266':{f:(a,b)=>NOT(XOR(a,b)),p:std},
 '7402':{f:(a,b)=>NOT(OR(a,b)),p:[[2,3,1],[5,6,4],[8,9,10],[11,12,13]]},'7404':{f:NOT,p:[[1,2],[3,4],[5,6],[9,8],[11,10],[13,12]]},'7474':{}};
const LB={};for(const k in G)if(G[k].p){const a=Array(15).fill('');G[k].p.forEach((t,g)=>{a[t[0]]=(g+1)+'A';if(t.length>2){a[t[1]]=(g+1)+'B';a[t[2]]=(g+1)+'Y'}else a[t[1]]=(g+1)+'Y'});a[7]='GND';a[14]='VCC';LB[k]=a}
LB['7474']=['','CLR1','D1','CK1','PRE1','Q1','Q̄1','GND','Q̄2','Q2','PRE2','CK2','D2','CLR2','VCC'];
const FF=[[1,2,3,4,5,6],[13,12,11,10,9,8]];
const pk=(p,q)=>'s'+(q<8?p.c+q-1:p.c+14-q)+(q<8?'T':'B');
const fit=(c,w)=>parts.every(q=>{const qw=q.t=='741'?4:q.t=='dic'?7:0;return !qw||c+w<=q.c||q.c+qw<=c});
let DS=null,DW=[];
function dsim(){
 if(!parts.length){DS=null;dtxt([]);tled();return}
 const P={},f=k=>{if(P[k]==null)P[k]=k;while(P[k]!=k){P[k]=P[P[k]];k=P[k]}return k};
 parts.filter(p=>p.t=='wire').forEach(p=>P[f(key(p.a))]=f(key(p.b)));
 const N=k=>f(k),vcc=N('x5P'),gnd=N('xGND'),W=[],pwr=tOn,ics=parts.filter(p=>p.t=='dic');
 if(vcc==gnd)W.push('Trainer +5V is shorted to GND.');
 if(!tOn)W.push('Trainer power is OFF.');
 let net={},dr={};
 for(let it=0;it<10;it++){
  dr={};const add=(k,v)=>(dr[k]=dr[k]||[]).push(v),val=k=>net[k]===undefined?2:net[k];
  add(gnd,0);if(pwr){add(vcc,1);SWS.forEach((v,k)=>add(N('xS'+k),v));add(N('xP'),pulse);add(N('xPb'),1-pulse);for(const k in CKS)add(N(k),CKS[k])}
  parts.forEach(p=>{if(p.t=='sw'||p.t=='ck')add(N(key(p.a)),p.s)});
  ics.forEach(p=>{const n=k=>val(N(pk(p,k)));if(!(pwr&&N(pk(p,14))==vcc&&N(pk(p,7))==gnd))return;const o=(q,v)=>add(N(pk(p,q)),v);
   if(p.ic=='7474')FF.forEach((s,j)=>{const c=n(s[2]);let st=p['q'+j]===undefined?2:p['q'+j];
    if(c==1&&p['c'+j]===0)st=n(s[1]);if(c<2)p['c'+j]=c;
    const lo=n(s[0])==0,pl=n(s[3])==0;if(lo&&!pl)st=0;if(pl&&!lo)st=1;if(lo&&pl){st=2;o(s[4],1);o(s[5],1)}else{o(s[4],st);o(s[5],NOT(st))}p['q'+j]=st});
   else{const g=G[p.ic];g.p.forEach(t=>o(t[t.length-1],t.length>2?g.f(n(t[0]),n(t[1])):g.f(n(t[0]))))}});
  const nn={};for(const k in dr)nn[k]=dr[k].every(v=>v==dr[k][0])?dr[k][0]:2;net=nn}
 for(const k in dr)if(dr[k].some(v=>v!=dr[k][0]))W.push('OUTPUT CONTENTION on a net: two drivers disagree (value shown as UNKNOWN).');
 ics.forEach(p=>{if(!(pwr&&N(pk(p,14))==vcc&&N(pk(p,7))==gnd)){W.push(p.ic+' at column '+(p.c+1)+': VCC (pin 14) / GND (pin 7) not correctly powered, outputs inactive.');return}
  const fl=[];for(let q=1;q<14;q++)if(q!=7&&LB[p.ic][q][0]!='Q'&&/A|B|D|CK|CLR|PRE/.test(LB[p.ic][q])&&!/Y/.test(LB[p.ic][q])&&!dr[N(pk(p,q))])fl.push(q);
  if(fl.length)W.push(p.ic+' col '+(p.c+1)+': floating input pin(s) '+fl.join(',')+' read UNKNOWN (real TTL would drift HIGH).')});
 DS={g:k=>{k=N(k);return k==gnd?0:net[k]===undefined?2:net[k]}};dtxt(W);tled();draw()}
function dtxt(W){$('#dst').textContent=W.length?[...new Set(W)].join('\n'):'No digital warnings.'}
const CL=['#2a2f2c','#6fcf8a','#777'],LV='LHX'.split('');LV[0]='L';LV[1]='H';LV[2]='X';
function drawD(p,i,pe){const v=k=>DS?DS.g(k):2;
 if(p.t=='dic'){const x=X(p.c)-9,y=Y(4)-9;el('rect',{x,y,width:7*18+0,height:Y(5)-Y(4)+18,fill:'#111',stroke:'#555','data-i':i,'pointer-events':pe});
  el('path',{d:`M${x},${y+19} a6,6 0 0 1 0,12`,fill:'none',stroke:'#777'});el('text',{x:x+20,y:y+30,fill:'#ddd','font-size':10,'pointer-events':'none'}).textContent='74'+p.ic.slice(2).replace(/^74/,'')+(p.ic=='74266'?'':'');
  for(let q=1;q<=14;q++){const t=q<8,cx=X(t?p.c+q-1:p.c+14-q),r=t?4:5;
   el('circle',{cx,cy:Y(r),r:4.5,fill:DS?CL[v(pk(p,q))]:'#ccc',stroke:'#000','pointer-events':'none'});
   el('text',{x:cx-3,y:Y(r)+(t?-8:16),fill:'#e0b84a','font-size':8,'pointer-events':'none'}).textContent=q;
   el('text',{x:cx-8,y:Y(r)+(t?12:-6),fill:'#8fd9a8','font-size':6,'pointer-events':'none'}).textContent=LB[p.ic][q]}return}
 const[x1,y1]=pos(p.a);
 if(p.t=='sw'){el('rect',{x:x1-8,y:y1-8,width:16,height:16,fill:p.s?'#2c5a3a':'#333',stroke:p.s?'#6fcf8a':'#888','data-i':i,'pointer-events':'all',style:'cursor:pointer'});el('text',{x:x1-3,y:y1+4,fill:'#fff','font-size':11,'pointer-events':'none'}).textContent=p.s}
 else if(p.t=='ck'){el('rect',{x:x1-8,y:y1-8,width:16,height:16,fill:p.s?'#2c5a3a':'#333',stroke:'#e0b84a','data-i':i,'pointer-events':pe});el('text',{x:x1-6,y:y1+4,fill:'#e0b84a','font-size':8,'pointer-events':'none'}).textContent='CK'}
 else if(p.t=='lp'){const s=v(key(p.a));el('circle',{cx:x1,cy:y1,r:7,fill:'none',stroke:'#fff','data-i':i,'pointer-events':pe});el('text',{x:x1+8,y:y1-8,fill:CL[s]=='#2a2f2c'?'#aaa':CL[s],'font-size':11,'font-weight':'bold','pointer-events':'none'}).textContent=LV[s]}
 else if(p.t=='led'){const[x2,y2]=pos(p.b),lit=v(key(p.a))==1&&v(key(p.b))==0;el('line',{x1,y1,x2,y2,stroke:'#555','stroke-width':3,'data-i':i,'pointer-events':pe});el('circle',{cx:(x1+x2)/2,cy:(y1+y2)/2,r:7,fill:lit?'#ff4040':'#4a2020',stroke:'#fff','pointer-events':'none'})}}
const DX={
 gates:['Gates: AND / OR / NOT / XOR (7408, 7432, 7404, 7486)','Objective: verify truth tables.\nPlace 7408 at column 1. Pin 14 (VCC) to trainer +5V, pin 7 (GND) to GND.\nTrainer switches S0, S1 → pins 1, 2 (A, B); pin 3 → indicator L0.\nTable (Y=A·B): 00→0 01→0 10→0 11→1. Repeat with 7432 (OR), 7486 (XOR), 7404 (NOT: in pin 1, out pin 2).\nCheck: the pin dots and LED must match the table; leave pin 2 floating to see UNKNOWN.'],
 half:['Half adder (7486 + 7408)','Objective: Sum = A⊕B, Carry = A·B.\nPlace 7486 and 7408 (each: pin 14→+5V, pin 7→GND).\nWire A to 7486 pin 1 and 7408 pin 1; B to 7486 pin 2 and 7408 pin 2.\nA=S0, B=S1; L0 on 7486 pin 3 (Sum), L1 on 7408 pin 3 (Carry).\nTable A B → S C: 00→00, 01→10, 10→10, 11→01.'],
 dff:['D flip-flop (7474)','Objective: observe edge triggering.\nPlace 7474; pin 14→+5V, pin 7→GND. Tie CLR (pin 1) and PRE (pin 4) to S2 set to 1.\nS0 → D (pin 2); PLS (pulser, hold the button) → CK (pin 3). L0 on Q (pin 5), L1 on Q̄ (pin 6).\nQ copies D only on the rising CK edge; Q starts UNKNOWN until clocked or preset/cleared. Pull CLR to 0 to reset Q=0.']};
$('#ex').innerHTML=Object.keys(DX).map(k=>`<option value="${k}">${DX[k][0]}</option>`).join('');
$('#ex').onchange=()=>$('#exd').textContent=DX[$('#ex').value][1];$('#ex').onchange();
Object.assign(HINT,{dic:'DIGITAL IC: choose the IC type, click a hole in columns 1–24; pin 1 goes there (notch end), pins run along the bottom row back to pin 14.',sw:'LOGIC SWITCH: click a hole to place; click the switch to toggle 0/1.',ck:'CLOCK: click a hole to place its output; set frequency in the Digital panel.',lp:'LOGIC PROBE: click a hole/terminal to read H / L / X.',led:'LED: click anode hole then cathode hole (assumes a built-in current-limit resistor).'});
let ta=0;setInterval(()=>{ta+=25;let ch=false;const hp=500/Math.max(.1,Math.min(10,+$('#cf').value||1));parts.forEach(p=>{if(p.t=='ck'){p.acc=(p.acc||0)+25;if(p.acc>=hp){p.acc=0;p.s^=1;ch=true}}});
 if(tOn&&parts.some(p=>/^xK/.test(p.a)||/^xK/.test(p.b)))[['xK1',500],['xK10',50],['xK1k',25],['xK100k',25]].forEach(([k,h])=>{if(ta%h==0){CKS[k]^=1;ch=true}});if(ch)dsim()},25);
const _run=run;run=function(){_run();dsim()};
$('#reset').addEventListener('click',()=>{DS=null;dtxt([]);tled()});
let tOn=true;const SWS=Array(10).fill(0),CKS={xK1:0,xK10:0,xK1k:0,xK100k:0};let pulse=0;
$('#tsw').innerHTML=SWS.map((_,k)=>`<button data-k="${k}">S${k}</button>`).join('');$('#tld').innerHTML=SWS.map(()=>'<i class="led"></i>').join('');
$('#tsw').onclick=e=>{const k=e.target.dataset.k;if(k==null)return;SWS[k]^=1;e.target.classList.toggle('on',!!SWS[k]);dsim()};
function tled(){document.querySelectorAll('#tld .led').forEach((l,k)=>l.classList.toggle('r',!!DS&&tOn&&DS.g('xL'+k)==1))}
$('#tpw').onclick=()=>{tOn=!tOn;$('#tpw').classList.toggle('on',tOn);$('#tpw').textContent='POWER '+(tOn?'ON':'OFF');run()};
$('#trs').onclick=()=>{parts.forEach(p=>{delete p.q0;delete p.q1;delete p.c0;delete p.c1});dsim()};
$('#pls').onpointerdown=()=>{pulse=1;dsim()};['onpointerup','onpointerleave'].forEach(n=>$('#pls')[n]=()=>{if(pulse){pulse=0;dsim()}});
$('#vt').oninput=()=>{$('#dvt').textContent='±'+(+$('#vt').value).toFixed(1)+' V';run()};
dsim();
