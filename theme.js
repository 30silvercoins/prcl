// All art is painted in code: scene, window frames and rank emblems.
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dz=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const dot=(g,x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const tone=(g,x,y,pal,v)=>{const t=Math.max(0,Math.min(.999,v))*(pal.length-1),i=t|0;dot(g,x,y,pal[t-i>dz(x,y)*.7+.15?i+1:i])};
const mix=(a,b,t)=>'#'+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-t)+parseInt(b.slice(k,k+2),16)*t).toString(16).padStart(2,'0')).join('');
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

// The arena painting, with live embers, a pulsing beam and flickering holo screens on top.
function backdrop(){const box=$('bg'),sc=box.firstElementChild,c=$('fx'),g=c.getContext('2d'),W=418,H=235,still=matchMedia('(prefers-reduced-motion:reduce)').matches;c.width=W;c.height=H;
let mx=0,cur=0,t=0;const fit=()=>{const k=Math.max(innerWidth/1671,innerHeight/941)*1.03,w=1671*k,h=941*k;sc.style.cssText=`width:${w}px;height:${h}px;left:${Math.min(0,Math.max(innerWidth-w,innerWidth/2-w*.6))+cur}px;top:${(innerHeight-h)/2}px`};
addEventListener('resize',fit);addEventListener('pointermove',e=>mx=e.clientX/innerWidth*2-1);
const screens=[[222,137,46,32],[192,315,56,44],[546,336,58,92],[600,366,82,68],[307,532,80,64],[862,700,58,46],[1388,464,74,72],[878,488,44,26]];
const embers=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,v:.15+Math.random()*.5,p:Math.random()*7}));
const draw=()=>{t++;g.clearRect(0,0,W,H);const a=.2+.12*Math.sin(t/7);
g.fillStyle=`rgba(190,170,255,${a})`;g.fillRect(256,0,6,124);g.fillStyle=`rgba(255,255,255,${a+.15})`;g.fillRect(258,0,2,124);
for(let i=0;i<9;i++){g.fillStyle='#e8ddff';g.fillRect(256+(i*7)%7,(i*31-t*2+9000)%124,1,3)}
screens.forEach(([x,y,w,h],i)=>{g.fillStyle=`rgba(170,210,255,${.05+.07*Math.max(0,Math.sin(t/5+i*2))})`;g.fillRect(x/4,y/4,w/4,h/4);g.fillStyle='rgba(220,240,255,.35)';g.fillRect(x/4+1,y/4+(t+i*9)%(h/4|0),w/4-2,1)});
for(const e of embers){e.y-=e.v;if(e.y<0){e.y=H;e.x=Math.random()*W}g.fillStyle=e.v>.45?'#ffd27a':'#ff7a3d';g.globalAlpha=.35+.6*e.y/H;g.fillRect(e.x+Math.sin(t/12+e.p)*3|0,e.y|0,1,e.v>.55?2:1)}g.globalAlpha=1;
if(!still){cur+=(-mx*innerWidth*.012-cur)*.1;fit()}};
fit();draw();still||setInterval(()=>document.hidden||draw(),70);frames()}

// Logo: a slim laurel around a plain three-point crown, 128 x 128.
function laurel(){const N=128,px=Array(N*N),set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)px[y*N+x]=c};
const D='#a9641f',M='#d8942f',L='#f6bf52',H='#ffe2a0',INK='#1c0a16';
// pointed leaf, split along its midrib into a lit and a shaded half
const leaf=(x,y,a,len,w,flip)=>{const c=Math.cos(a),s=Math.sin(a);for(let py=Math.floor(y-len-2);py<y+len+2;py++)for(let qx=Math.floor(x-len-2);qx<x+len+2;qx++){const u=(qx-x)*c+(py-y)*s,v=(-(qx-x)*s+(py-y)*c)*flip;if(u<0||u>len)continue;const half=w*Math.pow(Math.sin(Math.PI*u/len),.8);
if(Math.abs(v)<=half)set(qx,py,v<0?L:D);else if(Math.abs(v)<=half+1)set(qx,py,INK)}};
for(const m of[1,-1]){const at=a=>[63.5+m*50*Math.cos(a),62+50*Math.sin(a)],dir=a=>Math.atan2(Math.cos(a),-m*Math.sin(a));
for(let a=1.45;a<4.05;a+=.01){const[x,y]=at(a);set(x,y,M);set(x+m,y,D)}
for(let i=0;i<9;i++){const a=1.82+i*.25,len=19-i*.6,[x,y]=at(a),[x2,y2]=at(a+.11);leaf(x,y,dir(a)-.6*m,len,3.9-i*.12,m);leaf(x2,y2,dir(a+.11)+.52*m,len*.85,3.4-i*.1,m)}
const[x,y]=at(4.02);leaf(x,y,dir(4.02),16,3.2,m)}
const inPoly=(x,y,P)=>P.reduce((inside,[ax,ay],i)=>{const[bx,by]=P[(i+1)%P.length];return(ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax?!inside:inside},false);
const body=[[42,71],[37,49],[52,60],[63.5,39],[75,60],[90,49],[85,71]];
for(let y=30;y<90;y++)for(let x=30;x<98;x++){if(inPoly(x+.5,y+.5,body)){const axis=x<52?42:x<76?63.5:85;set(x,y,y>67?D:x<axis?L:M)}
if(y>=74&&y<=83&&x>=42&&x<=85)set(x,y,y===74?H:y>=82?D:x<64?L:M)}
for(const[cx,cy,r]of[[37,46,3.6],[63.5,35,4.4],[90,46,3.6]])for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++)if(Math.hypot(x,y)<=r)set(cx+x,cy+y,x+y<-2?H:x+y>2?D:L);
for(let y=-6;y<=6;y++)for(let x=-4;x<=4;x++){const d=Math.abs(x)/4+Math.abs(y)/6;if(d<=1)set(63.5+x,59+y,d>.7?INK:x+y<0?'#e0455a':'#8c1730')}
const[cv,g]=mk(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=px[y*N+x]||([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>x+a>=0&&x+a<N&&px[(y+b)*N+x+a])&&INK);if(p)dot(g,x,y,p)}return cv.toDataURL()}

function slice(size,b,face,light,mid,dark,studs){const[c,g]=mk(size,size),n=size-1,ink='#120c14';dot(g,0,0,ink,size,size);
dot(g,1,1,light,size-2,size-2);dot(g,2,2,dark,size-3,size-3);dot(g,2,2,mid,size-4,size-4);dot(g,b-2,b-2,ink,size-2*b+4,size-2*b+4);dot(g,b-1,b-1,dark,size-2*b+2,size-2*b+2);dot(g,b,b,face,size-2*b,size-2*b);
for(const[x,y]of[[0,0],[n,0],[0,n],[n,n]])g.clearRect(x,y,1,1);
if(studs)for(const[x,y]of[[1,1],[size-7,1],[1,size-7],[size-7,size-7]]){dot(g,x,y,ink,6,6);dot(g,x+1,y+1,'#e9bd5c',4,4);dot(g,x+1,y+1,'#fff0b8',3,1);dot(g,x+1,y+4,'#8a5c1e',4,1);dot(g,x+2,y+2,'#5a3a14',2,2)}return`url(${c.toDataURL()})`}
function frames(){const v={panel:slice(32,8,'#1d0f2c','#8b6477','#57384f','#2c1a33',1),red:slice(32,8,'#4a0c24','#ffd27a','#c98a2e','#7a4418',1),parch:slice(32,8,'#120c2a','#b79cff','#6e4fc0','#372463',0),
gold:slice(16,5,'#f29a34','#ffe6a8','#d9661f','#8a2f1a'),dark:slice(16,5,'#5a1230','#ffd27a','#c98a2e','#7a4418')};for(const k in v)document.documentElement.style.setProperty('--'+k,v[k])}
const CHARGE=[
['.....#.....','....##+....','....##+....','....##+....','....##+....','....##+....','....##+....','..#######..','..+++++++..','....+#+....','....+#+....','....###....'],
['.....#.....','....###....','###########','.+++++++++.','.+++#+#+++.','.++#+++#++.','.+++#+#+++.','.+++++++++.','.#.#.#.#.#.','.....#.....','.....#.....'],
['#.........#','##.......##','.##.....##.','..##...##..','...##.##...','....###....','...##+##...','..##...##..','+++.....+++','.+.......+.','+.+.....+.+'],
['.....#.....','....###....','....###....','###########','.#########.','...#####...','...##+##...','..##+.+##..','..++...++..','+.........+','.++.....++.','...+++++...'],
['.....##....','.....#.....','#....#....#','##..###..##','###.###.###','###########','.#########.','..+#####+..','....###....','...#+++#...','..#..+..#..'],
['.....#.....','#....#....#','##..###..##','##..###..##','###.###.###','###########','###########','+++++++++++','#+#+#+#+#+#','###########','.+++++++++.']];
const EMB={};
function emblem(i){if(EMB[i])return EMB[i];const N=56,px=Array(N*N),set=(x,y,c)=>{if(x>=0&&y>=0&&x<N&&y<N)px[y*N+x]=c},both=(x,y,c)=>{set(x,y,c);set(N-1-x,y,c)};
const col=TIERS[i][1],R=[mix(col,'#120c14',.62),mix(col,'#120c14',.28),col,mix(col,'#ffffff',.6)],w=[13,14,15,16,16,17][i];
const inside=(x,y)=>{const dx=Math.abs(x-27.5),top=12+(i<2?0:Math.round(3*Math.sin(Math.min(1,dx/w)*Math.PI)));return y>=top&&dx<=(y<30?w:w*(1-((y-30)/22)**2))};
const field=(x,y)=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].every(([a,b])=>inside(x+a,y+b));
for(let k=0;k<(i>2?i-1:0);k++){const sy=20+k*6,len=15-k*2;for(let t=0;t<len;t++){const x=27-w+2-t,y=sy-Math.round(t*(.75-k*.2));both(x,y-2,R[3]);both(x,y-1,R[2]);both(x,y,R[2]);both(x,y+1,R[1]);if(t<len-2)both(x,y+2,R[0])}}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!inside(x,y))continue;if(field(x,y)){set(x,y,(y-14)/36>dz(x,y)?R[0]:'#1c1424');continue}
set(x,y,field(x+1,y+1)?R[0]:field(x-1,y-1)?R[3]:!inside(x-1,y-1)?R[3]:!inside(x+1,y+1)?R[0]:x+y<56?R[2]:R[1])}
const art=CHARGE[i];for(const[off,cols]of[[1,{'#':'#0d0910','+':'#0d0910'}],[0,{'#':mix(col,'#fffaea',.82),'+':R[2]}]])art.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch==='.')return;for(let a=0;a<2;a++)for(let b=0;b<2;b++)set(17+c*2+a+off,18+r*2+b+off,cols[ch])}));
if(i>1){const r=i>3?5:4,cy=11;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.abs(x+.5)+Math.abs(y);if(d<=r)set(28+x,cy+y,d>r-1?R[1]:x+y<0?R[3]:R[2])}set(26,cy-1,'#fff');set(27,cy-2,'#fff')}
if(i===5)for(let t=0;t<9;t++){both(19-t,11-Math.round(t*t/10),'#f4d58a');both(19-t,12-Math.round(t*t/10),'#b88a3e')}
const[c,g]=mk(N,N+4);for(let d=4;d>0;d--)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(px[y*N+x])dot(g,x,y+d,d===4?'#0d0910':x<28?R[1]:R[0]);
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=px[y*N+x]||([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>x+a>=0&&x+a<N&&px[(y+b)*N+x+a])&&'#0d0910');if(p)dot(g,x,y,p)}return EMB[i]=c.toDataURL()}
function icon(i,s){const z=s>=150?168:s>=100?112:s>=70?84:56;return`<img class="em" src="${emblem(i)}" width="${z}" height="${Math.round(z*60/56)}" alt="${TIERS[i][0]} emblem">`}
const arena=on=>document.body.classList.toggle('match',on);
