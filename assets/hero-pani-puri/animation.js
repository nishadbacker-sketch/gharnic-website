(()=>{

/* ---------- artwork ---------- */
const svg=document.getElementById('gharnic-hero-scene');
if(!svg)return;
const frame=svg.closest('.gharnic-hero-motion'),toggle=frame.querySelector('button'),fallback=frame.querySelector('.hero-photo');
const clamp=v=>Math.max(0,Math.min(1,v)), seg=(t,a,b)=>clamp((t-a)/(b-a)), lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);
const win=(t,a,b)=>ease(seg(t,a-.08,a+.12))*(1-ease(seg(t,b-.12,b+.02)));
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const speck=(n,r)=>Array.from({length:n},()=>{const a=rnd()*6.28,d=Math.sqrt(rnd())*r;return `<circle cx="${(Math.cos(a)*d).toFixed(1)}" cy="${(Math.sin(a)*d*.8).toFixed(1)}" r="${(1+rnd()*2.4).toFixed(1)}" fill="${rnd()>.5?'#b86f1d':'#ffd989'}" opacity=".75"/>`}).join('');
const shell=()=>'<use href="#i-puri" transform="translate(0 0) scale(1.24)"/>';
// Different fried shell silhouettes and camera angles, reused without changing the shared hero artwork.
const drainPuris=[
 [102,263,.66,-14,1.00,'i-drain-a'],[199,256,.64,18,1.02,'i-drain-b'],[294,266,.68,-23,.97,'i-puri'],
 [112,315,.64,28,.92,'i-drain-c'],[201,313,.67,-5,.96,'i-drain-a'],[286,318,.65,12,.93,'i-drain-b']
];
const platePuris=[
 [103,231,.65,-10,1.00,'i-filled-a'],[198,235,.67,14,1.02,'i-full'],[298,232,.66,-18,1.00,'i-filled-b'],
 [95,310,.68,20,.98,'i-filled-c'],[197,308,.64,-8,.94,'i-filled-a'],[302,312,.66,8,1.03,'i-filled-b']
];
const variedPuri=([x,y,s,r,sy,id])=>`<use href="#${id}" transform="scale(1.24 ${1.24*sy})"/>`;
const spiceSprite=i=>`<use href="#i-spice-${['chilli','salt','masala'][i%3]}"/>`;
const disc='<use href="#i-raw" transform="translate(0 0) scale(0.56)"/>';
const potato=(x,y)=>`<use href="#i-cube" transform="translate(${x} ${y}) scale(.16)"/>`;
const onion=(x,y,r)=>`<use href="#i-onion" transform="translate(${x} ${y}) rotate(${r}) scale(.15)"/>`;
const leaf=(x,y,r)=>`<use href="#i-leaf" transform="translate(${x} ${y}) rotate(${r}) scale(.17)"/>`;
const mash=(n,w,h)=>Array.from({length:n},(_,i)=>{const x=(rnd()-.5)*w,y=(rnd()-.5)*h;return i%4==3?onion(x,y,rnd()*180):potato(x,y)});
const filling=mash(22,48,12);
const many=(n,c,h)=>Array.from({length:n},(_,i)=>`<g class="${c}">${h(i)}</g>`).join('');
const bowl=(x,id,k,label)=>`<g id="${id}"><g transform="translate(${x} 300)"><g class="liq">${k}</g><text y="82" text-anchor="middle" font-weight="700" font-size="18" fill="#24261f">${label}</text></g></g>`;

svg.innerHTML=`<defs><image id="pimg2" href="assets/hero-pani-puri/sprite-01.webp" x="95" y="85" width="210" height="300"/><image id="i-puri" href="assets/hero-pani-puri/sprite-02.webp" x="-50" y="-48.2" width="100" height="96.3"/><image id="i-raw" href="assets/hero-pani-puri/sprite-03.webp" x="-50" y="-33.1" width="100" height="66.2"/><image id="i-full" href="assets/hero-pani-puri/sprite-04.webp" x="-50" y="-47.2" width="100" height="94.5"/><image id="i-onion" href="assets/hero-pani-puri/sprite-05.webp" x="-50" y="-41.7" width="100" height="83.3"/><image id="i-leaf" href="assets/hero-pani-puri/sprite-06.webp" x="-50" y="-47.5" width="100" height="95.0"/><image id="i-shard" href="assets/hero-pani-puri/sprite-07.webp" x="-50" y="-38.8" width="100" height="77.5"/><image id="i-cube" href="assets/hero-pani-puri/sprite-08.webp" x="-50" y="-49.2" width="100" height="98.3"/><image id="i-drain-a" href="assets/hero-pani-puri/sprite-09.webp" x="-50" y="-50" width="100" height="100"/><image id="i-drain-b" href="assets/hero-pani-puri/sprite-10.webp" x="-50" y="-50" width="100" height="100"/><image id="i-drain-c" href="assets/hero-pani-puri/sprite-11.webp" x="-50" y="-50" width="100" height="100"/><image id="i-filled-a" href="assets/hero-pani-puri/sprite-12.webp" x="-50" y="-50" width="100" height="100"/><image id="i-filled-b" href="assets/hero-pani-puri/sprite-13.webp" x="-50" y="-50" width="100" height="100"/><image id="i-filled-c" href="assets/hero-pani-puri/sprite-14.webp" x="-50" y="-50" width="100" height="100"/><image id="i-spice-chilli" href="assets/hero-pani-puri/sprite-15.webp" x="-11" y="-7" width="22" height="14"/><image id="i-spice-salt" href="assets/hero-pani-puri/sprite-16.webp" x="-11" y="-7" width="22" height="14"/><image id="i-spice-masala" href="assets/hero-pani-puri/sprite-17.webp" x="-11" y="-7" width="22" height="14"/><radialGradient id="puri" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffd477"/><stop offset=".65" stop-color="#e39a32"/><stop offset="1" stop-color="#b96d1c"/></radialGradient></defs>
<ellipse cx="200" cy="378" rx="140" ry="11" fill="#000" opacity=".12"/>
<g id="pack"><clipPath id="cb"><polygon points="0,500 400,500 399,110 392,104 385,110 378,104 371,110 364,104 357,110 350,104 343,110 336,104 329,110 322,104 315,110 308,104 301,110 294,104 287,110 280,104 273,110 266,104 259,110 252,104 245,110 238,104 231,110 224,104 217,110 210,104 203,110 196,104 189,110 182,104 175,110 168,104 161,110 154,104 147,110 140,104 133,110 126,104 119,110 112,104 105,110 98,104 91,110 84,104 77,110 70,104 63,110 56,104 49,110 42,104 35,110 28,104 21,110 14,104 7,110 0,104"/></clipPath><clipPath id="ct"><polygon points="0,0 400,0 399,110 392,104 385,110 378,104 371,110 364,104 357,110 350,104 343,110 336,104 329,110 322,104 315,110 308,104 301,110 294,104 287,110 280,104 273,110 266,104 259,110 252,104 245,110 238,104 231,110 224,104 217,110 210,104 203,110 196,104 189,110 182,104 175,110 168,104 161,110 154,104 147,110 140,104 133,110 126,104 119,110 112,104 105,110 98,104 91,110 84,104 77,110 70,104 63,110 56,104 49,110 42,104 35,110 28,104 21,110 14,104 7,110 0,104"/></clipPath><clipPath id="cs"><rect id="rs" x="0" y="0" height="500" width="400"/></clipPath><clipPath id="cf"><rect id="rf" x="400" y="0" height="500" width="400"/></clipPath>
<image id="pimg" href="assets/hero-pani-puri/sprite-01.webp" x="95" y="85" width="210" height="300" clip-path="url(#cb)"/>
<g clip-path="url(#cf)"><g clip-path="url(#ct)"><g id="mouth"><ellipse cx="200" cy="107" rx="92" ry="9" fill="#3a1010"/><use href="#i-raw" transform="translate(150 103) rotate(-25) scale(.56)"/><use href="#i-raw" transform="translate(245 104) rotate(22) scale(.56)"/><use href="#i-raw" transform="translate(197 98) rotate(4) scale(.56)"/></g></g></g>
<g clip-path="url(#cs)"><use href="#pimg2" clip-path="url(#ct)"/></g>
<g id="strip"><g clip-path="url(#cf)"><use href="#pimg2" clip-path="url(#ct)"/></g></g></g>
<g id="kadai"><g fill="#3f86e0">${[150,175,200,225,250].map(x=>`<path class="flame" d="M${x-10} 385Q${x} 340 ${x+10} 385Z"/>`).join('')}</g>
<image href="assets/hero-pani-puri/sprite-18.webp" x="31" y="164" width="340" height="219"/>
<g fill="none" stroke="#fff3bd" stroke-width="2">${many(36,'bub',()=>'<circle r="5"/>')}</g>
${many(6,'fd',()=>disc)}${many(6,'fp',()=>shell())}</g>
<g id="ladle"><image href="assets/hero-pani-puri/sprite-19.webp" x="-62" y="-189" width="272" height="240"/></g>
<g id="hold"></g>
<g id="hand"></g>
${bowl(112,'b1','<image href="assets/hero-pani-puri/sprite-20.webp" x="-75.0" y="-62.0" width="150" height="124.0"/>','TAMARIND')}${bowl(288,'b2','<image href="assets/hero-pani-puri/sprite-21.webp" x="-75.0" y="-61.8" width="150" height="123.5"/>','MINT')}
<g id="sachet"><image href="assets/hero-pani-puri/sprite-22.webp" x="-31.0" y="-55.9" width="62" height="67.7"/></g>
<g id="water"><path d="M0 0V1" stroke="#bfe3f4" stroke-width="9" stroke-linecap="round"/></g>
<g id="powder" fill="#9a6534">${many(10,'pw',()=>'<circle r="3"/>')}</g>
<g id="mbowl"><g id="whole1"><image href="assets/hero-pani-puri/sprite-23.webp" x="120.0" y="241.6" width="160" height="116.8"/></g>
<g id="mashed"><image href="assets/hero-pani-puri/sprite-24.webp" x="105.0" y="236.0" width="190" height="138.0"/></g>
<g id="spice">${many(40,'sp',spiceSprite)}</g>
<g id="mo">${many(18,'on',()=>onion(0,0,0))}${many(10,'mixleaf',()=>leaf(0,0,0))}</g><image href="assets/hero-pani-puri/sprite-25.webp" x="65" y="187" width="270" height="191" style="mix-blend-mode:multiply"/></g>
<g id="mixspoon"><use href="#spoonphoto"/></g>
<g id="masher"><image href="assets/hero-pani-puri/sprite-26.webp" x="-47" y="-157" width="94" height="189"/></g>
<g id="hero"><g id="whole">${shell()}</g><g id="hole"><image href="assets/hero-pani-puri/sprite-27.webp" x="-62.0" y="-58.4" width="124" height="116.8"/><g id="filled"><use href="#i-full" transform="translate(0 0) scale(1.24)"/></g></g></g>
<g id="finger"><image href="assets/hero-pani-puri/sprite-28.webp" x="-19.0" y="-90.8" width="38" height="93.7"/></g>
<g id="spoon"><image id="spoonphoto" href="assets/hero-pani-puri/sprite-29.webp" x="-22" y="-82" width="130" height="102"/><g id="sfood" transform="translate(0 -5) scale(.6)">${filling.join('')}</g><ellipse id="sliq" rx="18" ry="8" fill="#a5541c"/></g>
<g id="stream"><path d="M200 0V1" stroke="#a5541c" stroke-width="8" stroke-linecap="round"/></g>
<g id="drain"><image href="assets/hero-pani-puri/sprite-30.webp" x="18" y="219" width="360" height="196"/>${many(6,'dp',i=>variedPuri(drainPuris[i]))}<g fill="#e8b93e">${many(8,'oil',()=>'<circle r="4"/>')}</g></g>
<g id="plate"><image href="assets/hero-pani-puri/sprite-31.webp" x="5" y="147" width="390" height="242"/>${platePuris.map(v=>`<g transform="translate(${v[0]} ${v[1]}) rotate(${v[3]}) scale(${v[2]})">${variedPuri(v)}</g>`).join('')}
<g>${many(36,'po',()=>onion(0,0,0))}</g><g>${many(30,'pl',()=>leaf(0,0,0))}</g></g>
<g id="crumbs">${many(40,'crumb',()=>rnd()>.3?'<use href="#i-shard" transform="scale(.24)"/>':leaf(0,0,0))}</g>
<text id="word" x="200" y="195" text-anchor="middle" font-family="Georgia" font-weight="900" font-size="76" fill="#c8461b" stroke="#fff6e3" stroke-width="8" paint-order="stroke">CRUNCH!</text>`;

const $=id=>svg.querySelector("#"+id), all=s=>[...svg.querySelectorAll(s)];
const set=(el,x,y,s=1,r=0,o=1)=>{el.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);el.setAttribute('opacity',o)};
const show=(id,o)=>$(id).setAttribute('opacity',o);
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t)))})`;
const line=(id,x,y1,y2,o)=>{const p=$(id).firstElementChild;p.setAttribute('d',`M${x} ${y1}V${y2}`);show(id,o)};
const N=12;
const spots=Array.from({length:40},()=>[rnd()-.5,rnd()-.5,rnd()*360]);
let current=0;

function draw(p){
 const u=p*N, n=Math.min(N-1,Math.floor(u));
 // story step -> animation time
 const map=[[0,1],[1,2],[2,2],[2,2.48],[2.48,3],[3,3.5],[3.5,3.68],[3.68,4],[4,5],[5,6],[6,6.65],[6.65,6.65]];
 const t=lerp(map[n][0],map[n][1],clamp(u-n));


 // 1 the hand tears the pack open
 const TY=107, mv=ease(seg(t,1,1.12)), po=1-seg(t,1.68,1.8), ps=lerp(1,.55,mv);
 $('pack').setAttribute('transform',`translate(${lerp(200,78,mv)} ${lerp(TY,72,mv)}) rotate(${28*mv}) scale(${ps}) translate(-200 ${-TY})`);show('pack',po);
 const rip=ease(seg(t,.28,.64)), front=lerp(299,101,rip), ang=-22*Math.min(1,rip*4), away=ease(seg(t,.66,.8));
 $('rs').setAttribute('width',rip>=1?0:front);$('rf').setAttribute('x',rip>0?front:400);
 $('strip').setAttribute('transform',`translate(${-90*away} ${-60*away}) rotate(${ang} ${front} ${TY})`);show('strip',1-away);
 const rad=ang*Math.PI/180, ex=front+(299-front)*Math.cos(rad), ey=TY-8+(299-front)*Math.sin(rad);
 $('hold').setAttribute('transform',`translate(${112-60*(1-ease(seg(t,.06,.22)))-90*seg(t,.66,.8)} ${TY+30}) scale(-1 1)`);
 show('hold',seg(t,.06,.2)*(1-seg(t,.68,.8)));
 let hx,hy2,ho=0;
 if(t<.28){const k=ease(seg(t,.04,.26));hx=lerp(440,299,k);hy2=lerp(40,TY-8,k);ho=seg(t,.04,.12)}
 else if(t<.66){hx=ex;hy2=ey;ho=1}
 else if(t<1){const k=ease(seg(t,.66,.9));hx=lerp(285,215,k);hy2=lerp(22,TY-4,k);ho=1}
 // 2 fry
 show('kadai',win(t,1,2));
 all('.flame').forEach((e,i)=>e.setAttribute('opacity',.55+.45*Math.sin(t*40+i)));
 all('.bub').forEach((e,i)=>{const [a,b]=spots[i],k=(t*4+i*.137)%1;set(e,200+a*255,272+b*48,.3+k,0,(1-k)*seg(t,1.15,1.3))});
 const fdisc=all('.fd'), fpuff=all('.fp');
 fdisc.forEach((e,i)=>{  const x=110+(i%3)*90,y=258+Math.floor(i/3)*30,k=seg(t,1.12+i*.09,1.21+i*.09),go=ease(seg(k,.35,.9)),puff=ease(seg(t,1.67+i*.02,1.76+i*.02)),up=ease(seg(t,1.86,1.98));
  const cx=lerp(78,x,go),cy=lerp(72,y,go)-Math.sin(go*Math.PI)*45;
  set(e,cx,cy,1,0,(k>.35?1:0)*(1-puff));
  set(fpuff[i],x,y-puff*8+Math.sin(t*25+i)*3*puff-up*85,(.25+.33*puff),0,puff>0?1:0);
  if(k>0&&k<1){const back=ease(seg(k,0,.35)),px=i?110+((i-1)%3)*90:215,py=i?258+Math.floor((i-1)/3)*30:105;
   hx=k<.35?lerp(px,78,back):cx;hy2=k<.35?lerp(py,72,back):cy;ho=1}});
 if(t>=1&&t<1.12){const k=ease(seg(t,1,1.12));hx=lerp(215,110+0,k);hy2=lerp(105,80,k);ho=1}
 if(t>=1.66){hx=lerp(290,440,ease(seg(t,1.66,1.76)));hy2=lerp(288,120,ease(seg(t,1.66,1.76)));ho=1-seg(t,1.68,1.76)}
 set($('hand'),hx||0,hy2||0,1,0,ho);
 const reach=ease(seg(t,1.78,1.96));
 set($('ladle'),lerp(430,200,reach),lerp(92,215,reach)-Math.sin(Math.PI*reach)*24,1.25,lerp(12,0,reach),seg(t,1.78,1.86)*win(t,1,2));

 // 3 chutney and pani
 const bv=win(t,2,3);
 [['b1',2.15],['b2',2.55]].forEach(([id,at])=>{
  set($(id),0,(1-ease(seg(t,1.95,2.2)))*60,1,0,bv);
  $(id).querySelector('.liq').setAttribute('opacity',.25+.75*ease(seg(t,at+.1,at+.35)))});
 const sx=t<2.48?112:288, st=t<2.48?seg(t,2.05,2.4):seg(t,2.48,2.82);
 set($('sachet'),sx+25,190,1,-135*ease(seg(st,0,.3)),st>0&&st<1?1:0);
 all('.pw').forEach((e,i)=>{const k=(st*3+i/10)%1;set(e,sx+(i%3-1)*5,200+k*98,1,0,st>.25&&st<.8?1:0)});
 const wa=t>2.82?0:seg(t,2.3,2.36)*(1-seg(t,2.44,2.48))+seg(t,2.72,2.76);
 line('water',288,60,298,t<2.6?0:wa*bv);

 // 4 masala
 const bowlVis=n===7?1-ease(seg(t,3.95,4)):win(t,3,4); show('mbowl',bowlVis);
 const mashed=seg(t,3.3,3.4);
 show('whole1',1-mashed);show('mashed',mashed);
 set($('masher'),200,230+Math.abs(Math.sin(seg(t,3.1,3.5)*Math.PI*3))*40,1,0,win(t,3.05,3.5));
 const stir=ease(seg(t,3.84,3.975)), stirAngle=stir*Math.PI*2;
 const swirl=(a,b,r)=>{const theta=stirAngle*(.77+.22*(r%90)/90);return [a*Math.cos(theta)-b*Math.sin(theta),a*Math.sin(theta)+b*Math.cos(theta)]};
 all('.sp').forEach((e,i)=>{const [a,b,r]=spots[i],f=ease(seg(t,3.5+i*.003,3.65+i*.003)),[sa,sb]=swirl(a,b,r);set(e,200+sa*155,lerp(100,305+sb*40,f),.64+(i%5)*.13,r+stir*105,f>0?1:0)});
 all('.on').forEach((e,i)=>{const [a,b,r]=spots[i+10],f=ease(seg(t,3.68+i*.003,3.776+i*.003)),[sa,sb]=swirl(a,b,r);
  set(e,200+sa*165,lerp(90,300+sb*48,f),1.3,r+stir*120,f>0?1:0)});
 all('.mixleaf').forEach((e,i)=>{const [a,b,r]=spots[(i*3+4)%40],f=ease(seg(t,3.708+i*.004,3.796+i*.004)),[sa,sb]=swirl(a,b,r);
  set(e,200+sa*150,lerp(95,299+sb*45,f),.58+(i%3)*.13,r+stir*145,f>0?1:0)});
 const displacement=n===7?Math.sin(stirAngle)*2.8:0;
 $('mashed').setAttribute('transform',`translate(${displacement} ${n===7?Math.sin(stirAngle*2)*1.5:0}) rotate(${n===7?Math.sin(stirAngle)*1.6:0} 200 304)`);
 const spoonArrive=ease(seg(t,3.81,3.84)),spoonExit=ease(seg(t,3.975,4.01));
 set($('mixspoon'),lerp(345,200+Math.cos(stirAngle)*41,spoonArrive)+spoonExit*115,lerp(148,292+Math.sin(stirAngle)*17,spoonArrive)-spoonExit*110,.88,-10+15*Math.sin(stirAngle),seg(t,3.81,3.84)*(1-seg(t,3.975,4.00))*bowlVis);

 // 5-7 hero puri: crack, fill, pour, garnish
 const enter=ease(seg(t,4,4.3)), tap=Math.sin(Math.PI*seg(t,4.35,4.75)), bite=seg(t,7,7.25);
 const hy=lerp(-100,285,enter)+tap*8;
 set($('hero'),200,hy,lerp(1.5,1.8,bite),0,t>4&&t<7.08?1:0);
 set($('finger'),200,lerp(40,hy-85,tap),1.2,0,seg(t,4.2,4.35)*(1-seg(t,4.75,4.95)));
 const cracked=seg(t,4.52,4.62);show('hole',cracked);show('whole',1-cracked);
 const filled=seg(t,5.25,5.8);
 show('filled',filled);
 const pour=t>=6, sv=pour?win(t,6.05,6.65):win(t,5.05,5.9);
 const come=ease(seg(t,pour?6.05:5.05,pour?6.25:5.3));
 set($('spoon'),lerp(340,215,come),lerp(70,150,come),1.2,pour?-22*seg(t,6.25,6.4):-15*seg(t,5.3,5.6),sv);
 show('sfood',pour?0:1-seg(t,5.5,5.7));show('sliq',pour?1-seg(t,6.4,6.6):0);
 line('stream',196,158,226,pour&&t>6.25&&t<6.55?1:0);
 // drain
 const dr=win(u,2,3);
 show('drain',dr);
 all('.dp').forEach((e,i)=>{const f=ease(seg(u,2.05+i*.07,2.35+i*.07)),[x,y,s,r]=drainPuris[i];set(e,x+(1-f)*(i%2?-10:12),lerp(40,y,f),s,r+(1-f)*(i%2?22:-25),f>0?1:0)});
 all('.oil').forEach((e,i)=>{const k=(u*3+i*.21)%1;set(e,90+i*31,340+k*35,1,0,u>2.4?1-k:0)});
 if(n===2){show('b1',0);show('b2',0);show('kadai',0);show('ladle',0)}
 // garnished plate
 show('plate',win(u,11,13));
 [['.po',11.15],['.pl',11.5]].forEach(([c,at])=>all(c).forEach((e,i)=>{const [a,b,r]=spots[(i+(c==='.pl'?7:0))%40],f=ease(seg(u,at+i*.007,at+.15+i*.007)),j=i%6;
  set(e,platePuris[j][0]+a*40,lerp(40,platePuris[j][1]-19+b*17,f),(c==='.pl'?.62:.74)+(i%4)*.06,r,f>0?1:0)}));
 if(n===11){show('hero',0);show('spoon',0);show('stream',0)}

 // crunch
 const small=t<5?seg(t,4.55,4.95):0, big=seg(t,7.05,7.55);
 all('.crumb').forEach((c,i)=>{const a=i*2.4,k=big>0?ease(big):ease(small),d=(big>0?90+(i*37)%120:60+(i*13)%60)*k;
  const o=big>0?1-seg(t,7.6,7.95)*.6:(small>0&&i<14?1-small:0);
  set(c,200+Math.cos(a)*d,(big>0?195:225)+Math.sin(a)*d+k*k*(big>0?60:30),big>0?1.3:.8,i*47+k*200,o)});
 const w=ease(seg(t,7.1,7.35));
 show('word',w);
 $('word').setAttribute('transform',`translate(200 180) scale(${.4+.6*w+Math.sin(w*Math.PI)*.25}) rotate(-6) translate(-200 -180)`);
}


 // Scroll-relative choreography is unchanged. A fixed clock now drives the hero.
 const STEP_MS=3000, PLAY_MS=STEP_MS*N, HOLD_MS=1800, LOOP_MS=PLAY_MS+HOLD_MS;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 let ready=false, running=!reduce.matches, visible=true, elapsed=0, last=null, rendered=-Infinity, raf=0;
 function buttonText(){
   toggle.textContent=running?'Pause animation':'Play animation';
   toggle.setAttribute('aria-pressed',String(!running));
 }
 function render(ms){
   const progress=Math.min(1,ms/PLAY_MS);
   draw(progress);
   const fadeOut=ms>LOOP_MS-450?Math.max(0,(LOOP_MS-ms)/450):1;
   const fadeIn=ms<350?Math.max(.04,ms/350):1;
   svg.style.opacity=String(Math.min(fadeIn,fadeOut));
 }
 function tick(now){
   raf=0;
   if(!running||!visible||document.hidden){last=null;return;}
   if(last!==null) elapsed=(elapsed+Math.min(now-last,100))%LOOP_MS;
   last=now;
   if(now-rendered>=32){render(elapsed);rendered=now;}
   raf=requestAnimationFrame(tick);
 }
 function sync(){
   if(raf)cancelAnimationFrame(raf);
   raf=0;last=null;
   if(ready&&running&&visible&&!document.hidden)raf=requestAnimationFrame(tick);
   buttonText();
 }
 function staticPlate(){draw(1);svg.style.opacity='1';}
 toggle.addEventListener('click',()=>{
   running=!running;if(running&&reduce.matches&&elapsed===0)elapsed=350;
   sync();
 });
 reduce.addEventListener?.('change',e=>{running=!e.matches;if(!running)staticPlate();sync();});
 document.addEventListener('visibilitychange',sync);
 if('IntersectionObserver'in window){
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0.05}).observe(frame);
 }
 const urls=[...new Set([...svg.querySelectorAll('image')].map(el=>el.getAttribute('href')))];
 // Do not replace the photographic fallback until all the approved artwork loaded.
 Promise.all(urls.map(url=>new Promise((resolve,reject)=>{
   const img=new Image();img.onload=resolve;img.onerror=reject;img.src=url;
 }))).then(()=>{
   if(reduce.matches)staticPlate();else{draw(0);svg.style.opacity='1';}
   ready=true;frame.classList.add('is-ready');fallback.setAttribute('aria-hidden','true');
   toggle.hidden=false;sync();
 }).catch(()=>{running=false;sync();});

})();
