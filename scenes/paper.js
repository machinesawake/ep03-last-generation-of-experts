// shared paper helpers
export const cl=x=>Math.min(1,Math.max(0,x)),ss=(a,b,t)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,x)=>a+(b-a)*x;
export const back=(a,b,t)=>{const x=cl((t-a)/(b-a));const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}; // ease-out-back
export const C={cream:'#f2e6d0',paper:'#fff7e8',teal:'#7cc4b6',coral:'#ff6b4a',mustard:'#ffc94d',navy:'#20313b',sky:'#b9dbe8',wood:'#c8833f'};
export const DEFS=`<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#5a3a1a" flood-opacity=".33"/></filter>
<filter id="torn"><feTurbulence baseFrequency=".05" numOctaves="3" seed="5"/><feDisplacementMap in="SourceGraphic" scale="10"/></filter>
<filter id="torn2"><feTurbulence baseFrequency=".09" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter></defs>`;
export const BG=`<g filter="url(#sh)"><path d="M0 0 L1920 0 L1920 120 C1500 160 900 95 0 140Z" fill="#7cc4b6" filter="url(#torn)"/></g>`;
export function fig(x,y,s,fill){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-58" r="13" fill="${fill}"/><path d="M-15,-40 Q0,-46 15,-40 L17,0 L-17,0 Z" fill="${fill}"/></g>`;}
export function folder(label,num,fill='#fff7e8'){return `<g filter="url(#sh)"><path d="M0 40 L0 360 L300 360 L300 40 L170 40 L150 10 L20 10 L0 40Z" fill="${fill}" filter="url(#torn2)"/></g>
<text x="24" y="95" font-family="Inter" font-weight="700" font-size="20" fill="#b8563a" letter-spacing="3">FILE ${num}</text><text x="24" y="140" font-family="Archivo Black" font-size="30" fill="#20313b">${label}</text>
<path d="M24 170 L270 170 M24 200 L200 200" stroke="#20313b" stroke-opacity=".25" stroke-width="3"/>`;}
export const HEAD=`<meta charset=utf-8><link rel=stylesheet href=fonts.css><style>*{margin:0;box-sizing:border-box}html,body{width:1920px;height:1080px;overflow:hidden;position:relative;background:#f2e6d0}
.t{position:absolute;font-family:'Archivo Black';color:#20313b}.b{position:absolute;font-family:Inter;color:#20313b}
.grain{position:absolute;inset:0;opacity:.35;pointer-events:none;mix-blend-mode:multiply;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .42 0 0 0 0 .3 0 0 0 .12 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}</style>`;
export function params(def){const P=new URLSearchParams(location.search);return Object.assign(def,JSON.parse(P.get('t')||'{}'));}
export const $=id=>document.getElementById(id);
export const op=(id,a)=>{$(id).style.opacity=a};
export const rise=(id,a,dy=24)=>{const e=$(id);e.style.opacity=a;e.style.transform=`translateY(${(1-a)*dy}px)`};
export const tr=(id,s)=>$(id).setAttribute('transform',s);
export const PAGE=`<svg id=s width=1920 height=1080 style="position:absolute;left:0;top:0"></svg><div id=h style="position:absolute;inset:0"></div><div class=grain></div>`;
export const CSS=`.t{position:absolute;font-family:'Archivo Black';color:#20313b;line-height:1.05}.b{position:absolute;font-family:Inter;color:#20313b}
.k{font-family:Inter;font-weight:700;font-size:24px;letter-spacing:6px;color:#b8563a;text-transform:uppercase}
.src{position:absolute;left:170px;bottom:56px;font-family:Inter;font-weight:700;font-size:17px;letter-spacing:3px;color:#20313b;opacity:.55}
.pill{display:inline-block;background:#fff7e8;padding:6px 22px;border-radius:30px;box-shadow:0 8px 14px rgba(90,58,26,.25)}`;
export function boot(){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);document.body.insertAdjacentHTML('afterbegin',PAGE);}
