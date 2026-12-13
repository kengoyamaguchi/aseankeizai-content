// 東南アジア経済新聞 — 記事イラストの部品集（SVG）。使い方は illust/README.md。
// 画面は 1200x630。各部品は SVG の文字列を返す。x,y は部品の「足元」の位置、s は倍率。
(function(G){
const C={navy:'#1F3A5F',deep:'#14253D',red:'#C8102E',gold:'#E9B44C',teal:'#3E8C8A',blue:'#2B6CA3',white:'#F7F4EE',gray:'#A6B1C4',lgray:'#C9D1DC',green:'#8DAE74',dgreen:'#7C9F64',purple:'#8A5BB8',brown:'#7D6A58'};
const g=(x,y,s,inner,extra)=>`<g transform="translate(${x},${y}) scale(${s})"${extra||''}>${inner}</g>`;
const label=t=>{const w=Math.round([...t].length*24.5+44);return `<g font-family="Noto Sans CJK JP,Noto Sans JP,Hiragino Kaku Gothic ProN,Hiragino Sans,Yu Gothic,Meiryo,sans-serif"><rect x="40" y="40" width="${w}" height="48" fill="${C.navy}"/><rect x="40" y="40" width="8" height="48" fill="${C.red}"/><text x="64" y="73" font-size="24" font-weight="700" fill="#FFFFFF">${t}</text></g>`;};
function snapFlags(body){
  // 地面（ground / floor）の y を集める。海と空は地面にしない。
  const gy=[...body.matchAll(/<rect y="([\d.]+)" width="1200"[^>]*fill="([^"]+)"/g)]
    .filter(m=>!/^url\(#(sea|sky|flood)\)$/.test(m[2])).map(m=>parseFloat(m[1]));
  return body.replace(/<g transform="translate\(([-\d.]+),([-\d.]+)\) scale\(([\d.]+)\)"><path d="M-2 ([\d.]+) L-2 -4/g,
    (all,x,y,sc,pole)=>{
      const X=parseFloat(x),Y=parseFloat(y),S=parseFloat(sc)||1;
      let out=all;
      // 1) 旗竿を、その旗より下にある一番近い地面にそろえる
      const below=gy.filter(v=>v>Y);
      if(below.length){
        const want=(Math.min(...below)-Y)/S;
        if(Math.abs(want-parseFloat(pole))>1)
          out=out.replace('M-2 '+pole+' L-2 -4','M-2 '+Math.round(want*100)/100+' L-2 -4');
      }
      // 2) 右端からはみ出す旗を内側に戻す
      const maxX=1170-66*S;
      if(X>maxX) out=out.replace('translate('+x+','+y+')','translate('+Math.round(maxX*100)/100+','+y+')');
      return out;
    });
}

function frame(o,body){
  const top=o.top||'#F7F1E6',bot=o.bot||'#EBDCC2';
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6F93B3"/><stop offset="1" stop-color="#3F6687"/></linearGradient><linearGradient id="flood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A88B62"/><stop offset="1" stop-color="#7E6646"/></linearGradient></defs><rect width="1200" height="630" fill="url(#sky)"/>`;
  if(o.sun)s+=`<circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="${o.sun[2]*1.5}" fill="#E9B44C" opacity="0.15"/><circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="${o.sun[2]}" fill="#E9B44C" opacity="0.9"/>`;
  return s+snapFlags(body)+label(o.label)+'</svg>';
}
const sea=(y,waves)=>`<rect y="${y}" width="1200" height="${630-y}" fill="url(#sea)"/>`+(waves?`<g stroke="#A9C3D9" stroke-width="3" stroke-linecap="round" opacity="0.7">${waves.map(w=>`<path d="M${w[0]} ${w[1]} h${w[2]}"/>`).join('')}</g>`:'');
const ground=(y,col,y2)=>`<rect y="${y}" width="1200" height="${(y2||630)-y}" fill="${col||C.green}"/>`;
const hills=(y,col)=>`<path d="M0 ${y} L0 ${y-50} C80 ${y-74} 160 ${y-88} 250 ${y-66} C340 ${y-44} 420 ${y-92} 520 ${y-80} C620 ${y-68} 700 ${y-40} 800 ${y-56} C900 ${y-72} 1000 ${y-96} 1100 ${y-70} L1200 ${y-58} L1200 ${y} Z" fill="${col||'#A8B9C9'}"/>`;
const clouds=(pts)=>pts.map(p=>g(p[0],p[1],p[2]||1,`<g fill="#FFFFFF" opacity="0.85"><ellipse cx="0" cy="0" rx="46" ry="16"/><circle cx="-14" cy="-10" r="18"/><circle cx="12" cy="-14" r="22"/></g>`)).join('');
// ---- energy ----
const pylon=(x,y,s)=>g(x,y,s,`<g fill="none" stroke="${C.navy}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M-34 0 L-9 -200 M34 0 L9 -200 M-34 0 L24 -55 L-24 -105 L17 -150 L-12 -190 M34 0 L-24 -55 L24 -105 L-17 -150 L12 -190 M-27 -55 L27 -55 M-21 -105 L21 -105 M-62 -150 L62 -150 M-46 -188 L46 -188 M-9 -200 L0 -220 L9 -200"/></g>`);
const wire=(a,b,sag)=>`<path d="M${a[0]} ${a[1]} Q${(a[0]+b[0])/2} ${(a[1]+b[1])/2+(sag||20)} ${b[0]} ${b[1]}" fill="none" stroke="${C.navy}" stroke-width="2"/>`;
const turbine=(x,y,s)=>g(x,y,s,`<path d="M-5 0 L-3 -190 L3 -190 L5 0 Z" fill="#F7F4EE"/><rect x="-14" y="4" width="28" height="7" fill="#2B4A69"/><g transform="translate(0,-194)"><ellipse cx="0" cy="-58" rx="5" ry="58" fill="#FFF"/><ellipse cx="0" cy="-58" rx="5" ry="58" fill="#FFF" transform="rotate(120)"/><ellipse cx="0" cy="-58" rx="5" ry="58" fill="#FFF" transform="rotate(240)"/><circle r="7" fill="#D9D2C3"/></g>`);
const solar=(x,y,w)=>{const h=28,sk=14;let l='';for(let i=1;i<4;i++){const xx=x+w*i/4;l+=`M${xx} ${y} L${xx+sk} ${y+h} `;}return `<path d="M${x} ${y} L${x+w} ${y} L${x+w+sk*1.4} ${y+h} L${x+sk} ${y+h} Z" fill="${C.navy}" stroke="#5F87AE" stroke-width="2"/><path d="${l}M${x+sk/2} ${y+h/2} L${x+w+sk*0.7} ${y+h/2}" stroke="#5F87AE" stroke-width="1.5"/><path d="M${x+sk+6} ${y+h} v10 M${x+w+sk} ${y+h} v10" stroke="#55606B" stroke-width="3"/>`;};
const smoke=(x,y,s)=>g(x,y,s||1,`<g fill="#FFFFFF" opacity="0.8"><circle cx="0" cy="0" r="12"/><circle cx="14" cy="-16" r="15"/><circle cx="32" cy="-28" r="18"/></g>`);
const factory=(x,y,s,win)=>g(x,y,s,`<rect x="126" y="-140" width="18" height="70" fill="#5B6B85"/><path d="M0 0 L0 -72 L30 -92 L30 -72 L60 -92 L60 -72 L90 -92 L90 -72 L120 -92 L120 -72 L160 -72 L160 0 Z" fill="#2B4A69"/><rect x="16" y="-52" width="128" height="30" fill="${win||'#E9B44C'}"/><path d="M48 -52 v30 M80 -52 v30 M112 -52 v30" stroke="#2B4A69" stroke-width="3"/><rect x="16" y="-52" width="128" height="30" fill="none" stroke="#2B4A69" stroke-width="3"/>`)+smoke(x+138*s,y-152*s,s);
const gasPlant=(x,y,s)=>g(x,y,s,`<rect x="0" y="-60" width="120" height="60" fill="#5B6B85"/><rect x="20" y="-130" width="16" height="70" fill="#8D97A8"/><rect x="50" y="-110" width="14" height="50" fill="#8D97A8"/><circle cx="96" cy="-74" r="22" fill="#C9D1DC"/><rect x="74" y="-74" width="44" height="14" fill="#C9D1DC"/><rect x="10" y="-44" width="100" height="10" fill="#E9B44C"/>`)+smoke(x+28*s,y-140*s,s*0.8);
// ---- sea / transport ----
const cship=(x,y,s,dir)=>g(x,y,s,`<g transform="scale(${dir||1},1)"><path d="M-235 0 L235 0 L213 54 L-185 54 Z" fill="${C.navy}"/><rect x="-235" y="0" width="470" height="8" fill="${C.red}"/><g stroke="#F8F2E8" stroke-width="2"><rect x="-175" y="-32" width="56" height="32" fill="${C.red}"/><rect x="-119" y="-32" width="56" height="32" fill="${C.blue}"/><rect x="-63" y="-32" width="56" height="32" fill="${C.gold}"/><rect x="-7" y="-32" width="56" height="32" fill="${C.teal}"/><rect x="49" y="-32" width="56" height="32" fill="${C.red}"/><rect x="-147" y="-64" width="56" height="32" fill="${C.gold}"/><rect x="-91" y="-64" width="56" height="32" fill="${C.navy}"/><rect x="-35" y="-64" width="56" height="32" fill="${C.red}"/><rect x="21" y="-64" width="56" height="32" fill="${C.blue}"/></g><rect x="135" y="-56" width="62" height="56" fill="#F7F4EE"/><rect x="135" y="-68" width="70" height="14" fill="#F7F4EE"/><g fill="${C.navy}"><rect x="145" y="-46" width="12" height="7"/><rect x="163" y="-46" width="12" height="7"/><rect x="181" y="-46" width="12" height="7"/></g><rect x="177" y="-92" width="12" height="24" fill="#55606B"/></g>`);
const lng=(x,y,s)=>g(x,y,s,`<path d="M0 0 L300 0 L286 22 L14 22 Z" fill="#4C5B70"/><g fill="#E9E3D6"><path d="M30 0 a26 24 0 0 1 52 0 Z"/><path d="M92 0 a26 24 0 0 1 52 0 Z"/><path d="M154 0 a26 24 0 0 1 52 0 Z"/><path d="M216 0 a26 24 0 0 1 52 0 Z"/></g><rect x="270" y="-22" width="20" height="22" fill="#F7F4EE"/>`);
const train=(x,y,s,n,cols)=>{cols=cols||[C.red,C.blue,C.gold,C.teal,C.navy];let w='';for(let i=0;i<n;i++){const wx=150+i*132;w+=`<rect x="${wx}" y="-12" width="124" height="10" fill="#3A4656"/><rect x="${wx+4}" y="-58" width="116" height="46" fill="${cols[i%cols.length]}" stroke="#F8F2E8" stroke-width="2"/><path d="M${wx+30} -54 v38 M${wx+60} -54 v38 M${wx+90} -54 v38" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/><circle cx="${wx+20}" cy="0" r="9" fill="#2A2F36"/><circle cx="${wx+104}" cy="0" r="9" fill="#2A2F36"/>`;}
  return g(x,y,s,`<path d="M0 -12 L120 -12 L140 -30 L140 -84 L30 -84 L0 -60 Z" fill="${C.navy}"/><path d="M8 -56 L30 -76 L56 -76 L56 -56 Z" fill="#BFD3E6"/><rect x="0" y="-36" width="140" height="8" fill="${C.gold}"/><circle cx="30" cy="0" r="11" fill="#2A2F36"/><circle cx="110" cy="0" r="11" fill="#2A2F36"/>`+w);};
const track=(y)=>`<rect x="0" y="${y}" width="1200" height="6" fill="#55606B"/><g stroke="#7D6A58" stroke-width="6">${Array.from({length:40},(_,i)=>`<path d="M${i*31} ${y+6} v6"/>`).join('')}</g>`;
const crane=(x,y,s,col)=>g(x,y,s,`<g stroke="${col||C.red}" stroke-width="6" fill="none" stroke-linecap="square"><path d="M0 0 L0 -108 M42 0 L42 -108 M-8 -108 L52 -108 M-48 -92 L52 -92 M0 -48 L42 -78 M0 -78 L42 -48"/></g><path d="M-36 -92 L-36 -68" stroke="${C.navy}" stroke-width="2.5"/>`);
const flng=(x,y,s)=>g(x,y,s,`<path d="M0 0 L380 0 L360 36 L20 36 Z" fill="#4C5B70"/><rect x="0" y="0" width="380" height="7" fill="${C.red}"/><g fill="#C9D1DC"><rect x="30" y="-46" width="60" height="46"/><rect x="100" y="-62" width="80" height="62"/><rect x="190" y="-40" width="60" height="40"/></g><g stroke="#8D97A8" stroke-width="3" fill="none"><path d="M30 -24 h60 M100 -40 h80 M100 -20 h80 M190 -20 h60 M120 -62 v62 M160 -62 v62"/></g><circle cx="70" cy="-60" r="14" fill="#E9E3D6"/><rect x="262" y="-36" width="50" height="36" fill="#F7F4EE"/><path d="M330 0 L338 -150 L346 0" fill="none" stroke="#55606B" stroke-width="4"/><path d="M338 -150 C326 -170 336 -186 340 -198 C350 -180 354 -166 338 -150 Z" fill="#E9883C"/><path d="M338 -152 C333 -162 338 -170 340 -176 C345 -166 346 -160 338 -152 Z" fill="#F7D36B"/>`);
// ---- skylines ----
function skyline(c,x,y,s,col){col=col||'#A9BBA9';let b='';
  if(c==='my')b=`<rect x="-56" y="-240" width="44" height="240"/><rect x="-50" y="-266" width="32" height="28"/><rect x="-44" y="-286" width="20" height="22"/><rect x="-35.5" y="-352" width="3" height="68"/><rect x="12" y="-240" width="44" height="240"/><rect x="18" y="-266" width="32" height="28"/><rect x="24" y="-286" width="20" height="22"/><rect x="32.5" y="-352" width="3" height="68"/><rect x="-14" y="-140" width="28" height="8"/>`;
  if(c==='sg')b=`<path d="M-120 0 L-108 -200 L-82 -200 L-76 0 Z"/><path d="M-30 0 L-18 -200 L8 -200 L14 0 Z"/><path d="M60 0 L72 -200 L98 -200 L104 0 Z"/><path d="M-140 -214 L130 -222 L136 -206 L-136 -200 Z"/><path d="M150 0 C150 -40 170 -60 196 -60 C222 -60 240 -40 240 0 Z" opacity="0.8"/><rect x="-220" y="-120" width="60" height="120" opacity="0.8"/>`;
  if(c==='id')b=`<path d="M-8 0 L-5 -260 L5 -260 L8 0 Z"/><path d="M-14 -260 L14 -260 L8 -272 L-8 -272 Z"/><path d="M0 -272 C-14 -290 -4 -306 0 -318 C6 -304 14 -290 0 -272 Z" fill="#E9B44C"/><path d="M-70 0 L-60 -30 L60 -30 L70 0 Z"/><rect x="-200" y="-150" width="70" height="150" opacity="0.75"/><rect x="-120" y="-100" width="40" height="100" opacity="0.75"/><rect x="100" y="-180" width="60" height="180" opacity="0.75"/><rect x="170" y="-120" width="44" height="120" opacity="0.75"/>`;
  if(c==='vn')b=`<path d="M-30 0 L-22 -230 C-20 -260 -4 -290 0 -300 C6 -280 22 -260 22 -230 L30 0 Z"/><path d="M14 -200 L56 -196 L56 -188 L16 -190 Z"/><rect x="-180" y="-140" width="64" height="140" opacity="0.75"/><rect x="-100" y="-90" width="50" height="90" opacity="0.75"/><rect x="70" y="-160" width="56" height="160" opacity="0.75"/><rect x="140" y="-100" width="60" height="100" opacity="0.75"/>`;
  if(c==='ph')b=`<rect x="-150" y="-180" width="56" height="180"/><rect x="-84" y="-240" width="60" height="240"/><path d="M-84 -240 L-54 -262 L-24 -240 Z"/><rect x="-14" y="-150" width="48" height="150"/><rect x="44" y="-210" width="54" height="210"/><rect x="108" y="-120" width="60" height="120"/><rect x="-220" y="-110" width="60" height="110" opacity="0.75"/>`;
  if(c==='th')b=`<rect x="-80" y="-68" width="160" height="68" fill="#F3E7D0"/><path d="M-106 -64 L106 -64 L58 -112 L-58 -112 Z" fill="#B5452F"/><path d="M-74 -104 L74 -104 L34 -150 L-34 -150 Z" fill="#C2573B"/><path d="M-42 -142 L42 -142 L14 -182 L-14 -182 Z" fill="#B5452F"/><path d="M-24 -104 L0 -142 L24 -104 Z" fill="#D9A441"/><g fill="none" stroke="#D9A441" stroke-width="4" stroke-linecap="round"><path d="M-106 -64 Q-116 -68 -112 -80 M106 -64 Q116 -68 112 -80 M-74 -104 Q-84 -108 -80 -120 M74 -104 Q84 -108 80 -120 M0 -182 L0 -208"/></g><rect x="-10" y="-44" width="20" height="44" fill="#B5452F"/>`;
  return g(x,y,s,`<g fill="${col}">${b}</g>`);}
const blocks=(x,y,list,col)=>list.map((b,i)=>{let w='';for(let r=b[2]-24;r>16;r-=26)for(let cx=10;cx<b[1]-14;cx+=18)w+=`<rect x="${x+b[0]+cx}" y="${y-r}" width="8" height="10" fill="#E4E9F0" opacity="0.8"/>`;return `<rect x="${x+b[0]}" y="${y-b[2]}" width="${b[1]}" height="${b[2]}" fill="${b[3]||col||C.gray}"/>`+w;}).join('');
// ---- finance ----
const bank=(x,y,s,col)=>g(x,y,s,`<g fill="${col||'#D9CFBB'}" stroke="#8D97A8" stroke-width="2"><path d="M-130 -150 L0 -210 L130 -150 Z"/><rect x="-124" y="-150" width="248" height="14"/><rect x="-140" y="-14" width="280" height="14"/><rect x="-130" y="-26" width="260" height="12"/></g><g fill="${col?'#C4B9A2':'#C2B69E'}">${[-100,-56,-12,32,76].map(c=>`<rect x="${c}" y="-136" width="24" height="110"/>`).join('')}</g><circle cx="0" cy="-168" r="12" fill="${C.gold}"/>`);
function board(x,y,w,h,pts,col,opt){opt=opt||{};let grid='';for(let i=1;i<4;i++)grid+=`<path d="M${x+14} ${y+h*i/4} H${x+w-14}" stroke="#D5DCE6" stroke-width="1.5"/>`;
  const st=(w-40)/((opt.total||pts.length)-1);const P=pts.map((v,i)=>[x+20+st*i,y+h-16-(h-36)*v]);const line=P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FFFFFF" stroke="${C.navy}" stroke-width="4"/>${grid}<path d="${line} L${P[P.length-1][0]} ${y+h-12} L${P[0][0]} ${y+h-12} Z" fill="${col}" opacity="0.15"/><path d="${line}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  if(opt.dash){const D=opt.dash.map((v,i)=>[P[P.length-1][0]+st*(i+1),y+h-16-(h-36)*v]);s+=`<path d="M${P[P.length-1][0]} ${P[P.length-1][1]} ${D.map(p=>'L'+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')}" fill="none" stroke="${opt.dcol||col}" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"/>`;const e=D[D.length-1];s+=`<circle cx="${e[0]}" cy="${e[1]}" r="8" fill="${opt.dcol||col}"/>`;}
  else{const e=P[P.length-1];s+=`<circle cx="${e[0]}" cy="${e[1]}" r="8" fill="${col}"/>`;}
  return s;}
function candles(x,y,w,h,data){/* data: [open,close] 0..1 */let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.deep}"/>`;for(let i=1;i<4;i++)s+=`<path d="M${x+12} ${y+h*i/4} H${x+w-12}" stroke="#2E4766" stroke-width="1.5"/>`;const n=data.length,bw=(w-40)/n;data.forEach((d,i)=>{const cx=x+20+bw*i+bw/2,Y=v=>y+h-16-(h-32)*v,up=d[1]>=d[0],col=up?'#4FB386':'#E0525F';const t=Math.max(d[0],d[1]),b=Math.min(d[0],d[1]);s+=`<path d="M${cx} ${Y(t+0.05)} V${Y(b-0.05)}" stroke="${col}" stroke-width="2.5"/><rect x="${cx-bw*0.3}" y="${Y(t)}" width="${bw*0.6}" height="${Math.max(3,Y(b)-Y(t))}" fill="${col}"/>`;});return s;}
const arrow=(x,y,s,dir,col)=>g(x,y,s,`<g transform="rotate(${dir==='up'?180:dir==='right'?-90:dir==='left'?90:0})"><rect x="-17" y="-60" width="34" height="70" fill="${col||C.red}"/><path d="M-42 6 L42 6 L0 56 Z" fill="${col||C.red}"/></g>`);
const coins=(x,y,n,s)=>g(x,y,s||1,Array.from({length:n},(_,i)=>`<ellipse cx="0" cy="${-i*11}" rx="34" ry="11" fill="#C9962F"/><ellipse cx="0" cy="${-i*11-4}" rx="34" ry="11" fill="${C.gold}"/>`).join('')+`<ellipse cx="0" cy="${-(n-1)*11-4}" rx="20" ry="6" fill="none" stroke="#C9962F" stroke-width="2"/>`);
const note=(x,y,s,rot,col)=>g(x,y,s,`<g transform="rotate(${rot||0})"><rect x="-60" y="-30" width="120" height="60" rx="4" fill="${col||'#7FB08A'}"/><rect x="-52" y="-22" width="104" height="44" rx="3" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2"/><circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.5"/></g>`);
const tag=(x,y,s,rot,sym)=>g(x,y,s,`<g transform="rotate(${rot||-8})"><path d="M-80 -58 L100 -58 L100 58 L-80 58 L-120 0 Z" fill="#FFFFFF" stroke="${C.navy}" stroke-width="5" stroke-linejoin="round"/><circle cx="-92" cy="0" r="9" fill="none" stroke="${C.navy}" stroke-width="4"/><text x="12" y="34" text-anchor="middle" font-family="Noto Sans CJK JP,Noto Sans JP,Hiragino Sans,Arial,sans-serif" font-size="100" font-weight="900" fill="${C.red}">${sym||'%'}</text></g>`);
const safe=(x,y,s)=>g(x,y,s,`<rect x="-90" y="-180" width="180" height="180" rx="10" fill="#5B6B85"/><rect x="-74" y="-164" width="148" height="148" rx="6" fill="#6E7F9A"/><circle cx="0" cy="-90" r="40" fill="#C9D1DC"/><circle cx="0" cy="-90" r="28" fill="#8D97A8"/><path d="M0 -118 V-62 M-28 -90 H28" stroke="#C9D1DC" stroke-width="6"/><rect x="50" y="-110" width="12" height="40" rx="4" fill="#C9D1DC"/><rect x="-80" y="0" width="30" height="10" fill="#3A4656"/><rect x="50" y="0" width="30" height="10" fill="#3A4656"/>`);
const bars=(x,y,w,vals,cols,h)=>{h=h||200;const bw=w/vals.length;return vals.map((v,i)=>`<rect x="${x+i*bw+bw*0.15}" y="${y-v*h}" width="${bw*0.7}" height="${v*h}" fill="${Array.isArray(cols)?cols[i]:cols}"/>`).join('')+`<rect x="${x-10}" y="${y}" width="${w+20}" height="4" fill="${C.navy}"/>`;};
const pie=(x,y,r,f,col,bg)=>{const a=2*Math.PI*f,ex=x+r*Math.sin(a),ey=y-r*Math.cos(a);return `<circle cx="${x}" cy="${y}" r="${r}" fill="${bg||'#E9E3D6'}" stroke="#FFFFFF" stroke-width="4"/><path d="M${x} ${y} L${x} ${y-r} A${r} ${r} 0 ${f>0.5?1:0} 1 ${ex.toFixed(1)} ${ey.toFixed(1)} Z" fill="${col}" stroke="#FFFFFF" stroke-width="4"/>`;};
const bell=(x,y,s)=>g(x,y,s,`<path d="M-60 0 C-56 -40 -50 -90 0 -100 C50 -90 56 -40 60 0 Z" fill="${C.gold}"/><rect x="-70" y="-6" width="140" height="14" rx="6" fill="#C9962F"/><circle cx="0" cy="18" r="12" fill="#C9962F"/><rect x="-8" y="-118" width="16" height="20" rx="4" fill="#C9962F"/><path d="M-90 -60 Q-104 -40 -92 -18 M90 -60 Q104 -40 92 -18 M-112 -74 Q-132 -40 -114 -6 M112 -74 Q132 -40 114 -6" fill="none" stroke="${C.navy}" stroke-width="4" stroke-linecap="round"/>`);
const doc=(x,y,s,rot,rows,hl)=>{rows=rows||5;let r='';for(let i=0;i<rows;i++){const yy=-150+i*(130/rows)+20;const on=hl&&hl.includes(i);r+=(on?`<rect x="-62" y="${yy-10}" width="124" height="20" fill="${C.red}" opacity="0.2"/>`:'')+`<rect x="-52" y="${yy-4}" width="${on?104:(80+((i*37)%24))}" height="8" rx="3" fill="${on?C.red:'#B9C2CF'}"/>`;}return g(x,y,s,`<g transform="rotate(${rot||0})"><rect x="-80" y="-170" width="160" height="200" rx="6" fill="#FFFFFF" stroke="${C.navy}" stroke-width="4"/>${r}</g>`);};
const stamp=(x,y,s)=>g(x,y,s,`<circle r="34" fill="none" stroke="${C.red}" stroke-width="6"/><circle r="22" fill="none" stroke="${C.red}" stroke-width="3"/><path d="M-12 0 L-3 10 L14 -10" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
const gavel=(x,y,s)=>g(x,y,s,`<g transform="rotate(-35)"><rect x="-60" y="-26" width="120" height="52" rx="10" fill="#8A5A36"/><rect x="-74" y="-30" width="18" height="60" rx="5" fill="#6B4428"/><rect x="56" y="-30" width="18" height="60" rx="5" fill="#6B4428"/><rect x="-8" y="26" width="16" height="140" rx="6" fill="#A5713F"/></g><rect x="-70" y="120" width="140" height="22" rx="6" fill="#6B4428"/>`);
// ---- tech / goods ----
const chip=(x,y,s,col)=>{let p='';for(let i=0;i<5;i++){const o=-48+i*24;p+=`<rect x="${o-4}" y="-86" width="8" height="18"/><rect x="${o-4}" y="68" width="8" height="18"/><rect x="-86" y="${o-4}" width="18" height="8"/><rect x="68" y="${o-4}" width="18" height="8"/>`;}return g(x,y,s,`<g fill="#B9C2CF">${p}</g><rect x="-70" y="-70" width="140" height="140" rx="10" fill="${col||C.deep}"/><rect x="-44" y="-44" width="88" height="88" rx="4" fill="none" stroke="${C.gold}" stroke-width="4"/><path d="M-44 -10 H-20 V-28 M44 10 H20 V28 M-10 44 V20 H10 M10 -44 V-20 H-10" fill="none" stroke="${C.gold}" stroke-width="3"/><circle cx="0" cy="0" r="10" fill="${C.gold}"/>`);};
const rack=(x,y,s)=>g(x,y,s,`<rect x="0" y="-200" width="90" height="200" rx="4" fill="${C.deep}"/>${Array.from({length:8},(_,i)=>`<rect x="8" y="${-192+i*24}" width="74" height="18" rx="2" fill="#2B4A69"/><circle cx="70" cy="${-183+i*24}" r="3" fill="${i%3?'#4FB386':C.gold}"/><rect x="16" y="${-185+i*24}" width="34" height="4" fill="#5F87AE"/>`).join('')}`);
const car=(x,y,s,col,ev)=>g(x,y,s,`<path d="M-110 -20 L-104 -48 C-100 -58 -92 -62 -80 -62 L-58 -62 L-34 -94 C-28 -100 -20 -104 -10 -104 L52 -104 C64 -104 72 -100 80 -92 L104 -62 C120 -60 130 -52 132 -38 L132 -20 Z" fill="${col||C.red}"/><path d="M-26 -62 L-6 -90 L26 -90 L26 -62 Z M36 -62 L36 -90 L60 -90 C66 -90 70 -88 74 -84 L90 -62 Z" fill="#CFE0EE"/><circle cx="-62" cy="-18" r="24" fill="#2A2F36"/><circle cx="-62" cy="-18" r="10" fill="#C9D1DC"/><circle cx="86" cy="-18" r="24" fill="#2A2F36"/><circle cx="86" cy="-18" r="10" fill="#C9D1DC"/><rect x="118" y="-52" width="12" height="8" fill="${C.gold}"/>`+(ev?`<path d="M-8 -50 L-18 -30 L-6 -30 L-14 -10 L8 -36 L-4 -36 L4 -50 Z" fill="#FFFFFF"/>`:''));
const charger=(x,y,s)=>g(x,y,s,`<rect x="-30" y="-150" width="60" height="150" rx="8" fill="${C.teal}"/><rect x="-20" y="-136" width="40" height="34" rx="3" fill="#CFE0EE"/><path d="M4 -96 L-8 -74 L2 -74 L-6 -52 L12 -80 L2 -80 L8 -96 Z" fill="#FFFFFF"/><path d="M30 -60 C70 -60 80 -20 120 -24" fill="none" stroke="#2A2F36" stroke-width="6" stroke-linecap="round"/>`);
const parcel=(x,y,s,col)=>g(x,y,s,`<path d="M-40 -40 L0 -58 L40 -40 L40 10 L0 28 L-40 10 Z" fill="${col||'#C9A06B'}"/><path d="M-40 -40 L0 -22 L40 -40 M0 -22 V28" fill="none" stroke="#9E7A4C" stroke-width="3"/><path d="M-20 -49 L20 -31" stroke="#E9E3D6" stroke-width="7"/>`);
const phone=(x,y,s,inner)=>g(x,y,s,`<rect x="-62" y="-120" width="124" height="240" rx="18" fill="${C.deep}"/><rect x="-52" y="-100" width="104" height="196" rx="6" fill="#F3F6FA"/><rect x="-16" y="-112" width="32" height="5" rx="2" fill="#3A4656"/>${inner||''}`);
const bess=(x,y,s)=>g(x,y,s,`<rect x="0" y="-80" width="180" height="80" fill="#E9E3D6"/><rect x="0" y="-80" width="180" height="10" fill="${C.teal}"/>${[14,58,102,146].map(c=>`<rect x="${c}" y="-62" width="22" height="54" fill="#D2CCC0"/><path d="M${c+4} -52 h14 M${c+4} -42 h14 M${c+4} -32 h14" stroke="#B9B2A5" stroke-width="2"/>`).join('')}<rect x="60" y="-110" width="56" height="30" rx="4" fill="${C.teal}"/><rect x="116" y="-100" width="8" height="12" fill="${C.teal}"/><rect x="66" y="-104" width="14" height="18" fill="#BFE3C9"/><rect x="82" y="-104" width="14" height="18" fill="#BFE3C9"/><rect x="98" y="-104" width="14" height="18" fill="#BFE3C9"/>`);
const tower=(x,y,s,col)=>g(x,y,s,`<g fill="none" stroke="${col||C.navy}" stroke-width="4" stroke-linejoin="round"><path d="M-30 0 L-6 -220 L6 -220 L30 0 M-30 0 L18 -60 L-20 -110 L12 -160 L-8 -200 M30 0 L-18 -60 L20 -110 L-12 -160 L8 -200 M-24 -60 H24 M-17 -110 H17 M-11 -160 H11"/></g><rect x="-22" y="-210" width="10" height="30" fill="${col||C.navy}"/><rect x="12" y="-210" width="10" height="30" fill="${col||C.navy}"/><rect x="-5" y="-250" width="10" height="34" fill="${col||C.navy}"/><g fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"><path d="M26 -250 a30 30 0 0 1 0 40 M40 -262 a48 48 0 0 1 0 64 M-26 -250 a30 30 0 0 0 0 40 M-40 -262 a48 48 0 0 0 0 64"/></g>`);
const person=(x,y,s,col,cap)=>g(x,y,s,`<circle cx="0" cy="-92" r="16" fill="#E3B98F"/><path d="M-24 0 L-24 -54 C-24 -68 -14 -74 0 -74 C14 -74 24 -68 24 -54 L24 0 Z" fill="${col||C.blue}"/>`+(cap?`<path d="M-17 -100 C-16 -114 16 -114 17 -100 Z" fill="${cap}"/><rect x="-20" y="-102" width="40" height="5" fill="${cap}"/>`:''));
const stall=(x,y,s,col)=>g(x,y,s,`<path d="M-80 -150 L80 -150 L64 -186 L-64 -186 Z" fill="${col||C.red}"/><path d="M-80 -150 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0" fill="${col||C.red}"/><path d="M-80 -150 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.6"/><rect x="-70" y="-150" width="6" height="90" fill="#6B5A44"/><rect x="64" y="-150" width="6" height="90" fill="#6B5A44"/><rect x="-80" y="-64" width="160" height="44" fill="#C2A77E"/><circle cx="-50" cy="-70" r="12" fill="${C.gold}"/><circle cx="-24" cy="-70" r="12" fill="#E07A3C"/><circle cx="2" cy="-70" r="12" fill="${C.dgreen}"/><circle cx="28" cy="-70" r="12" fill="${C.red}"/><circle cx="54" cy="-70" r="12" fill="${C.gold}"/><circle cx="-56" cy="-8" r="12" fill="#2A2F36"/><circle cx="56" cy="-8" r="12" fill="#2A2F36"/>`);
const shop=(x,y,s,col)=>g(x,y,s,`<rect x="0" y="-140" width="100" height="140" fill="#F3E7D0"/><path d="M-6 -96 L106 -96 L96 -76 L4 -76 Z" fill="${col}"/><path d="M4 -76 q12 10 23 0 q12 10 23 0 q12 10 23 0 q12 10 23 0" fill="${col}"/><rect x="14" y="-60" width="72" height="60" fill="#B9A587"/><rect x="18" y="-128" width="26" height="22" fill="#CFE0EE"/><rect x="56" y="-128" width="26" height="22" fill="#CFE0EE"/>`);
const house=(x,y,s,lit)=>g(x,y,s,`<path d="M-60 -60 L0 -110 L60 -60 Z" fill="#B5452F"/><rect x="-50" y="-60" width="100" height="60" fill="#F3E7D0"/><rect x="-36" y="-46" width="26" height="22" fill="${lit?'#F7D36B':'#CFE0EE'}"/><rect x="12" y="-40" width="24" height="40" fill="#8A5A36"/>`);
const bulb=(x,y,s)=>g(x,y,s,`<circle cx="0" cy="-40" r="34" fill="#F7D36B"/><circle cx="0" cy="-40" r="48" fill="#F7D36B" opacity="0.25"/><rect x="-16" y="-8" width="32" height="24" rx="4" fill="#8D97A8"/><path d="M-16 0 H16 M-16 8 H16" stroke="#C9D1DC" stroke-width="2"/><path d="M-10 -38 L-4 -52 L4 -38 L10 -52" fill="none" stroke="#C9962F" stroke-width="3"/>`);
const merge=(a,b,c,col)=>`<g fill="none" stroke="${col||C.navy}" stroke-width="6" stroke-linecap="round"><path d="M${a[0]} ${a[1]} C${(a[0]+c[0])/2} ${a[1]} ${(a[0]+c[0])/2} ${c[1]} ${c[0]} ${c[1]}"/><path d="M${b[0]} ${b[1]} C${(b[0]+c[0])/2} ${b[1]} ${(b[0]+c[0])/2} ${c[1]} ${c[0]} ${c[1]}"/></g>`;
const route=(pts,col,head)=>{const [a,c,b]=pts;let s=`<path d="M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}" fill="none" stroke="${col||C.navy}" stroke-width="3.5" stroke-dasharray="10 10" stroke-linecap="round"/>`;if(head!==false){const ang=Math.atan2(b[1]-c[1],b[0]-c[0])*180/Math.PI;s+=`<path d="M0 0 L-20 -10 L-20 10 Z" fill="${col||C.navy}" transform="translate(${b[0]},${b[1]}) rotate(${ang.toFixed(1)})"/>`;}return s;};
const barrier=(x,y,w,s)=>{let st='';for(let i=20;i<=w-20;i+=40)st+=`<path d="M${x+i} ${y} l20 0 l-20 24 l-20 0 Z" fill="${C.red}"/>`;return `<rect x="${x}" y="${y}" width="${w}" height="24" fill="#FFFFFF" stroke="${C.navy}" stroke-width="3"/><g clip-path="none">${st}</g><rect x="${x}" y="${y}" width="${w}" height="24" fill="none" stroke="${C.navy}" stroke-width="3"/><rect x="${x+10}" y="${y+24}" width="10" height="80" fill="${C.navy}"/><rect x="${x+w-20}" y="${y+24}" width="10" height="80" fill="${C.navy}"/>`;};
const magnifier=(x,y,s)=>g(x,y,s,`<circle r="50" fill="#CFE0EE" fill-opacity="0.5" stroke="${C.navy}" stroke-width="12"/><rect x="34" y="30" width="22" height="70" rx="8" fill="${C.navy}" transform="rotate(-45 45 45)"/>`);
const palm=(x,y,s)=>{const L=a=>`<path d="M0 0 Q32 -22 70 6 Q34 -6 0 0 Z" fill="#4E7D4F" transform="rotate(${a})"/>`;return g(x,y,s,`<path d="M0 0 Q-12 -84 16 -154" fill="none" stroke="#6B5A44" stroke-width="9" stroke-linecap="round"/><g transform="translate(16,-154)">${L(-10)}${L(30)}<g transform="scale(-1,1)">${L(-10)}${L(30)}</g>${L(-60)}<g transform="scale(-1,1)">${L(-60)}</g></g>`);};
const thermo=(x,y,s,f)=>g(x,y,s,`<rect x="-18" y="-200" width="36" height="200" rx="18" fill="#FFFFFF" stroke="${C.navy}" stroke-width="4"/><circle cx="0" cy="10" r="30" fill="${C.red}" stroke="${C.navy}" stroke-width="4"/><rect x="-8" y="${-190+180*(1-f)}" width="16" height="${190-180*(1-f)}" fill="${C.red}"/>${[0,1,2,3].map(i=>`<path d="M18 ${-170+i*40} h12" stroke="${C.navy}" stroke-width="3"/>`).join('')}`);
const sprout=(x,y,s)=>g(x,y,s,`<path d="M0 0 V-60" stroke="#4E7D4F" stroke-width="6"/><path d="M0 -40 C-30 -40 -40 -60 -40 -76 C-20 -76 -2 -66 0 -40 Z M0 -54 C24 -56 36 -74 38 -90 C16 -90 2 -78 0 -54 Z" fill="#6E9F58"/><path d="M-40 0 L40 0 L32 40 L-32 40 Z" fill="#B5452F"/>`);
const brain=(x,y,s)=>g(x,y,s,`<path d="M-90 10 C-120 -10 -112 -60 -84 -70 C-90 -110 -44 -130 -20 -110 C0 -136 50 -130 60 -100 C96 -104 118 -66 100 -40 C120 -14 104 26 70 26 C60 50 20 56 0 36 C-24 56 -70 46 -70 20 Z" fill="#CFE0EE" stroke="${C.navy}" stroke-width="5"/><g fill="none" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"><path d="M-60 -30 H-20 L0 -60 H40 M-50 0 H10 L30 -24 H70 M-20 20 L0 0 M40 -90 V-60"/></g><g fill="${C.red}"><circle cx="-60" cy="-30" r="7"/><circle cx="40" cy="-60" r="7"/><circle cx="70" cy="-24" r="7"/><circle cx="-50" cy="0" r="7"/><circle cx="40" cy="-90" r="7"/><circle cx="-20" cy="20" r="7"/></g>`);
// ---- flags ----
function flagBody(c){const W=66,H=44;switch(c){
 case 'id':return `<rect width="${W}" height="22" fill="#CE1126"/><rect y="22" width="${W}" height="22" fill="#FFFFFF"/>`;
 case 'my':{let s='';for(let i=0;i<14;i++)s+=`<rect y="${i*H/14}" width="${W}" height="${H/14}" fill="${i%2?'#FFFFFF':'#CC0001'}"/>`;return s+`<rect width="33" height="${H*8/14}" fill="#010066"/><circle cx="12" cy="12.6" r="8" fill="#FFCC00"/><circle cx="14.6" cy="12.6" r="6.6" fill="#010066"/><circle cx="23" cy="12.6" r="4" fill="#FFCC00"/>`;}
 case 'sg':return `<rect width="${W}" height="22" fill="#EF3340"/><rect y="22" width="${W}" height="22" fill="#FFFFFF"/><circle cx="12" cy="11" r="7.5" fill="#FFFFFF"/><circle cx="14.5" cy="11" r="7" fill="#EF3340"/><g fill="#FFFFFF"><circle cx="21" cy="6" r="1.3"/><circle cx="25" cy="9" r="1.3"/><circle cx="24" cy="14" r="1.3"/><circle cx="18" cy="14" r="1.3"/><circle cx="17" cy="9" r="1.3"/></g>`;
 case 'th':return `<rect width="${W}" height="${H}" fill="#A51931"/><rect y="7.33" width="${W}" height="29.33" fill="#F4F5F8"/><rect y="14.67" width="${W}" height="14.67" fill="#2D2A4A"/>`;
 case 'vn':return `<rect width="${W}" height="${H}" fill="#DA251D"/><path d="M33 9 L36.5 19.5 L47.5 19.5 L38.6 26 L42 36.5 L33 30 L24 36.5 L27.4 26 L18.5 19.5 L29.5 19.5 Z" fill="#FFFF00"/>`;
 case 'ph':return `<rect width="${W}" height="22" fill="#0038A8"/><rect y="22" width="${W}" height="22" fill="#CE1126"/><path d="M0 0 L38 22 L0 44 Z" fill="#FFFFFF"/><circle cx="12" cy="22" r="5" fill="#FCD116"/>`;
 case 'us':{let s=`<rect width="${W}" height="${H}" fill="#FFFFFF"/>`;for(let i=0;i<13;i+=2)s+=`<rect y="${i*H/13}" width="${W}" height="${H/13}" fill="#B22234"/>`;return s+`<rect width="28" height="${H*7/13}" fill="#3C3B6E"/>`;}
 case 'cn':return `<rect width="${W}" height="${H}" fill="#DE2910"/><path d="M11 5 L13 11 L19 11 L14 15 L16 21 L11 17 L6 21 L8 15 L3 11 L9 11 Z" fill="#FFDE00"/><g fill="#FFDE00"><circle cx="23" cy="5" r="1.6"/><circle cx="26" cy="9" r="1.6"/><circle cx="26" cy="15" r="1.6"/><circle cx="23" cy="19" r="1.6"/></g>`;
 case 'fr':return `<rect width="22" height="${H}" fill="#0055A4"/><rect x="22" width="22" height="${H}" fill="#FFFFFF"/><rect x="44" width="22" height="${H}" fill="#EF4135"/>`;
 case 'no':return `<rect width="${W}" height="${H}" fill="#BA0C2F"/><rect x="18" width="12" height="${H}" fill="#FFFFFF"/><rect y="16" width="${W}" height="12" fill="#FFFFFF"/><rect x="21" width="6" height="${H}" fill="#00205B"/><rect y="19" width="${W}" height="6" fill="#00205B"/>`;
 case 'la':return `<rect width="${W}" height="${H}" fill="#CE1126"/><rect y="11" width="${W}" height="22" fill="#002868"/><circle cx="33" cy="22" r="8.8" fill="#FFFFFF"/>`;
 }}
const flag=(c,x,y,s,pole)=>g(x,y,s||1,(pole!==false?`<path d="M-2 ${pole||190} L-2 -4" stroke="#55606B" stroke-width="4"/>`:'')+`<g>${flagBody(c)}</g>`+(pole===false?`<rect width="66" height="44" fill="none" stroke="#FFFFFF" stroke-width="2"/>`:''));
// ---- extra parts ----
const floor=(y,c)=>ground(y,c||'#DCCFB6');
const bolt=(x,y,s,on)=>g(x,y,s,`<circle r="22" fill="${on?C.gold:'#E2D8C6'}"/><path d="M4 -14 L-8 2 L0 2 L-4 14 L8 -4 L0 -4 Z" fill="${on?C.navy:'#C2B7A2'}"/>`);
const plane=(x,y,s)=>g(x,y,s,`<path d="M-90 0 C-90 -10 -70 -14 -40 -14 L70 -14 C90 -14 100 -6 100 0 C100 6 90 10 70 10 L-40 10 C-70 10 -90 8 -90 0 Z" fill="#F7F4EE"/><path d="M0 -12 L-30 -70 L-10 -70 L40 -12 Z M0 8 L-30 56 L-10 56 L40 8 Z M-70 -10 L-90 -44 L-76 -44 L-50 -12 Z" fill="${C.blue}"/><g fill="${C.navy}"><circle cx="70" cy="-4" r="3"/><circle cx="56" cy="-4" r="3"/><circle cx="42" cy="-4" r="3"/></g>`);
const env=(x,y,s)=>g(x,y,s,`<rect x="-110" y="-70" width="220" height="140" rx="8" fill="#F3E7D0" stroke="${C.navy}" stroke-width="4"/><path d="M-110 -70 L0 -150 L110 -70" fill="#E9DCC2" stroke="${C.navy}" stroke-width="4" stroke-linejoin="round"/><path d="M-110 -66 L0 10 L110 -66" fill="none" stroke="${C.navy}" stroke-width="4" stroke-linejoin="round"/>`);
const warn=(x,y,s)=>g(x,y,s,`<path d="M0 -80 L72 50 L-72 50 Z" fill="${C.gold}" stroke="${C.navy}" stroke-width="6" stroke-linejoin="round"/><rect x="-7" y="-36" width="14" height="52" rx="5" fill="${C.navy}"/><circle cx="0" cy="32" r="8" fill="${C.navy}"/>`);
const signal=(x,y,r,col)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><g fill="none" stroke="#FFFFFF" stroke-width="${r/10}" stroke-linecap="round"><path d="M${x-r*0.32} ${y+r*0.05} a${r*0.45} ${r*0.45} 0 0 1 ${r*0.64} 0"/><path d="M${x-r*0.55} ${y-r*0.12} a${r*0.75} ${r*0.75} 0 0 1 ${r*1.1} 0"/></g><circle cx="${x}" cy="${y+r*0.3}" r="${r*0.1}" fill="#FFFFFF"/>`;
const pump=(x,y,s)=>g(x,y,s,`<rect x="-50" y="-170" width="100" height="170" rx="8" fill="${C.dgreen}"/><rect x="-36" y="-154" width="72" height="44" rx="4" fill="#E8F1E2"/><path d="M0 -92 C-16 -70 -20 -56 0 -46 C20 -56 16 -70 0 -92 Z" fill="#FFFFFF"/><path d="M50 -130 C90 -130 92 -60 70 -40" fill="none" stroke="#2A2F36" stroke-width="7" stroke-linecap="round"/><rect x="58" y="-46" width="22" height="12" rx="3" fill="#2A2F36"/>`);
const waves=(arr)=>`<g stroke="#A9C3D9" stroke-width="3" stroke-linecap="round" opacity="0.7">${arr.map(w=>`<path d="M${w[0]} ${w[1]} h${w[2]}"/>`).join('')}</g>`;

// ---- 外接矩形（lint_illust.js が使う。描画には使わない）----
// 各部品の呼び出し引数から {box:[x0,y0,x1,y1], foot:足元のy|null, kind} を返す。
// kind: land=地面に立つ物 / sea=海に浮かぶ物 / free=浮いてよい物（飛行機・雲・記号・吹き出し）/ bg=背景
const R=(x,y,s,x0,y0,x1,y1)=>[x+x0*s,y+y0*s,x+x1*s,y+y1*s];
const BOX={
 pylon:(x,y,s)=>({box:R(x,y,s,-62,-220,62,0),foot:y,kind:'land'}),
 turbine:(x,y,s)=>({box:R(x,y,s,-116,-310,116,11),foot:y,kind:'land'}),
 solar:(x,y,w)=>({box:[x,y,x+w+20,y+38],foot:y+38,kind:'land'}),
 factory:(x,y,s)=>({box:R(x,y,s,0,-140,160,0),foot:y,kind:'land'}),
 gasPlant:(x,y,s)=>({box:R(x,y,s,0,-130,120,0),foot:y,kind:'land'}),
 bess:(x,y,s)=>({box:R(x,y,s,0,-110,180,0),foot:y,kind:'land'}),
 cship:(x,y,s)=>({box:R(x,y,s,-235,-100,235,54),foot:y,kind:'sea'}),
 lng:(x,y,s)=>({box:R(x,y,s,0,-24,300,22),foot:y,kind:'sea'}),
 flng:(x,y,s)=>({box:R(x,y,s,0,-62,380,36),foot:y,kind:'sea'}),
 train:(x,y,s,n)=>({box:R(x,y,s,0,-84,150+(n||0)*132,11),foot:y,kind:'land'}),
 crane:(x,y,s)=>({box:R(x,y,s,-48,-108,52,0),foot:y,kind:'land'}),
 bank:(x,y,s)=>({box:R(x,y,s,-140,-210,140,0),foot:y,kind:'land'}),
 board:(x,y,w,h)=>({box:[x,y,x+w,y+h],foot:null,kind:'free'}),
 candles:(x,y,w,h)=>({box:[x,y,x+w,y+h],foot:null,kind:'free'}),
 arrow:(x,y,s)=>({box:R(x,y,s,-56,-60,56,60),foot:null,kind:'free'}),
 coins:(x,y,n,s)=>({box:R(x,y,s||1,-34,-((n||1)-1)*11-15,34,11),foot:y,kind:'land'}),
 note:(x,y,s)=>({box:R(x,y,s,-66,-40,66,40),foot:null,kind:'free'}),
 tag:(x,y,s)=>({box:R(x,y,s,-125,-72,108,72),foot:null,kind:'free'}),
 safe:(x,y,s)=>({box:R(x,y,s,-90,-180,90,10),foot:y,kind:'land'}),
 bars:(x,y,w,vals,cols,h)=>{h=h||200;const m=Math.max(0,...(vals||[0]));return {box:[x-10,y-m*h,x+w+10,y+4],foot:null,kind:'free'};},
 pie:(x,y,r)=>({box:[x-r,y-r,x+r,y+r],foot:null,kind:'free'}),
 bell:(x,y,s)=>({box:R(x,y,s,-118,-118,118,30),foot:null,kind:'free'}),
 doc:(x,y,s)=>({box:R(x,y,s,-80,-170,80,30),foot:null,kind:'free'}),
 stamp:(x,y,s)=>({box:R(x,y,s,-37,-37,37,37),foot:null,kind:'free'}),
 gavel:(x,y,s)=>({box:R(x,y,s,-80,-60,80,142),foot:null,kind:'free'}),
 chip:(x,y,s)=>({box:R(x,y,s,-86,-86,86,86),foot:null,kind:'free'}),
 rack:(x,y,s)=>({box:R(x,y,s,0,-200,90,0),foot:y,kind:'land'}),
 car:(x,y,s)=>({box:R(x,y,s,-110,-104,132,6),foot:y,kind:'land'}),
 charger:(x,y,s)=>({box:R(x,y,s,-30,-150,30,0),foot:y,kind:'land'}),
 parcel:(x,y,s)=>({box:R(x,y,s,-40,-58,40,28),foot:y+28*s,kind:'land'}),
 phone:(x,y,s)=>({box:R(x,y,s,-62,-120,62,120),foot:null,kind:'free'}),
 tower:(x,y,s)=>({box:R(x,y,s,-30,-262,30,0),foot:y,kind:'land'}),
 person:(x,y,s)=>({box:R(x,y,s,-24,-108,24,0),foot:y,kind:'land'}),
 stall:(x,y,s)=>({box:R(x,y,s,-80,-186,80,4),foot:y,kind:'land'}),
 shop:(x,y,s)=>({box:R(x,y,s,-6,-140,106,0),foot:y,kind:'land'}),
 house:(x,y,s)=>({box:R(x,y,s,-60,-110,60,0),foot:y,kind:'land'}),
 bulb:(x,y,s)=>({box:R(x,y,s,-48,-88,48,16),foot:null,kind:'free'}),
 magnifier:(x,y,s)=>({box:R(x,y,s,-56,-56,90,90),foot:null,kind:'free'}),
 palm:(x,y,s)=>({box:R(x,y,s,-55,-185,90,0),foot:y,kind:'land'}),
 thermo:(x,y,s)=>({box:R(x,y,s,-32,-200,32,42),foot:null,kind:'free'}),
 sprout:(x,y,s)=>({box:R(x,y,s,-40,-90,40,40),foot:y+40*s,kind:'land'}),
 brain:(x,y,s)=>({box:R(x,y,s,-118,-130,118,52),foot:null,kind:'free'}),
 plane:(x,y,s)=>({box:R(x,y,s,-90,-70,100,56),foot:null,kind:'free'}),
 env:(x,y,s)=>({box:R(x,y,s,-110,-150,110,70),foot:null,kind:'free'}),
 warn:(x,y,s)=>({box:R(x,y,s,-72,-80,72,50),foot:null,kind:'free'}),
 pump:(x,y,s)=>({box:R(x,y,s,-50,-170,90,0),foot:y,kind:'land'}),
 bolt:(x,y,s)=>({box:R(x,y,s,-22,-22,22,22),foot:null,kind:'free'}),
 flag:(c,x,y,s,pole)=>({box:R(x,y,s||1,-2,0,66,44),foot:null,kind:'flag',pole:pole}),
 skyline:()=>({kind:'bg'}), blocks:()=>({kind:'bg'}), hills:()=>({kind:'bg'}), clouds:()=>({kind:'bg'}),
 wire:()=>({kind:'bg'}), route:()=>({kind:'bg'}), merge:()=>({kind:'bg'}), smoke:()=>({kind:'bg'}), waves:()=>({kind:'bg'}),
 signal:(x,y,r)=>({box:[x-r,y-r,x+r,y+r],foot:null,kind:'free'}),
 barrier:(x,y,w)=>({box:[x,y,x+w,y+60],foot:null,kind:'free'}),
 track:(y)=>({band:[y,y+12,'land'],kind:'band'}),
 sea:(y)=>({band:[y,630,'sea'],kind:'band'}),
 ground:(y,col,y2)=>({band:[y,y2||630,'land'],kind:'band'}),
 floor:(y)=>({band:[y,630,'land'],kind:'band'}),
};
G.ILL={floor,bolt,plane,env,warn,signal,pump,waves,C,g,frame,sea,ground,hills,clouds,pylon,wire,turbine,solar,smoke,factory,gasPlant,cship,lng,train,track,crane,flng,skyline,blocks,bank,board,candles,arrow,coins,note,tag,safe,bars,pie,bell,doc,stamp,gavel,chip,rack,car,charger,parcel,phone,bess,tower,person,stall,shop,house,bulb,merge,route,barrier,magnifier,palm,thermo,sprout,brain,flag,BOX};
})(typeof window!=='undefined'?window:globalThis);
if(typeof module!=='undefined')module.exports=globalThis.ILL;
