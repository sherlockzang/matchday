import{r as it,j as ta}from"./index-DQ5fFSO_.js";const si=["TopLeft","TopRight","BottomRight","BottomLeft"];function xr(a,t,i){const f=a.borderRadius;if(f&&!f.includes("%")&&!f.includes(" ")&&!f.includes("/"))return Math.min(parseFloat(f)||0,t/2,i/2);const u=a.borderTopLeftRadius;return!u.includes("%")&&!u.includes(" ")&&u===a.borderTopRightRadius&&u===a.borderBottomRightRadius&&u===a.borderBottomLeftRadius?Math.min(parseFloat(u)||0,t/2,i/2):si.map(m=>{const[d="0",y=d]=a[`border${m}Radius`].split(" ");return{x:Math.max(0,Ia(d,t)),y:Math.max(0,Ia(y,i))}})}const Gr=a=>typeof a=="number"?a>0:a.some(t=>t.x>0&&t.y>0),ri=(a,t)=>typeof a=="number"?Math.max(0,a-t):a.map(i=>({x:Math.max(0,i.x-t),y:Math.max(0,i.y-t)})),rn=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function oa(a,t){const i=[];let f=0,u=0;for(let m=0;m<a.length;m++){const d=a[m];d==="("?f++:d===")"?f--:d===t&&f===0&&(i.push(a.slice(u,m)),u=m+1)}return i.push(a.slice(u)),i.map(m=>m.trim()).filter(Boolean)}const Ia=(a,t)=>a.endsWith("%")?t*parseFloat(a)/100:parseFloat(a)||0;function en(a,t){if(!a)return t/2;const i=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(a);return i?t*Number(i[1])/100+(i[2]==="-"?-1:1)*Number(i[3]):/^-?[\d.]/.test(a)?Ia(a,t):a==="left"||a==="top"?0:a==="right"||a==="bottom"?t:t/2}function Bs(a,t,i){let[f,u,m,d]=oa(a," ");return d?[f==="right"?t-en(u,t):en(u,t),m==="bottom"?i-en(d,i):en(d,i)]:((f==="top"||f==="bottom"||u==="left"||u==="right")&&([f,u]=[u,f]),[en(f,t),en(u,i)])}const vr=new WeakMap;function sn(a,t=""){const i=vr.get(a);if(i&&i.key===t)return i.ok;let f=!1;try{const u=document.createElement("canvas");u.width=u.height=1;const m=u.getContext("2d",{willReadFrequently:!0});m&&(m.drawImage(a,0,0,1,1),m.getImageData(0,0,1,1),f=!0)}catch{}return vr.set(a,{key:t,ok:f}),f}const ms=new WeakMap;function Ps(a,t){if(a.complete)return a.naturalWidth>0;if(!t)return!1;let i=ms.get(a);if(!i){const f=i=new Set;ms.set(a,f),a.addEventListener("load",()=>{ms.delete(a),f.forEach(u=>u())},{once:!0})}return i.add(t),!1}const ii=a=>{try{const t=new URL(a,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},Zn=new Map;function qr(a){let t=Zn.get(a);return t||(Zn.size>200&&Zn.clear(),t=new Image,ii(a)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=a,Zn.set(a,t)),t}function br(a,t,i,f,u,m,d){const y=d.objectFit;let g=u.w,b=u.h;if(y!=="fill"){const R=Math.min(u.w/i,u.h/f),L=y==="cover"?Math.max(u.w/i,u.h/f):y==="none"?1:y==="scale-down"?Math.min(1,R):R;g=i*L,b=f*L}const[h,x]=Bs(d.objectPosition,u.w-g,u.h-b),M=Gr(m)||g>u.w+.5||b>u.h+.5;M&&(a.save(),a.beginPath(),a.roundRect(u.x,u.y,u.w,u.h,m),a.clip()),a.drawImage(t,u.x+h,u.y+x,g,b),M&&a.restore()}const wr=new WeakMap;let yr=!1;function li(a,t,i,f,u,m){if(yr)return;const d=`${i}|${m}|${Math.round(f.w)}x${Math.round(f.h)}`;let y=wr.get(t);if(!y||y.key!==d){const g=t.cloneNode(!0),b=[t,...t.querySelectorAll("*")],h=[g,...g.querySelectorAll("*")];b.forEach((M,R)=>{const L=getComputedStyle(M),k=h[R];k.removeAttribute("class"),k.style.fill=L.fill,k.style.stroke=L.stroke,k.style.animation="none"}),g.setAttribute("xmlns","http://www.w3.org/2000/svg"),g.setAttribute("width",String(f.w)),g.setAttribute("height",String(f.h)),g.style.color=i;const x=new Image;x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`,y={key:d,image:x},wr.set(t,y),t.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Kr.add(x)}Ps(y.image,u)&&(sn(y.image)?a.drawImage(y.image,f.x,f.y,f.w,f.h):yr=!0)}function Mr(a,t){const i=[];for(const f of a){const u=oa(f," "),m=[];for(;u.length&&/^-?[\d.]+(%|px)$/.test(u[u.length-1]);)m.unshift(u.pop());if(!u.length)continue;const d=u.join(" ").replace(/currentcolor/gi,t);m.length||i.push({color:d,at:null,px:!1});for(const y of m)i.push({color:d,at:parseFloat(y),px:y.endsWith("px")})}return i.length>1?i:null}function Yr(a,t){var L;const i=/^url\((['"]?)(.*)\1\)$/.exec(a);if(i)return{kind:"url",src:i[2]};const f=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(a);if(!f)return null;const u=!!f[1],m=oa(f[3],","),d=m[0]??"",y=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),g=y===""&&d!=="";if(f[2]==="linear"){let k=Math.PI,P="",O=g;if(/^to\s/.test(y)){const q=/top/.test(y)?"t":/bottom/.test(y)?"b":"",Z=/left/.test(y)?"l":/right/.test(y)?"r":"";q&&Z?P=q+Z:k={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[q||Z]??Math.PI,O=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(y)){const q=parseFloat(y);k=y.endsWith("turn")?q*Math.PI*2:y.endsWith("grad")?q*Math.PI/200:y.endsWith("rad")?q:q*Math.PI/180,O=!0}const J=Mr(O?m.slice(1):m,t);return J&&{kind:"linear",repeating:u,stops:J,angle:k,corner:P}}const b=g||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(y),[h="",x="center"]=b?y.split(/\s*\bat\s+/):[],M=h.match(/-?[\d.]+(px|%)/g)??[],R=Mr(b?m.slice(1):m,t);return R&&{kind:"radial",repeating:u,stops:R,circle:/circle/.test(h)||M.length===1,extent:((L=/(closest|farthest)-(side|corner)/.exec(h))==null?void 0:L[0])??"farthest-corner",size:M,at:x}}const es=new Map;function ci(a){const t=a.backgroundImage,i=/currentcolor/i.test(t)?`${t}|${a.color}`:t;let f=es.get(i);return f||(es.size>300&&es.clear(),f=oa(t,",").map(u=>Yr(u,a.color)),es.set(i,f)),f}function Er(a){const t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(a);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;const i=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(a);return i?`${i[1]} / 0)`:a}function Tr(a,t,i,f=1){const u=a.map(h=>h.at===null?null:h.px?h.at/Math.max(t,1e-6):h.at/100);u[0]===null&&(u[0]=0),u[u.length-1]===null&&(u[u.length-1]=1);for(let h=1;h<u.length;h++){if(u[h]===null){let x=h;for(;u[x]===null;)x++;const M=u[h-1],R=Math.max(u[x],M);for(let L=h;L<x;L++)u[L]=M+(R-M)*(L-h+1)/(x-h+1)}u[h]=Math.max(u[h],u[h-1])}let m=[];a.forEach((h,x)=>{const M=u[x],R=a[x-1],L=a[x+1],k=!rn(h.color),P=k&&!!R&&rn(R.color),O=k&&!!L&&rn(L.color);P&&m.push([M,Er(R.color)]),O&&m.push([M,Er(L.color)]),!P&&!O&&m.push([M,h.color])});let d=m[0][0],y=m[m.length-1][0];const g=y-d;if(i&&g>1e-4){const h=Math.floor(-d/g),x=Math.ceil((f-d)/g)-h;if(x>200)return null;const M=m;m=[];for(let R=h;R<h+x;R++)for(const[L,k]of M)m.push([L+R*g,k]);d+=h*g,y=d+x*g}const b=Math.max(y-d,.02/Math.max(t,1e-6));return{from:d,to:d+b,stops:m.map(([h,x])=>[Math.min(1,Math.max(0,(h-d)/b)),x])}}const Sr=(a,t)=>{for(const[i,f]of t)aa(i),aa(f),a.addColorStop(i,f)};function jr(a,t,i,f){if(t.kind==="linear"){let L=t.angle;if(t.corner){const E=Math.atan2(f,i);L={tr:E,br:Math.PI-E,bl:Math.PI+E,tl:-E}[t.corner]??E}const k=Math.sin(L),P=Math.cos(L),O=Math.abs(i*k)+Math.abs(f*P),J=Tr(t.stops,O,t.repeating);if(!J)return;const q=E=>i/2+k*O*(E-.5),Z=E=>f/2-P*O*(E-.5),re=a.createLinearGradient(q(J.from),Z(J.from),q(J.to),Z(J.to));Sr(re,J.stops),a.fillStyle=re,a.fillRect(0,0,i,f);return}const[u,m]=Bs(t.at,i,f),d=[Math.abs(u),Math.abs(i-u)],y=[Math.abs(m),Math.abs(f-m)],g=t.extent.startsWith("closest")?Math.min:Math.max;let b=g(...d),h=g(...y);if(t.size.length?(b=Ia(t.size[0],i),h=t.size[1]?Ia(t.size[1],f):b):t.circle?b=h=t.extent.endsWith("corner")?Math.hypot(b,h):g(b,h):t.extent.endsWith("corner")&&(b*=Math.SQRT2,h*=Math.SQRT2),b<.01||h<.01)return;const x=Tr(t.stops,b,t.repeating,Math.hypot(Math.max(...d)/b,Math.max(...y)/h));if(!x)return;const M=Math.max(0,b*x.from),R=a.createRadialGradient(0,0,M,0,0,Math.max(b*x.to,M+.001));Sr(R,x.stops),a.save(),a.translate(u,m),a.scale(1,h/b),a.fillStyle=R,a.fillRect(-u,-m*b/h,i,f*b/h),a.restore()}function ui(a,t,i,f,u){const m=ci(t),d=oa(t.backgroundSize,","),y=oa(t.backgroundPosition,","),g=oa(t.backgroundRepeat,",");for(let b=m.length-1;b>=0;b--){const h=m[b];if(!h)continue;let x=null,M=i.w,R=i.h;if(h.kind==="url"){if(x=qr(h.src),!Ps(x,u)||!sn(x))continue;M=x.naturalWidth,R=x.naturalHeight}const L=d[b%d.length]??"auto";if(L==="cover"||L==="contain"){const xe=(L==="cover"?Math.max:Math.min)(i.w/M,i.h/R);M*=xe,R*=xe}else{const[xe="auto",Se="auto"]=oa(L," "),B=M/R;xe!=="auto"&&(M=Ia(xe,i.w)),Se!=="auto"&&(R=Ia(Se,i.h)),x&&xe!=="auto"&&Se==="auto"&&(R=M/B),x&&xe==="auto"&&Se!=="auto"&&(M=R*B)}if(!(M>=.5&&R>=.5))continue;const[k,P]=Bs(y[b%y.length]??"0% 0%",i.w-M,i.h-R),O=g[b%g.length]??"repeat",[J,q=J]=O.split(" "),Z=O!=="repeat-y"&&J!=="no-repeat",re=O!=="repeat-x"&&q!=="no-repeat",E=i.x+k,X=i.y+P,A=Z?Math.floor((f.x-E)/M):0,K=Z?Math.floor((f.x+f.w-E-.01)/M):0,te=re?Math.floor((f.y-X)/R):0,ke=re?Math.floor((f.y+f.h-X-.01)/R):0;if(!((K-A+1)*(ke-te+1)>400))try{for(let xe=te;xe<=ke;xe++)for(let Se=A;Se<=K;Se++)a.save(),a.translate(E+Se*M,X+xe*R),x?a.drawImage(x,0,0,M,R):jr(a,h,M,R),a.restore()}catch{a.restore()}}}let ya;const Cs=a=>{a.restore(),ya=void 0};function fi(a,t,i,f,u,m,d,y){const g=t.textContent??"";let b=g.replace(/\s+/g," ").trim();if(!b)return;y.selectNodeContents(t);const h=[...y.getClientRects()].filter(Z=>Z.width>.5);if(!h.some(d))return;const x=i.textTransform;x==="uppercase"?b=b.toLocaleUpperCase(m):x==="lowercase"?b=b.toLocaleLowerCase(m):x==="capitalize"&&(b=b.replace(/(^|\s)(\S)/g,(Z,re,E)=>re+E.toUpperCase()));const M=i.direction==="rtl";a.direction=M?"rtl":"ltr",a.textAlign="left",a.fillStyle=i.color,a.textBaseline="alphabetic";const R=`${i.fontStyle} ${i.fontWeight} ${i.fontSize} ${i.fontFamily}`,L=i.letterSpacing;if((ya==null?void 0:ya.font)!==R||ya.spacing!==L){a.font=R,"letterSpacing"in a&&(a.letterSpacing=L==="normal"?"0px":L);const Z=a.measureText("Hgİş");ya={font:R,spacing:L,ascent:Z.fontBoundingBoxAscent,descent:Z.fontBoundingBoxDescent,space:a.measureText(" ").width}}const{ascent:k,descent:P,space:O}=ya,J=b.split(" ");let q=0;return h.forEach((Z,re)=>{let E="";if(re===h.length-1)E=J.slice(q).join(" ");else for(;q<J.length;){const K=E?`${E} ${J[q]}`:J[q];if(E&&a.measureText(K).width>Z.width+1)break;E=K,q++}if(!E||!d(Z))return;const X=re===0&&!M&&/^\s/.test(g)&&Z.width-a.measureText(E).width>O*.5?O:0,A=Z.top-u+(Z.height-(k+P))/2+k;a.fillText(E,Z.left-f+X,A)}),h}let ea;function di(a,t,i,f){const u=a.getTransform(),m=u.a,d=u.d,y=Math.max(0,Math.floor(t.x*m+u.e)),g=Math.max(0,Math.floor(t.y*d+u.f)),b=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*m+u.e))-y,h=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*d+u.f))-g;if(b<1||h<1)return;const x=Math.ceil(f*m*3);ea??(ea=document.createElement("canvas")),ea.width=b+2*x,ea.height=h+2*x;const M=ea.getContext("2d");M&&(M.imageSmoothingEnabled=!1,M.drawImage(a.canvas,y,g,b,h,x,x,b,h),M.drawImage(ea,x,x,1,h,0,x,x,h),M.drawImage(ea,x+b-1,x,1,h,x+b,x,x,h),M.drawImage(ea,0,x,b+2*x,1,0,0,b+2*x,x),M.drawImage(ea,0,x+h-1,b+2*x,1,0,x+h,b+2*x,x),a.save(),a.beginPath(),a.roundRect(t.x,t.y,t.w,t.h,i),a.clip(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.clearRect(y,g,b,h),a.filter=`blur(${f*m}px)`,a.drawImage(ea,y-x,g-x),a.restore())}function hi(a,t){const i=a.maskImage||a.webkitMaskImage;if(!i||i==="none"||!i.includes("gradient(")||oa(i,",").length!==1)return null;const f=a.maskSize||"auto",u=a.maskPosition||"0% 0%";if(f!=="auto"&&f!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(u))return null;const d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(i)?t.w:t.h,y=i.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(b,h,x,M)=>`${d*Number(h)/100+(x==="-"?-1:1)*Number(M)}px`);if(y.includes("calc("))return null;const g=Yr(y,a.color);return g&&g.kind!=="url"?g:null}const ps=[];let An=0;function mi(a,t,i,f){const u=a.getTransform(),m=Math.max(0,Math.floor(t.x*u.a+u.e)),d=Math.max(0,Math.floor(t.y*u.d+u.f)),y=Math.min(a.canvas.width,Math.ceil((t.x+t.w)*u.a+u.e))-m,g=Math.min(a.canvas.height,Math.ceil((t.y+t.h)*u.d+u.f))-d;if(y<1||g<1)return;const b=ps[An]??(ps[An]=[document.createElement("canvas"),document.createElement("canvas")]),h=b.map(R=>(R.width=y,R.height=g,R.getContext("2d"))),[x,M]=h;if(!x||!M)return void f();x.drawImage(a.canvas,m,d,y,g,0,0,y,g),a.save(),a.beginPath(),a.rect(t.x,t.y,t.w,t.h),a.clip(),An++;try{f()}finally{An--,Cs(a)}M.drawImage(a.canvas,m,d,y,g,0,0,y,g);try{for(const[R,L]of[[x,"destination-out"],[M,"destination-in"]])R.globalCompositeOperation=L,R.setTransform(u.a,0,0,u.d,u.e-m+t.x*u.a,u.f-d+t.y*u.d),jr(R,i,t.w,t.h),R.setTransform(1,0,0,1,0,0),R.globalCompositeOperation="source-over"}catch{return}a.save(),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.filter="none",a.clearRect(m,d,y,g),a.drawImage(b[0],m,d),a.globalCompositeOperation="lighter",a.drawImage(b[1],m,d),a.restore()}let So,ln=0,Ns=!1;const aa=a=>{So&&(So[ln]!==a&&(So[ln]=a,Ns=!1),ln++)},Kr=new WeakSet,Rr=a=>typeof a!="object"||a===null||Kr.has(a)?a:Array.isArray(a)?JSON.stringify(a):a instanceof CanvasGradient?"gradient":a.shows??NaN;let as,pi;function gi(){const a={};for(const[t,{value:i,get:f,set:u}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof i=="function"?a[t]=(...m)=>{aa(t);for(const d of m)aa(Rr(d));return i.apply(as,m)}:f&&Object.defineProperty(a,t,{get:()=>f.call(as),set:m=>{aa(t),aa(Rr(m)),u==null||u.call(as,m)}});return a}function xi(a,t){var i;return So&&(So.length=0),as=a,So=t,ln=0,Ns=!0,aa(document.documentElement.lang),(i=document.fonts)==null||i.forEach(f=>{aa(f),aa(f.status)}),pi??(pi=gi())}function vi(){const a=Ns&&(So==null?void 0:So.length)===ln;return So&&(So.length=ln),So=void 0,a}function bi(a,t,i){const f=t!=="static",u=(f||i)&&a.zIndex!=="auto"&&parseInt(a.zIndex,10)||0;return u?[u<0?0:3,u]:[f||a.opacity!=="1"||a.transform!=="none"||a.filter!=="none"||a.isolation==="isolate"||(a.backdropFilter||"none")!=="none"?2:1,0]}function wi(a,t){if(!a||a==="none")return null;const i=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(a);if(i){const P=new Path2D;return P.addPath(new Path2D(i[1]),new DOMMatrix().translate(t.x,t.y)),P}const f=/^polygon\((?:(?:nonzero|evenodd)\s*,\s*)?([^()]+)\)$/.exec(a);if(f){const P=(J,q)=>J.endsWith("%")?parseFloat(J)/100*q:parseFloat(J)||0,O=new Path2D;for(const J of f[1].split(",")){const[q,Z]=J.trim().split(/\s+/);O.lineTo(t.x+P(q,t.w),t.y+P(Z,t.h))}return O.closePath(),O}const u=/^inset\((.*)\)$/s.exec(a);if(!u)return null;const[m,d=""]=u[1].split(/\s+round\s+/),y=(P,O)=>P.endsWith("%")?parseFloat(P)/100*O:parseFloat(P)||0,g=m.trim().split(/\s+/),b=y(g[0],t.h),h=y(g[1]??g[0],t.w),x=y(g[2]??g[0],t.h),M=y(g[3]??g[1]??g[0],t.w),R=Math.max(0,t.w-M-h),L=Math.max(0,t.h-b-x),k=new Path2D;return k.roundRect(t.x+M,t.y+b,R,L,Math.min(d?y(d.trim().split(/\s+/)[0],Math.min(R,L)):0,R/2,L/2)),k}const yi=["Top","Right","Bottom","Left"],tn=(a,t)=>[2*a[0]-t[0],2*a[1]-t[1]],Fr=a=>a.width<=0||a.height<=0||a.width<=1&&a.height<=1;let Ln;function Mi(a){if((Ln==null?void 0:Ln.of)===a)return Ln.is;let t;try{t=Intl.getCanonicalLocales(a)[0]}catch{}return Ln={of:a,is:t},t}const Cr=4;function Ds(a,t,i){const{origin:f,region:u,pinnedIn:m,skip:d,onStale:y,cacheKey:g=document.documentElement.className,found:b,seen:h}=i,x=f.left,M=f.top,R=[],L=E=>!u||E.right>u.left&&E.left<u.right&&E.bottom>u.top&&E.top<u.bottom,k=Mi(document.documentElement.lang),P=document.createRange();ya=void 0;const O=E=>{const X=h==null?void 0:h.get(E);if(X)return X.rect;const A=E.getBoundingClientRect();return h==null||h.set(E,{rect:A}),A},J=E=>{const X=h==null?void 0:h.get(E);return X?X.style??(X.style=getComputedStyle(E)):getComputedStyle(E)},q=(E,X,A=!1,K=J(E),te="",ke)=>{if(d!=null&&d(E))return;const xe=K.display;if(xe==="none"||K.visibility==="hidden")return;const Se=X*Number(K.opacity);if(Se<.01)return;if(te==="fixed"||te==="sticky"){R.push({element:E,opacity:X}),b==null||b.pinned.push(E);return}const B=()=>{const ae=[];if(K.contentVisibility==="hidden")return;const Ae=E instanceof HTMLDetailsElement&&!E.open?E.querySelector(":scope > summary"):void 0;for(const ne of E.childNodes){if(Ae!==void 0&&ne!==Ae)continue;if(!(ne instanceof Element)){ne.nodeType===Node.TEXT_NODE&&/\S/.test(ne.nodeValue??"")&&ae.push({node:ne,childStyle:null,position:"",layer:1,z:0});continue}const I=O(ne),Le=Fr(I)||!L(I),ye=I.width>0||I.height>0;if(Le&&ye&&!b)continue;const ve=J(ne),_e=ve.position;Le&&_e!=="fixed"&&_e!=="sticky"&&(ye||ve.display!=="contents")||ae.push({node:ne,childStyle:ve,position:_e,rect:I,layer:1,z:0})}if(ae.length>1){const ne=/flex|grid/.test(xe);for(const I of ae)I.childStyle&&([I.layer,I.z]=bi(I.childStyle,I.position,ne));ae.sort((I,Le)=>I.layer-Le.layer||I.z-Le.z)}for(const{node:ne,childStyle:I,position:Le,rect:ye}of ae)if(I)q(ne,Se,!1,I,Le,ye);else{a.globalAlpha=Se;const ve=fi(a,ne,K,x,M,k,L,P),_e=b==null?void 0:b.within;_e&&!b.text&&ve&&rn(K.color)&&(b.text=ve.some(je=>Math.min(je.right,_e.right)-Math.max(je.left,_e.left)>Cr&&Math.min(je.bottom,_e.bottom)-Math.max(je.top,_e.top)>Cr))}};if(xe==="contents"){B();return}const Y=ke??O(E);if(Fr(Y)||!L(Y))return;const ie=K.backgroundImage;if(b){if(A)b.touched=!0;else if(!b.loose){const ae=E.style;b.loose=K.animationName!=="none"||ie!=="none"&&K.backgroundAttachment.includes("fixed")||!!ae&&!!(ae.transform||ae.translate||ae.rotate||ae.scale)}}const we={x:Y.left-x,y:Y.top-M,w:Y.width,h:Y.height},le=wi(K.clipPath,we);le&&(a.save(),a.clip(le));try{const ae=hi(K,we);ae?mi(a,we,ae,()=>re(E,K,ie,Y,we,Se,B,xe==="inline")):re(E,K,ie,Y,we,Se,B,xe==="inline")}finally{le&&Cs(a)}},Z=(E,X,A,K)=>{const te=E.backgroundColor,ke=rn(te),xe=X!=="none",Se=(ke||xe)&&E.backgroundClip!=="text";if(Se&&ke&&(a.beginPath(),a.roundRect(A.x,A.y,A.w,A.h,K()),a.fillStyle=te,a.fill()),Se&&xe){const B={...A};u&&(B.x=Math.max(A.x,u.left-x),B.y=Math.max(A.y,u.top-M),B.w=Math.min(A.x+A.w,u.right-x)-B.x,B.h=Math.min(A.y+A.h,u.bottom-M)-B.y);const Y=E.backgroundAttachment.includes("fixed")?{x:-x,y:-M,w:innerWidth,h:innerHeight}:A;a.save(),a.beginPath(),a.roundRect(A.x,A.y,A.w,A.h,K()),a.clip(),ui(a,E,Y,B,y),a.restore()}if(E.borderWidth!=="0px"){const B=yi.map(I=>({width:parseFloat(E[`border${I}Width`])||0,line:E[`border${I}Style`],color:E[`border${I}Color`]})),[Y,ie,we,le]=B.map(I=>I.width),ae=B.every(I=>I.width===Y&&I.line===B[0].line&&I.color===B[0].color),Ae=[[A.x,A.y],[A.x+A.w,A.y],[A.x+A.w,A.y+A.h],[A.x,A.y+A.h]],ne=[[A.x+le,A.y+Y],[A.x+A.w-ie,A.y+Y],[A.x+A.w-ie,A.y+A.h-we],[A.x+le,A.y+A.h-we]];B.forEach(({width:I,line:Le,color:ye},ve)=>{if(!(!(I>0)||Le==="none"||!rn(ye)||ae&&ve>0)){if(a.save(),a.beginPath(),ae)a.roundRect(A.x+I/2,A.y+I/2,A.w-I,A.h-I,ri(K(),I/2));else{const[_e,je,zt,ho]=[Ae[ve],Ae[(ve+1)%4],ne[(ve+1)%4],ne[ve]];Gr(K())&&(a.roundRect(A.x,A.y,A.w,A.h,K()),a.clip(),a.beginPath());for(const[me,Me]of[tn(_e,ho),tn(je,zt),tn(zt,je),tn(ho,_e)])a.lineTo(me,Me);a.clip(),a.beginPath();const Re=[(_e[0]+ho[0])/2,(_e[1]+ho[1])/2],W=[(je[0]+zt[0])/2,(je[1]+zt[1])/2];a.moveTo(...tn(Re,W)),a.lineTo(...tn(W,Re))}a.lineWidth=I,a.strokeStyle=ye,a.setLineDash(Le==="dashed"?[4,3]:[]),a.stroke(),a.restore()}})}},re=(E,X,A,K,te,ke,xe,Se)=>{var ae;let B;const Y=()=>B??(B=xr(X,K.width,K.height)),ie=/blur\(([\d.]+)px\)/.exec(X.backdropFilter);ie&&di(a,te,Y(),Number(ie[1])),a.globalAlpha=ke;const we=Se?E.getClientRects():void 0;if(we&&we.length>1){const Ae=(X.boxDecorationBreak||X.getPropertyValue("-webkit-box-decoration-break"))==="clone",ne=X.direction==="rtl";let I=0;for(const ye of we)I+=ye.width;let Le=0;for(const ye of we){const ve={x:ye.left-x,y:ye.top-M,w:ye.width,h:ye.height};a.save(),a.beginPath(),a.rect(ve.x,ve.y,ve.w,ve.h),a.clip(),Ae||(ve.x-=ne?I-Le-ye.width:Le,ve.w=I),Le+=ye.width;let _e;Z(X,A,ve,()=>_e??(_e=xr(X,ve.w,ve.h))),a.restore()}}else Z(X,A,te,Y);if(E instanceof SVGSVGElement){li(a,E,X.color,te,y,g);return}if(E instanceof HTMLCanvasElement){(ae=E.settle)==null||ae.call(E),E.width&&E.height&&sn(E)&&a.drawImage(E,te.x,te.y,te.w,te.h);return}if(E instanceof HTMLImageElement){const Ae=E.currentSrc||E.src;if(!Ae)return;const ne=E.complete&&E.naturalWidth&&sn(E,Ae)?E:qr(Ae);Ps(ne,y)&&sn(ne,Ae)&&br(a,ne,ne.naturalWidth,ne.naturalHeight,te,Y(),X);return}if(E instanceof HTMLVideoElement){E.readyState>=2&&E.videoWidth&&sn(E,E.currentSrc)&&br(a,E,E.videoWidth,E.videoHeight,te,Y(),X);return}if(!E.firstChild)return;const le=E!==t&&X.overflow!=="visible"&&E!==document.body&&E!==document.documentElement;le&&(a.save(),a.beginPath(),a.roundRect(te.x,te.y,te.w,te.h,Y()),a.clip()),xe(),le&&Cs(a)};q(t,1);for(let E=0;E<R.length;E++){if(m){const X=O(R[E].element);if(!(X.right>m.left&&X.left<m.right&&X.bottom>m.top&&X.top<m.bottom))continue}q(R[E].element,R[E].opacity,!0)}a.globalAlpha=1}function Vr(a,t,i,f,u){Ds(a,t,{...u,origin:i,region:{left:i.left-f,top:i.top-f,right:i.left+i.width+f,bottom:i.top+i.height+f}})}const kr=84;function Ro(a,t,{omega:i,zeta:f},u){const m=a.x-t;if(f>.9995){const g=a.v+i*m,b=Math.exp(-i*u);a.x=t+(m+g*u)*b,a.v=(a.v-i*g*u)*b}else{const g=i*Math.sqrt(1-f*f),b=(a.v+f*i*m)/g,h=Math.exp(-f*i*u),x=Math.cos(g*u),M=Math.sin(g*u),R=(m*x+b*M)*h;a.x=t+R,a.v=h*g*(b*x-m*M)-f*i*R}const d=Math.max(1,Math.abs(t)),y=Math.abs(a.x-t)<5e-4*d&&Math.abs(a.v)<.005*d;return y&&(a.x=t,a.v=0),!y}const Un={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Te={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},ks={...Un,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ei={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...Un});({...ks});const Wo={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Ho={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1}},ot={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Ma={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Jr(a){return Math.min(Math.max(Ma.reach*a,Ma.reachMin),Math.max(Ma.reachMin,Ma.reachMax))}const Go={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},gs=new WeakSet,Ti=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ar(a,t,i=.55){return t>0?Math.sign(a)*t*(1-1/(Math.abs(a)*i/t+1)):0}const ft=(a,t,i)=>a+(t-a)*i,G=(a,t=0,i=1)=>Math.max(t,Math.min(i,a)),qo=(a,t,i)=>{const f=G((i-a)/(t-a));return f*f*(3-2*f)},on=(a,t,i)=>[ft(a[0],t[0],i),ft(a[1],t[1],i),ft(a[2],t[2],i)],Qr=a=>`rgb(${Math.round(a[0]*255)} ${Math.round(a[1]*255)} ${Math.round(a[2]*255)})`,Si=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function As(a){for(let t=a;t;t=t.parentElement){const i=getComputedStyle(t).backgroundColor;if(Si(i))return i}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const On=120,Lr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ri=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Fi=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Ci=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function ki(){const a=document.createElement("canvas"),t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;const i=(e,o)=>{const s=t.createShader(e);return s?(t.shaderSource(s,o),t.compileShader(s),s):null},f=t.getExtension("KHR_parallel_shader_compile"),u=i(t.VERTEX_SHADER,Ri);if(!u)return null;const m=0;t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(m),t.vertexAttribPointer(m,2,t.FLOAT,!1,0,0);const d=()=>{const e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},y=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},g=e=>{const o=t.createTexture();return t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),y(e),e&&t.generateMipmap(t.TEXTURE_2D),o},b={clear:d(),face:d()},h=(e,o,s,r)=>e.tex&&e.w===o&&e.h===s?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),y(r),t.texStorage2D(t.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(o,s)))+1:1,t.RGBA8,o,s),e.w=o,e.h=s,!0),x=(e,o,s,r,c=s,l=b.clear)=>{const n=o.width,w=o.height;if(h(e,n,w,s)&&(r=null),r&&l.ctx){const T=Math.min(n,Math.max(l.canvas.width,r.w)),U=Math.min(w,Math.max(l.canvas.height,r.h));(l.canvas.width!==T||l.canvas.height!==U)&&(l.canvas.width=T,l.canvas.height=U),r={x:Math.min(r.x,n-T),y:Math.min(r.y,w-U),w:T,h:U};const _=l.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(o,r.x,r.y,r.w,r.h,0,0,r.w,r.h),t.texSubImage2D(t.TEXTURE_2D,0,r.x,w-r.y-r.h,t.RGBA,t.UNSIGNED_BYTE,l.canvas)}else r=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,o);return c&&t.generateMipmap(t.TEXTURE_2D),r??null},M=d(),R=d();if(!M.ctx||!R.ctx)return null;const L=12,k=new Map;let P=0;const O=(e,o)=>{const s=d();return s.canvas.width=e,s.canvas.height=o,s},J=(e,o,s,r,c)=>{const l=`${e}x${o}|${s}x${r}`;let n=k.get(l);if(!n){if(k.size>=L){let w="",T=1/0;for(const[_,V]of k)V.used<T&&([w,T]=[_,V.used]);const U=k.get(w);for(const _ of U?[U.back,U.front]:[])_&&(_.canvas.width=_.canvas.height=0);k.delete(w)}k.set(l,n={back:O(e,o),front:null,used:0,of:c})}return s&&!n.front&&(n.front=O(s,r)),n.used=++P,n},q={most:2},Z=(e,o)=>{var c,l;const s=e.refraction;if(!s||(c=e.blob)!=null&&c.material||G(s.blurMix??1)<1)return 0;const r=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,((l=e.tune)==null?void 0:l.frostEdge)??1))*o;return r>0?G(Math.floor(Math.log2(r*.8)-.5),0,q.most):0},re=(e,o,s)=>{var c,l,n;const r=e.refraction;return r.tab?!0:s||e.face||e.frame||(r.blur??0)>0||e.blob||(((c=e.droplet)==null?void 0:c.r)??0)>0||(l=e.droplets)!=null&&l.length||(r.radial??0)>0||(((n=r.bezel)==null?void 0:n.depth)??0)>0?!1:Math.max(r.blurCenter,r.blurEdge)+Math.log2(Math.max(e.unit*o/2.27,.001))<-.01},E=new Map,X=d();if(!X.ctx)return null;const A=[],K=new Map,te=.5,ke=new Set,xe=.25,Se=2,B=document.createElement("canvas"),Y=B.getContext("2d",{willReadFrequently:!0}),ie=e=>{if(!Y)return null;const o=Math.max(1,Math.round(e.width*xe)),s=Math.max(1,Math.round(e.height*xe));return(B.width<o||B.height<s)&&(B.width=Math.max(B.width,o),B.height=Math.max(B.height,s)),Y.globalCompositeOperation="copy",Y.imageSmoothingQuality="high",Y.drawImage(e,0,0,e.width,e.height,0,0,o,s),Y.getImageData(0,0,o,s).data},we=(e,o)=>{if(e.length!==o.length)return!0;for(let s=0;s<e.length;s++)if(Math.abs(e[s]-o[s])>Se)return!0;return!1};let le;const ae=()=>{if(le!==void 0)return le;le=null;const e=i(t.FRAGMENT_SHADER,Fi),o=t.createProgram(),s=t.createFramebuffer();return!e||!o||!s?null:(t.attachShader(o,u),t.attachShader(o,e),t.bindAttribLocation(o,m,"a"),t.linkProgram(o),le={program:o,at:null,fbo:s,sure:!1})},Ae=()=>{const e=ae();if(!e||e.sure)return!!e;if(t.getProgramParameter(e.program,t.LINK_STATUS)){t.useProgram(e.program),t.uniform1i(t.getUniformLocation(e.program,"uWas"),4),t.uniform1i(t.getUniformLocation(e.program,"uNext"),5),e.at=t.getUniformLocation(e.program,"uMix");const o={tex:null,w:0,h:0};t.activeTexture(t.TEXTURE5),h(o,1,1,!1),t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o.tex,0),e.sure=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;for(const s of[t.TEXTURE4,t.TEXTURE5])t.activeTexture(s),t.bindTexture(t.TEXTURE_2D,je.front);e.sure&&(t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3)),t.deleteTexture(o.tex),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram((nt==null?void 0:nt.program)??null)}return e.sure||(le=null),e.sure},ne=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},I=(e,o)=>{if(!Ae())return ne(e);const s=le;t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),h(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,s.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),t.viewport(0,0,e.w,e.h),t.useProgram(s.program),t.uniform4f(s.at,e.dx,e.dy,o,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram((nt==null?void 0:nt.program)??null),t.generateMipmap(t.TEXTURE_2D)},Le=400,ye=2e3;let ve=!1,_e=!1;const je={back:g(!0),front:g(!1)};for(const e of[t.TEXTURE1,t.TEXTURE2,t.TEXTURE3])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,je.front);const zt=t.createTexture();t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,zt),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,3),t.activeTexture(t.TEXTURE0);const ho=120,Re={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const W={area:15e4,sigma:5,texel:2.5,most:3},me={tex:null,fbo:null,w:0,h:0,broken:!1},Me=(e,o)=>{if(me.broken)return!1;if(me.tex&&me.w>=e&&me.h>=o)return!0;const s=Math.max(me.w,e),r=Math.max(me.h,o);me.tex&&t.deleteTexture(me.tex),me.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,me.tex),y(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,s,r);const c=!me.fbo;return me.fbo??(me.fbo=t.createFramebuffer()),t.bindFramebuffer(t.FRAMEBUFFER,me.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,me.tex,0),c&&(me.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE),t.bindFramebuffer(t.FRAMEBUFFER,null),me.w=s,me.h=r,!me.broken},de={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},ce=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],S=511,ee=de.face|de.tab|de.frame,ue=e=>f?e|(e&ee?de.face:de.lit)|(e&de.frame?de.lit:0)|(e&de.bend?de.pass:0):e&ee?S:S&~ee,Be=de.drops|de.blob|de.near,be=new Map,dt=new Map;let nt=null;const na=e=>{let o=0;for(;e;e&=e-1)o++;return o},Gt=e=>{const o=be.get(e);if(o)return o;const s=i(t.FRAGMENT_SHADER,Ci.replace(`
`,`
${ce.map((l,n)=>e&1<<n?`#define ${l}
`:"").join("")}`)),r=t.createProgram();if(!s||!r)return;t.attachShader(r,u),t.attachShader(r,s),t.bindAttribLocation(r,m,"a"),t.linkProgram(r);const c={parts:e,started:r,shader:s};return be.set(e,c),c},Ue=e=>!f||!!t.getProgramParameter(e,f.COMPLETION_STATUS_KHR),vt=e=>e.ready!==void 0||Ue(e.started),ht=e=>{if(e.ready!==void 0)return e.ready;if(!t.getProgramParameter(e.started,t.LINK_STATUS))return t.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[u,e.shader].map(s=>t.getShaderInfoLog(s)).join(" ")),e.ready=null;dt.clear();const o=e.started;return t.useProgram(o),t.uniform1i(t.getUniformLocation(o,"uBack"),0),t.uniform1i(t.getUniformLocation(o,"uFront"),1),t.uniform1i(t.getUniformLocation(o,"uAround"),2),t.uniform1i(t.getUniformLocation(o,"uFrostPic"),3),t.uniform1i(t.getUniformLocation(o,"uKeptPic"),6),nt=e.ready={program:o,at:new Map,held:new Map,frostPassAt:t.getUniformLocation(o,"uFrostPass"),frostPassHeld:0,keptAt:t.getUniformLocation(o,"uKept"),reads:!1,origin:t.getUniformLocation(o,"uAt"),warm:!1}},It=(e,o)=>{let s,r=1/0;for(const c of be.values()){if((c.parts&e)!==e||(c.parts^e)&de.face||!o(c))continue;const l=16*na(c.parts&~e&Be)+na(c.parts&~e);l<r&&([s,r]=[c,l])}return s},Xt=e=>{var o;return e.sync&&t.getSyncParameter(e.sync,t.SYNC_STATUS)===t.SIGNALED&&(t.deleteSync(e.sync),e.sync=null,dt.clear()),e.ready===null||!!((o=e.ready)!=null&&o.warm)&&!e.sync},Ct=e=>{const o=dt.get(e);if(o)return o;let s=It(e,c=>!!c.ready&&Xt(c))??It(e,c=>!!c.ready);for(;!(s!=null&&s.ready)&&(s=It(e,c=>c.ready===void 0&&Ue(c.started))??It(e,c=>c.ready===void 0)??(be.has(e)?void 0:Gt(e)),!!s);)ht(s);const r=(s==null?void 0:s.ready)??(e&ee?Ct(ue(e&~ee)):null);return r&&(dt.set(e,r),f&&xo(e)),r},Yo=e=>{nt!==e&&(nt=e,t.useProgram(e.program))},jo=(e,o)=>{var l,n;const s=e.refraction,r=s&&!((l=e.blob)!=null&&l.material)?Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,((n=e.tune)==null?void 0:n.frostEdge)??1))*o:0,c=r>=W.sigma&&4*e.hx*e.hy*o*o>=W.area?Math.min(W.most,Math.floor(r/W.texel)):0;return c>=2?c:0},C=(e,o,s)=>{var w,T,U,_,V,N,p;const r=e.refraction;let c=0;e.face&&(c|=de.face),r!=null&&r.tab&&(c|=de.tab),e.frame&&(c|=de.frame);const l=((w=e.face)==null?void 0:w.bezel)??0,n=l>0&&(((T=e.face)==null?void 0:T.share)??1)>=1;return!(n&&((U=e.face)==null?void 0:U.kitLight)===void 0)&&!(l>0&&(((_=r==null?void 0:r.tab)==null?void 0:_.lift)??0)>0)&&(c|=de.lit),!n&&(((r==null?void 0:r.radial)??0)>0||(((V=r==null?void 0:r.bezel)==null?void 0:V.depth)??0)>0)&&(c|=de.bend),s&&(c|=de.pass),((((N=e.droplet)==null?void 0:N.r)??0)>0||(p=e.droplets)!=null&&p.length)&&(c|=de.drops),e.blob&&(c|=de.blob),o&&(c|=de.near),ue(c)},sa=[S,S&~ee],Zt=new Set;let mo=!1;const po=[],bt={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3};let ze=0,ra=!1;const In=e=>!!It(e,o=>o.ready!==null&&!(o.parts&~e&Be)),Ta=e=>{const o=ht(e);if(o){Yo(o);for(const s of[t.TEXTURE2,t.TEXTURE1,t.TEXTURE0])t.activeTexture(s),t.bindTexture(t.TEXTURE_2D,je.front);t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),o.warm=!0,dt.clear()}};let Io=0,Ko=0;const Xa=e=>{const{pointerType:o,buttons:s}=e;e.type==="pointermove"&&o==="mouse"&&!s?Ko=performance.now():Io=performance.now()},Sa=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],ia=e=>{for(const o of Sa)e?window.addEventListener(o,Xa,{passive:!0,capture:!0}):window.removeEventListener(o,Xa,{capture:!0})},go=e=>sa.includes(e.parts);let la=0;const ca=()=>{const e=[...be.values()].filter(o=>{var s;return o.sync||o.ready!==null&&!((s=o.ready)!=null&&s.warm)&&(la<bt.tries||!go(o))});return e.find(o=>o.sync)??e.find(o=>!go(o)&&vt(o))??e.find(o=>!go(o))??e[0]},cn=()=>f?sa.filter(e=>!be.has(e)):[],qt=()=>[...Fe.keys()].some(e=>e.visible);let Xo=!1;const Xn=()=>{var e;return!!((e=document.getAnimations)!=null&&e.call(document).some(o=>o.playState==="running"&&o.playbackRate!==0))};let un,Ra=0,Fa=0,fn=!1;const Fo=()=>{if(Ve||qt())return;if(ze){if(!ra||!po.length)return;clearTimeout(ze)}ze=0;const e=ca();if(e!==un&&([un,Ra]=[e,performance.now()]),fn!==!!e&&ia(fn=!!e),!e&&!po.length&&!cn().length)return;const o=()=>{if(ze=0,Ve)return ia(!1);if(qt())return;if(document.hidden)return document.addEventListener("visibilitychange",Fo,{once:!0});le&&!le.sure&&Ue(le.program)&&Ae();const r=cn();if(po.length){for(const c of po.splice(0))In(c)||Gt(c);t.flush()}else if(r.length&&[...be.values()].every(vt))r.forEach(Gt),t.flush();else{const c=performance.now(),l=ca();if(l!=null&&l.sync)Xt(l);else if(l&&vt(l)){Fa||(Fa=c);const n=c-(go(l)?Math.max(Io,Ko):Io)>bt.calm;n&&c-Ra>bt.calm&&!at&&!Xn()?Ta(l):go(l)?la+=n?1:0:(n&&c-Ra>bt.most||!hn()&&c-Fa<bt.load&&!at&&c-Io>bt.wait)&&Ta(l)}}Fo()};ra=!po.length&&!!e&&go(e)&&!e.sync&&vt(e);const s=bt.calm+Math.max(Io,Ko,Ra)-performance.now();ze=window.setTimeout(()=>{ra=!1,typeof requestIdleCallback=="function"?requestIdleCallback(o,{timeout:1e3}):o()},ra?s>0?s+bt.wait:bt.last:bt.wait)},xo=e=>{!po.includes(e)&&!In(e)&&po.push(e),Fo()},Co=e=>ue(e.reduce((o,s)=>o|de[s],0)),ko=(e=["face","tab","lit"],o=!1)=>{const s=Co(e);if(o)return xo(s);Zt.add(s),!mo&&(mo=!0,queueMicrotask(()=>{mo=!1;const r=[...Zt];if(Zt.clear(),!Ve){for(const c of[de.face,0]){const l=r.filter(w=>(w&de.face)===c),n=l.reduce((w,T)=>w|T,0);l.length&&!It(n,w=>w.ready!==null)&&Gt(n)}ae(),t.flush(),f&&r.forEach(xo),Fo()}}))},dn={most:2e4,after:5e3},Fe=new Map,ua=new Map;let Ca=!1,Vo=!1;const _a=e=>{e.type==="pointerdown"&&(Ca=!0);const o=e.target;if(o instanceof Node&&[...Fe.keys()].some(s=>{var r;return(r=ge(s))==null?void 0:r.contains(o)})&&(Vo=!0,Ce()),Ca&&!Fe.size)for(const s of["pointerdown","keydown"])window.removeEventListener(s,_a,{capture:!0})};for(const e of["pointerdown","keydown"])window.addEventListener(e,_a,{passive:!0,capture:!0});const hn=()=>{var e;return Ca||((e=navigator.userActivation)==null?void 0:e.hasBeenActive)!==!1},mn=e=>{var s;if(!f||hn()||(s=e.parts)!=null&&s.includes("frame"))return!1;const o=performance.getEntriesByType("navigation")[0];return!(o!=null&&o.loadEventEnd)||performance.now()-o.loadEventEnd<dn.after},ka=e=>It(e,o=>!!o.ready&&Xt(o))??It(e,o=>o.ready!==null),$a=e=>{var o;return((o=Fe.get(e))==null?void 0:o.need)??Co(e.parts)},pe=e=>{const o=ka(e);return!!o&&!Xt(o)},pn=()=>[...Fe.keys()].some(e=>e.visible&&pe($a(e))),eo=(e,o)=>{const s=Fe.get(e);return!s||!e.visible?!1:(s.since||(s.since=o||1),!Vo&&(pe($a(e))||pn())&&o-s.since<dn.most?!0:(Fe.delete(e),ua.set(e,s),qt()||Fo(),!1))},rs=(e,o)=>{const s=ua.get(e);return!s||(ua.delete(e),Vo||performance.now()-s.since>=dn.most)||(!ka(o)&&Gt(o)&&t.flush(),!pe(o)&&!pn())?!1:(s.need=o,Fe.set(e,s),e.dirty=!0,Ce(),!0)},_n=({at:e,program:o},s)=>(e.has(s)||e.set(s,t.getUniformLocation(o,s)),e.get(s)??null),wt=[],vo=[],fa=[],F=(e,o,s,r,c)=>{vo.push(e),fa.push(s===void 0?1:r===void 0?2:c===void 0?3:4),wt.push(o,s??0,r??0,c??0)},$n=e=>{const{held:o}=e;for(let s=0;s<vo.length;s++){const r=s*4,c=wt[r],l=wt[r+1],n=wt[r+2],w=wt[r+3];let T=o.get(vo[s]);if(T&&T[0]===c&&T[1]===l&&T[2]===n&&T[3]===w)continue;T?[T[0],T[1],T[2],T[3]]=[c,l,n,w]:o.set(vo[s],T=[c,l,n,w]);const U=_n(e,vo[s]);U&&(fa[s]===1?t.uniform1f(U,c):fa[s]===2?t.uniform2f(U,c,l):fa[s]===3?t.uniform3f(U,c,l,n):t.uniform4f(U,c,l,n,w))}},Aa=new WeakMap,St=new Set,Yt={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},_t=[],mt={x:0,y:0,row:0},H=[];let De=0,se=0,Pe=null,Rt=!1,Ke=!1;const yt=e=>void(e.canvas.shows={}),Mt=()=>{for(const{v:e,x:o,y:s,w:r,h:c,only:l}of _t){delete e.canvas.settle,yt(e),e.ctx.clearRect(0,0,r,c);for(const n of l)e.ctx.drawImage(a,o+n.x,a.height-s-c+n.y,n.w,n.h,n.x,n.y,n.w,n.h)}_t.length=0,mt.x=mt.y=mt.row=0},bo=(e,o)=>{Rt||(Rt=e>a.width||o>a.height),a.width!==e&&(a.width=e),a.height!==o&&(a.height=o)},jt=(e,o=Yt.step)=>Math.ceil(e/o)*o,_o=(e,o)=>bo(Math.max(a.width,jt(e)),Math.max(a.height,jt(o))),wo=(e,o=1,s=a.width,r=Yt.step)=>{let c=0,l=s;for(let U=0;U<e.length;U+=2)c+=e[U]*e[U+1]*o,l=Math.max(l,e[U]);l=jt(Math.max(l,Math.min(Yt.side,Math.sqrt(c))),r);let n=0,w=0,T=0;for(let U=0;U<e.length*o;U+=2){const _=U%e.length;n+e[_]>l&&(w+=T,n=T=0),n+=e[_],T=Math.max(T,e[_+1])}return{w:l,h:Math.min(w+T,Yt.side,Math.floor(Yt.most/l/r)*r)}},yo=()=>{const e=[...St].filter(r=>{var c;return r.visible&&((c=Aa.get(r))==null?void 0:c.clear)===!1}).map(({canvas:r})=>({w:r.width,h:r.height,b:r.getBoundingClientRect()}));let o=[],s=0;for(;e.length;){const r=e.splice(-1);let c=0;for(const{w:l,h:n,b:w}of r){c+=l*n;for(let T=e.length;T--;){const U=e[T].b;U.left<w.right&&U.right>w.left&&U.top<w.bottom&&U.bottom>w.top&&r.push(...e.splice(T,1))}}c<=s||(s=c,o=r.flatMap(({w:l,h:n})=>[l+l%2,n+n%2]))}return o},Wa=(e,o)=>{const s=e+e%2,r=o+o%2;if(H.push(s,r),mt.x+s>a.width&&(mt.y+=mt.row,mt.x=mt.row=0),s>a.width||mt.y+r>a.height){if(_t.length&&(Mt(),++De>1&&!ve)){const{w:l,h:n}=wo(H,2);_o(l,n)}mt.x=mt.y=mt.row=0,_o(s,r)}_t.length||t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR]);const c={x:mt.x,y:mt.y};return mt.x+=s,mt.row=Math.max(mt.row,r),c},Mo=e=>{Mt(),De&&e&&(Pe=wo(H)),Rt&&!e&&(Ke=!0),Rt=!1,se=De?se+1:0,Pe&&se>=Yt.patience&&(_o(Pe.w,Pe.h),Pe=null),De=H.length=0};let da=0;const no=()=>{var r;if(da=0,Ve||at)return;let e=2,o=2;const s=new Set;for(const{canvas:c}of St)e=Math.max(e,c.width),o=Math.max(o,c.height),s.add(`${c.width}x${c.height}`);if(Ke&&St.size){const c=wo(yo(),1,e,Yt.fit),l=jt(Math.max(o,c.h),Yt.fit);(!(c.w<=a.width&&l<=a.height)||c.w*l<a.width*a.height*(1-Yt.spare))&&bo(c.w,l)}else Pe&&_o(Pe.w,Pe.h);Pe=null,Ke=Rt=!1,(!St.size||a.width*a.height>Yt.most&&jt(e)*jt(o)<=Yt.most)&&bo(jt(e),jt(o));for(const[c,l]of k)if(!s.has(l.of)){for(const n of[l.back,l.front])n&&(n.canvas.width=n.canvas.height=0);k.delete(c)}for(const[c,l]of E)(r=Aa.get(c))!=null&&r.clear&&(t.deleteTexture(l.back.tex),t.deleteTexture(l.front.tex),E.delete(c));for(const c of gt.keys())$e(c);for(const c of K.values())if(!c.since)for(const l of[c.was,c.next])t.deleteTexture(l.tex),l.tex=null,l.w=l.h=0;if(!St.size){for(const c of[b.clear,b.face,X])c.canvas.width=c.canvas.height=1;B.width=B.height=1,me.tex&&t.deleteTexture(me.tex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,je.front),me.tex=null,me.w=me.h=0}},to=()=>{da||(da=window.setTimeout(no,Yt.rest))},Jo=window.matchMedia("(prefers-reduced-motion: reduce)");let Ve=!1;const fe=document.createElement("canvas");fe.width=fe.height=1;const ha=fe.getContext("2d",{willReadFrequently:!0}),Wn=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ha=new Map,gn=e=>{if(!ha)return[1,1,1,1];const o=Wn.test(e)&&!/currentcolor/i.test(e),s=o?Ha.get(e):void 0;if(s)return[s[0],s[1],s[2],s[3]];const r=document.createElement("span");r.style.color=e,document.body.appendChild(r);const c=getComputedStyle(r).color;r.remove(),ha.clearRect(0,0,1,1),ha.fillStyle=c,ha.fillRect(0,0,1,1);const[l,n,w,T]=ha.getImageData(0,0,1,1).data;return o&&(Ha.size>400&&Ha.clear(),Ha.set(e,[l/255,n/255,w/255,T/255])),[l/255,n/255,w/255,T/255]},Oe={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},Xe={x:0,y:0,over:null,id:-1},$t=new Map;let La=!1;const ge=e=>e.canvas.parentElement,Ga=e=>!!e.blob&&Math.abs(Xe.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(Xe.y-(e.sy+e.blob.y))<=e.blob.hy,xn=(e,o)=>{if((Math.abs(Xe.x-o.sx)>o.hx||Math.abs(Xe.y-o.sy)>o.hy)&&!Ga(o))return!1;if(o.free)return!0;const s=ge(e);return!!s&&Xe.over instanceof Node&&s.contains(Xe.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Hn=e=>{const o=ge(e);for(const[s,r]of $t){const c=ge(s);if(s!==e&&!r.free&&s.visible&&o&&c&&c!==o&&o.contains(c)&&xn(s,r))return!1}return!0},Gn=e=>{var s,r;const o=$t.get(e);return!o||e.follows||o.free||o.lent||o.press||o.key||Oe.mix>0||(s=K.get(e))!=null&&s.due?!1:!(Xe.over instanceof Node&&((r=ge(e))!=null&&r.contains(Xe.over)))},qn=(e,o,s)=>{const r=$t.get(e);if(!r)return!1;const c=r.press||r.key,l=c?Wo.press:0;if(s){const n=r.glow.x!==l;return r.glow.x=l,r.glow.v=0,n}return Ro(r.glow,l,c?{omega:2*Math.PI/Math.max(Wo.rise,.01),zeta:G(1-Wo.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Wo.fade,.01),zeta:1},o)},st=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",oo=new Map,so=(e,o=!1)=>{if(o)return{...so(e),...Ei};if(e<=0)return Un;if(e>=1)return ks;const s={...Un};for(const r of Object.keys(s))s[r]=ft(Un[r],ks[r],e);return s},Et=(e,o,s,r,c,l=!1,n=!1)=>{const w=ge(e);if(!w)return null;let T=oo.get(e);T||oo.set(e,T={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const U=w.getBoundingClientRect();T.glow.x<.08&&(T.spread.x=T.spread.v=0),T.x=o===void 0?0:G(o-(U.left+U.width/2),-U.width/2,U.width/2),T.y=s===void 0?0:G(s-(U.top+U.height/2),-U.height/2,U.height/2),T.choice=!!r,T.halo=l,T.brief=n,T.height=(r??c??w).offsetHeight,T.small=r?0:1-qo(2,2.4,(c??w).offsetWidth/Math.max(T.height,1));const _=so(T.small,T.brief),V=e.button===!0?1:e.flash??1;return T.level=Math.min(Math.max(T.glow.x,0)+(r?_.select:V),_.stack*V),T.hold=_.hold,Ce(),T},is=(e,o,s)=>{const r=oo.get(e);if(!r)return!1;if(s){const U=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,U}const c=r.by!==-1||r.key||r.hold>0,l=r.hold>0;r.hold=Math.max(0,r.hold-o);const n=so(r.small,r.brief),w=Ro(r.glow,c?r.level:0,{omega:c?n.riseSpeed:n.fadeSpeed,zeta:1},o),T=Ro(r.spread,c||r.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},o);return l||w||T&&r.glow.x>.004},qa=e=>{const o=oo.get(e);if(!o||o.glow.x<=.004)return;const s=so(o.small,o.brief),r=Math.max(.5,e.grow??1),c=G(o.spread.x),l=o.choice?s.selectReach+s.selectSpread*c:s.reach+s.spread*c;return{x:o.x/r,y:o.y/r,r:o.height*l,amount:Math.max(0,o.glow.x)*s.amount,blob:1,halo:o.halo?{around:"body",amount:s.halo}:void 0}},ro=new Map,Ya=e=>{let o=ro.get(e);return o||ro.set(e,o={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),o},ma=(e,o)=>{const s=e.getBoundingClientRect();return{x:s.left+s.width/2-o.x.x,y:s.top+s.height/2-o.y.x}},pa=(e,o)=>{o.by=null,e.held=!1},Yn=(e,o,s)=>{const r=ro.get(e);if(!r&&e.grow===void 0)return!1;const c=ge(e);if(!c)return!1;const l=r??Ya(e);l.by&&e.pull!==!0&&pa(e,l);let n=1,w=1,T=!1;if(s)l.x.x=l.x.v=l.y.x=l.y.v=l.driftX=l.driftY=0;else if(l.by||l.x.x!==0||l.y.x!==0||l.x.v!==0||l.y.v!==0||l.driftX!==0||l.driftY!==0){const qe=Math.max(c.offsetWidth,1),Ze=Math.max(c.offsetHeight,1),et=Math.max(qe,Ze),Je=et<=ot.smallUntil;let Nt=0,Dt=0;const He=l.by;if(He){const D=ma(c,l),$o=Je?He.nowX-He.x-(D.x-He.cx):He.nowX-G(He.nowX,D.x-qe/2,D.x+qe/2),Qa=Je?He.nowY-He.y-(D.y-He.cy):He.nowY-G(He.nowY,D.y-Ze/2,D.y+Ze/2),va=Je?ot.smallReach+ot.smallReachPerPx*et:Math.min(ot.reachMax,ot.reach+ot.reachPerPx*et);Nt=Ar($o,va,ot.resistance),Dt=Ar(Qa,va,ot.resistance),o>0&&(l.driftX+=((D.x-He.lastX)/o-l.driftX)*Math.min(1,o*ot.driftIn),l.driftY+=((D.y-He.lastY)/o-l.driftY)*Math.min(1,o*ot.driftIn)),He.lastX=D.x,He.lastY=D.y}else l.driftX=Math.abs(l.driftX)<1?0:l.driftX*Math.exp(-o*ot.driftOut),l.driftY=Math.abs(l.driftY)<1?0:l.driftY*Math.exp(-o*ot.driftOut);const lt=He?{omega:2*Math.PI/(ot.follow+ot.followPerPx*He.size),zeta:1}:{omega:2*Math.PI/ot.release,zeta:1-ot.releaseBounce},tt=Ro(l.x,Nt,lt,o),To=Ro(l.y,Dt,lt,o),Ot=Je?ot.smallStretchMax:ot.stretchMax,Ja=(D,$o,Qa)=>Math.min(Ot,ot.stretch*Math.abs(D.x)/$o+ot.stretchPerSpeed*Math.abs(D.v)+ot.stretchPerDrift*Math.abs(Qa)),Na=Ja(l.x,qe,l.driftX),Qt=Ja(l.y,Ze,l.driftY);n=(1+Na)/Math.sqrt(1+Qt),w=(1+Qt)/Math.sqrt(1+Na),T=!!He||tt||To||l.driftX!==0||l.driftY!==0}const U=Math.abs(l.x.x)>.01||Math.abs(l.y.x)>.01,_=`${l.x.x.toFixed(3)}px`,V=`${l.y.x.toFixed(3)}px`,N=U?l.own?`calc(${l.own[0]} + ${_}) calc(${l.own[1]??"0px"} + ${V})`:`${_} ${V}`:"",p=e.grow??1,j=Math.abs(n-1)<1e-4&&Math.abs(w-1)<1e-4,$=j?p===1?"":p.toFixed(4):`${(p*n).toFixed(5)} ${(p*w).toFixed(5)}`;(N!==l.moved||$!==l.scaled)&&(T=!0),N!==l.moved&&(c.style.translate=l.moved=N),$!==l.scaled&&(c.style.scale=l.scaled=$);const Q=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return Q.x=U?l.x.x:0,Q.y=U?l.y.x:0,Q.sx=j?1:n,Q.sy=j?1:w,T},Ba=e=>{var n;const o=Oe.x-e.screenX,s=Oe.y-e.screenY,r=Math.hypot(o,s),c=e.cursorLight||(n=e.face)!=null&&n.follow?Oe.mix:0;return{aim:c>0&&r>.5?Math.round(Math.atan2(s,o)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:c}},vn=(e,o)=>{const s=o.pointerLight!==!1?G(e.glow.x):0;if(s<=0)return null;const r=.2126*o.surface[0]+.7152*o.surface[1]+.0722*o.surface[2],c=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(o.hx,o.hy),l=G(Wo.size*2*c,Wo.sizeMin,Math.max(Wo.sizeMin,Wo.sizeMax));return[e.x,e.y,l,s*G(ft(Wo.strengthDark,Wo.strength,qo(.25,.6,r)))]},ja=4,z=Array.from({length:ja},(e,o)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${o}]`)),ls=Array.from({length:ja},(e,o)=>`uNearPair[${o}]`),Ao=z[0].length*4+2,Ka=e=>{var o,s;return e.refraction?e.strength*Math.max(0,((o=e.tune)==null?void 0:o.mirror)??1)*G((1-(((s=e.face)==null?void 0:s.kitLight)??e.refraction.frost))/.4):0},cs=e=>{const o=e.reflection?G(e.reflection.height*Te.reach,Te.reachMin,Math.max(Te.reachMin,Te.reachMax)):0;return{deep:Math.max(.01,Te.depth)*Math.max(1,Math.min(e.hx,e.hy,o||1/0)),reach:Ka(e)>0&&e.reflection?o:0,soft:Math.max(0,Te.soft)*o}},bn=28,wn=new Set,Eo=new Map;let yn=new Set,Va=!1;const jn=(e,o)=>{const s=ge(e);if(!s||!o||o.width<2||o.height<2)return null;const r=o.scale&&o.scale>0?o.scale:1,c=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)),l=o.refraction?(o.band??0)*o.unit:0;return{v:e,m:o,host:s,g:r,sx:o.screenX,sy:o.screenY,x:o.screenX+o.bodyX*r,y:o.screenY,hx:Math.max(o.hx,.5*o.unit)*r,hy:Math.max(o.hy,.5*o.unit)*r,r:c*r,fr:Math.min(Math.max(c,l),Math.max(0,Math.min(o.hx,o.hy)-.5))*r,rest:On*o.unit*r,du:o.unit*r}},Mn=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,En=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,Kn=(e,o,s,r,c)=>{const l=1/e.du,n=o.m,w=n.refraction,T=n.border?Math.max(0,n.borderWidth??1):0,U=n.border??n.color;c.push((o.x-e.sx)*l,(o.y-e.sy)*l,o.hx*l,o.hy*l),c.push(o.r*l,o.fr*l,Math.max(s*l,.001),Math.max(n.bevel,2)*o.du*l),c.push(n.color[0],n.color[1],n.color[2],w?G(w.frost):0),c.push(U[0],U[1],U[2],T>0?G(n.borderAlpha??1):0),c.push(((w==null?void 0:w.refract)??0)*o.du*l,w?1:0,T*o.g*l,Ba(n).aim),c.push(n.shadow*n.strength,n.shadowSoftness*o.du*l,n.shadowOffset*o.du*l,o.du*l);const _=cs(n),V=Ka(e.m);c.push(_.deep*o.g*l,_.reach*o.g*l,_.soft*o.g*l,V>0?Ka(n)/V:0);const N=n.glow??qa(o.v);N?c.push((o.sx+N.x*o.g-e.sx)*l,(o.sy+N.y*o.g-e.sy)*l,N.r*o.g*l,Math.max(0,N.amount)):c.push(0,0,1,0);const p=$t.get(o.v),j=p?vn(p,n):null;j?c.push((o.sx+j[0]*o.g-e.sx)*l,(o.sy+j[1]*o.g-e.sy)*l,j[2]*o.g*l,j[3]):c.push(0,0,1,0);const[$,Q]=[En(e.host),En(o.host)];c.push(($!==Q?Q>$:e.host.compareDocumentPosition(o.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,r)},Vn=e=>{const o=[],s=new Set;for(const n of St){if(n.button!==!0||!n.visible)continue;s.add(n);let w=e.get(n);w===void 0&&e.set(n,w=n.lens(!1));const T=jn(n,w);T&&o.push(T)}yn=s;const r=new Set,c=new Set,l=new Set;for(const n of o){const w=[];for(const p of o){if(p===n)continue;const j=Jr(Math.min(n.rest,p.rest));if(j<=0)continue;const $=Math.max(Math.abs(p.x-n.x)-n.hx-p.hx,Math.abs(p.y-n.y)-n.hy-p.hy);if($>=Math.max(j,bn)||Mn(n)!==Mn(p)||n.host.contains(p.host)||p.host.contains(n.host))continue;if($<bn){const qe=C(n.m,!0,!1);wn.has(qe)||(wn.add(qe),xo(qe))}const Q=j*(1-qo(.5,1,$/j));Q>.05&&w.push({b:p,gap:$,k:Q,join:(1-qo(j/4,j/2,$))*G(Ma.light)})}w.sort((p,j)=>p.gap-j.gap);const T=w.length?Fe.get(n.v):void 0;T&&(T.need=C(n.m,!0,jo(n.m,Math.min(window.devicePixelRatio||1,2))>0),!ka(T.need)&&Gt(T.need)&&t.flush());const U=[],_=[];for(const{b:p,k:j,join:$}of w.slice(0,ja))Kn(n,p,j,$,U),_.push(p.host);const V=Eo.get(n.v);(((V==null?void 0:V.length)??0)!==U.length||U.some((p,j)=>p!==V[j]))&&r.add(n.v),U.length?(Eo.set(n.v,U),l.add(n.v)):Eo.delete(n.v);const N=n.v.near??[];(N.length!==_.length||_.some(p=>!N.includes(p)))&&(n.v.near=_.length?_:void 0,c.add(n.v))}for(const n of[...Eo.keys()])l.has(n)||(Eo.delete(n),r.add(n));return{changed:r,regrouped:c}},Ne={grain:32,most:.85},io=(e,o,s,r,c,l)=>{var Je,Nt;const n=o.refraction;if(!(n!=null&&n.part)||l||n.tab||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||o.blob||o.droplet&&o.droplet.r>0||(Je=o.droplets)!=null&&Je.length||e.button===!0&&Ma.on&&((Nt=Eo.get(e))!=null&&Nt.length))return null;const w=o.unit,T=n.magnify>=0?1:1/(1+n.magnify),U=Math.max(o.hx,w/2)+2,_=Math.max(o.hy,w/2)+2;let V=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*w;const N=Math.log2(Math.max(w*s/2.27,.001));let p=Math.max(n.blurCenter,n.blurEdge)+N;if(o.face){const Dt=Math.max(0,o.face.frost??0);V=Math.max(V,Math.max(16,Math.min(U,_)/2)+2.5*Dt),p=Math.max(p,Math.log2(Math.max(Dt*.8*s,1))-.5,Math.max(N,0)+1.4)}const j=2**(Math.ceil(Math.max(p,0))+2)+4,$=(Dt,He,lt)=>{const tt=Math.max(0,Math.floor(G(Dt*s,0,lt)-j)),To=Math.min(lt,Math.ceil(G(He*s,0,lt)+j)),Ot=Math.min(lt,Math.ceil((To-tt)/Ne.grain)*Ne.grain);return[Math.max(0,Math.min(tt,lt-Ot)),Ot]},[Q,qe]=$(o.cx+Math.min(0,T*(o.bodyX-U))-V,o.cx+Math.max(0,T*(o.bodyX+U))+V,r),[Ze,et]=$(o.cy-T*_-V,o.cy+T*_+V,c);return qe*et<Ne.most*r*c?{x:Q,y:Ze,w:qe,h:et}:null},pt=(e,o)=>!e||!!o&&e.x<=o.x&&e.y<=o.y&&e.x+e.w>=o.x+o.w&&e.y+e.h>=o.y+o.h,kt={pad:3,most:.85},lo=(e,o,s,r,c,l)=>{var et;if(c||l||e.blob||e.droplet&&e.droplet.r>0||(et=e.droplets)!=null&&et.length)return null;const n=e.unit,w=Math.max(e.hx/n,.5),T=Math.max(e.hy/n,.5);let U=w,_=T,V=T;if(e.face){const Je=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/n;U=w+Je,_=T+Je,V=T+Je}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){const Je=e.shadowSoftness,Nt=e.shadowOffset;if(!(Je>0)||!Number.isFinite(Nt))return null;U=Math.max(U,w+1.5*Je),_=Math.max(_,T+Math.max(0,Je-Nt,1.5*Je-1.6*Nt)),V=Math.max(V,T+Math.max(0,Je+Nt,1.5*Je+1.6*Nt))}const N=n*o,p=(e.cx+e.bodyX)/n,j=e.cy/n,$=Math.max(0,Math.floor((p-U)*N)-kt.pad),Q=Math.min(s,Math.ceil((p+U)*N)+kt.pad),qe=Math.max(0,Math.floor((j-_)*N)-kt.pad),Ze=Math.min(r,Math.ceil((j+V)*N)+kt.pad);return Q>$&&Ze>qe&&(Q-$)*(Ze-qe)<kt.most*s*r?{x:$,y:qe,w:Q-$,h:Ze-qe}:null},Lo=(e,o,s)=>{const r=(c,l,n)=>G(Math.round(c*s),l,l+n);return e.map(c=>{const l=r(c.x,o.x,o.w),n=r(c.y,o.y,o.h);return{x:l,y:n,w:r(c.x+c.w,o.x,o.w)-l,h:r(c.y+c.h,o.y,o.h)-n}}).filter(c=>c.w>0&&c.h>0)},Kt={after:3,most:25e5},gt=new Map,At=t.createFramebuffer(),oe=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...z.flatMap(e=>e.filter(o=>/Glow|Light/.test(o)))]),Bo=new Set([...z.flatMap(e=>e.filter(o=>/Look/.test(o)))]),Lt=e=>{if(e.length!==wt.length)return!1;for(let o=0;o<vo.length;o++){const s=o*4;if(!(e[s]===wt[s]&&e[s+1]===wt[s+1]&&e[s+2]===wt[s+2]&&(e[s+3]===wt[s+3]||Bo.has(vo[o])))&&!oe.has(vo[o]))return!1}return!0},$e=e=>{const o=gt.get(e);o&&(t.bindFramebuffer(t.FRAMEBUFFER,At),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,null,0,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,zt),t.deleteTexture(o.tex),gt.delete(e))},Wt=(e,o,s,r,c,l)=>{var Q,qe;const n=l>0||!!o.blob||(((Q=o.droplet)==null?void 0:Q.r)??0)>0||!!((qe=o.droplets)!=null&&qe.length),w=Math.max(o.hx,o.unit/2),T=Math.max(o.hy,o.unit/2),U=Ze=>Math.max(0,2*Math.floor(Ze/2)-2),_=n?0:U((o.cx+o.bodyX-w)*s),V=n?0:U(c-(o.cy+T)*s),N=(n?r:Math.min(r,Math.ceil((o.cx+o.bodyX+w)*s)+2))-_,p=(n?c:Math.min(c,Math.ceil(c-(o.cy-T)*s)+2))-V;if(!(N>0&&p>0))return;let j=gt.get(e);if(j&&(j.w!==N||j.h!==p))$e(e);else if(j)return j.x=_,j.y=V,j;let $=N*p;for(const Ze of gt.values())$+=Ze.w*Ze.h;if(!($>Kt.most))return j={tex:t.createTexture(),x:_,y:V,w:N,h:p,colours:0},t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,j.tex),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,N,p,3),gt.set(e,j),j},Bt=(e,o,s,r,c=!1,l=!1)=>{var Ks,Vs,Js,Qs,Zs,er,tr,or,ar,nr,sr,rr,ir,lr,cr,ur,fr,dr,hr,mr,pr,gr;if(Ve)return;e.canvas.settle&&Mt();const n=r!==void 0?r:e.lens(o);let w=Aa.get(e);if(w||Aa.set(e,w={sent:[],box:"",still:0}),!n||n.width<2||n.height<2){w.clear||(yt(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),w.clear=!0,w.sent.length=0;return}if(!e.parts&&!Vo&&qt())return Vo=e.dirty=!0,Ce();const T=Math.min(window.devicePixelRatio||1,2);if(ua.has(e)&&rs(e,C(n,e.button===!0&&!!((Ks=Eo.get(e))!=null&&Ks.length),jo(n,T)>0)))return;const U=`${n.left}|${n.top}|${n.width}|${n.height}`;if(U!==w.box){w.box=U;const v=e.canvas.style;v.left=`${n.left}px`,v.top=`${n.top}px`,v.width=`${n.width}px`,v.height=`${n.height}px`}const _=Math.max(2,Math.round(n.width*T)),V=Math.max(2,Math.round(n.height*T));(e.canvas.width!==_||e.canvas.height!==V)&&(yt(e),e.canvas.width=_,e.canvas.height=V,w.sent.length=0);const N=n.unit,p=n.refraction;let j=!0,$,Q,qe=!1;const Ze=!!p&&p.front!==!1&&p.paint.length>1,et=Z(n,T),Je=p!=null&&p.part?io(e,n,T,_,V,et):null;if(p){$=E.get(e),$||E.set(e,$={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});const v=performance.now(),Ie=$.w===_&&$.h===V&&$.skip===et,Ft=pt($.held,Je);Oe.active&&Math.abs(Oe.x-n.screenX)<=n.width/2+Re.reach&&Math.abs(Oe.y-n.screenY)<=n.height/2+Re.reach&&($.near=v);const ao=l&&v-$.near>Re.after;if(j=!s&&Ie&&Ft&&(c||ao||v-$.at<ho),!j){const Do=et?Math.max(2,Math.ceil(_/2**et)):_,Oo=et?Math.max(2,Math.ceil(V/2**et)):V,ct=J(Do,Oo,Ze?_:0,Ze?V:0,`${_}x${V}`);ct.back.ctx.setTransform(1,0,0,1,0,0),ct.back.ctx.clearRect(0,0,Do,Oo),et?ct.back.ctx.setTransform(Do/n.width,0,0,Oo/n.height,0,0):ct.back.ctx.setTransform(T,0,0,T,0,0),Ze&&ct.front&&(ct.front.ctx.setTransform(1,0,0,1,0,0),ct.front.ctx.clearRect(0,0,_,V),ct.front.ctx.setTransform(T,0,0,T,0,0));const kn=Ie&&Ft&&(!Ze||!!$.front.tex&&$.front.w===_&&$.front.h===V),za=p.paint(ct.back.ctx,(ct.front??R).ctx,kn);j=(za===!1||za==="same")&&Ie&&Ft,za==="same"&&($.at=v),j||(Q=ct,qe=Ze&&!(kn&&za==="back"),$.w=_,$.h=V,$.skip=et,$.at=v)}}wt.length=vo.length=fa.length=0;const Nt=p?G((1-(((Vs=n.face)==null?void 0:Vs.kitLight)??p.frost))/.4):0,Dt=n.strength*Math.max(0,((Js=n.tune)==null?void 0:Js.mirror)??1)*Nt,He=!!n.face&&n.face.kitLight===void 0,lt=He||Dt>.001?n.reflection:void 0;if(o&&n.reflection&&!lt){const v=K.get(e);v&&(v.due=!0)}let tt,To=!1,Ot,Ja=-1;if(lt){let v=K.get(e);v||(ae(),K.set(e,v={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ot=v;const Ie=v,Ft=G(lt.height*Te.reach,He?kr:Te.reachMin,Math.max(Te.reachMin,Te.reachMax,He?kr:0)),ao=Math.max(2,Math.ceil((n.width+2*Ft)*te)),Do=Math.max(2,Math.ceil((n.height+2*Ft)*te)),Oo=performance.now();if((o||lt.live&&s||v.w!==ao||v.h!==Do||v.reach!==Ft)&&(v.due=!0),!(v.due&&v.w&&e.around==="moving"&&!lt.live)){if(v.due&&v.w&&ve&&!lt.live&&Oo-v.at<ye)v.busy=!0;else if(v.due&&v.w&&Oo-v.at<Le)v.timer||(v.timer=window.setTimeout(()=>{Ie.timer=0,K.get(e)===Ie&&(e.repaint=!0,Ce())},Le-(Oo-v.at)));else if(v.due){v.due=!1,(X.canvas.width!==ao||X.canvas.height!==Do)&&(X.canvas.width=ao,X.canvas.height=Do);const ct=X.ctx;ct.setTransform(1,0,0,1,0,0),ct.clearRect(0,0,ao,Do),ct.setTransform(te,0,0,te,Ft*te,Ft*te),lt.paint(ct,Ft),tt=v,v.since&&Oo-v.since>=v.over&&ne(v);const kn=Math.max(0,lt.live?Math.min(Te.fade,Le):Te.fade),za=v.pic.tex!==null&&v.w===ao&&v.h===Do&&v.reach===Ft,hs=kn>0?ie(X.canvas):null;za&&hs&&v.glance&&we(hs,v.glance)&&ae()?(To=!0,v.since=Oo,v.over=kn,v.even=!!lt.live,v.dx=(n.left-v.left)*te/ao,v.dy=-(n.top-v.top)*te/Do):za||(v.since=0),v.glance=hs,v.w=ao,v.h=Do,v.at=Oo,v.left=n.left,v.top=n.top,v.reach=Ft,A.push(v),j=!1}}if(v.since){j=!1;const ct=(Oo-v.since)/v.over;Ja=ct>=1?1:v.even?ct:.5-.5*Math.cos(Math.PI*ct),ct<1&&ke.add(e)}F("uAroundBox",(v.left-n.left-v.reach)/N,(v.top-n.top-v.reach)/N,v.w/te/N,v.h/te/N),F("uAroundScale",te*N),F("uReach",Ft/N)}else F("uAroundBox",0,0,1,1),F("uAroundScale",1),F("uReach",0);F("uTextured",p?1:0),F("uRefract",(p==null?void 0:p.refract)??0),F("uMag",(p==null?void 0:p.magnify)??0),F("uDisp",(p==null?void 0:p.dispersion)??0),F("uBlurCenter",(p==null?void 0:p.blurCenter)??0),F("uBlurEdge",(p==null?void 0:p.blurEdge)??0),F("uBlurShift",Math.log2(Math.max(N*T/2.27,.001))),F("uFrost",(p==null?void 0:p.frost)??0),F("uBackSkip",et),F("uFrostBlur",Math.max(0,(p==null?void 0:p.blur)??0)/N),F("uFrostMix",G((p==null?void 0:p.blurMix)??1));const Na=Math.max(0,(p==null?void 0:p.radial)??0);F("uRadial",Na&&Na*window.innerWidth/N,Na&&Na*window.innerHeight/N);const Qt=p!=null&&p.bezel&&p.bezel.depth>0?p.bezel:void 0;F("uBezel",Qt?Qt.depth/N:0,Qt?Qt.bend/N:0,Qt?G(Qt.zoom??1,.25,8):1,Qt?Math.max(0,Qt.split??0):0),F("uBezelShine",Qt?G(Qt.shine??0):0);const D=n.face;if(D||p!=null&&p.tab||n.frame){const v=n.frame;F("uFrame",(v==null?void 0:v.shine)??0,(v==null?void 0:v.sheen)??0,(v==null?void 0:v.hairline)??0,(v==null?void 0:v.hairlineCap)??0),F("uFrameOn",G((v==null?void 0:v.body)??0),v?1:0),F("uTab",((Qs=p==null?void 0:p.tab)==null?void 0:Qs.lift)??0,((Zs=p==null?void 0:p.tab)==null?void 0:Zs.size)??0,((er=p==null?void 0:p.tab)==null?void 0:er.zoom)??1,(tr=p==null?void 0:p.tab)!=null&&tr.dark?1:0),F("uFace",(D==null?void 0:D.lift)??0,(D==null?void 0:D.gain)??0,(D==null?void 0:D.curve)??0,(D==null?void 0:D.saturation)??0),F("uFaceBend",(D==null?void 0:D.bezel)??0,(D==null?void 0:D.pull)??0,G((D==null?void 0:D.dim)??0),(D==null?void 0:D.gamma)??1),F("uFaceLight",(D==null?void 0:D.shine)??0,(D==null?void 0:D.sheen)??0,(D==null?void 0:D.hairline)??0,(D==null?void 0:D.hairlineCap)??0),F("uFaceMore",G((D==null?void 0:D.share)??1),Math.max(0,(D==null?void 0:D.frost)??(p==null?void 0:p.blur)??0)/N,Math.max(1,(D==null?void 0:D.spread)??3)/N);const Ie=D==null?void 0:D.tint;F("uFaceTint",(Ie==null?void 0:Ie.color[0])??0,(Ie==null?void 0:Ie.color[1])??0,(Ie==null?void 0:Ie.color[2])??0,G((Ie==null?void 0:Ie.alpha)??0)),F("uFaceMade",(D==null?void 0:D.split)??0,D!=null&&D.squircle?1:G((v==null?void 0:v.body)??0)),F("uFaceAim",(D==null?void 0:D.kitLight)!==void 0?-1:((D==null?void 0:D.follow)??0)*Ba(n).mix),F("uFaceCast",(D==null?void 0:D.shadow.y)??0,(D==null?void 0:D.shadow.sigma)??1,(D==null?void 0:D.shadow.alpha)??0,((or=p==null?void 0:p.tab)==null?void 0:or.px)??1)}F("uCssPx",1/N),F("uSize",_,V),F("uRoom",Math.max(0,((ar=n.room)==null?void 0:ar.x)??0)*T,Math.max(0,((nr=n.room)==null?void 0:nr.top)??0)*T),F("uUnit",N*T),F("uDevicePx",1/(N*T)),F("uCenter",n.cx/N,n.cy/N),F("uHalf",Math.max(n.hx/N,.5),Math.max(n.hy/N,.5));const $o=Math.max(0,Math.min(n.radius,n.hx-.5,n.hy-.5)/N);F("uRadius",$o);const Qa=p?Qt?Qt.depth/N:n.band??0:0;F("uBand",Qa);const va=v=>Math.min(Math.max(v,Qa),Math.max(0,(Math.min(n.hx,n.hy)-.5)/N));F("uFieldRadius",va($o));const[Os,Us,zs,Is]=n.corners?n.corners.map(v=>Math.max(0,Math.min(v,n.hx-.5,n.hy-.5)/N)):[$o,$o,$o,$o];F("uCorners",Os,Us,zs,Is),F("uFieldCorners",va(Os),va(Us),va(zs),va(Is)),F("uBodyX",n.bodyX/N),F("uDrop",(((sr=n.droplet)==null?void 0:sr.x)??0)/N,(((rr=n.droplet)==null?void 0:rr.r)??0)/N,(((ir=n.droplet)==null?void 0:ir.k)??0)/N);const Za=n.droplets,Xs=Za?Math.min(Lr.length,Za.length):0;F("uDropCount",Xs);for(let v=0;v<Xs;v++)F(Lr[v],Za[v].x/N,Za[v].y/N,Za[v].r/N,Za[v].k/N);const he=n.blob;F("uBlob",((he==null?void 0:he.x)??0)/N,((he==null?void 0:he.y)??0)/N,((he==null?void 0:he.hx)??0)/N,((he==null?void 0:he.hy)??0)/N),F("uBlobShape",((he==null?void 0:he.r)??0)/N,((he==null?void 0:he.k)??0)/N),F("uBlobNeck",(((lr=he==null?void 0:he.neck)==null?void 0:lr.x)??0)/N,(((cr=he==null?void 0:he.neck)==null?void 0:cr.w)??0)/N),F("uBlobFade",((ur=he==null?void 0:he.fade)==null?void 0:ur.amount)??0,((fr=he==null?void 0:he.fade)==null?void 0:fr.reach)??.5);const We=he==null?void 0:he.material;F("uBlobMat",G((We==null?void 0:We.frost)??0),Math.max(0,(We==null?void 0:We.blur)??0)/N,Math.max(.05,(We==null?void 0:We.bendCurve)??1.6),.35*Math.max(.05,(We==null?void 0:We.bendDepth)??1)),F("uBlobLine",Math.max(0,(We==null?void 0:We.borderWidth)??0)/N,G((We==null?void 0:We.borderAlpha)??0),We?1:0,G((We==null?void 0:We.borderShade)??1));const us=(We==null?void 0:We.color)??n.color;F("uBlobLook",us[0],us[1],us[2],Math.max(0,(We==null?void 0:We.saturation)??((dr=n.tune)==null?void 0:dr.saturation)??1)),F("uBevel",Math.max(n.bevel,2));const No=n.tune??{};F("uRim",.55*n.strength*(No.rim??1)),F("uCaustic",.08*n.strength*(No.caustic??1)),F("uInner",.1*n.strength*(No.inner??1)),F("uTopRefl",.3*n.strength*(No.reflection??1)),F("uTopBase",.02*n.strength*(No.reflection??1)),F("uRimWidth",Math.max(.05,No.rimWidth??1)),F("uFresnel",.02*(No.fresnel??1));const _s=n.reflection?G(n.reflection.height*Te.reach,Te.reachMin,Math.max(Te.reachMin,Te.reachMax)):0,ai=Math.max(.01,Te.depth)*Math.max(1,Math.min(n.hx,n.hy,_s||1/0))/N;F("uMirror",G(Te.line)*Dt,Te.band*Dt,ai,G(Te.dim)),F("uSoft",Math.max(0,Te.soft)*_s/N);const fs=Math.max(Te.near+Te.mid+Te.far,.001);F("uSeen",Te.near/fs,Te.mid/fs,Te.far/fs,Math.max(0,Te.gain)),F("uBounce",Math.max(0,Te.bounce),G(Te.tint)*Nt),F("uFall",Math.max(.05,Te.fall)),F("uUnder",Math.max(0,Te.under),Math.max(Te.under+.001,Te.underFull)),F("uBendCurve",Math.max(.05,No.bendCurve??1.6)),F("uEdgeBand",.35*Math.max(.05,No.bendDepth??1)),F("uSaturation",Math.max(0,No.saturation??1)),F("uFrostEdge",Math.max(.05,No.frostEdge??1)),F("uShadow",n.shadow*n.strength),F("uShadowSoft",n.shadowSoftness),F("uShadowOffset",n.shadowOffset),F("uShadowFlush",n.shadowFlush?1:0),F("uSurface",...n.surface),F("uColor",...n.color),F("uEdgeClear",n.edgeClear),F("uBorder",...n.border??n.color);const ds=n.outline&&n.outline.alpha>0?Math.max(0,n.outline.width):0;F("uBorderWidth",n.border?(Math.max(0,n.borderWidth??1)+ds)/N:0),F("uOutline",...((hr=n.outline)==null?void 0:hr.color)??n.color,ds?G(n.outline.alpha):0),F("uOutlineWidth",ds/N),F("uBorderAlpha",G(n.borderAlpha??1));const{aim:$s,mix:ni}=Ba(n);F("uLightDir",Math.cos($s),Math.sin($s)),F("uLightMix",ni);const Qe=n.glow??qa(e);F("uGlow",((Qe==null?void 0:Qe.x)??0)/N,((Qe==null?void 0:Qe.y)??0)/N,((Qe==null?void 0:Qe.r)??0)/N,Math.max(0,(Qe==null?void 0:Qe.amount)??0)),F("uGlowHalo",Qe!=null&&Qe.halo?Qe.halo.around==="blob"&&he?2:1:0,G(((mr=Qe==null?void 0:Qe.halo)==null?void 0:mr.amount)??0)),F("uGlowBlob",G((Qe==null?void 0:Qe.blob)??1));let Ye=$t.get(e);const ba=n.lightOf&&n.lightOf!==e?$t.get(n.lightOf):void 0;if(Ye&&(Ye.lent=!!ba),ba)Ye={...ba,x:ba.x+ba.sx-ba.bodyX-n.screenX,y:ba.y+ba.sy-n.screenY};else if(n.pointerLight!==!1){if(!Ye){const Ie=ge(e);Ye={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ie&&getComputedStyle(Ie).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},$t.set(e,Ye)}Ye.sx=n.screenX+n.bodyX,Ye.sy=n.screenY,Ye.hx=n.hx,Ye.hy=n.hy,Ye.bodyX=n.bodyX,Ye.blob=he?{x:he.x,y:he.y,hx:he.hx,hy:he.hy}:null;const v=Ye.press||Xe.id!==-1&&xn(e,Ye)&&Hn(e);v!==Ye.press&&(La=!0,v&&(Ye.x=Xe.x-n.screenX,Ye.y=Xe.y-n.screenY,Ye.onBlob=Ga(Ye)&&(Math.abs(Xe.x-Ye.sx)>Ye.hx||Math.abs(Xe.y-Ye.sy)>Ye.hy))),Ye.press=v}const Cn=Ye?vn(Ye,n):null;Cn?F("uLight",Cn[0]/N,Cn[1]/N,Cn[2]/N,Cn[3]):F("uLight",0,0,1,0);const wa=e.button===!0&&Ma.on?Eo.get(e):void 0,Da=wa?Math.min(ja,wa.length/Ao):0;F("uNearCount",Da),Da&&F("uNearFade",Math.max(.01,Ma.lightFade));for(let v=0;v<Da;v++){const Ie=z[v];for(let Ft=0;Ft<Ie.length;Ft++){const ao=v*Ao+Ft*4;F(Ie[Ft],wa[ao],wa[ao+1],wa[ao+2],wa[ao+3])}F(ls[v],wa[v*Ao+Ao-2],wa[v*Ao+Ao-1])}for(const v of n.shows??[])F("uShows",v.x,v.y,v.w,v.h);if(j&&w.sent.length===wt.length&&wt.every((v,Ie)=>v===w.sent[Ie]))return;w.still=!Q&&n.face&&n.face.bezel>0&&(n.face.share??1)>=1&&!((((pr=p==null?void 0:p.tab)==null?void 0:pr.lift)??0)>0)&&Lt(w.sent)?w.still+1:0,w.sent=wt.slice(),w.clear=!1;const Oa=Wa(_,V);t.activeTexture(t.TEXTURE0);const Qn=!!p&&!re(n,T,Da);$&&Q?$.held=x($.back,Q.back.canvas,!0,Je,Qn,n.face?b.face:b.clear):t.bindTexture(t.TEXTURE_2D,($==null?void 0:$.back.tex)??je.back),$!=null&&$.back.tex&&(Qn&&!Q&&!$.levels&&(t.generateMipmap(t.TEXTURE_2D),w.still=0),(Qn||Q)&&($.levels=Qn)),t.activeTexture(t.TEXTURE1),$&&(Q!=null&&Q.front)&&qe?x($.front,Q.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,Ze&&($==null?void 0:$.front.tex)||je.front),tt&&To?([tt.pic,tt.was]=[tt.was,tt.pic],t.activeTexture(t.TEXTURE5),x(tt.next,X.canvas,!0)):tt&&(t.activeTexture(tt.since?t.TEXTURE5:t.TEXTURE2),x(tt.since?tt.next:tt.pic,X.canvas,!0)),Ot!=null&&Ot.since&&(Ja>=1?ne(Ot):I(Ot,Ja)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,(Ot==null?void 0:Ot.pic.tex)||je.back);const Zo=jo(n,T),Ws=Zo?Math.ceil(_/Zo)+1:0,Hs=Zo?Math.ceil(V/Zo)+1:0,Gs=Zo>0&&Me(Ws,Hs),rt=Ct(C(n,Da>0,Gs));if(!rt)return xa(t.isContextLost()?void 0:null);Yo(rt),$n(rt);const qs=gt.get(e);qs&&!w.still&&(qs.colours=0);const xt=w.still>=Kt.after&&rt.keptAt?Wt(e,n,T,_,V,Da):void 0,Ua=(xt==null?void 0:xt.colours)===3;if(rt.reads&&!Ua&&(t.uniform3f(rt.keptAt,0,0,0),rt.reads=!1),Gs&&!Ua){const v=1/(Zo*me.w),Ie=1/(Zo*me.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,je.front),t.bindFramebuffer(t.FRAMEBUFFER,me.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,Ws,Hs),t.uniform4f(rt.frostPassAt,1,Zo,v,Ie),t.uniform2f(rt.origin,0,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindTexture(t.TEXTURE_2D,me.tex),t.uniform4f(rt.frostPassAt,2,Zo,v,Ie),rt.frostPassHeld=2}else rt.frostPassHeld&&(t.uniform4f(rt.frostPassAt,0,1,0,0),rt.frostPassHeld=0);xt&&!Ua&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,zt),t.bindFramebuffer(t.FRAMEBUFFER,At),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,xt.tex,0,xt.colours++),t.viewport(-xt.x,-xt.y,_,V),t.uniform3f(rt.keptAt,xt.colours,xt.x,xt.y),t.uniform2f(rt.origin,-xt.x,-xt.y),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),rt.reads=!0),(Ua||rt.reads)&&(Ua&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,xt.tex)),t.uniform3f(rt.keptAt,Ua?4:0,(xt==null?void 0:xt.x)??0,(xt==null?void 0:xt.y)??0),rt.reads=Ua);const Ys=lo(n,T,_,V,Da,!!(Qe!=null&&Qe.halo))??{x:0,y:0,w:_,h:V},js=n.shows?Lo(n.shows,Ys,T):[Ys];t.uniform2f(rt.origin,Oa.x,Oa.y),t.viewport(Oa.x,Oa.y,_,V),t.enable(t.SCISSOR_TEST);for(const v of js)t.scissor(Oa.x+v.x,Oa.y+V-v.y-v.h,v.w,v.h),t.drawArrays(t.TRIANGLES,0,3);t.disable(t.SCISSOR_TEST),rt.warm=!0,_t.push({v:e,...Oa,w:_,h:V,only:js}),e.canvas.settle=Mt,(gr=e.drawn)==null||gr.call(e)},co=new Set,uo=e=>{let o=!1;for(const s of[...co])s(e)?o=!0:co.delete(s);return o};let Pt=!1,Ee=0;const Po=e=>{const o=Ee?Math.min((e-Ee)/1e3,.03333333333333333):.016666666666666666;Ee=e,Pt=uo(o),Pt?requestAnimationFrame(Po):Ee=0},Ge=()=>{Pt||!co.size||(Pt=!0,requestAnimationFrame(Po))};let at=0,Vt=0;const Jn=e=>{if(at=0,Ve)return;for(const p of Fe.keys()){const j=p.visible?ka($a(p)):void 0;(j==null?void 0:j.ready)===void 0&&j&&vt(j)&&Ta(j)}ua.clear();const o=Vt?Math.min((e-Vt)/1e3,1/30):1/60;Vt=e;const s=Jo.matches,r=Oe.active&&!s?1:0,c=Oe.mix;Oe.mix+=(r-Oe.mix)*Math.min(1,o*6),Math.abs(Oe.mix-r)<.002&&(Oe.mix=r);const l=Oe.moved||Oe.mix!==c,n=Oe.slid;Oe.moved=Oe.slid=!1;let w=Oe.mix!==r;ve=_e||w,uo(o)&&(w=ve=!0);const T=[];let U=!1,_=!1,V=Va;Va=!1;for(const p of St){if(Fe.size&&eo(p,e)){p.visible&&(_=!0);continue}const j=p.step(o,s),$=Yn(p,o,s),Q=j||$,qe=qn(p,o,s),Ze=is(p,o,s),et=qe||Ze;(Q||et)&&(w=ve=!0);const Je=p.button===!0;Je&&p.visible!==yn.has(p)&&(V=!0);let Nt=ke.delete(p);if(!p.visible)continue;const Dt=p.repaint===!0;if(p.around==="changed"){const tt=K.get(p);tt&&U?_=!0:(p.around=void 0,tt&&(U=Nt=tt.due=!0))}const He=n&&!l&&Gn(p),lt=l||n&&!He;if(He&&Je&&(V=!0),Q||et||p.dirty||Dt||lt||Nt){const tt=!(Q||et||p.dirty||Dt||lt),To=p.dirty;p.dirty=!1,p.repaint=!1;const Ot=!(Q||et||To||Dt);if(Je?T.push({v:p,refresh:To,repaint:Q||To||Dt,kept:tt,lightOnly:Ot}):Bt(p,To,Q||To||Dt,void 0,tt,Ot),Ve)return}}if(T.length||V){const p=new Map;for(const Q of T)p.set(Q.v,Q.v.lens(Q.refresh));const{changed:j,regrouped:$}=Vn(p);for(const Q of T)Bt(Q.v,Q.refresh,Q.repaint||$.has(Q.v),p.get(Q.v),Q.kept,Q.lightOnly&&!j.has(Q.v)&&!$.has(Q.v));for(const Q of j)Q.visible&&!Fe.has(Q)&&!T.some(qe=>qe.v===Q)&&Bt(Q,!1,$.has(Q),p.get(Q))}if(Mo(w),La&&(w=!0),La=!1,w)for(const p of A)p.busy=!0;if(A.length=0,_e=w,w)Ce();else{at||(Vt=0);let p=!1;for(const[j,$]of K)$.busy&&($.busy=!1,$.due=!0,$.at=0,j.repaint=!0,p=!0);p&&Ce()}(ke.size||_)&&Ce(),at||to();const N=Fe.size>0&&qt();Xo&&!N&&Fo(),Xo=N},Ce=()=>{!at&&!Ve&&(at=requestAnimationFrame(Jn))},Qo=()=>{for(const e of St)e.dirty=!0;Ce()},Pa=120,Ht={at:0,timer:0,boxes:new Set,beside:new Set},Tn=()=>{const e=Pa-(performance.now()-Ht.at);if(e>1){Ht.timer=window.setTimeout(Tn,e);return}Ht.timer=0,Ht.boxes.clear();let o=!1;for(const s of Ht.beside)St.has(s)&&(s.around="changed",o=!0);Ht.beside.clear(),o&&Ce()};window.addEventListener("scroll",e=>{const o=e.target instanceof Element?e.target:null;if(!(!o||!K.size)){if(!Ht.boxes.has(o)){Ht.boxes.add(o);let s;for(const[r,c]of K){if(!r.visible||!c.w||Ht.beside.has(r)||o.contains(r.canvas))continue;s??(s=o.getBoundingClientRect());const l=r.canvas.getBoundingClientRect();s.right>l.left-c.reach&&s.left<l.right+c.reach&&s.bottom>l.top-c.reach&&s.top<l.bottom+c.reach&&(Ht.beside.add(r),r.around="moving")}}Ht.at=e.timeStamp,Ht.timer||(Ht.timer=window.setTimeout(Tn,Pa))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(Oe.x=e.clientX,Oe.y=e.clientY,Oe.active=!0,Oe.moved=!0,Ce())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Oe.active=!1,Oe.moved=!0,Ce()}),window.addEventListener("pointerdown",e=>{var l;if(e.button!==0||Jo.matches||!(e.target instanceof Node)||gs.has(e))return;let o=null,s=null;for(const n of St){const w=ge(n);if(!(n.pull!==!0||!w||!w.contains(e.target)||w.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((l=ro.get(n))!=null&&l.by)return;(!s||s.contains(w))&&(o=n,s=w)}}if(!o||!s)return;const r=Ya(o);if(!r.moved){const n=getComputedStyle(s).translate;r.own=!n||n==="none"?null:n.split(" ")}const c=ma(s,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:c.x,cy:c.y,lastX:c.x,lastY:c.y,size:Math.max(s.offsetWidth,s.offsetHeight)},r.driftX=r.driftY=0,o.held=!0,Ce()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{var o;for(const s of ro.values())((o=s.by)==null?void 0:o.id)===e.pointerId&&(s.by.nowX=e.clientX,s.by.nowY=e.clientY,Ce())},{passive:!0,capture:!0});const Sn=e=>{var o;for(const[s,r]of ro)((o=r.by)==null?void 0:o.id)===e.pointerId&&(pa(s,r),Ce())};window.addEventListener("pointerup",Sn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Sn,{passive:!0,capture:!0});const Rn=()=>{Oe.moved=!0,Ce()};window.addEventListener("pointermove",e=>{e.pointerId===Xe.id&&(Xe.x=e.clientX,Xe.y=e.clientY,Xe.over=e.target,Oe.slid=!0,Ce())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{e.button!==0||gs.has(e)||(Xe.x=e.clientX,Xe.y=e.clientY,Xe.over=e.target,Xe.id=e.pointerId,Rn())},{passive:!0,capture:!0});const Fn=e=>{if(e.pointerId===Xe.id){Xe.id=-1,Xe.over=null;for(const o of $t.values())o.press=!1;Rn()}};window.addEventListener("pointerup",Fn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Fn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||gs.has(e)||!(e.target instanceof Node))return;const o=e.target instanceof Element?e.target.closest(st):null,s=o&&!o.matches('[data-disabled], [aria-disabled="true"]')?o:null;let r=null,c=null;for(const n of St){const w=ge(n);!w||w.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(n.button===!0||!!n.flash?!(n.pressArea??w).contains(e.target):!s||n.choices===!1||!n.visible||!w.contains(s))||(!c||c.contains(w))&&(r=n,c=w)}const l=r&&Et(r,e.clientX,e.clientY,r.button===!0||r.flash?void 0:s??void 0);l&&(l.by=e.pointerId)},{passive:!0,capture:!0});const Tt=e=>{for(const o of oo.values())o.by===e.pointerId&&(o.by=-1,Ce())};window.addEventListener("pointerup",Tt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Tt,{passive:!0,capture:!0});const Jt=e=>{if(e.key!==" "&&e.key!=="Enter")return;const o=e.type==="keydown";if(o&&e.repeat)return;if(!o){for(const w of oo.values())w.key=!1;return Ce()}const s=document.activeElement;if(!s)return;const r=s.closest(st),c=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null;let l=null,n=null;for(const w of St){const T=ge(w);if(!(!T||T.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(w.button===!0){if(!s.contains(w.canvas))continue;const U=Et(w);U&&(U.key=!0)}else c&&w.choices!==!1&&w.visible&&T.contains(c)&&(!n||n.contains(T))&&(l=w,n=T)}if(l&&c){const w=c.getBoundingClientRect(),T=Et(l,w.left+w.width/2,w.top+w.height/2,c);T&&(T.key=!0)}Ce()};window.addEventListener("keydown",Jt,!0),window.addEventListener("keyup",Jt,!0),window.addEventListener("focusout",()=>{for(const e of oo.values())e.key=!1;Ce()},!0);const ga=e=>{if(e.key!==" "&&e.key!=="Enter")return;const o=e.type==="keydown";if(o&&e.repeat)return;const s=document.activeElement;for(const[r,c]of $t){const l=o&&!c.free&&!!s&&s.contains(r.canvas);l&&!c.key&&!c.press&&(c.x=c.bodyX,c.y=0),c.key=l}Ce()};window.addEventListener("keydown",ga,!0),window.addEventListener("keyup",ga,!0),window.addEventListener("focusout",()=>{for(const e of $t.values())e.key=!1;Ce()},!0),new MutationObserver(Qo).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Qo).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Qo),window.addEventListener("resize",Qo,{passive:!0});const xa=e=>{if(!Ve){Ve=!0;for(const{v:o}of _t)delete o.canvas.settle;_t.length=0;for(const o of St)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(const[o,s]of ro){const r=ge(o);o.held=!1,r&&s.moved&&(r.style.translate=""),r&&s.scaled&&(r.style.scale="")}ro.clear(),Ge(),ns=e}};a.addEventListener("webglcontextlost",()=>xa(void 0));for(const e of Ai.splice(0))ko(e,!0);return f||ko([]),{prepare:ko,add:e=>{St.add(e),Va=!0,e.parts&&(ko(e.parts),mn(e)&&Fe.set(e,{since:0})),Ce()},remove:e=>{e.canvas.settle&&Mt(),delete e.canvas.shows,St.delete(e),to(),Fe.delete(e)&&Fo(),$t.delete(e),oo.delete(e),e.button===!0&&(Va=!0,Ce()),Eo.delete(e),yn.delete(e),e.near=void 0;const o=ro.get(e);if(o){ro.delete(e),e.held=!1;const c=ge(e);c&&o.moved&&(c.style.translate=""),c&&o.scaled&&(c.style.scale="")}const s=K.get(e);s&&(K.delete(e),ke.delete(e),clearTimeout(s.timer),t.deleteTexture(s.pic.tex),t.deleteTexture(s.was.tex),t.deleteTexture(s.next.tex)),$e(e);const r=E.get(e);r&&(E.delete(e),t.deleteTexture(r.back.tex),t.deleteTexture(r.front.tex))},wake:Ce,light:(e,o)=>{e.button===!0||o!=null&&o.press?Et(e,void 0,void 0,void 0,o==null?void 0:o.on,(o==null?void 0:o.press)===!0&&e.button!==!0,o==null?void 0:o.brief):Et(e,void 0,void 0,(o==null?void 0:o.on)??ge(e)??void 0,void 0,!1,o==null?void 0:o.brief)},lit:e=>{var o,s;return(((o=oo.get(e))==null?void 0:o.glow.x)??0)>.004||(((s=$t.get(e))==null?void 0:s.glow.x)??0)>.004},drive:e=>(co.add(e),Ve?Ge():Ce(),()=>void co.delete(e)),awaits:e=>[...Fe.keys()].some(o=>o.visible&&ge(o)===e),resolveColor:gn}}let ns;const Ai=[],Li=a=>{var t;return(t=a.settle)==null||t.call(a),a};function Zr(){return typeof window>"u"?null:(ns===void 0&&(ns=ki()),ns)}const Bn={frosted:.29,clear:.55,hold:.35,fade:.5},xs={dim:.35,busy:.25,frost:3},Br={text:1.5,light:.5},vs={reading:.03,dim:.06,frost:1},an=16,Pr=384,zn=(a,t,i)=>{const f=Math.min(1,Math.max(0,(i-a)/(t-a)));return f*f*(3-2*f)},ei=a=>zn(.1,.4,a.detail);let fo;function Bi(a,t,i,f){fo===void 0&&(fo=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));const u=Math.max(2,Math.min(Pr,Math.round(t.w/i))),m=Math.max(2,Math.min(Pr,Math.round(t.h/i)));if(!fo)return null;(fo.canvas.width<u||fo.canvas.height<m)&&(fo.canvas.width=Math.max(fo.canvas.width,u),fo.canvas.height=Math.max(fo.canvas.height,m)),fo.fillStyle=f,fo.fillRect(0,0,u,m),fo.drawImage(a,t.x,t.y,t.w,t.h,0,0,u,m);let d;try{d=fo.getImageData(0,0,u,m).data}catch{return null}const y=(k,P)=>{const O=(Math.min(m-1,P)*u+Math.min(u-1,k))*4;return(.2126*d[O]+.7152*d[O+1]+.0722*d[O+2])/255};let g=0,b=0,h=0,x=0;for(let k=0;k<an;k++)for(let P=0;P<an;P++){const O=Math.abs(Math.sin(P*12.9898+k*78.233)*43758.5453)%1,J=Math.abs(Math.sin(P*39.3468+k*11.135)*43758.5453)%1,q=Math.floor((P+O)/an*u),Z=Math.floor((k+J)/an*m),re=y(q,Z);x+=Math.abs((y(q+1,Z)+y(q+2,Z))/2-re)+Math.abs((y(q,Z+1)+y(q,Z+2))/2-re),g+=re,b+=re*re,h+=re>=.6?1:0}const M=an*an,R=Math.min(2,Math.max(1,1/i)),L=g/M;return{luma:L,contrast:Math.min(1,2*Math.sqrt(Math.max(0,b/M-L*L))),bright:h/M,detail:Math.min(1,2*x*R/M)}}const bs=a=>{const t=ei(a);return{dim:xs.dim*zn(.3,.75,Math.max(a.luma,2*a.bright))+xs.busy*t*zn(.03,.2,a.bright),frost:xs.frost*t}},ws=(a,t)=>t==="light"?a.luma<.6||a.contrast>.32?"dark":"light":a.luma>.7&&a.contrast<.22?"light":"dark";function Pi(a,t){let i=null,f=null,u=t?"dark":"light",m=t?1:0,d=0;const y=g=>{if(!i)return!0;if(!a)return Object.keys(g).some(x=>Math.abs(g[x]-i[x])>vs.reading);const[b,h]=[bs(i),bs(g)];return ws(g,u)!==ws(i,u)||Math.abs(h.dim-b.dim)>=vs.dim||Math.abs(h.frost-b.frost)>=vs.frost};return{read:g=>y(g)?(i=g,!0):!1,step:(g,b)=>{if(!i)return!1;const h=!f;let x=!1;if(!f||b)f=i;else if(f!==i){const M=1-Math.exp(-Math.min(g,.1)/(a?Bn.clear:Bn.frosted)),R={...f};for(const L of Object.keys(R))R[L]+=(i[L]-R[L])*M;x=Object.keys(R).some(L=>Math.abs(R[L]-i[L])>.004),f=x?R:i}if(a){const M=ws(i,u);d=M===u?0:d+g,M!==u&&(h||b||d>=Bn.hold)&&(u=M,d=0);const R=u==="dark"?1:0;m=h||b?R:m<R?Math.min(R,m+g/Bn.fade):Math.max(R,m-g/Bn.fade),x||(x=m!==R||d>0)}return x},tone:()=>a&&i?u:null,apply:(g,b=null)=>{if(!f)return;const h=ei(f);if(a){const R=bs(f);g.frost=Math.max(g.frost??0,Math.round(R.frost/1.5)*1.5);const L=b?b==="light"?1:0:m;g.dim=R.dim*L*L*(3-2*L);return}const x=Math.round(h*12)/64;g.lift=g.lift*(1-x)+((b?b==="light":t)?0:x),g.gain*=1-x,g.curve*=1-x,g.saturation*=1-x;const M=f.luma*(1-h)*(1-zn(.1,.4,f.contrast));g.shadow={...g.shadow,alpha:Math.min(1,g.shadow.alpha*(1+Br.text*h)*(1-Br.light*zn(.6,.95,M)))}}}}const Ni=it.createContext(null);function Di(a,t="liquid"){const i=it.useContext(Ni);return a??i??t}const Ea={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},Pn={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function Nr(a,t){if(t<.45)return null;const i=.2126*a[0]+.7152*a[1]+.0722*a[2];return i<.52?"light":i>.78?"dark":null}function Oi(a,t=1){const{shine:i,sheen:f,hairline:u,hairlineCap:m}=a?Ea.dark:Ea.light;return{shine:i,sheen:f,hairline:u,hairlineCap:m,body:t}}const ys={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function ti(a,t,i,f,u=!1,m=.5){const d=f?Ea.dark:Ea.light,y=Math.max(1,Math.min(t,i)),g=G((y-64)/96),{control:b,panel:h,floating:x,floatingDark:M}=Ea.shadow,R=a==="hybrid",L=a==="clear",k=a==="frosted"?G(m)-.5:0,P=1-(f?.3:.5)*k;return{...k?{...d,lift:f?d.lift:G(d.lift*(1+.5*k)),gain:d.gain*P,curve:d.curve*P,saturation:d.saturation*(1-.4*k)}:d,...k?{frost:Ea.frost*(1+.8*k)}:void 0,...L?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:Pn.split}:void 0,...R&&f?ys.dark:void 0,shine:d.shine*(R?ys.shine:1),...L?f?Pn.dark:Pn.light:void 0,dark:f,follow:R&&!f?ys.follow:void 0,...R&&f?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,y*(L?Pn.bezel:.25)),pull:Math.min(L?Pn.pull:1,120/y),shadow:u?f?M:x:{y:ft(b.y,h.y,g),sigma:ft(b.sigma,h.sigma,g),alpha:ft(b.alpha,h.alpha,g)}}}const Dr=1.08,Ui=1.04,Or=.08,zi=6,Ii=.25,Ur=new WeakMap,Ls=new WeakMap,Ms=(a,t,i,f)=>{var u;return(u=Ls.get(a))==null?void 0:u(t,i,f)},Nn={tint:.85,blur:3,in:14,out:7,after:500},Xi=200,zr=.16,Ir=.15,ts={x:24,y:20},Dn={amount:.5,in:30,out:5,even:4,back:12},ss={after:120,apart:50};let Xr=0,oi=0;function _i(a,t){const i=()=>{const f=Math.max(Xr,oi+ss.after)-performance.now();if(f>0)return a(window.setTimeout(i,f));Xr=performance.now()+ss.apart,a(0),t()};a(window.setTimeout(i,ss.after))}const Es=24,Ts=128,$i=`
${Ti}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function Wi(){return ta.jsx("style",{href:"liquid-glass",precedence:"default",children:$i})}function Hi({material:a="clear",droplet:t="none",tint:i,blur:f,backdrop:u,live:m=!1,slack:d=0,except:y,trigger:g,disabled:b=!1,swell:h=!0,flash:x=0,pulse:M,pulseHold:R,pull:L=!0,restHeight:k,optics:P,surface:O,darkSurface:J,look:q,floating:Z=!1}){var ho;const re=Di(O==="clear"?void 0:O),E=O==="clear"?O:re,X=a==="clear"&&E!=="liquid"?E:null,A=X&&(J??X),K=X==="frosted"||X==="clear"?q:void 0,te=(K==null?void 0:K.amount)??.5,ke=(K==null?void 0:K.color)??"",xe=!!(K!=null&&K.adaptive),Se=!!K,B=i??.6,Y=f??0,ie=!X&&i===void 0&&f===void 0&&((ho=P==null?void 0:P.dark)==null?void 0:ho.tint)===void 0,we=it.useRef(null),le=it.useRef(t);le.current=t;const ae=Math.max(0,typeof d=="number"?d:d.x??0),Ae=Math.max(0,typeof d=="number"?d:d.y??0),ne=typeof d=="object"&&!!d.fixedWidth,I=it.useRef({tint:B,blur:Y,covers:ie,optics:P,restHeight:k,surfaced:X,surfacedDark:A,floating:Z,amount:te,dye:ke,adaptive:xe,squircle:Se});I.current={tint:B,blur:Y,covers:ie,optics:P,restHeight:k,surfaced:X,surfacedDark:A,floating:Z,amount:te,dye:ke,adaptive:xe,squircle:Se};const Le=it.useRef(null);it.useEffect(()=>{var Re;return(Re=Le.current)==null?void 0:Re.call(Le)},[t,B,Y,ie,P,k,X,A,Z,te,ke,xe,Se]);const ye=it.useRef(null),ve=it.useRef(R);ve.current=R;const _e=it.useRef(null),je=it.useRef(t);it.useEffect(()=>{var W;const Re=je.current;je.current=t,Re!==t&&Re!=="none"&&t!=="none"&&((W=_e.current)==null||W.call(_e))},[t]);const zt=it.useRef(M);return it.useEffect(()=>{var Re;Object.is(zt.current,M)||(zt.current=M,(Re=ye.current)==null||Re.call(ye))},[M]),it.useEffect(()=>{const Re=we.current,W=Re==null?void 0:Re.parentElement,me=Re==null?void 0:Re.getContext("2d"),Me=b?null:Zr();if(!Re||!W||!me||!Me)return;const de=a==="clear";let ce=0,S=0,ee=!1,ue=null,Be=null,be=[1,1,1],dt=[[1,1,1],[1,1,1]],nt=null,na=1,Gt=null,Ue=!1,vt,ht=1,It=!1,Xt=!1,Ct=!1,Yo=!1,jo=!1;const C={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},sa={x:0,v:0},Zt={x:0,v:0},mo={x:0,v:0},po={x:1,v:0},bt={x:0,v:0};let ze=[];const ra=[],In=(H,De,se,Pe)=>{const Rt=`${De.toFixed(1)}|${se.toFixed(3)}|${Pe.toFixed(3)}`;if(ra[H]===Rt)return;ra[H]=Rt;const Ke=ze[H].el.style;Ke.setProperty("--glass-drop-x",`${De.toFixed(1)}px`),Ke.setProperty("--glass-drop-size",se.toFixed(3)),Ke.setProperty("--glass-drop-out",Pe.toFixed(3))};let Ta=0,Io=0,Ko=0,Xa=0;const Sa=[];let ia=0,go=0,la=0,ca=!1;const cn=()=>{ca=!1,Yo?(Zt.v+=ts.x,mo.v+=ts.y):la=zr};let qt=0,Xo=0,Xn="",un="",Ra="",Fa=0;const fn=H=>{Xn!==H&&(Xn=H,H?W.style.setProperty("--glass-bend",H):W.style.removeProperty("--glass-bend"))},Fo=()=>1+2*zi/Math.max(ce,1);let xo=0,Co=null,ko=0;const dn=H=>{H||Co===null?(clearTimeout(ko),ko=0,Co===null&&(xo=H?1:0),Co!==(H?1:0)&&(H||Co!==null)&&(pe.dirty=!0),Co=H?1:0,H&&Me.wake()):Co&&!ko&&(ko=window.setTimeout(()=>{ko=0,Co=0,Me.wake()},Nn.after))};let Fe=null,ua="",Ca=0,Vo=0,_a=null,hn="",mn=!1;const ka=H=>{clearTimeout(Vo);const De=performance.now(),se=Ca+Xi-De;if(se>0){Vo=window.setTimeout(()=>ka(H),se);return}Ca=De;const Pe=`${C.changes}|${H.x}|${H.y}|${ce}|${S}|${H.a}|${H.d}|${C.fill}`;Fe&&Pe!==hn&&(hn=Pe,_a=Bi(C.canvas,{x:H.x,y:H.y,w:ce*H.a,h:S*H.d},H.a,C.fill)),!(!_a||!(Fe!=null&&Fe.read(_a)))&&(mn=!0,pe.dirty=!0,Me.wake())},$a=()=>{const H=vt&&Nr(vt.color,vt.alpha),De=H?H==="light"?"dark":"light":(Fe==null?void 0:Fe.tone())??(Ue?"dark":"light");W.dataset.glassTone!==De&&(W.dataset.glassTone=De)},pe={canvas:Re,ctx:me,dirty:!0,visible:!1,button:h,flash:x,pull:L&&h,grow:1,step:(H,De)=>{const se=Co??0,Pe=xo!==se;Pe&&(xo+=(se-xo)*Math.min(1,H*(se?Nn.in:Nn.out)),(De||Math.abs(se-xo)<.004)&&(xo=se,pe.dirty=!0));const Rt=!!(Fe!=null&&Fe.step(H,De));if(Fe&&(Rt||mn)&&($a(),pe.dirty=!0),mn=Rt,De){sa.x=Zt.x=mo.x=sa.v=Zt.v=mo.v=0,bt.x=ee&&le.current==="apart"?1:0,bt.v=0;for(const Ve of Sa)Ve.x=bt.x,Ve.v=0;return ia=bt.x?0:1,Xo=Yo?1:0,go=la=qt=0,ca=!1,fn(""),po.x=1,pe.grow=1,ht!==1&&(pe.dirty=!0),ht=1,!1}const Ke=go>0;go=Math.max(0,go-H);const yt=la>0;la=Math.max(0,la-H);const Mt=Yo||Ke||yt?1:0,bo=Ct||h&&pe.held===!0||Ke,jt=bo?Math.min(Dr,Fo()):Mt?Math.min(Ui,Fo()):1,_o=Ro(sa,bo?1:0,Ho.press,H),wo=Ro(Zt,Mt,Ho.hoverX,H),yo=Ro(mo,Mt,Ho.hoverY,H),Wa=Ro(po,jt,Ho.press,H),Mo=le.current==="apart"&&pe.visible&&!Ct,da=ze.length>0;let no=ee?Ro(bt,Mo?1:0,da?Mo?Ho.budBody:Ho.budIn:Mo?Ho.dropletOut:Ho.dropletIn,H):!1;Xa=da&&Mo?Xa+H:0;for(let Ve=0;Ve<ze.length;Ve++){const fe=Mo&&Xa>=Go.wait+(Ve?Go.lead+(Ve-1)*Go.stagger:0);(Ro(Sa[Ve]??(Sa[Ve]={x:0,v:0}),fe?1:0,fe?Ho.budOut:Ho.budIn,H)||Mo&&!fe)&&(no=!0)}ia=G(ia+(Mo?-1:1)*H*12),ca&&(Mo||bt.x<Ir)&&cn(),qt=G(qt+((Ke?1:0)-qt)*Math.min(1,H*(Ke?Dn.in:Dn.out))),!Ke&&qt<.004&&(qt=0),Xo=G(Xo+(Mt-Xo)*Math.min(1,H*(Mt>Xo?Dn.even:Dn.back)));const to=qt*Dn.amount*2*Or;fn(qt?`${(1+to*(Zt.x-Xo)*S/Math.max(ce,1)).toFixed(4)} ${(1+to*(mo.x-Xo)).toFixed(4)}`:""),pe.grow=po.x;const Jo=1-ht>.004;return ht=Jo?ht+(1-ht)*Math.min(1,H*14):1,_o||wo||yo||Wa||no||Ke||yt||ca||qt>0||Jo||Pe||Rt||de&&m&&pe.visible},lens:H=>{var Mn,En,Kn,Vn;if(H){ce=W.offsetWidth,S=W.offsetHeight;const Ne=getComputedStyle(W),io=oe=>oe.endsWith("%")?Math.min(ce,S)*parseFloat(oe)/100:parseFloat(oe)||0,pt=io(Ne.borderTopLeftRadius);ue=pt>=Math.min(ce,S)/2-.5?null:pt;const kt=[pt,io(Ne.borderTopRightRadius),io(Ne.borderBottomRightRadius),io(Ne.borderBottomLeftRadius)];Be=ue!==null&&kt.some(oe=>Math.abs(oe-pt)>.01)?kt:null;const lo=ee,Lo=le.current==="none"?[]:[...W.children].filter(oe=>oe.hasAttribute("data-glass-drop"));ee=Lo.length>0;const Kt=Lo.length===1?Lo[0].dataset.glassDrop:"",gt=Kt==="above"||Kt==="beside";ze=Lo.length>1||gt?Lo.map(oe=>({x:oe.offsetLeft+W.clientLeft+oe.offsetWidth/2-ce/2,y:oe.offsetTop+W.clientTop+oe.offsetHeight/2-S/2,r:oe.offsetWidth/2,el:oe})).sort((oe,Bo)=>oe.x-Bo.x).slice(0,4):[],ra.length=0,Ta=ze.length>1?Math.max(0,ce/2-(ze[0].x-ze[0].r-Math.max(0,ze[1].x-ze[1].r-ze[0].x-ze[0].r))):0,Io=Kt==="above"?Math.max(0,-S/2-(ze[0].y-ze[0].r)):0,Ko=Kt!=="beside"?0:ze[0].x<0?-Math.max(0,-ce/2-(ze[0].x-ze[0].r)):Math.max(0,ze[0].x+ze[0].r-ce/2),ee!==lo&&Me.wake();const At=Me.resolveColor(As(W.parentElement));if(be=[At[0],At[1],At[2]],de){const oe=I.current.optics,Bo=.2126*be[0]+.7152*be[1]+.0722*be[2],Lt=(oe==null?void 0:oe.tintColor)||getComputedStyle(W).getPropertyValue("--glass-tint").trim()||(Bo>.5?"":((Mn=oe==null?void 0:oe.dark)==null?void 0:Mn.tintColor)??""),$e=Lt?Me.resolveColor(Lt):null,Wt=$e?[$e[0],$e[1],$e[2]]:Bo>.5?[1,1,1]:[0,0,0];Ue=(.2126*Wt[0]+.7152*Wt[1]+.0722*Wt[2]>.5?"light":"dark")==="dark";const{dye:co,adaptive:uo,surfaced:Pt}=I.current,Ee=co?Me.resolveColor(co):null;vt=Ee?{color:[Ee[0],Ee[1],Ee[2]],alpha:Ee[3]}:void 0;const Po=uo?`${Pt}:${Ue}`:"";Po!==ua&&(ua=Po,Fe=Po?Pi(Pt==="clear",Ue):null,Po&&(C.stale=!0),Ca=0),$a(),dt=[Wt,Wt];const Ge=Ue?{...oe,...oe==null?void 0:oe.dark}:oe,at=Ge!=null&&Ge.borderColor&&(Ge.borderAlpha??0)>0?Me.resolveColor(Ge.borderColor):null;nt=at?[[at[0],at[1],at[2]],[at[0],at[1],at[2]]]:null,na=at?G(((Ge==null?void 0:Ge.borderAlpha)??0)*at[3]):1;const Vt=((Ge==null?void 0:Ge.outlineAlpha)??0)>0?Me.resolveColor((Ge==null?void 0:Ge.outlineColor)||"#000000"):null;Gt=Vt?{color:[Vt[0],Vt[1],Vt[2]],alpha:G(((Ge==null?void 0:Ge.outlineAlpha)??0)*Vt[3])}:null,ht=1,Xt=!0}else{const oe="glassReady"in W.dataset,Bo=W.style.transition;W.style.transition="none",oe&&delete W.dataset.glassReady;const Lt=getComputedStyle(W),$e=Me.resolveColor(Lt.backgroundColor),Wt=Lt.borderTopStyle==="solid"&&parseFloat(Lt.borderTopWidth)||0,Bt=Me.resolveColor(Lt.borderTopColor),co=Lt.backgroundImage!=="none"||Lt.borderTopStyle!=="solid"&&Lt.borderTopStyle!=="none";oe&&(W.dataset.glassReady="",getComputedStyle(W).backgroundColor),W.style.transition=Bo;const uo=on(be,[$e[0],$e[1],$e[2]],$e[3]),Pt=Wt>0&&Bt[3]>.02?on(uo,[Bt[0],Bt[1],Bt[2]],Bt[3]):null;It=co||$e[3]<.02&&!Pt;const Ee=Xt?on(dt[0],dt[1],ht):uo,Po=Xt&&nt?on(nt[0],nt[1],ht):Pt??uo,Ge=Xt&&(Ee.some((at,Vt)=>Math.abs(at-uo[Vt])>.004)||!!nt!=!!Pt);dt=[Ee,uo],nt=Pt?[Po,Pt]:null,ht=Ge?0:1,Xt=!0,Ge&&Me.wake()}}if(ce<2||S<2)return null;if(It)return jo&&(jo=!1,delete W.dataset.glassReady),null;const De=G(sa.x,-.12,1.15),se=Math.max(.5,po.x),Pe=ft(1,Math.min(Dr,Fo()),De)/se,Rt=S*Or/se,Ke=ze.length>0,yt=ee?G(bt.x,0,Ke?1.2:1.06):0,Mt=Ke?Ta*yt:S*(1+Ii)*yt,bo=Io*(1-yt),jt=Math.abs(Ko)*(1-yt),_o=Math.sign(Ko),wo=Math.max(1,I.current.restHeight??S),yo=S/2*Pe+Rt*mo.x,Wa=(ce/2-S/2)*Pe+Rt*ft(Zt.x-mo.x,Zt.x*.5,qo(0,.15,yt)),Mo=Ke?Math.ceil((ze[ze.length-1].x-(ce/2-Ta))*Go.overshoot)+2:0,da=Math.max(ce/2*Pe+Rt*Zt.x,!Ke&&yt>.001?Wa+yo:0),no=((En=pe.pulled)==null?void 0:En.sx)??1,to=((Kn=pe.pulled)==null?void 0:Kn.sy)??1,Jo=Fa>0?Fa:no===1&&to===1?0:Math.max(ce,S)<=ot.smallUntil?ot.smallStretchMax:ot.stretchMax,Ve=h?Math.ceil(Jr(S)/4)+3:0,fe=I.current.optics,ha=((fe==null?void 0:fe.shadow)??1)>0,Wn=(h?34:34*.6)*Math.max(.05,(fe==null?void 0:fe.shadowSoftness)??1)*1.5,Ha=((h?22:22*.5)*Math.max(0,(fe==null?void 0:fe.shadowOffset)??1)*1.6+Wn)/On,gn=ha&&((fe==null?void 0:fe.shadowSoftness)??1)>1?Math.ceil(wo*Wn/On)+8:0,Oe=(fe==null?void 0:fe.bendMode)!=="bezel"?0:fe.bendDepth===void 0?Math.min(.3*Math.min(ce,S),36):G(fe.bendDepth)*Math.min(ce,S)/2,Xe=Oe>0?{depth:Oe,bend:((fe==null?void 0:fe.refraction)??2)*.5*Oe,zoom:fe==null?void 0:fe.zoom,split:.2*Math.max(0,(fe==null?void 0:fe.dispersion)??.6),shine:fe==null?void 0:fe.rimShine}:void 0,$t=Xe&&Xe.bend<0?Math.ceil(-Xe.bend)+2:0,La=Ue?I.current.surfacedDark:I.current.surfaced,ge=La&&La!=="liquid"?ti(La,ce,wo,Ue,I.current.floating,I.current.amount):void 0;ge&&I.current.squircle&&(ge.squircle=!0,ge.tint=vt,Fe==null||Fe.apply(ge,vt&&Nr(vt.color,vt.alpha)));const Ga=ge?Math.ceil(2.5*Math.max(Ea.frost,ge.frost??0,ge.shadow.sigma))+2:0,xn=!ge&&(fe!=null&&fe.frame)?Oi(Ue):void 0,Hn=xn?ne?14:26:0,Gn=Ne=>Math.max(8,Ga,Hn,Math.ceil(da*(1+Ne)-ce/2+2),Ve,Mo,gn,$t,Ko?Math.ceil(Math.abs(Ko))+10:0),qn=Ne=>Math.max(10,Ga,Hn,Math.ceil(yo*(1+Ne)-S/2+2),Ve,Math.ceil(gn/3),$t,Io?Math.ceil(Io)+10:0),st=Gn(Jo),oo=qn(Jo),so=Math.max(ge?Ga+ge.shadow.y:ha?Math.round(wo*Math.max(.8,Ha+.08)+4)+(gn?8:0):oo,$t),Et=oo+(ae>0||Ae>0?(Es-(Math.ceil(S)+oo+so)%Es)%Es:0),is=Jo?{x:st-Gn(0),top:oo-qn(0)}:void 0,qa=ae>0&&!ne?(Ts-(Math.ceil(ce)+2*st)%Ts)%Ts:0,ro=`${st+ce/2}px ${Et+S/2}px`,Ya=no===1&&to===1?"":`${(1/no).toFixed(6)} ${(1/to).toFixed(6)}`;(Ya!==un||Ya&&ro!==Ra)&&(Re.style.transformOrigin=Ra=ro,Re.style.scale=un=Ya);const ma=W.getBoundingClientRect(),pa=G(sa.x),Yn=wo/On,Ba=ft(On*.42,62,pa),vn=ue===null?999:ue*(yo/(S/2)),ja=Be?Be.map(Ne=>Ne*(yo/(S/2))):void 0,{optics:z,covers:ls}=I.current,Ao=ls||(ge==null?void 0:ge.kitLight)!==void 0?xo:0,Ka=Ao?ft(I.current.tint,Math.max(I.current.tint,Nn.tint),Ao):I.current.tint,cs=Ao?ft(I.current.blur,Math.max(I.current.blur,Nn.blur),Ao):I.current.blur,bn=G(Ue?((Vn=z==null?void 0:z.dark)==null?void 0:Vn.tint)??Ka:Ka);(ge==null?void 0:ge.kitLight)!==void 0&&(ge.kitLight=bn);const wn=Math.max(G((z==null?void 0:z.light)??1,0,3),1e-4),Eo=S*.34*to*qo(0,.15,yt)*(1-qo(.8,1,yt)),yn=Math.hypot(yo*to,Mt*Pe*no/2)-yo*to,Va=Ke?ze.flatMap((Ne,io)=>{var Kt;const pt=Math.min(((Kt=Sa[io])==null?void 0:Kt.x)??0,1+Go.overshoot),kt=ft(Go.seed,1,qo(0,Math.min(1,Go.grown+io*Go.grownStep),pt)),lo=ft(ft(ze[0].x,Ne.x,G(Go.from)),Ne.x,pt);if(In(io,lo-Ne.x,kt,G(pt)),pt<=.001)return[];const Lo=wo*Go.softness*qo(0,.15,pt)*(1-qo(.8,1,pt));return[{x:lo,y:Ne.y+bo/2,r:Ne.r*kt,k:Lo*(1-.6*ia)}]}):void 0,jn=H?new Map:void 0;return{left:-st-W.clientLeft,top:-Et-W.clientTop,width:ce+2*st+qa,height:S+Et+so,room:is,unit:Yn,cx:st+ce/2,cy:Et+S/2-bo/2,hx:((ce/2-Mt/2)*Pe+Rt*Zt.x)*no+jt/2,hy:yo*to+bo/2,radius:vn,corners:ja,bodyX:-Mt/2*Pe*no+_o*jt/2,droplets:Va,droplet:!Ke&&yt>.001?{x:Wa*no,r:yo*to,k:ft(Eo,Math.min(Eo,4*yn),ia)}:void 0,bevel:(ue===null?Ba:Math.min(Ba,vn/Yn*1.2))*Math.max(.05,(z==null?void 0:z.bevel)??1),band:ue===null||ee?void 0:Ba*.35*Math.max(.05,(z==null?void 0:z.bendDepth)??1),face:ge,frame:xn,shadow:.12*ft(.55,1,pa)*Math.max(0,(z==null?void 0:z.shadow)??1)/wn,shadowSoftness:34*ft(.6,1,pa)*Math.max(.05,(z==null?void 0:z.shadowSoftness)??1),shadowOffset:22*ft(.5,1,pa)*Math.max(0,(z==null?void 0:z.shadowOffset)??1),shadowFlush:z==null?void 0:z.shadowFlush,strength:wn,tune:z&&{rim:z.rim,rimWidth:z.rimWidth,fresnel:z.fresnel,inner:z.inner,reflection:z.reflection,caustic:z.caustic,mirror:z.mirror,bendCurve:z.bendCurve,bendDepth:z.bendDepth,saturation:z.saturation,frostEdge:z.frostEdge},color:on(dt[0],dt[1],ht),border:nt?on(nt[0],nt[1],ht):void 0,borderAlpha:de?na:void 0,borderWidth:de?z==null?void 0:z.borderWidth:void 0,outline:de&&Gt?{...Gt,width:Math.max(0,(z==null?void 0:z.outlineWidth)??1)}:void 0,surface:be,edgeClear:.2,cursorLight:(z==null?void 0:z.cursorLight)??!0,pointerLight:(z==null?void 0:z.pointerLight)??!0,reflection:de?{height:wo,live:m,paint:(Ne,io)=>{const pt=W.getBoundingClientRect(),kt={left:pt.left+(pt.width-ce)/2-st,top:pt.top+(pt.height-S)/2-Et,width:ce+2*st+qa,height:S+Et+so};Vr(Ne,(u?W.closest(u):null)??document.body,kt,io,{skip:lo=>lo===W||lo.hasAttribute("data-glass-skip")||!!y&&lo.matches(y),onStale:eo,seen:jn})}}:void 0,refraction:de?{front:!1,paint:(Ne,io,pt)=>{Ne.translate(st,Et);const kt=Qr(be),lo=kt!==C.fill;C.fill=kt;const Lo=(u?W.closest(u):null)??document.body,Kt=W.getBoundingClientRect(),gt=Kt.left+(Kt.width-ce)/2,At=Kt.top+(Kt.height-S)/2,oe=Ne.canvas,Bo=`${oe.width}:${oe.height}:${Math.round(gt*2)}:${Math.round(At*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Lt=performance.now();C.ctx||(C.ctx=C.canvas.getContext("2d"));const $e={left:gt-st,top:At-Et,right:gt+ce+st,bottom:At+S+so},Wt=gt-C.lx+scrollX-C.sx,Bt=At-C.ly+scrollY-C.sy,co=C.pinned.filter(Tt=>{const Jt=Tt.getBoundingClientRect();return Jt.width>0&&Jt.height>0&&Jt.right>$e.left&&Jt.left<$e.right&&Jt.bottom>$e.top&&Jt.top<$e.bottom}),uo=scrollX===C.sx&&scrollY===C.sy?co.every(Tt=>C.painted.includes(Tt)):C.rigid&&!co.length&&!C.pins.some(Tt=>Tt.right>Wt-st&&Tt.left<Wt+ce+st&&Tt.bottom>Bt-Et&&Tt.top<Bt+S+so),Pt=!m&&uo&&C.size===`${oe.width}:${oe.height}`&&Math.abs(Wt)<.05&&Math.abs(Bt)<.05,Ee=Ne.getTransform(),Po=Bo!==C.key,Ge=!m&&C.ex+C.ey>0&&uo&&Ee.a===C.a&&Ee.d===C.d&&Wt-st>C.box.left-.05&&Bt-Et>C.box.top-.05&&Wt+ce+st<C.box.right+.05&&Bt+S+so<C.box.bottom+.05,at=C.scrolled;C.scrolled=!1,C.near!==pe.near&&(C.near=pe.near,C.stale=!0);const Vt=Lt-C.at>(m?12:120),Jn=Pt&&at;let Ce=!1;const Qo=!!C.ctx&&(C.stale||(Ge?lo:Po&&!Pt||Vt&&!Jn));if(clearTimeout(C.timer),C.timer=0,C.ctx&&Qo){C.stale=!1,C.key=Bo,C.at=Lt,C.size=`${oe.width}:${oe.height}`,C.lx=gt,C.ly=At,C.sx=scrollX,C.sy=scrollY;const Tt=m?0:ae,Jt=m?0:Ae,ga=Math.round(Tt*Ee.a),xa=Math.round(Jt*Ee.d);C.ex=ga,C.ey=xa,C.a=Ee.a,C.d=Ee.d,C.e=Ee.e,C.f=Ee.f,C.box={left:-st-Tt,top:-Et-Jt,right:ce+st+Tt,bottom:S+so+Jt};const e={left:$e.left-Tt,top:$e.top-Jt,right:$e.right+Tt,bottom:$e.bottom+Jt};(C.canvas.width!==oe.width+2*ga||C.canvas.height!==oe.height+2*xa)&&(C.canvas.width=oe.width+2*ga,C.canvas.height=oe.height+2*xa);const o=C.others<4||C.taken%24<2;C.taken++,o||(C.notes.length=0);const s=o?xi(C.ctx,C.notes):C.ctx;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,C.canvas.width,C.canvas.height),s.setTransform(Ee.a,Ee.b,Ee.c,Ee.d,Ee.e+ga,Ee.f+xa);const r={pinned:[],touched:!1,loose:!1,text:!1,within:{left:gt,top:At,right:gt+ce,bottom:At+S}};Ds(s,Lo,{origin:{left:gt,top:At},region:e,pinnedIn:$e,skip:c=>{var l;return c===W||c.hasAttribute("data-glass-skip")||!!((l=pe.near)!=null&&l.includes(c))||!!y&&c.matches(y)},onStale:()=>{C.stale=!0,pe.dirty=!0,Me.wake()},found:r,seen:jn}),Ce=o&&vi(),o&&(C.others=Ce?0:C.others+1),Ce||C.changes++,(I.current.covers||I.current.surfaced==="hybrid")&&dn(r.text),Fe&&ka({x:Ee.e+ga,y:Ee.f+xa,a:Ee.a,d:Ee.d}),C.pinned=r.pinned,C.rigid=!r.loose,C.painted=[],C.pins=[];for(const c of r.touched?r.pinned:[]){const l=c.getBoundingClientRect();l.width>0&&l.height>0&&l.right>$e.left&&l.left<$e.right&&l.bottom>$e.top&&l.top<$e.bottom&&(C.painted.push(c),C.pins.push({left:l.left-gt,top:l.top-At,right:l.right-gt,bottom:l.bottom-At}))}}const Pa=Ge&&!Qo,Ht=Pa?-Math.round(C.ex+C.a*Wt+C.e-Ee.e):-C.ex,Tn=Pa?-Math.round(C.ey+C.d*Bt+C.f-Ee.f):-C.ey,Sn=`${oe.width}:${oe.height}:${Ht}:${Tn}`,Rn=Sn!==C.read;C.read=Sn;const Fn=lo||Rn||Qo&&!Ce;return(Fn||!pt)&&(Ne.fillStyle=kt,Ne.fillRect(-st,-Et,ce+2*st+qa,S+Et+so),Ne.save(),Ne.setTransform(1,0,0,1,0,0),Ne.drawImage(C.canvas,Ht,Tn),Ne.restore()),(Pa?!Pt||!at&&Lt-C.at>ss.after:Jn&&Vt&&!Qo)&&_i(Tt=>C.timer=Tt,()=>{C.stale=!0,pe.repaint=!0,Me.wake()}),Pa&&Rn&&(oi=Lt),Fn||Ce&&"same"},refract:ft(44,37,pa)*Math.max(0,(z==null?void 0:z.refraction)??1),magnify:Math.max(0,(z==null?void 0:z.magnify)??0),dispersion:Math.max(0,(z==null?void 0:z.dispersion)??.12),blurCenter:Math.max(0,(z==null?void 0:z.clearBlur)??.35),blurEdge:Math.max(0,(z==null?void 0:z.clearBlurEdge)??2.2),frost:ge?0:bn,blur:ge?ge.frost??Ea.frost:cs,blurMix:z==null?void 0:z.frostMix,radial:(z==null?void 0:z.bendMode)==="radial"?.065*Math.max(0,(z==null?void 0:z.refraction)??1):void 0,bezel:Xe}:void 0,screenX:ma.left+ma.width/2,screenY:ma.top+ma.height/2,scale:ma.width/Math.max(ce*no,.001)}},drawn:()=>{jo||(jo=!0,W.dataset.glassReady="")},lost:()=>{delete W.dataset.glassReady,jo||delete W.dataset.glassTone,pe.grow=1}},pn=()=>W.matches(":disabled, [aria-disabled='true']"),eo=()=>{pe.dirty=!0,Me.wake()};Le.current=eo,_e.current=()=>{!h||W.matches(":disabled")||(ee&&le.current==="merged"&&bt.x>=Ir?ca=!0:cn(),eo())},ye.current=()=>{!h||W.matches(":disabled")||(Yo&&(Zt.v+=ts.x,mo.v+=ts.y),go=Math.max(0,ve.current??zr),Me.light(pe),eo())},Ur.set(W,()=>{Me.light(pe),eo()}),Ls.set(W,(H,De,se)=>{Fa!==se&&(pe.dirty=!0),Fa=se,pe.pulled={x:0,y:0,sx:H,sy:De},pe.repaint=!0,Me.wake()});const rs=()=>{Ur.delete(W),Ls.delete(W)},_n=()=>{!h||pn()||(Ct=!0,Me.wake())},wt=()=>{Ct=!1,Me.wake()},vo=H=>{!h||H.pointerType!=="mouse"||pn()||(Yo=!0,eo())},fa=()=>{Ct=!1,Yo=!1,eo()},F=(g?W.closest(g):null)??W;F!==W&&(pe.pressArea=F),F.addEventListener("pointerdown",_n),F.addEventListener("pointerup",wt),F.addEventListener("pointercancel",wt),F.addEventListener("pointerenter",vo),F.addEventListener("pointerleave",fa);const $n=new IntersectionObserver(([H])=>{pe.visible=H.isIntersecting;const{width:De,height:se}=H.boundingClientRect;de&&pe.parts&&!pe.parts.includes("pass")&&De*se*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&Me.prepare(pe.parts=[...pe.parts,"pass"]),eo()});$n.observe(W);const Aa=new ResizeObserver(eo);Aa.observe(W),W.addEventListener("glass-measure",eo);const St=new MutationObserver(eo);St.observe(W,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});const Yt=H=>{const De=H.target instanceof Element?H.target:null;if(!De)C.scrolled=!0;else if(De.contains(W))C.stale=!0;else{const se=De.getBoundingClientRect(),Pe=Re.getBoundingClientRect();if(!(se.right>Pe.left&&se.left<Pe.right&&se.bottom>Pe.top&&se.top<Pe.bottom))return}pe.repaint=!0,Me.wake()};de&&addEventListener("scroll",Yt,{passive:!0,capture:!0});const _t=[];if(de){const{surfaced:H,surfacedDark:De,optics:se,squircle:Pe,restHeight:Rt}=I.current;let Ke=!1;if(H==="hybrid"){const[bo,jt,_o]=Me.resolveColor(As(W.parentElement));Ke=.2126*bo+.7152*jt+.0722*_o<=.5}const yt=Ke?De:H,Mt=!!yt&&yt!=="liquid";Mt?_t.push("face"):se!=null&&se.frame&&_t.push("frame"),Mt&&Ke&&_t.push("lit"),!Mt&&(se!=null&&se.bendMode)&&se.bendMode!=="edge"&&_t.push("bend"),(Pe||se!=null&&se.frame||se!=null&&se.bendMode||Rt!==void 0)&&_t.push("pass")}const mt=le.current==="merged"&&!!W.querySelector(':scope > :is([data-glass-drop="beside"], [data-glass-drop="above"])');return pe.parts=le.current==="apart"||mt?[..._t,"drops"]:_t,Me.add(pe),le.current==="merged"&&!mt&&Me.prepare([..._t,"drops"],!0),()=>{Me.remove(pe),clearTimeout(C.timer),clearTimeout(ko),clearTimeout(Vo),me.clearRect(0,0,Re.width,Re.height),$n.disconnect(),Aa.disconnect(),W.removeEventListener("glass-measure",eo),St.disconnect(),removeEventListener("scroll",Yt,{capture:!0}),F.removeEventListener("pointerdown",_n),F.removeEventListener("pointerup",wt),F.removeEventListener("pointercancel",wt),F.removeEventListener("pointerenter",vo),F.removeEventListener("pointerleave",fa),delete W.dataset.glassReady,delete W.dataset.glassTone,W.style.removeProperty("--glass-bend");for(const H of ze)for(const De of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])H.el.style.removeProperty(De);Re.style.scale="",Le.current=null,ye.current=null,_e.current=null,rs()}},[a,u,m,ae,Ae,ne,y,g,b,h,x,L]),ta.jsxs(ta.Fragment,{children:[ta.jsx(Wi,{}),ta.jsx("canvas",{ref:we,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}const _r=new WeakMap;function Gi(a,t,i,f,u,m,d,y){let g=_r.get(t);g||_r.set(t,g=new Map);let b=g.get(i);if(!b){const h=t.cloneNode(!0);h.removeAttribute("class"),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(m)),h.setAttribute("height",String(d)),h.style.color=i,b=new Image,b.onload=y,b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,g.set(i,b)}b.complete&&b.naturalWidth&&a.drawImage(b,f,u,m,d)}const os=a=>!!a&&a!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(a)&&!/\/\s*0\)$/.test(a);function qi(a,t,i,f,u,m){const d=i.getBoundingClientRect(),y=document.createRange(),g=(h,x)=>{if(x!=="uppercase"&&x!=="lowercase")return h;let M;try{M=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}return x==="uppercase"?h.toLocaleUpperCase(M):h.toLocaleLowerCase(M)},b=h=>{var k;if(h instanceof HTMLCanvasElement||h.hasAttribute("data-glass-highlight"))return;const x=getComputedStyle(h);if(x.display==="none"||x.visibility==="hidden")return;const M=h.getBoundingClientRect(),R=M.left-d.left,L=M.top-d.top;if(h instanceof SVGSVGElement){if(M.width<1||M.height<1)return;a&&Gi(a,h,u(x.color),R,L,M.width,M.height,m);return}if(a&&x.display!=="contents"&&M.width>1&&M.height>1){const P=x.backgroundColor,O=x.borderTopStyle==="none"?0:parseFloat(x.borderTopWidth)||0,J=O>0?x.borderTopColor:"",q=os(P)||os(J)?Math.min(parseFloat(x.borderTopLeftRadius)||0,M.width/2,M.height/2):0;os(P)&&(a.beginPath(),a.roundRect(R,L,M.width,M.height,q),a.fillStyle=P,a.fill()),os(J)&&(a.beginPath(),a.roundRect(R+O/2,L+O/2,M.width-O,M.height-O,Math.max(0,q-O/2)),a.lineWidth=O,a.strokeStyle=J,a.stroke())}for(const P of h.childNodes)if(P instanceof Element)b(P);else if(P.nodeType===Node.TEXT_NODE&&((k=P.textContent)!=null&&k.trim())){y.selectNodeContents(P);const O=y.getBoundingClientRect();if(O.width<1)continue;const J=g(P.textContent.trim(),x.textTransform);for(const q of[a,t]){if(!q)continue;q.font=`${x.fontStyle} ${x.fontWeight} ${x.fontSize} ${x.fontFamily}`,q.letterSpacing=x.letterSpacing==="normal"?"0px":x.letterSpacing,q.textAlign="left",q.textBaseline="alphabetic";const Z=q.measureText(J);q.fillStyle=q===a?u(x.color):f,q.fillText(J,O.left-d.left,O.top-d.top+(O.height-Z.fontBoundingBoxAscent-Z.fontBoundingBoxDescent)/2+Z.fontBoundingBoxAscent)}}};b(i)}const ut={settle:{response:.4,damping:.85},follow:{response:.2,damping:.85},size:{response:.25,damping:1},lift:16,magnify:.16,rise:{response:.25,damping:1},fade:{response:.4,damping:1},hang:.22,near:8,pull:32};function $r(a,t){const i=Math.max(a,t),f=i<120,u=f?0:G((Math.min(a,t)-44)/116),m=f?0:G((i-44)/116);return{scale:i>0?1+(16-12*u)/i:1,threshold:f?2e3:6e3+18e3*u,hold:{response:.262+.052*m,damping:.625},release:{response:.4-.04*m,damping:.375+.225*m}}}const Uo=(a=0)=>({x:a,v:0}),zo=(a,t,{response:i,damping:f},u,m=1)=>{const d=Ro(a,t,{omega:2*Math.PI/i,zeta:f},u);return!d||Math.abs(a.x-t)*m>=.01||Math.abs(a.v)*m>=.2?d:(a.x=t,a.v=0,!1)};function Wr(a,t,i){const f=G(a,t,i),u=(i-t)/3;return u>0?f+u*Math.tanh(.55*(a-f)/u):f}function Yi(){const a=Uo(1),t=Uo(1),i=Uo();let f=null,u=0,m=0,d=!1,y=0,g={w:1,h:1,x:0,by:{response:.444,damping:.56}};return{width:a,height:t,drift:i,reset:()=>{f=null,d=!1,u=m=y=0,a.x=t.x=1,i.x=a.v=t.v=i.v=0,g={...g,w:1,h:1,x:0}},step(h,x,M,R){y+=h;const L=x+i.x*a.x;if(f===null||y>.05+1e-9)d=!1,f=L,u=m=y=0;else if(y>=.4/120){const ke=f+.3*(L-f),xe=d?.3:1,Se=u+xe*((ke-f)/y-u);m+=xe*((Math.abs(Se)-Math.abs(u))/y-m),u=Se,f=ke,d=!0,y=0}const k=zo(a,g.w,g.by,h,M),P=zo(t,g.h,g.by,h,R),O=zo(i,g.x,g.by,h),J=G((Math.min(M,R)-37)/33),q=10+90*J,Z=.9-.15*J,re=1.1+.05*J,E=Math.abs(m)<.001?0:m/(2e3+500*J),X=Math.min(re,1+q/M),A=Math.max(Z,1-q/R),K=Wr(1+E*(X-1),Math.max(Z,1-q/M),X),te=Wr(1+E*(A-1),A,Math.min(re,1+q/R));return g={w:K,h:te,x:(1-K)*M/2*(u<-.001?-1:1),by:{response:.444+.056*J,damping:.56+.34*J}},k||P||O||Math.abs(K-a.x)>1e-4||Math.abs(te-t.x)>1e-4}}}function ji(a,t){var Se;let i=a,f=t;const u=B=>{var Y;return((Y=i.slots[B])==null?void 0:Y.x)??i.w/2},m=Uo(u(f)),d=Uo(((Se=i.slots[f])==null?void 0:Se.w)??i.h);let y=m.x,g=d.x,b=ut.settle;const h=Uo(),x=Uo();let M=!1,R=0,L=!1,k=!1;const P=Yi();let O=!1,J=$r(i.w,i.h);const q=Uo(1),Z=Uo(),re=Uo(),E=Uo();let X={grow:1,x:0,y:0,strain:0},A=null;const K=B=>{const Y=ie=>!!ie&&B>=ie.x-ie.w/2&&B<ie.x+ie.w/2;return Y(i.slots[f])?f:i.slots.findIndex(Y)},te=B=>i.slots.reduce((Y,ie,we)=>Math.abs(ie.x-B)<Math.abs(u(Y)-B)?we:Y,0),ke=(B,Y,ie)=>{var we;y=Y,g=((we=i.slots[B])==null?void 0:we.w)??g,b=ie},xe=B=>{if(!A)return;const{from:Y}=A,ie=(ae,Ae,ne)=>{const I=ae-Ae,Le=G(ae,0,ne)-G(Ae,0,ne);return Math.sign(I)*Math.min(ut.pull/Math.max(1,ne),(Math.abs(I)-.75*Math.abs(Le))/J.threshold)},we=ie(B.x,Y.x,i.w),le=ie(B.y,Y.y,i.h);X={grow:J.scale,x:we*i.w,y:le*i.h,strain:Math.abs(we)-Math.abs(le)}};return{get selected(){return f},get held(){return!!A},get over(){return A?A.over:f},layout(B){i=B,J=$r(i.w,i.h),A||ke(f,u(f),ut.settle)},rest(B){f=B,ke(B,u(B),ut.settle),m.x=y,d.x=g,m.v=d.v=0},press(B){const Y=K(B.x);return Y<0||i.slots[Y].off?!1:(k=L=!1,A={index:Y,from:B,over:Y,dragged:!1},xe(B),ke(Y,u(Y),ut.settle),M=!0,R=0,!0)},move(B){var le;if(!A)return;const Y=B.x-A.from.x,ie=K(B.x);if(A.over=ie>=0?ie:te(B.x),xe(B),Y===0&&!A.dragged)return;A.dragged=!0;const we=(((le=i.slots[A.over])==null?void 0:le.w)??g)/2;ke(A.over,G(u(A.index)+Y,we,Math.max(we,i.w-we)),ut.follow)},release(B){if(!A)return f;const{over:Y}=A;return A=null,X={grow:1,x:0,y:0,strain:0},B&&i.slots[Y]&&!i.slots[Y].off&&(f=Y),ke(f,u(f),ut.settle),k=Math.abs(m.x-y)>=ut.near,L=!k,f},select(B){A||B===f||(f=B,ke(B,u(B),ut.settle))},step(B){const Y=zo(m,y,b,B),ie=zo(d,g,ut.size,B);k&&Math.abs(m.x-y)<ut.near&&(k=!1,L=!0),R+=B,L&&R>=ut.hang&&(M=L=!1);const we=zo(h,M?1:0,ut.rise,B,ut.lift),le=zo(x,M?1:0,M?ut.rise:ut.fade,B,2),ae=A?J.hold:J.release,Ae=zo(q,X.grow,ae,B,i.w),ne=zo(Z,X.x,ae,B),I=zo(re,X.y,ae,B),Le=zo(E,X.strain,ae,B,i.w),ye=Math.max(.01,q.x+E.x),ve=Math.max(.01,q.x-E.x);return M||we||le||O?O=P.step(B,i.w/2+Z.x*ye+(m.x-i.w/2)*ye,g+(M?ut.lift:0),i.h-8+(M?ut.lift:0)):P.reset(),{bar:{x:Z.x*ye,y:re.x*ve,sx:ye,sy:ve},lens:{x:m.x+P.drift.x*P.width.x,w:(d.x+ut.lift*h.x)*P.width.x,grow:ut.lift*h.x,sy:P.height.x},up:G(x.x),size:h.x,moving:Y||ie||we||le||Ae||ne||I||Le||O||k||L||!!A}}}}const Ki={pointerLight:!1},Vi=.25,Ss=80*1.35/120,Rs=4,Ji={x:40,y:40,fixedWidth:!0},Fs=.18,nn=40,Ut={x:32,top:20,bottom:44},Hr=.25,Qi=.6;function Zi(a,t,i,f){const u=it.useRef(null),m=it.useRef(null);it.useEffect(()=>{const d=a.current,y=d==null?void 0:d.querySelector("[data-glass-highlight]"),g=t.current,b=g==null?void 0:g.getContext("2d"),h=Zr();if(!d||!y||!g||!b||!h)return;const x=window.matchMedia("(prefers-reduced-motion: reduce)"),M=()=>[...d.querySelectorAll("[data-tab]")],R=()=>M().findIndex(S=>S.getAttribute("aria-current")==="page"),L=()=>({w:d.offsetWidth,h:d.offsetHeight,slots:M().map(S=>({x:S.offsetLeft+S.offsetWidth/2,w:S.offsetWidth+2*Rs}))});let k=L();const P=ji(k,Math.max(0,R()));let O=null,J=null,q=!1,Z=d.closest(".is-minimized")!==null;const re={canvas:document.createElement("canvas"),stale:!0},E={canvas:document.createElement("canvas"),stale:!0,shown:!1};let X=[1,1,1],A="";const K=()=>Math.min(window.devicePixelRatio||1,2),te=(S,ee,ue)=>{const Be=K();S.width=Math.max(1,Math.round(ee*Be)),S.height=Math.max(1,Math.round(ue*Be));const be=S.getContext("2d");return be.setTransform(Be,0,0,Be,0,0),be},ke=()=>{const S=d.getBoundingClientRect();return{left:S.left+S.width/2-((O==null?void 0:O.bar.x)??0)-k.w/2,top:S.top+S.height/2-((O==null?void 0:O.bar.y)??0)-k.h/2}},xe=()=>{re.stale=!1;const S=h.resolveColor(As(d.parentElement));X=[S[0],S[1],S[2]];const ee=Ut.x+nn,ue=Ut.bottom+nn,Be=ke(),be=te(re.canvas,k.w+2*ee,k.h+2*ue);be.fillStyle=Qr(X),be.fillRect(0,0,k.w+2*ee,k.h+2*ue),Ds(be,document.body,{origin:{left:Be.left-ee,top:Be.top-ue},region:{left:Be.left-ee,top:Be.top-ue,right:Be.left+k.w+ee,bottom:Be.top+k.h+ue},skip:dt=>dt===d||dt.hasAttribute("data-glass-skip"),onStale:()=>{re.stale=!0,B()}})},Se=()=>{E.stale=E.shown=!1;const S=getComputedStyle(y),ee=S.color;A=S.backgroundColor;const ue=te(E.canvas,k.w,k.h),{translate:Be,scale:be}=d.style;d.style.translate=d.style.scale="",qi(ue,null,d,ee,()=>ee,()=>{E.stale=!0,B()}),d.style.translate=Be,d.style.scale=be},B=()=>{Ae.repaint=!0,h.wake()},Y=()=>{for(const S of["left","right","top","bottom","width","height","opacity"])y.style.removeProperty(S)},ie=()=>{J==null||J(),J=null,O=null,Y(),d.style.translate=d.style.scale="",delete d.dataset.glassMoving,g.style.opacity="0",Ms(d,1,1,Fs),Ae.dirty=!0,h.wake()},we=S=>{const ee=P.step(S);if(!ee.moving)return ie(),!1;O=ee;const{bar:ue,lens:Be,up:be}=ee;d.style.translate=`${ue.x.toFixed(3)}px ${ue.y.toFixed(3)}px`,d.style.scale=`${ue.sx.toFixed(5)} ${ue.sy.toFixed(5)}`,Ms(d,ue.sx,ue.sy,Fs);const dt=le(ee);return y.style.left=`${(Be.x-Be.w/2).toFixed(2)}px`,y.style.right="auto",y.style.top=`${((k.h-dt)/2).toFixed(2)}px`,y.style.bottom="auto",y.style.width=`${Be.w.toFixed(2)}px`,y.style.height=`${dt.toFixed(2)}px`,y.style.opacity=(1-be).toFixed(3),g.style.opacity=Math.min(1,be/Hr).toFixed(3),be>=Hr?d.dataset.glassMoving="":delete d.dataset.glassMoving,!0},le=S=>(k.h-2*Rs+S.lens.grow)*S.lens.sy,ae=()=>{J??(J=h.drive(we)),h.wake()},Ae={canvas:g,ctx:b,dirty:!1,visible:!1,step:(S,ee)=>(ee&&O&&(P.release(!1),P.rest(Math.max(0,R())),ie()),!!O),lens:()=>{const S=O;if(!S||S.up<.002)return null;const{bar:ee,lens:ue,up:Be}=S,be=le(S),dt=(k.h-2*Rs)/80,nt=k.w+2*Ut.x,na=k.h+Ut.top+Ut.bottom,Gt=ke();return{left:-32,top:-20,width:nt,height:na,unit:dt,cx:Ut.x+ue.x,cy:Ut.top+k.h/2,hx:ue.w/2,hy:be/2,radius:999,bodyX:0,face:ti("frosted",ue.w,be,d.dataset.glassTone==="dark"),bevel:62*Ss,shadow:.12,shadowSoftness:34*Ss,shadowOffset:22*Ss,cursorLight:!0,pointerLight:!0,strength:Math.max(Be,1e-4),color:X,surface:X,edgeClear:0,refraction:{paint:(Ue,vt,ht)=>{re.stale&&xe(),E.stale&&Se(),Ue.translate(Ut.x,Ut.top);const{w:It,h:Xt}=k;Ue.save(),Ue.translate(It/2,Xt/2),Ue.scale(1/ee.sx,1/ee.sy),Ue.translate(-It/2,-Xt/2),Ue.drawImage(re.canvas,-ee.x-Ut.x-nn,-ee.y-Ut.bottom-nn,It+2*(Ut.x+nn),Xt+2*(Ut.bottom+nn));const Ct=d.querySelector(":scope > canvas");if(Ct&&Ct!==g&&Ct.width>1&&Ue.drawImage(Li(Ct),parseFloat(Ct.style.left),parseFloat(Ct.style.top),parseFloat(Ct.style.width),parseFloat(Ct.style.height)),Ue.restore(),Be<1&&(Ue.globalAlpha=1-Be,Ue.fillStyle=A,Ue.beginPath(),Ue.roundRect(ue.x-ue.w/2,(Xt-be)/2,ue.w,be,Math.min(ue.w,be)/2),Ue.fill(),Ue.globalAlpha=1),ht&&E.shown)return"back";E.shown=!0,vt.translate(Ut.x,Ut.top),vt.drawImage(E.canvas,0,0,It,Xt)},refract:0,magnify:0,dispersion:0,tab:{lift:Math.max(Be,1e-4),size:S.size,zoom:1+ut.magnify*S.size,dark:d.dataset.glassTone==="dark"},blurCenter:0,blurEdge:0,frost:0},reflection:{height:k.h,paint:(Ue,vt)=>{Vr(Ue,document.body,{left:Gt.left-Ut.x,top:Gt.top-Ut.top,width:nt,height:na},vt,{skip:ht=>ht===g||ht.hasAttribute("data-glass-skip"),onStale:B})}},screenX:Gt.left+ee.x+k.w/2+(ue.x-k.w/2)*ee.sx,screenY:Gt.top+ee.y+k.h/2}},lost:()=>{q=!0,P.release(!1),ie()}};u.current=S=>{if(!(S<0||P.held||S===P.selected)){if(q||Z||x.matches||!Ae.visible){P.rest(S),O&&ie();return}O||(k=L(),P.layout(k),P.rest(P.selected)),re.stale=E.stale=!0,P.select(S),ae()}};let ne=null;m.current=S=>{if(S===Z)return;Z=S,Z&&(O||I!==-1)&&(je(),P.release(!1),P.rest(Math.max(0,R())),ie());let ee=Qi;ne??(ne=h.drive(ue=>(ee-=ue,d.dispatchEvent(new Event("glass-measure")),ee>0?!0:(ne=null,!1)))),h.wake()};let I=-1,Le={left:0,top:0},ye={time:-1/0,x:0,y:0};const ve=S=>({x:S.clientX-Le.left,y:S.clientY-Le.top}),_e=S=>{S.pointerId===I&&(P.move(ve(S)),ae())},je=()=>{I=-1,removeEventListener("pointermove",_e),removeEventListener("pointerup",zt),removeEventListener("pointercancel",zt)},zt=S=>{if(S.pointerId!==I)return;je();const ee=S.type==="pointerup",ue=P.release(ee);if(ae(),!ee)return;ye={time:performance.now(),x:S.clientX,y:S.clientY};const Be=M()[ue];Be&&(Be.click(),requestAnimationFrame(()=>{var be;return(be=u.current)==null?void 0:be.call(u,R())}))},ho=S=>{d.dataset.glassPointed="",!(S.button!==0||I!==-1||q||Z||x.matches||!Ae.visible)&&(O||(k=L(),P.layout(k),P.rest(Math.max(0,R()))),Le=ke(),re.stale=E.stale=!0,P.press(ve(S))&&(I=S.pointerId,addEventListener("pointermove",_e),addEventListener("pointerup",zt),addEventListener("pointercancel",zt),ae()))},Re=S=>{!S.isTrusted||S.detail===0||performance.now()-ye.time>500||!d.contains(S.target)&&Math.hypot(S.clientX-ye.x,S.clientY-ye.y)>12||(S.preventDefault(),S.stopPropagation())},W=()=>{delete d.dataset.glassPointed},me=S=>{I!==-1&&S.preventDefault()},Me=()=>{O&&(re.stale=!0,B())};d.addEventListener("pointerdown",ho),addEventListener("keydown",W,{capture:!0}),addEventListener("click",Re,{capture:!0}),d.addEventListener("dragstart",me),addEventListener("scroll",Me,{passive:!0,capture:!0});const de=new IntersectionObserver(([S])=>{Ae.visible=S.isIntersecting});de.observe(d);const ce=new ResizeObserver(()=>{d.offsetWidth===k.w&&d.offsetHeight===k.h||(k=L(),P.layout(k),re.stale=E.stale=!0,O||P.rest(P.selected))});return ce.observe(d),h.add(Ae),h.prepare(["tab","lit"]),Ms(d,1,1,Fs),()=>{je(),ie(),ne==null||ne(),h.remove(Ae),de.disconnect(),ce.disconnect(),d.removeEventListener("pointerdown",ho),removeEventListener("keydown",W,{capture:!0}),removeEventListener("click",Re,{capture:!0}),d.removeEventListener("dragstart",me),removeEventListener("scroll",Me,{capture:!0}),u.current=m.current=null}},[a,t]),it.useEffect(()=>{var d;(d=u.current)==null||d.call(u,i)},[i]),it.useEffect(()=>{var d;(d=m.current)==null||d.call(m,f)},[f])}const el={childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["open","hidden","aria-expanded","aria-pressed","aria-selected"]};function tl(a){it.useEffect(()=>{let t=0,i=0;const f=()=>{var d;return(d=a.current)==null?void 0:d.parentElement.dispatchEvent(new Event("scroll"))},u=new MutationObserver(d=>{const y=a.current;t||!y||d.every(g=>y.contains(g.target))||(t=window.setTimeout(()=>{t=0,f()},30))}),m=d=>{!(d.target instanceof Element)||d.target.contains(a.current)||(clearTimeout(i),i=window.setTimeout(f,140))};return u.observe(document.body,el),addEventListener("scroll",m,{passive:!0,capture:!0}),()=>{u.disconnect(),removeEventListener("scroll",m,{capture:!0}),clearTimeout(t),clearTimeout(i)}},[a])}function al({hostRef:a,index:t,collapsed:i}){const f=it.useRef(null);return Zi(a,f,t,i),tl(a),ta.jsxs(ta.Fragment,{children:[ta.jsx(Hi,{surface:"hybrid",floating:!0,swell:!1,flash:Vi,slack:Ji,optics:Ki}),ta.jsx("canvas",{ref:f,"aria-hidden":"true",style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0,opacity:0}})]})}export{al as default};
