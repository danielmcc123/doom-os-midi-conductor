/* MIDI Conductor site: the pixel lettering, the dials and the overview's vortex (see site.css for the look).
   Everything here dresses what is already in the page: with no script the pages read as plain text in the same layout. */
(function(){
// ---- the 3 x 5 letters: 15 bits each, rows from the top ----
var F={A:"010101111101101",B:"110101110101110",C:"011100100100011",D:"110101101101110",E:"111100110100111",F:"111100110100100",
G:"011100101101011",H:"101101111101101",I:"111010010010111",J:"001001001101010",K:"101101110101101",L:"100100100100111",
M:"101111111101101",N:"110101101101101",O:"010101101101010",P:"110101110100100",Q:"010101101110011",R:"110101110101101",
S:"011100010001110",T:"111010010010010",U:"101101101101111",V:"101101101101010",W:"101101111111101",X:"101101010101101",
Y:"101101010010010",Z:"111001010100111","0":"111101101101111","1":"010110010010111","2":"110001010100111","3":"110001010001110",
"4":"101101111001001","5":"111100110001110","6":"011100110101010","7":"111001010010010","8":"010101010101010","9":"010101011001110",
".":"000000000000010",",":"000000000010100",":":"000010000010000","-":"000000111000000","+":"000010111010000","/":"001001010100100",
">":"100010001010100","<":"001010100010001","?":"110001010000010","!":"010010010000010","'":"010010000000000","(":"001010010010001",
")":"100010010010100","&":"010101010101011","=":"000111000111000","#":"101111101111101","%":"101001010100101"," ":"000000000000000"};
var ALIAS={"’":"'","‘":"'","–":"-","—":"-","‑":"-","×":"X"};
function bit(ch,x,y){var g=F[ch]||F[ALIAS[ch]]||F[" "];return g.charAt(y*3+x)==="1";}
function svg(t){t=t.toUpperCase();var w=t.length*4-1,r="";
  for(var y=0;y<5;y++){var run=-1;for(var x=0;x<=w;x++){var on=x<w&&x%4<3&&bit(t.charAt(x>>2),x%4,y);
    if(on&&run<0)run=x;if(!on&&run>=0){r+='<rect x="'+run+'" y="'+y+'" width="'+(x-run)+'" height="1"/>';run=-1;}}}
  return '<svg viewBox="0 0 '+w+' 5" aria-hidden="true">'+r+'</svg>';}
function esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
// an element's words as pixel lettering (each word its own picture, so a long heading wraps); the words stay for a screen reader
function dress(el){if(!el||el.getAttribute("data-px")||el.children.length)return;var t=el.textContent.replace(/\s+/g," ").trim();if(!t)return;
  el.setAttribute("data-px","1");el.classList.add("px");
  el.innerHTML='<span class="pxt" aria-hidden="true">'+t.split(" ").map(function(w){return '<span class="pxw">'+svg(w)+'</span>';}).join("")+'</span><span class="sr">'+esc(t)+'</span>';}
// ---- drawing on a one-bit screen ----
function Screen(cv){var c=cv.getContext("2d"),W=cv.width,H=cv.height,buf=new Uint8Array(W*H);
  return {W:W,H:H,clear:function(){buf.fill(0);},set:function(x,y,v){x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<H)buf[y*W+x]=v===0?0:1;},
    get:function(x,y){return buf[y*W+x];},
    line:function(x0,y0,x1,y1){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);
      var dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;
      for(;;){this.set(x0,y0);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}},
    ring:function(cx,cy,r){var x=r,y=0,e=1-r;while(x>=y){var p=[[x,y],[y,x],[-x,y],[-y,x],[x,-y],[y,-x],[-x,-y],[-y,-x]];
      for(var i=0;i<8;i++)this.set(cx+p[i][0],cy+p[i][1]);y++;if(e<0)e+=2*y+1;else{x--;e+=2*(y-x)+1;}}},
    box:function(x,y,w,h,v){for(var j=0;j<h;j++)for(var i=0;i<w;i++)this.set(x+i,y+j,v);},
    text:function(t,x,y,s,gap,v){s=s||1;gap=gap==null?1:gap;t=t.toUpperCase();
      for(var k=0;k<t.length;k++)for(var j=0;j<5;j++)for(var i=0;i<3;i++)if(bit(t.charAt(k),i,j))this.box(x+k*(3*s+gap)+i*s,y+j*s,s,s,v);
      return t.length*(3*s+gap)-gap;},
    dial:function(cx,cy,r,v){this.ring(cx,cy,r);var a=(135+270*v/127)*Math.PI/180;this.line(cx,cy,cx+Math.cos(a)*(r-2),cy+Math.sin(a)*(r-2));},
    // shown through an ordered dither: t 0 nothing, 1 all of it (how the picture comes up)
    show:function(t,ink){var B=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
      c.fillStyle="#000";c.fillRect(0,0,W,H);c.fillStyle=ink||"#f1efe6";
      for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(buf[y*W+x]&&(t>=1||B[(y&7)*8+(x&7)]/64<t))c.fillRect(x,y,1,1);}};}
var still=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function hex(n){return (n<16?"0":"")+n.toString(16).toUpperCase();}


function all(q){return [].slice.call(document.querySelectorAll(q));}
// the bar: a dial that turns as you read, and the name
var brand=document.querySelector(".brand");
if(brand){var sm=brand.querySelector("small");brand.innerHTML='<canvas id="read" width="13" height="13" aria-hidden="true"></canvas><span class="bname">MIDI Conductor</span>'+(sm?"<small>"+esc(sm.textContent)+"</small>":"");
  dress(brand.querySelector(".bname"));}
all("h1,h2,h3,.plate .sub,.top .links a,a.btn,a.cta,kbd,th,.release h3,.specs dt,.rail p").forEach(dress);
// numbered steps: the number in a box
all("ol.steps>li,.steps4>li").forEach(function(li){var n=[].indexOf.call(li.parentNode.children,li)+1,s=document.createElement("span");
  s.className="num";s.innerHTML="<span>"+n+"</span>";
  if(li.parentNode.classList.contains("steps")){var body=document.createElement("div");while(li.firstChild)body.appendChild(li.firstChild);li.appendChild(body);}   // (the step's own words: one block beside the number)
  li.insertBefore(s,li.firstChild);dress(s.firstChild);li.classList.add("numd");});
// the manual: each section's own small dial (where it is in the manual), the contents numbered, and the one you are in lit
var hs=all(".doc main h2[id]"),links=[];
hs.forEach(function(h,i){var cv2=document.createElement("canvas");cv2.width=cv2.height=11;cv2.setAttribute("aria-hidden","true");h.insertBefore(cv2,h.firstChild);
  var d=Screen(cv2);d.dial(5,5,5,hs.length>1?i*127/(hs.length-1):0);d.show(1,"#ffab1a");});
all(".rail ol a").forEach(function(a,i){var t=a.textContent;a.innerHTML='<span class="n">'+(i<9?"0":"")+(i+1)+'</span><span class="t">'+esc(t)+'</span>';
  dress(a.firstChild);dress(a.lastChild);links.push(a);});
var rc=document.getElementById("read"),rd=rc&&Screen(rc),last=-1;
function reading(){var max=document.documentElement.scrollHeight-innerHeight,v=max>0?Math.round(Math.min(1,scrollY/max)*32)*127/32:0;
  if(rd&&v!==last){last=v;rd.clear();rd.dial(6,6,6,v);rd.show(1);}
  if(hs.length){var cur=-1;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<150)cur=i;});
    links.forEach(function(a){var on=cur>=0&&a.getAttribute("href")==="#"+hs[cur].id;if(a.classList.contains("on")!==on){a.classList.toggle("on",on);
      if(on&&a.offsetParent){var r=a.closest(".rail");if(r&&r.scrollHeight>r.clientHeight)r.scrollTop=a.offsetTop-r.clientHeight/2;}}});}}
addEventListener("scroll",reading,{passive:true});addEventListener("resize",reading);reading();

// ---- the vortex. The tunnel's wall is a piano roll rolled into a tube: pitch runs round it, time runs down it, and the
// tube is twisted, so the notes spiral in from the far end. The music is made as it goes (a bass, chords, an arp and a
// line, in C minor), a bar at a time; a note turns amber as it crosses the ring near you: that ring is "now". ----
var cv=document.getElementById("vx");if(!cv)return;var c=cv.getContext("2d"),W=0,H=0,dpr=1;
function size(){dpr=Math.min(window.devicePixelRatio||1,2.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
size();addEventListener("resize",size);
var seed=40412;function rnd(){seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}
var SCALE=[0,2,3,5,7,8,10],PROG=[0,0,5,5,3,3,4,4],LO=34,SPAN=70,DEPTH=56,NOW=1.7,BPM=128;
function sc(d){var o=Math.floor(d/7);return 12*o+SCALE[((d%7)+7)%7];}
var notes=[],made=0,acid=[];
// a bar of house / techno: four on the floor, a clap on 2 and 4, hats off the beat, a rolling bass, chord stabs that push,
// and an acid line that changes a little every two bars. Every eighth bar builds: a run climbing round the tube and a
// snare roll; the bar after it is the drop.
function bar(b){var d=PROG[b%8],s=b*4,i,k,build=b%8===7;
  for(i=0;i<4;i++){notes.push({p:LO,s:s+i,l:.26,v:1});                                 // the kick
    if(i%2)notes.push({p:LO+2,s:s+i,l:.2,v:.9});}                                      // the clap
  for(i=0;i<16;i++){if(i%4===2)notes.push({p:LO+SPAN-2,s:s+i/4,l:.22,v:.85});          // open hat, off the beat
    else if(i%2||rnd()<.5)notes.push({p:LO+SPAN-4,s:s+i/4,l:.08,v:.38});               // closed hats
    if(i%4)notes.push({p:36+sc(d)+(i%8===7?12:0),s:s+i/4,l:.2,v:.8});}                 // the bass: every 16th but the kick's
  if(!build){var st=[3,6,11,14];for(k=0;k<4;k++)for(i=0;i<3;i++)notes.push({p:60+sc(d+2*i),s:s+st[k]/4,l:.34,v:.75});}   // stabs
  if(b%2===0){if(!acid.length)for(i=0;i<16;i++)acid.push([rnd()*8|0,rnd()<.25,rnd()<.3,rnd()<.82]);
    else for(i=0;i<3;i++)acid[rnd()*16|0]=[rnd()*8|0,rnd()<.25,rnd()<.3,rnd()<.82];}
  if(!build)for(i=0;i<16;i++){var q=acid[i];if(q[3])notes.push({p:72+sc(d+q[0])+(q[1]?12:0),s:s+i/4,l:q[2]?.46:.17,v:q[1]?1:.6});}   // the acid line
  if(build){for(i=0;i<32;i++)notes.push({p:54+i+(i>>2),s:s+i/8,l:.11,v:.5+i/64});      // the run up
    for(i=0;i<16;i++)notes.push({p:LO+2,s:s+2+i/8,l:.06,v:.5+i/32});}                  // the roll
  if(b%4===0)notes.push({p:96+sc(d)%12,s:s,l:15.5,v:.35});}                            // a long high note every four bars
// (it does not follow the pointer: it turns by itself)
var dust=[];for(var di=0;di<260;di++)dust.push([rnd()*6.2832,rnd()*DEPTH,.5+rnd()]);
var waves=[],lastBeat=-1,t0=null,hitS=0;
function smooth(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
function fog(z){var a=1-z/DEPTH;return a<=0?0:Math.pow(a,1.6)*smooth((z-.42)/1.1);}
function frame(ms){if(t0===null)t0=ms;var t=ms/1000,beat=t*BPM/60,f=.47*Math.max(W,H),i,k,z;
  while(made*4<beat+DEPTH+4)bar(made++);
  while(notes.length&&notes[0].s+notes[0].l<beat-2&&notes[0].l<8)notes.shift();
  var fb=Math.floor(beat);if(fb!==lastBeat){lastBeat=fb;waves.push(fb);if(waves.length>7)waves.shift();}                 // (each kick: a ripple)
  // the tube: it sways a little, turns slowly, and is wound tighter the deeper you look, so what is far away swirls
  // round the eye and what is near comes straight at you
  var ph=beat-fb,drop=fb%32<6&&beat>4?Math.exp(-(beat%32)*.55):0,                                // (the drop: the eye opens a little, slowly. Nothing flashes with the beat)
      spin=t*.1,ox=Math.sin(t*.17)*.07*W,oy=Math.cos(t*.11)*.06*H,cx=W*.6,cy=H*.45;
  function G(z){return z/(z+9);}
  function P(th,z){var g=G(z),r=f/z,a=th+.075*Math.pow(z,1.36)+spin;return [cx+ox*g+Math.cos(a)*r,cy+oy*g+Math.sin(a)*r];}
  c.setTransform(dpr,0,0,dpr,0,0);c.globalCompositeOperation="source-over";c.globalAlpha=1;c.shadowBlur=0;
  c.fillStyle="#000";c.fillRect(0,0,W,H);
  var ex=cx+ox*G(DEPTH),ey=cy+oy*G(DEPTH);
  // the eye: a little light at the far end
  var eg=c.createRadialGradient(ex,ey,0,ex,ey,f*(.17+.16*drop));var br=.46+.04*Math.sin(t*.7);eg.addColorStop(0,"rgba(255,224,170,"+Math.min(.75,br+.22*drop).toFixed(3)+")");eg.addColorStop(.35,"rgba(255,171,26,"+(.11+.1*drop).toFixed(3)+")");eg.addColorStop(1,"rgba(0,0,0,0)");
  c.fillStyle=eg;c.fillRect(0,0,W,H);
  c.globalCompositeOperation="lighter";
  // rings: one a beat, a bar's brighter
  for(k=Math.ceil(beat);k<beat+DEPTH;k++){z=k-beat;if(z<.5)continue;var g=G(z),b4=k%4===0;
    c.strokeStyle="rgba(241,239,230,"+(fog(z)*(b4?.3:.085)).toFixed(3)+")";c.lineWidth=b4?1.25:1;
    c.beginPath();c.arc(cx+ox*g,cy+oy*g,f/z,0,6.2832);c.stroke();}
  // rails: one an octave, wound with the tube
  c.lineWidth=1;
  for(k=0;k<6;k++){var th=(36+12*k-LO)/SPAN*6.2832;c.beginPath();var first=true;
    for(z=DEPTH;z>.45;z*=.965){var q=P(th,z);if(first){c.moveTo(q[0],q[1]);first=false;}else c.lineTo(q[0],q[1]);}
    c.strokeStyle="rgba(241,239,230,.11)";c.stroke();}
  // dust on the wall, carried along with the notes
  c.fillStyle="rgb(241,239,230)";
  for(i=0;i<dust.length;i++){var d=dust[i];z=((d[1]-beat)%DEPTH+DEPTH)%DEPTH;if(z<.5)continue;var q2=P(d[0],z),sz=Math.min(2.2,.5+1.6/z)*d[2];
    c.globalAlpha=fog(z)*.5;c.fillRect(q2[0]-sz/2,q2[1]-sz/2,sz,sz);}
  // the notes, far ones first: each one shape, its light following its depth (no bands)
  var dth=6.2832/SPAN*.8,hit=0,lit=[];hitS=hitS||0;
  c.globalCompositeOperation="source-over";
  function shape(th0,th1,za,zb){var n=Math.min(64,Math.max(1,Math.ceil(Math.log(zb/za)/.045))),pts=[],j,zz;
    c.beginPath();
    for(j=0;j<=n;j++){zz=za*Math.pow(zb/za,j/n);var a1=P(th0,zz);j?c.lineTo(a1[0],a1[1]):c.moveTo(a1[0],a1[1]);}
    for(j=n;j>=0;j--){zz=za*Math.pow(zb/za,j/n);var b1=P(th1,zz);c.lineTo(b1[0],b1[1]);}
    c.closePath();}
  for(i=notes.length-1;i>=0;i--){var nt=notes[i],z0=nt.s-beat,z1=z0+nt.l;if(z1<.45||z0>DEPTH)continue;
    var za=Math.max(z0,.42),zb=Math.min(z1,DEPTH),th0=(nt.p-LO)/SPAN*6.2832-dth/2,th1=th0+dth,vel=.4+.6*nt.v;
    if(z0<=NOW&&z1>=NOW){hit+=nt.v;lit.push(nt);}
    shape(th0,th1,za,zb);
    if(zb/za<1.12){c.globalAlpha=fog((za+zb)/2)*vel;c.fillStyle="rgb(241,239,230)";}
    else{var zm=Math.sqrt(za*zb),gx=cx+ox*G(zm),gy=cy+oy*G(zm),ra=f/zb,rb=f/za,gr=c.createRadialGradient(gx,gy,ra,gx,gy,rb);
      for(k=0;k<=8;k++){var rr=ra+(rb-ra)*k/8;gr.addColorStop(k/8,"rgba(241,239,230,"+(fog(f/rr)*vel).toFixed(3)+")");}
      c.globalAlpha=1;c.fillStyle=gr;}
    c.fill();}
  // what is sounding now: amber where it meets the ring, with a glow
  c.shadowColor="rgba(255,171,26,.7)";c.shadowBlur=9*dpr;
  for(i=0;i<lit.length;i++){var ln=lit[i],lz0=ln.s-beat,lz1=lz0+ln.l,la=Math.max(lz0,NOW-.5,.45),lb=Math.min(lz1,NOW+.7),
      t0a=(ln.p-LO)/SPAN*6.2832-dth/2,gz=G(NOW),lx=cx+ox*gz,ly=cy+oy*gz,r0=f/lb,r1=f/la,lg=c.createRadialGradient(lx,ly,r0,lx,ly,r1),rn=(f/NOW-r0)/(r1-r0);
    lg.addColorStop(0,"rgba(255,171,26,0)");lg.addColorStop(Math.max(.01,Math.min(.99,rn)),"rgba(255,186,60,"+Math.min(1,.55+ln.v*.45)+")");lg.addColorStop(1,"rgba(255,171,26,0)");
    shape(t0a,t0a+dth,la,lb);c.globalAlpha=1;c.fillStyle=lg;c.fill();}
  c.shadowBlur=0;
  // the ring that is "now", and the ripples the kick sends out from it
  var gN=G(NOW),nx=cx+ox*gN,ny=cy+oy*gN;
  hitS+=(hit-hitS)*.04;c.strokeStyle="rgba(255,171,26,"+Math.min(.6,.3+hitS*.05).toFixed(3)+")";c.lineWidth=1.25;c.beginPath();c.arc(nx,ny,f/NOW,0,6.2832);c.stroke();
  for(i=0;i<waves.length;i++){var age=(beat-waves[i])/1.5;if(age<0||age>1)continue;var big=waves[i]%32===0&&waves[i]>0,wz=NOW/(1+age*(big?4:2.6)),wg=G(wz);
    c.strokeStyle=(big?"rgba(241,239,230,":"rgba(255,171,26,")+((big?.38:.13)*(1-age)*(1-age)).toFixed(3)+")";c.lineWidth=big?2:1;c.beginPath();c.arc(cx+ox*wg,cy+oy*wg,f/wz,0,6.2832);c.stroke();}
  // it comes up out of the dark
  var up=(ms-t0)/1600;if(up<1){c.globalAlpha=1-smooth(up);c.fillStyle="#000";c.fillRect(0,0,W,H);c.globalAlpha=1;}}
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t0=-1e6;frame(21000);}
else{var on=true;new IntersectionObserver(function(e){on=e[0].isIntersecting;}).observe(cv);
  (function loop(ms){if(on)frame(ms+21000);requestAnimationFrame(loop);})(0);}
})();
