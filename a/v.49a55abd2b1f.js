var kp=globalThis.crypto.subtle,Hp=new TextEncoder;var Vp=s=>Hp.encode("v1|"+s);async function Zh(s,e,t){return new Uint8Array(await kp.decrypt({name:"AES-GCM",iv:t.subarray(0,12),additionalData:Vp(e),tagLength:128},s,t.subarray(12)))}var Gp=s=>new Promise(e=>setTimeout(e,s)),Wp=()=>navigator.onLine===!1?new Promise(s=>{let e=()=>{removeEventListener("online",e),s()};addEventListener("online",e),setTimeout(e,15e3)}):null;async function Xp(s,e,t,n){let i=new AbortController,r=0,a=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};a();let o=0;try{let l=await fetch(s,{signal:i.signal,cache:n?"reload":"default",credentials:"same-origin"});if(!l.ok)throw Object.assign(new Error("HTTP "+l.status),{gone:l.status===404||l.status===410});let c=new Uint8Array(e),u=l.body&&l.body.getReader?l.body.getReader():null;if(u)for(;;){let{done:h,value:d}=await u.read();if(h)break;if(a(),o+d.length>e)throw u.cancel().catch(()=>{}),Object.assign(new Error("tamaño inesperado"),{damaged:!0});c.set(d,o),o+=d.length,t(d.length)}else{let h=new Uint8Array(await l.arrayBuffer());if(h.length!==e)throw Object.assign(new Error("tamaño inesperado"),{damaged:!0});c.set(h),o=e,t(e)}if(o!==e)throw new Error("descarga incompleta");return c}catch(l){throw t(-o),l}finally{clearTimeout(r)}}async function Rc(s,e,t,n,i=()=>{},r=5){for(let a=0;;a++)try{let o=await Xp(e,n,i,a>0);try{return await Zh(s,t,o)}catch{throw i(-n),Object.assign(new Error("trozo dañado"),{damaged:!0})}}catch(o){if(a+1>=r||o.gone&&a>=2||o.damaged&&a>=1){let l=new Error(o.damaged?"dañado":"red");throw l.net=!o.damaged,l.damaged=!!o.damaged,l.gone=!!o.gone,l.cause=o,l}await Wp(),await Gp(Math.min(6e3,400*2**a)*(.8+Math.random()*.4))}}async function Cc(s){let e=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}var oo=class{constructor({key:e,at:t,set:n,onProgress:i}){Object.assign(this,{key:e,at:t,set:n,onProgress:i}),this.total=n.chunks.reduce((a,o)=>a+o.size,0),this.done=0,this.off=[];let r=0;for(let a of n.chunks)this.off.push(r),r+=a.size-28;this.assets=new Map(n.assets.map(a=>[a.name,a])),this.left=n.chunks.map(()=>0);for(let a of n.assets)for(let o of this.span(a))this.left[o]++;this.slot=n.chunks.map(()=>{let a={};return a.p=new Promise((o,l)=>{a.ok=o,a.ko=l}),a.p.catch(()=>{}),a}),this.next=0,this.stopped=!1,this.failed=null;for(let a=0;a<4;a++)this.run()}span(e){let t=[];for(let n=0;n<this.off.length;n++){let i=this.off[n],r=i+this.set.chunks[n].size-28;e.off<r&&e.off+e.len>i&&t.push(n)}return t}async run(){for(;!this.stopped&&this.next<this.slot.length;){let e=this.next++,t=this.set.chunks[e];try{let n=await Rc(this.key,this.at(t.file),"d|"+t.id,t.size,i=>{this.done+=i,this.onProgress&&this.onProgress(this.done,this.total)});this.slot[e].ok(n),this.slot[e].u=1}catch(n){this.stopped=!0,this.failed=n;for(let i of this.slot)i.ko(n)}}}stop(){this.stopped=!0}has(e){return this.assets.has(e)}mime(e){return this.assets.get(e).mime}async get(e){let t=this.assets.get(e);if(!t)return null;let n=new Uint8Array(t.len);for(let i of this.span(t)){let r=await this.slot[i].p,a=this.off[i],o=Math.max(t.off,a),l=Math.min(t.off+t.len,a+r.length);n.set(r.subarray(o-a,l-a),o-t.off),--this.left[i]===0&&(this.slot[i].p=null)}return t.gz&&(n=await Cc(n)),n}};var Ln=Math.PI/180,gt=(s,e,t)=>Math.max(e,Math.min(t,s)),wy=Math.PI*2,un=(s,e=2)=>s.toFixed(e).replace(".",",").replace("-","−"),bi=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Bs=s=>Math.atan2(Math.sin(s),Math.cos(s));var lo=()=>new Promise(s=>{let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),s()},e.port2.postMessage(0)}),co=()=>new Promise(s=>{let e=!1,t=()=>{e||(e=!0,s())};requestAnimationFrame(t),setTimeout(t,60)}),uo=s=>(s=s.slice().sort((e,t)=>e-t),s[s.length>>1]);async function ho(s,e){let t=new Blob([s],{type:e}),n={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{return await createImageBitmap(t,n)}catch{try{return await createImageBitmap(t)}catch{}}let i=URL.createObjectURL(t),r=new Image;try{await new Promise((a,o)=>{r.onload=a,r.onerror=()=>o(new Error("imagen ilegible")),r.src=i})}finally{URL.revokeObjectURL(i)}return r}var qp="http://www.w3.org/2000/svg",et=(s,e={},t=[])=>{let n=document.createElementNS(qp,s);for(let i in e)e[i]!==void 0&&n.setAttribute(i,e[i]);for(let i of t)n.append(i);return n},he=(s,e={},t=[])=>{let n=document.createElement(s);for(let i in e)i==="text"?n.textContent=e[i]:i.startsWith("on")?n.addEventListener(i.slice(2),e[i]):e[i]!==void 0&&e[i]!==!1&&n.setAttribute(i,e[i]===!0?"":e[i]);for(let i of[].concat(t))i&&n.append(i);return n};var sn=s=>+s.toFixed(3),fo=s=>`${sn(s[0])} ${sn(-s[1])}`,ri=(s,e=!0)=>"M"+s.map(fo).join("L")+(e?"Z":""),Yp=(s,e,t,n,i,r)=>et("rect",{x:sn(s),y:sn(-n),width:sn(t-s),height:sn(n-e),class:i,rx:r}),na=(s,e,t)=>et("path",{d:ri([s,e],!1),class:t}),Kp=(s,e,t,n)=>et("circle",{cx:sn(s),cy:sn(-e),r:t,class:n}),$p=(s,e,t,n,i)=>et("ellipse",{cx:sn(s),cy:sn(-e),rx:t,ry:n,class:i});function Zp(s){let e=[];e.push(et("path",{d:s.walls.map(t=>t.map(n=>ri(n)).join("")).join(""),class:"wall","fill-rule":"evenodd"}));for(let t of s.windows){let n=(i,r)=>[i[0]+t.n[0]*r,i[1]+t.n[1]*r];e.push(et("path",{d:ri([n(t.a,-.005),n(t.b,-.005),n(t.b,t.t+.005),n(t.a,t.t+.005)]),class:"win"}),na(n(t.a,t.t/2),n(t.b,t.t/2),"pane"))}for(let t of s.doors){let n=Math.atan2(t.shut[1]-t.h[1],t.shut[0]-t.h[0]),i=Math.atan2(t.open[1]-t.h[1],t.open[0]-t.h[0]),r=Math.sin(i-n)<0;e.push(et("path",{d:`M${fo(t.shut)}A${t.w} ${t.w} 0 0 ${r?1:0} ${fo(t.open)}`,class:"swing"}),na(t.h,t.open,"leaf"))}return e}var Jp={r:(s,e,t,n,i,r)=>Yp(s,e,t,n,i,r),c:Kp,e:$p,l:(s,e,t,n,i)=>na([s,e],[t,n],i)},jp=s=>s.furn.map(([e,...t])=>Jp[e](...t));function Jh(s){let{host:e,plan:t}=s,n=et("svg",{class:"plan",role:"group","aria-label":"Plano de la vivienda"}),i=et("g",{class:"world"}),r=et("g",{class:"top"});n.append(i,r),e.append(n);let a=(F,le)=>{let ge=et("g",{class:F},le);return i.append(ge),ge},o=new Map;a("floors",t.rooms.map(F=>{let le=et("path",{d:ri(F.poly),class:"room","data-room":F.id,role:"button",tabindex:F.closet?"-1":"0","aria-label":`${F.name}, ${un(F.area)} metros cuadrados`});return o.set(F.id,{...F,e:le}),le})),t.closet3&&i.append(et("path",{d:ri(t.closet3),class:"cl3"}));let l=a("furn",jp(t));a("beams",t.beams.map(([F,le])=>na(F,le,"beam"))),a("base",[...Zp(t),...t.fronts.map(([F,le])=>na(F,le,"front"))]);let c=et("path",{class:"sel"});i.append(c);let u=F=>[(F.a[0]+F.b[0])/2,(F.a[1]+F.b[1])/2],h=F=>Math.hypot(F.b[0]-F.a[0],F.b[1]-F.a[1]),f=t.dims.filter((F,le)=>!t.dims.some((ge,ye)=>ge!==F&&Math.abs(h(ge)-h(F))<.006&&Math.hypot(u(ge)[0]-u(F)[0],u(ge)[1]-u(F)[1])<1.2&&(Math.abs(ge.off)<Math.abs(F.off)||Math.abs(ge.off)===Math.abs(F.off)&&ye<le))).map(F=>{let le=Math.hypot(F.b[0]-F.a[0],F.b[1]-F.a[1]),ge=[(F.b[0]-F.a[0])/le,(F.b[1]-F.a[1])/le],ye=[-ge[1],ge[0]],Le=[F.a[0]+ye[0]*F.off,F.a[1]+ye[1]*F.off],je=[F.b[0]+ye[0]*F.off,F.b[1]+ye[1]*F.off];return{...F,L:le,u:ge,n:ye,pa:Le,pb:je,sg:Math.sign(F.off)||1,txt:F.label||un(le)}}),x=a("dims",f.map(F=>{let le=ri([F.pa,F.pb],!1);if(F.off)for(let[ge,ye]of[[F.pa,F.a],[F.pb,F.b]])le+=ri([[ye[0]+F.n[0]*.03*F.sg,ye[1]+F.n[1]*.03*F.sg],[ge[0]+F.n[0]*.08*F.sg,ge[1]+F.n[1]*.08*F.sg]],!1);for(let ge of[F.pa,F.pb]){let ye=[(F.u[0]+F.n[0])*.055,(F.u[1]+F.n[1])*.055];le+=ri([[ge[0]-ye[0],ge[1]-ye[1]],[ge[0]+ye[0],ge[1]+ye[1]]],!1)}return F.l=et("path",{d:le,class:"dim"})})),S=et("g",{class:"me"},[et("path",{class:"cone"}),et("circle",{r:.13})]);S.setAttribute("visibility","hidden"),i.append(S);let p=t.rooms.map(F=>{let le=F.poly.map(je=>je[0]),ge=et("text",{class:"rn"}),ye=et("text",{class:"ra"});ye.textContent=un(F.area)+" m²";let Le=et("g",{class:"lab"+(F.closet?" cl":"")},[ge,ye]);return r.append(Le),{r:F,g:Le,n:ge,a:ye,wide:F.wide||(Math.max(...le)-Math.min(...le))*(F.closet?1:.92),at:F.label,long:F.closet&&F.short||F.name,short:F.tiny||F.short||F.name}}),g=t.closet3&&t.closet3Name?(()=>{let F=et("text",{class:"rn"}),le=et("g",{class:"lab cl"},[F]);return F.textContent=t.closet3Name,r.append(le),{g:le,at:t.closet3.reduce((ge,ye)=>[ge[0]+ye[0]/4,ge[1]+ye[1]/4],[0,0])}})():null;if(t.entry){let[F,le]=t.entry;i.append(et("path",{d:`M${fo([F,le-.95])}V${sn(-(le-.44))}`,class:"entry"}),et("path",{d:ri([[F-.09,le-.5],[F,le-.34],[F+.09,le-.5]]),class:"entryh"}))}let R=t.entry?et("text",{class:"et"}):null;R&&(R.textContent=t.entryName||"",r.append(R));for(let F of f)F.t=et("text",{class:"dt"}),F.t.textContent=F.txt,r.append(F.t);let T=f.slice().sort((F,le)=>F.small-le.small||(le.off!==0)-(F.off!==0)||le.L-F.L),E=1,C=1,M=40,m=0,A=0,z=40,I=!0,k=null,w=0,N=0,W=!1,Y=()=>Math.max(z*8,260),se=(F,le)=>F.length*le*.49;function J(){let F=s.area(),le=I?.5:.1,[ge,ye,Le,je]=t.bounds,Mt=Le-ge+2*le,At=je-ye+2*le,xt=Math.max(60,E-F.left-F.right),B=Math.max(60,C-F.top-F.bottom),Wt=Math.min(xt/Mt,B/At,110);return{k:Wt,tx:F.left+xt/2-(ge+Le)/2*Wt,ty:F.top+B/2+(ye+je)/2*Wt}}function ue(){let[F,le,ge,ye]=t.bounds;M=gt(M,z*.7,Y());let Le=E/2,je=C/2;m=gt(m,Le-ge*M,Le-F*M),A=gt(A,je+le*M,je+ye*M)}let ee=(F,le)=>F.setAttribute("visibility",le?"visible":"hidden"),re=(F,le,ge,ye=!0)=>{ee(F,ye),ye&&F.setAttribute("transform",`translate(${le.toFixed(1)} ${ge.toFixed(1)})`)};function Ee(){w=0,i.setAttribute("transform",`matrix(${M} 0 0 ${M} ${m} ${A})`);let F=Le=>[m+Le[0]*M,A-Le[1]*M],le=gt(9.5+M*.1,12.5,18);n.style.setProperty("--fs",le.toFixed(1)+"px");let ge=[],ye=Le=>ge.some(je=>Math.abs(je[0]-Le[0])<je[2]+Le[2]&&Math.abs(je[1]-Le[1])<je[3]+Le[3]);for(let Le of p){let[je,Mt]=F(Le.at),At=Le.wide*M,xt=se(Le.long,Le.r.closet?14:le)<At-(Le.r.closet?8:0)?Le.long:!Le.r.closet&&se(Le.short,le)<At+4?Le.short:"";Le.n.textContent!==xt&&(Le.n.textContent=xt);let B=Le.r.closet;Le.a.setAttribute("y",(le*1.12).toFixed(1)),re(Le.g,je,Mt+(B?le*.33:-le*.1),!!xt),Le.a.setAttribute("visibility",B||!xt?"hidden":"inherit"),xt&&ge.push(B?[je,Mt,se(xt,13)/2,8]:[je,Mt+le*.3,Math.max(se(xt,le),se(Le.a.textContent,le))/2,le*1.05])}if(g){let[Le,je]=F(g.at);re(g.g,Le,je+le*.33,2.08*M>62)}if(R){let[Le,je]=F([t.entry[0]-.16,t.entry[1]-.72]);re(R,Le,je+4,M>24)}for(let Le of T){let je=Le.L*M,Mt=se(Le.txt,13),At=I&&je>Mt+(Le.small?26:12)&&!(Le.small&&M<62),xt=null,[B,Wt]=F(Le.pa),[It,Nt]=F(Le.pb),Me=Le.off>=0?1:-1;if(At){let Be=Math.abs(Le.u[0]),nt=Math.abs(Le.u[1]);for(let y of[.5,.34,.66,.2,.8]){if(y!==.5&&Math.min(y,1-y)*je<Mt/2+4)continue;let v=[B+(It-B)*y+Le.n[0]*Me*9,Wt+(Nt-Wt)*y-Le.n[1]*Me*9,(Mt*Be+13*nt)/2,(Mt*nt+13*Be)/2];if(!ye(v)){xt=v;break}}At=!!xt}if(ee(Le.l,At),ee(Le.t,At),!At)continue;ge.push(xt);let zt=Math.atan2(Nt-Wt,It-B)*180/Math.PI;zt>90&&(zt-=180),zt<=-90&&(zt+=180),Le.t.setAttribute("transform",`translate(${xt[0].toFixed(1)} ${xt[1].toFixed(1)}) rotate(${zt.toFixed(1)})`)}s.onView&&s.onView(M)}let we=()=>{w||(w=requestAnimationFrame(Ee))};function lt(F,le=320){if(cancelAnimationFrame(N),bi()||!le){({k:M,tx:m,ty:A}=F),ue(),we();return}let ge={k:M,tx:m,ty:A},ye=performance.now(),Le=(Mt,At,xt)=>(At-xt)/Mt,je=Mt=>{let At=1-(1-gt((Mt-ye)/le,0,1))**3;M=ge.k*(F.k/ge.k)**At;let xt=(B,Wt,It)=>B-(Le(ge.k,B,Wt)+(Le(F.k,B,It)-Le(ge.k,B,Wt))*At)*M;m=xt(E/2,ge.tx,F.tx),A=xt(C/2,ge.ty,F.ty),we(),At<1&&(N=requestAnimationFrame(je))};N=requestAnimationFrame(je)}function oe(F){W=!1;let le=J();z=le.k,lt(le,F)}function Pe(){E=Math.max(1,e.clientWidth),C=Math.max(1,e.clientHeight),n.setAttribute("viewBox",`0 0 ${E} ${C}`);let F=J();z=F.k,W?ue():(cancelAnimationFrame(N),{k:M,tx:m,ty:A}=F),we()}function Fe(F,le=E/2,ge=C/2){cancelAnimationFrame(N);let ye=gt(M*F,z*.7,Y());m=le-(le-m)*ye/M,A=ge-(ge-A)*ye/M,M=ye,W=!0,ue(),we()}function qe(F,le){k=F&&o.has(F)?F:null;for(let[ge,ye]of o)ye.e.classList.toggle("on",ge===k),ye.e.setAttribute("aria-pressed",ge===k);c.setAttribute("d",k?ri(o.get(k).poly):""),le||s.onSelect(k)}let fe=new Map,Re=null,tt=null,Ge=0,_t=F=>{let le=n.getBoundingClientRect();return[F.clientX-le.left,F.clientY-le.top]};n.addEventListener("pointerdown",F=>{cancelAnimationFrame(N),fe.set(F.pointerId,_t(F)),fe.size===1?Re={p:_t(F),t:performance.now(),room:F.target.closest&&F.target.closest("[data-room]")}:Re&&(Re.moved=!0),tt=null;try{n.setPointerCapture(F.pointerId)}catch{}}),n.addEventListener("pointermove",F=>{let le=fe.get(F.pointerId);if(!le)return;let ge=_t(F);if(fe.set(F.pointerId,ge),Re&&!Re.moved&&Math.hypot(ge[0]-Re.p[0],ge[1]-Re.p[1])>(F.pointerType==="touch"?9:4)&&(Re.moved=!0),!(!Re||!Re.moved))if(fe.size===1)m+=ge[0]-le[0],A+=ge[1]-le[1],W=!0,ue(),we();else{let[ye,Le]=[...fe.values()],je=Math.hypot(ye[0]-Le[0],ye[1]-Le[1]),Mt=[(ye[0]+Le[0])/2,(ye[1]+Le[1])/2];tt&&(m+=Mt[0]-tt.m[0],A+=Mt[1]-tt.m[1],Fe(je/tt.d,Mt[0],Mt[1])),tt={d:je,m:Mt}}});let vt=F=>{if(!fe.delete(F.pointerId)||(tt=null,fe.size))return;let le=Re;if(Re=null,!le||le.moved||F.type!=="pointerup"||performance.now()-le.t>700)return;let ge=performance.now();if(ge-Ge<300){let ye=_t(F);Fe(1.8,ye[0],ye[1]),Ge=0;return}Ge=ge,qe(le.room?le.room.dataset.room:null)};n.addEventListener("pointerup",vt),n.addEventListener("pointercancel",vt),n.addEventListener("wheel",F=>{F.preventDefault();let le=F.deltaMode===1?16:F.deltaMode===2?C:1,ge=_t(F);Fe(Math.exp(-gt(F.deltaY*le,-120,120)*(F.ctrlKey?.01:.0022)),ge[0],ge[1])},{passive:!1});for(let F of["gesturestart","gesturechange","gestureend"])n.addEventListener(F,le=>le.preventDefault());n.addEventListener("keydown",F=>{let le=F.target.closest&&F.target.closest("[data-room]");le&&(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),qe(le.dataset.room))}),new ResizeObserver(Pe).observe(e),Pe();let ct=(F,le)=>`M0 0L${sn(-Math.sin(le)*F)} ${sn(-Math.cos(le)*F)}A${F} ${F} 0 0 1 ${sn(Math.sin(le)*F)} ${sn(-Math.cos(le)*F)}Z`;return{select:qe,zoom:Fe,home:oe,resize:Pe,root:n,get chosen(){return k},get scale(){return M},get moved(){return W},rooms:o,toggle(F,le){F==="dims"?(I=le,ee(x,le),W||oe(220),we()):ee(l,le)},pose(F,le=.45){ee(S,!!F),F&&(S.setAttribute("transform",`translate(${sn(F.x)} ${sn(-F.y)}) rotate(${(F.yaw*180/Math.PI).toFixed(1)})`),S.firstChild.setAttribute("d",ct(1.15,le)))},center(F){let le=o.get(F);if(!le)return;let ge=le.poly.map(At=>At[0]),ye=le.poly.map(At=>At[1]),Le=s.area(),je=(Math.min(...ge)+Math.max(...ge))/2,Mt=(Math.min(...ye)+Math.max(...ye))/2;M<=z*1.05||(W=!0,lt({k:M,tx:(Le.left+E-Le.right)/2-je*M,ty:(Le.top+C-Le.bottom)/2+Mt*M}))}}}function jh(s,e,t){let[n,i,r,a]=e.bounds,o=.15,l=et("svg",{viewBox:`${n-o} ${-a-o} ${r-n+2*o} ${a-i+2*o}`,class:"plan minis",role:"img","aria-label":"Plano pequeño: pulsa en un punto para ir allí"}),c=new Map;for(let h of e.rooms){let d=et("path",{d:ri(h.poly),class:"room"});c.set(h.id,d),l.append(d)}l.append(et("path",{d:e.walls.map(h=>h.map(d=>ri(d)).join("")).join(""),class:"wall","fill-rule":"evenodd"}));for(let h of e.windows){let d=(f,x)=>[f[0]+h.n[0]*x,f[1]+h.n[1]*x];l.append(et("path",{d:ri([d(h.a,.02),d(h.b,.02),d(h.b,h.t),d(h.a,h.t)]),class:"win"}))}let u=et("g",{class:"me"},[et("path",{class:"cone"}),et("circle",{r:.19})]);return l.append(u),s.append(l),l.addEventListener("click",h=>{let d=new DOMPoint(h.clientX,h.clientY).matrixTransform(l.getScreenCTM().inverse());t(d.x,-d.y)}),{root:l,pose(h,d){u.setAttribute("transform",`translate(${sn(h.x)} ${sn(-h.y)}) rotate(${(h.yaw*180/Math.PI).toFixed(1)})`);let f=1.7;u.firstChild.setAttribute("d",`M0 0L${sn(-Math.sin(d)*f)} ${sn(-Math.cos(d)*f)}A${f} ${f} 0 0 1 ${sn(Math.sin(d)*f)} ${sn(-Math.cos(d)*f)}Z`)},room(h){for(let[d,f]of c)f.classList.toggle("on",d===h)}}}var Wd=0,mu=1,Xd=2;var Ba=1,qd=2,kr=3,xi=0,qn=1,Yn=2,Zs=0,Hr=1,gu=2,xu=3,_u=4,gl=5;var Js=100,Yd=101,Kd=102,$d=103,Zd=104,xl=200,za=201,Jd=202,jd=203,vu=204,ka=205,Qd=206,ef=207,tf=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,qo=0,Yo=1,Ko=2,yr=3,$o=4,Zo=5,Jo=6,jo=7,yu=0,cf=1,uf=2,Hi=0,Mu=1,Su=2,bu=3,wu=4,Tu=5,Au=6,Ha=7,nu="attached",hf="detached",Eu=300,ps=301,Rs=302,js=303,Va=304,Fi=1e3,Hn=1001,Mr=1002,Zt=1003,Vr=1004;var Ga=1005;var Kt=1006,_l=1007;var _i=1008;var ti=1009,Ru=1010,Cu=1011,Gr=1012,vl=1013,Ri=1014,Kn=1015,$n=1016,yl=1017,Ml=1018,Qs=1020,Iu=35902,Pu=35899,Lu=1021,Du=1022,ni=1023,Oi=1026,Vi=1027,Sl=1028,bl=1029,Gi=1030,wl=1031;var Tl=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,Ka=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Kl=37820,$l=37821,Zl=36492,Jl=36494,jl=36495,Ql=36283,ec=36284,$a=36285,tc=36286;var Ws=2300,Xs=2301,Wo=2302,iu=2303,su=2400,ru=2401,au=2402,df=2500;var Nu=0,Za=1,Wr=2,ff=3200;var nc=0,pf=1,vi="",hn="srgb",vn="srgb-linear",ma="linear",Ht="srgb";var Xo=7680;var mf=519,gf=512,xf=513,_f=514,Uu=515,vf=516,yf=517,Fu=518,Ou=519,Bu=35044;var zu="300 es",mi=2e3,Sr=2001;function Qp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);function tm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mf(){let s=br("canvas");return s.style.display="block",s}var Qh={},wr=null;function ga(...s){let e="THREE."+s.shift();wr?wr("log",e,...s):console.log(e,...s)}function Sf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qe(...s){s=Sf(s);let e="THREE."+s.shift();if(wr)wr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function at(...s){s=Sf(s);let e="THREE."+s.shift();if(wr)wr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function gi(...s){let e=s.join(" ");e in Qh||(Qh[e]=!0,Qe(...s))}function bf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wf={[qo]:qo,[Ko]:Jo,[$o]:$o,[yr]:Zo,[Yo]:Yo,[Jo]:Ko,[jo]:jo,[Zo]:yr},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,fa=Math.PI/180,qs=180/Math.PI;function Wi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function ku(s,e){return(s%e+e)%e}function nm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function im(s,e,t){return s!==e?(t-s)/(e-s):0}function pa(s,e,t){return(1-t)*s+t*e}function sm(s,e,t,n){return pa(s,e,1-Math.exp(-t*n))}function rm(s,e=1){return e-Math.abs(ku(s,e*2)-e)}function am(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function om(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function lm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function cm(s,e){return s+Math.random()*(e-s)}function um(s){return s*(.5-Math.random())}function hm(s){s!==void 0&&(ed=s);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dm(s){return s*fa}function fm(s){return s*qs}function pm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function mm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ja(s){return Math.pow(2,Math.floor(Math.log2(s)))}function gm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*u,o*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Vu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var sc={DEG2RAD:fa,RAD2DEG:qs,generateUUID:Wi,clamp:Et,euclideanModulo:ku,mapLinear:nm,inverseLerp:im,lerp:pa,damp:sm,pingpong:rm,smoothstep:am,smootherstep:om,randInt:lm,randFloat:cm,randFloatSpread:um,seededRandom:hm,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:Ja,setQuaternionFromProperEuler:gm,normalize:Vu,denormalize:Hu},ot=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],S=r[a+3];if(h!==S||l!==d||c!==f||u!==x){let p=l*d+c*f+u*x+h*S;p<0&&(d=-d,f=-f,x=-x,S=-S,p=-p);let g=1-o;if(p<.9995){let R=Math.acos(p),T=Math.sin(R);g=Math.sin(g*R)/T,o=Math.sin(o*R)/T,l=l*g+d*o,c=c*g+f*o,u=u*g+x*o,h=h*g+S*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+x*o,h=h*g+S*o;let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-o*f,e[t+2]=c*x+u*f+o*d-l*h,e[t+3]=u*x-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new G,td=new Vn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],S=i[0],p=i[3],g=i[6],R=i[1],T=i[4],E=i[7],C=i[2],M=i[5],m=i[8];return r[0]=a*S+o*R+l*C,r[3]=a*p+o*T+l*M,r[6]=a*g+o*E+l*m,r[1]=c*S+u*R+h*C,r[4]=c*p+u*T+h*M,r[7]=c*g+u*E+h*m,r[2]=d*S+f*R+x*C,r[5]=d*p+f*T+x*M,r[8]=d*g+f*E+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,x=t*h+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=h*S,e[1]=(i*c-u*n)*S,e[2]=(o*n-i*a)*S,e[3]=d*S,e[4]=(u*t-i*l)*S,e[5]=(i*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new ft,nd=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let s={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ht&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?ma:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vn]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var wt=xm();function is(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=br("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Lc(i[a].image)):r.push(Lc(i[a]))}else r=Lc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var vm=0,Dc=new G,ln=class s extends Bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Hn,i=Hn,r=Kt,a=_i,o=ni,l=ti,c=s.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Wi(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Eu;ln.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],S=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,C=(g+1)/2,M=(u+d)/4,m=(h+S)/4,A=(x+p)/4;return T>E&&T>C?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=M/n,r=m/n):E>C?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=M/i,r=A/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=m/r,i=A/r),this.set(n,i,r,t),this}let R=Math.sqrt((p-x)*(p-x)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(p-x)/R,this.y=(h-S)/R,this.z=(d-u)/R,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xa=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,x,S,p)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,x,S,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=x,g[11]=S,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,x=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-S*c,t[9]=-o*l,t[2]=S-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,S=c*h;t[0]=d+S*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-x,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,S=c*h;t[0]=d-S*o,t[4]=-a*h,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*u,t[9]=S-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,x=o*u,S=o*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+S,t[1]=l*h,t[5]=S*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,S=o*c;t[0]=l*u,t[4]=S-d*h,t[8]=x*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-S*h}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+S,t[5]=a*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=o*u,t[10]=S*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,Mm)}lookAt(e,t,n){let i=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),vs.crossVectors(n,ai),vs.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),vs.crossVectors(n,ai)),vs.normalize(),po.crossVectors(ai,vs),i[0]=vs.x,i[4]=po.x,i[8]=ai.x,i[1]=vs.y,i[5]=po.y,i[9]=ai.y,i[2]=vs.z,i[6]=po.z,i[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],S=n[6],p=n[10],g=n[14],R=n[3],T=n[7],E=n[11],C=n[15],M=i[0],m=i[4],A=i[8],z=i[12],I=i[1],k=i[5],w=i[9],N=i[13],W=i[2],Y=i[6],se=i[10],J=i[14],ue=i[3],ee=i[7],re=i[11],Ee=i[15];return r[0]=a*M+o*I+l*W+c*ue,r[4]=a*m+o*k+l*Y+c*ee,r[8]=a*A+o*w+l*se+c*re,r[12]=a*z+o*N+l*J+c*Ee,r[1]=u*M+h*I+d*W+f*ue,r[5]=u*m+h*k+d*Y+f*ee,r[9]=u*A+h*w+d*se+f*re,r[13]=u*z+h*N+d*J+f*Ee,r[2]=x*M+S*I+p*W+g*ue,r[6]=x*m+S*k+p*Y+g*ee,r[10]=x*A+S*w+p*se+g*re,r[14]=x*z+S*N+p*J+g*Ee,r[3]=R*M+T*I+E*W+C*ue,r[7]=R*m+T*k+E*Y+C*ee,r[11]=R*A+T*w+E*se+C*re,r[15]=R*z+T*N+E*J+C*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],S=e[7],p=e[11],g=e[15],R=l*f-c*d,T=o*f-c*h,E=o*d-l*h,C=a*f-c*u,M=a*d-l*u,m=a*h-o*u;return t*(S*R-p*T+g*E)-n*(x*R-p*C+g*M)+i*(x*T-S*C+g*m)-r*(x*E-S*M+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],S=e[13],p=e[14],g=e[15],R=t*o-n*a,T=t*l-i*a,E=t*c-r*a,C=n*l-i*o,M=n*c-r*o,m=i*c-r*l,A=u*S-h*x,z=u*p-d*x,I=u*g-f*x,k=h*p-d*S,w=h*g-f*S,N=d*g-f*p,W=R*N-T*w+E*k+C*I-M*z+m*A;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/W;return e[0]=(o*N-l*w+c*k)*Y,e[1]=(i*w-n*N-r*k)*Y,e[2]=(S*m-p*M+g*C)*Y,e[3]=(d*M-h*m-f*C)*Y,e[4]=(l*I-a*N-c*z)*Y,e[5]=(t*N-i*I+r*z)*Y,e[6]=(p*E-x*m-g*T)*Y,e[7]=(u*m-d*E+f*T)*Y,e[8]=(a*w-o*I+c*A)*Y,e[9]=(n*I-t*w-r*A)*Y,e[10]=(x*M-S*E+g*R)*Y,e[11]=(h*E-u*M-f*R)*Y,e[12]=(o*z-a*k-l*A)*Y,e[13]=(t*k-n*z+i*A)*Y,e[14]=(S*T-x*C-p*R)*Y,e[15]=(u*C-h*T+d*R)*Y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,x=r*h,S=a*u,p=a*h,g=o*h,R=l*c,T=l*u,E=l*h,C=n.x,M=n.y,m=n.z;return i[0]=(1-(S+g))*C,i[1]=(f+E)*C,i[2]=(x-T)*C,i[3]=0,i[4]=(f-E)*M,i[5]=(1-(d+g))*M,i[6]=(p+R)*M,i[7]=0,i[8]=(x+T)*m,i[9]=(p-R)*m,i[10]=(1-(d+S))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(i[0],i[1],i[2]).length(),o=ar.set(i[4],i[5],i[6]).length(),l=ar.set(i[8],i[9],i[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,u=1/o,h=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===mi)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Sr)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===mi)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Sr)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new G,wi=new pt,ym=new G(0,0,0),Mm=new G(1,1,1),vs=new G,po=new G,ai=new G,sd=new pt,rd=new Vn,ss=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,ad=new G,or=new Vn,Ji=new pt,mo=new G,ia=new G,bm=new G,wm=new Vn,od=new G(1,0,0),ld=new G(0,1,0),cd=new G(0,0,1),ud={type:"added"},Tm={type:"removed"},lr={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Fc=!0,fn=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new G,t=new ss,n=new Vn,i=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new ft}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ia,mo,this.up):Ji.lookAt(mo,ia,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),or.setFromRotationMatrix(Ji),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),lr.child=e,this.dispatchEvent(lr),lr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=e}};fn.DEFAULT_UP=new G(0,1,0);var ci=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),g=this._getHandJoint(c,S);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Oc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=wt.workingColorSpace){if(e=ku(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oc(a,r,e+1/3),this.g=Oc(a,r,e),this.b=Oc(a,r,e-1/3)}return wt.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return wt.workingToColorSpace(On.copy(this),e),Math.round(Et(On.r*255,0,255))*65536+Math.round(Et(On.g*255,0,255))*256+Math.round(Et(On.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(On.copy(this),t);let n=On.r,i=On.g,r=On.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=hn){wt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,i=On.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(zs),Ti.s===0&&(Ti.h=zs.h),zs.s===0&&(zs.h=Ti.h);let n=pa(Ti.h,zs.h,t),i=pa(Ti.s,zs.s,t),r=pa(Ti.l,zs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new st;st.NAMES=Tf;var Ys=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new G,ji=new G,Bc=new G,Qi=new G,cr=new G,ur=new G,hd=new G,zc=new G,kc=new G,Hc=new G,Vc=new St,Gc=new St,Wc=new St,_a=class s{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),ji.subVectors(n,t),Bc.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(ji),l=Ai.dot(Bc),c=ji.dot(ji),u=ji.dot(Bc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),ji.subVectors(e,t),Ai.cross(ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ai.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;cr.subVectors(i,n),ur.subVectors(r,n),zc.subVectors(e,n);let l=cr.dot(zc),c=ur.dot(zc);if(l<=0&&c<=0)return t.copy(n);kc.subVectors(e,i);let u=cr.dot(kc),h=ur.dot(kc);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(cr,a);Hc.subVectors(e,r);let f=cr.dot(Hc),x=ur.dot(Hc);if(x>=0&&f<=x)return t.copy(r);let S=f*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ur,o);let p=u*x-f*h;if(p<=0&&h-u>=0&&f-x>=0)return hd.subVectors(r,i),o=(h-u)/(h-u+(f-x)),t.copy(i).addScaledVector(hd,o);let g=1/(p+S+d);return a=S*g,o=d*g,t.copy(n).addScaledVector(cr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sa),xo.subVectors(this.max,sa),hr.subVectors(e.a,sa),dr.subVectors(e.b,sa),fr.subVectors(e.c,sa),!Xc(Em,hr,dr,fr,xo)))return!1;ys.subVectors(dr,hr),Ms.subVectors(fr,dr),ks.subVectors(hr,fr);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-ks.z,ks.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,ks.z,0,-ks.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-ks.y,ks.x,0];return Xc(t,hr,dr,fr,xo)?(_o.crossVectors(ys,Ms),t=[_o.x,_o.y,_o.z],Xc(t,hr,dr,fr,xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new G,new G,new G,new G,new G,new G,new G,new G],Ei=new G,go=new Gn,hr=new G,dr=new G,fr=new G,ys=new G,Ms=new G,ks=new G,sa=new G,xo=new G,_o=new G,Hs=new G,Em=[1,0,0,0,1,0,0,0,1];function Xc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Hs.fromArray(s,r);let o=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),u=n.dot(Hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gn=new G,vo=new ot,Rm=0,Dn=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.array)}};var Rr=class extends Dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends Dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Cn=class extends Dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=new Gn,ra=new G,qc=new G,Zn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ra,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(qc)),this.expandByPoint(ra.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Im=0,pi=new pt,Yc=new fn,pr=new G,oi=new Gn,aa=new Gn,Di=new G,yo=new G,Mo=new G,Wn=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,oi.min),Mo.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(oi.min,aa.min),Mo.addVectors(oi.max,aa.max),oi.expandByPoint(yo),oi.expandByPoint(Mo)):(oi.expandByPoint(aa.min),oi.expandByPoint(aa.max))}oi.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Di.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),Di.add(pr)),i=Math.max(i,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new G,l[z]=new G;let u=new G,h=new G,d=new G,f=new ot,x=new ot,S=new ot,p=new G,g=new G;function R(z,I,k){c[z]=c[I]=c[k]=1,u.fromBufferAttribute(n,z),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,z),x.fromBufferAttribute(r,I),S.fromBufferAttribute(r,k),h.sub(u),d.sub(u),x.sub(f),S.sub(f);let w=1/(x.x*S.y-S.x*x.y);isFinite(w)&&(p.copy(h).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(w),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-S.x).multiplyScalar(w),o[z].add(p),o[I].add(p),o[k].add(p),l[z].add(g),l[I].add(g),l[k].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let z=0,I=T.length;z<I;++z){let k=T[z],w=k.start,N=k.count;for(let W=w,Y=Math.min(e.count,w+N);W<Y;W+=3)R(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let E=new G,C=new G,M=new G,m=new G;function A(z){M.fromBufferAttribute(i,z),m.copy(M);let I=o[z];E.copy(I),E.sub(M.multiplyScalar(M.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),C.crossVectors(m,I);let w=C.dot(l[z])<0?-1:1;a.setXYZW(z,E.x,E.y,E.z,w)}for(let z=0,I=n.count;z<I;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),S=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let g=0;g<u;g++)d[x++]=c[f++]}return new Dn(d,u,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Wi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var kn=new G,Pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.data.array)}},Kc=new G,Pm=new G,Lm=new ft,li=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Kc.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),i=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dm=0,Jn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Hr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=ka,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new G,$c=new G,So=new G,bo=new G,ws=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$c.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),bo.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=bo.dot(this.direction),l=-bo.dot(So),c=bo.lengthSq(),u=Math.abs(1-a*a),h,d,f,x;if(u>0)if(h=a*l-o,d=a*o-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let S=1/u;h*=S,d*=S,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($c).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),i=ts.dot(ts)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,S=t.y-a.y,p=t.z-a.z,g=n.x-a.x,R=n.y-a.y,T=n.z-a.z,E=Math.abs(l),C=Math.abs(c),M=Math.abs(u),m,A,z,I,k,w,N,W,Y,se,J,ue;if(E>=C&&E>=M?(z=l,w=h,Y=x,ue=g,l>=0?(m=c,A=u,I=d,k=f,N=S,W=p,se=R,J=T):(m=u,A=c,I=f,k=d,N=p,W=S,se=T,J=R)):C>=M?(z=c,w=d,Y=S,ue=R,c>=0?(m=u,A=l,I=f,k=h,N=p,W=x,se=T,J=g):(m=l,A=u,I=h,k=f,N=x,W=p,se=g,J=T)):(z=u,w=f,Y=p,ue=T,u>=0?(m=l,A=c,I=h,k=d,N=x,W=S,se=g,J=R):(m=c,A=l,I=d,k=h,N=S,W=x,se=R,J=g)),z===0)return null;let ee=m/z,re=A/z,Ee=1/z,we=I-ee*w,lt=k-re*w,oe=N-ee*Y,Pe=W-re*Y,Fe=se-ee*ue,qe=J-re*ue,fe=Fe*Pe-qe*oe,Re=we*qe-lt*Fe,tt=oe*lt-Pe*we;if(i){if(fe<0||Re<0||tt<0)return null}else if((fe<0||Re<0||tt<0)&&(fe>0||Re>0||tt>0))return null;let Ge=fe+Re+tt;if(Ge===0)return null;let _t=Ee*(fe*w+Re*Y+tt*ue);return(Ge>0?_t<0:_t>0)?null:this.at(_t/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new pt,Vs=new ws,wo=new Zn,pd=new G,To=new G,Ao=new G,Eo=new G,md=new G,gd=new G,xd=new G,Ro=new ot,Co=new ot,Io=new ot,Zc=new St,Po=new St,_d=new G,Lo=new G,yn=class extends fn{constructor(e=new Wn,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Po.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Zc.fromBufferAttribute(a[c],t),o?Po.addScaledVector(Zc,h):Po.addScaledVector(Zc.sub(n),h))}n.add(Po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(wo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(wo,pd)===null||Vs.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let p=d[x],g=a[p.materialIndex],R=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=R,C=T;E<C;E+=3){let M=o.getX(E),m=o.getX(E+1),A=o.getX(E+2);i=Do(this,g,e,n,c,u,h,M,m,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=x,g=S;p<g;p+=3){let R=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);i=Do(this,a,e,n,c,u,h,R,T,E),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let p=d[x],g=a[p.materialIndex],R=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=R,C=T;E<C;E+=3){let M=E,m=E+1,A=E+2;i=Do(this,g,e,n,c,u,h,M,m,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=x,g=S;p<g;p+=3){let R=p,T=p+1,E=p+2;i=Do(this,a,e,n,c,u,h,R,T,E),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Nm(s,e,t,n,i,r,a,o){let l;if(e.side===qn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===xi,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:s}}function Do(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,To),s.getVertexAttribute("position",l,Ao),s.getVertexAttribute("position",c,Eo);let u=Nm(s,e,t,n,To,Ao,Eo,_d);if(u){let h=new G;_a.getBarycoord(_d,To,Ao,Eo,h),i&&(s.getVertexAttribute("uv",o,Ro),s.getVertexAttribute("uv",l,Co),s.getVertexAttribute("uv",c,Io),u.uv=new ot().addScaledVector(Ro,h.x).addScaledVector(Co,h.y).addScaledVector(Io,h.z)),r&&(s.getVertexAttribute("uv1",o,Ro),s.getVertexAttribute("uv1",l,Co),s.getVertexAttribute("uv1",c,Io),u.uv1=new ot().addScaledVector(Ro,h.x).addScaledVector(Co,h.y).addScaledVector(Io,h.z)),a&&(s.getVertexAttribute("normal",o,md),s.getVertexAttribute("normal",l,gd),s.getVertexAttribute("normal",c,xd),u.normal=new G().addScaledVector(md,h.x).addScaledVector(gd,h.y).addScaledVector(xd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};_a.getNormal(To,Ao,Eo,d.normal),u.face=d,u.barycoord=h}return u}var oa=new St,vd=new St,yd=new St,Md=new St,la=new St,No=new G,Jc=new Zn,Sd=new pt,jc=new ws,va=class extends yn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jc.copy(this.boundingSphere),Jc.applyMatrix4(i),e.ray.intersectsSphere(Jc)!==!1&&(Sd.copy(i).invert(),jc.copy(e.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(la.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,la),n.x=la.x,n.y=la.y,n.z=la.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vd.fromBufferAttribute(i.attributes.skinIndex,e),yd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(oa.copy(t),t.set(0,0,0,0)):(oa.set(t.x,t.y,t.z,1),t.set(0,0,0)),oa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yd.getComponent(r);if(a!==0){let o=vd.getComponent(r);Md.copy(oa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Md,a)}}return t.isVector4&&(t.w=oa.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends ln{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Zt,u=Zt,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bd=new pt,Um=new pt,ya=class s{constructor(e=[],t=[]){this.uuid=Wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Um;bd.multiplyMatrices(o,t[r]),bd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,ni,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Qe("Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},rs=class extends Dn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new pt,wd=new pt,Uo=[],Td=new Gn,Fm=new pt,ca=new yn,ua=new Zn,Ma=class extends yn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Td.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),ua.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,mr),wd.multiplyMatrices(n,mr),ca.matrixWorld=wd,ca.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(i*this.count),i,this.count,Sl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Zn,Om=new ot(.5,.5),Fo=new G,As=class{constructor(e=new li,t=new li,n=new li,i=new li,r=new li,a=new li){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],S=r[9],p=r[10],g=r[11],R=r[12],T=r[13],E=r[14],C=r[15];if(i[0].setComponents(c-a,f-u,g-x,C-R).normalize(),i[1].setComponents(c+a,f+u,g+x,C+R).normalize(),i[2].setComponents(c+o,f+h,g+S,C+T).normalize(),i[3].setComponents(c-o,f-h,g-S,C-T).normalize(),n)i[4].setComponents(l,d,p,E).normalize(),i[5].setComponents(c-l,f-d,g-p,C-E).normalize();else if(i[4].setComponents(c-l,f-d,g-p,C-E).normalize(),t===mi)i[5].setComponents(c+l,f+d,g+p,C+E).normalize();else if(t===Sr)i[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Om.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fo.x=i.normal.x>0?e.max.x:e.min.x,Fo.y=i.normal.y>0?e.max.y:e.min.y,Fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new pt,nl=class s{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new As),n[i].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new As),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Dr=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new G,sl=new G,Ed=new pt,ha=new ws,Oo=new Zn,Qc=new G,Rd=new G,Ks=class extends fn{constructor(e=new Wn,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)il.fromBufferAttribute(t,i-1),sl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=il.distanceTo(sl);e.setAttribute("lineDistance",new Cn(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Ed.copy(i).invert(),ha.copy(e.ray).applyMatrix4(Ed);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=f,p=x-1;S<p;S+=c){let g=u.getX(S),R=u.getX(S+1),T=Bo(this,e,ha,l,g,R,S);T&&t.push(T)}if(this.isLineLoop){let S=u.getX(x-1),p=u.getX(f),g=Bo(this,e,ha,l,S,p,x-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=f,p=x-1;S<p;S+=c){let g=Bo(this,e,ha,l,S,S+1,S);g&&t.push(g)}if(this.isLineLoop){let S=Bo(this,e,ha,l,x-1,f,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(il.fromBufferAttribute(o,i),sl.fromBufferAttribute(o,r),t.distanceSqToSegment(il,sl,Qc,Rd)>n)return;Qc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:Rd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Cd=new G,Id=new G,Sa=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cd.fromBufferAttribute(t,i),Id.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cd.distanceTo(Id);e.setAttribute("lineDistance",new Cn(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new pt,ou=new ws,zo=new Zn,ko=new G,wa=class extends fn{constructor(e=new Wn,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Pd.copy(i).invert(),ou.copy(e.ray).applyMatrix4(Pd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,S=f;x<S;x++){let p=c.getX(x);ko.fromBufferAttribute(h,p),Ld(ko,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,S=f;x<S;x++)ko.fromBufferAttribute(h,x),Ld(ko,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ld(s,e,t,n,i,r,a){let o=ou.distanceSqToPoint(s);if(o<t){let l=new G;ou.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ta=class extends ln{constructor(e=[],t=ps,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var as=class extends ln{constructor(e,t,n=Ri,i,r,a,o=Zt,l=Zt,c,u=Oi,h=1){if(u!==Oi&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends as{constructor(e,t=Ri,n=ps,i,r,a=Zt,o=Zt,l,c=Oi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ur=class s extends Wn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(u,3)),this.setAttribute("uv",new Cn(h,2));function x(S,p,g,R,T,E,C,M,m,A,z){let I=E/m,k=C/A,w=E/2,N=C/2,W=M/2,Y=m+1,se=A+1,J=0,ue=0,ee=new G;for(let re=0;re<se;re++){let Ee=re*k-N;for(let we=0;we<Y;we++){let lt=we*I-w;ee[S]=lt*R,ee[p]=Ee*T,ee[g]=W,c.push(ee.x,ee.y,ee.z),ee[S]=0,ee[p]=0,ee[g]=M>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(we/m),h.push(1-re/A),J+=1}}for(let re=0;re<A;re++)for(let Ee=0;Ee<m;Ee++){let we=d+Ee+Y*re,lt=d+Ee+Y*(re+1),oe=d+(Ee+1)+Y*(re+1),Pe=d+(Ee+1)+Y*re;l.push(we,lt,Pe),l.push(lt,oe,Pe),ue+=6}o.addGroup(f,ue,z),f+=ue,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $s=class s extends Wn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],x=[],S=[],p=[];for(let g=0;g<u;g++){let R=g*d-a;for(let T=0;T<c;T++){let E=T*h-r;x.push(E,-R,0),S.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<o;R++){let T=R+c*g,E=R+c*(g+1),C=R+1+c*(g+1),M=R+1+c*g;f.push(T,E,M),f.push(E,C,M)}this.setIndex(f),this.setAttribute("position",new Cn(x,3)),this.setAttribute("normal",new Cn(S,3)),this.setAttribute("uv",new Cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ra=class s extends Wn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/i,f=new G,x=new ot;for(let S=0;S<=i;S++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let S=0;S<i;S++){let p=S*(n+1);for(let g=0;g<n;g++){let R=g+p,T=R,E=R+n+1,C=R+n+2,M=R+1;o.push(T,E,M),o.push(E,C,M)}}this.setIndex(o),this.setAttribute("position",new Cn(l,3)),this.setAttribute("normal",new Cn(c,3)),this.setAttribute("uv",new Cn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function er(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Dd(i))i.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Dd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Bn(s){let e={};for(let t=0;t<s.length;t++){let n=er(s[t]);for(let i in n)e[i]=n[i]}return e}function Dd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Bm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Af={clone:er,merge:Bn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new St().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},os=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xn=class extends os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var al=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function da(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Hm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Nd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Vm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=e,o=2*t-n;break;case au:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,l=2*n-t;break;case au:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),S=x*x,p=S*x,g=-d*p+2*d*S-d*x,R=(1+d)*p+(-1.5-2*d)*S+(-.5+d)*x+1,T=(-1-f)*p+(1.5+f)*S+.5*x,E=f*p-f*S;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+R*a[c+C]+T*a[l+C]+E*a[h+C];return r}},cl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ul=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends zi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(i-t),S=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let S=a[c+x],p=a[l+x],g=f*d+x*2,R=h[g],T=h[g+1],E=e*d+x*2,C=u[E],M=u[E+1],m=Wm(n,t,R,C,i);r[x]=Ef(m,S,T,M,p)}return r}};function Ef(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Gm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Wm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Ef(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Gm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),da(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;da(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;da(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&tm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let S=t[h+x];if(S!==t[d+x]||S!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,da(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ud(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Fd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Xs;var ls=class extends ei{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ws;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Ca.prototype.ValueTypeName="color";var cs=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};cs.prototype.ValueTypeName="number";var dl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},us=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends ei{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ws;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Es.prototype.ValueTypeName="vector";var Ia=class{constructor(e="",t=-1,n=[],i=df){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(qm(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ei.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Hm(l);l=Nd(l,1,u),c=Nd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new cs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return Es;case"color":return Ca;case"quaternion":return us;case"bool":case"boolean":return ls;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function qm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xm(s.type);if(s.times===void 0){let n=[],i=[];Vm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),da(s.settings)&&(t.settings={inTangents:bs(s.settings.inTangents,Float32Array),outTangents:bs(s.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Od(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Od(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Od(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new fl,ki=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},lu=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:i});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ns[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,S=0,p=new ReadableStream({start(g){R();function R(){h.read().then(({done:T,value:E})=>{if(T)g.close();else{S+=E.byteLength;let C=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:f});for(let M=0,m=u.length;M<m;M++){let A=u[M];A.onProgress&&A.onProgress(C)}g.enqueue(E),R()}},T=>{g.error(T)})}}});return new Response(p)}else throw new lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{Ui.add(`file:${e}`,c);let u=ns[e];delete ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gr=new WeakMap,pl=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=gr.get(a);h===void 0&&(h=[],gr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=br("img");function l(){u(),t&&t(this);let h=gr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}gr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ui.remove(`image:${e}`);let d=gr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Pa=class extends ki{constructor(e){super(e)}load(e,t,n,i){let r=new ln,a=new pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Or=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var eu=new pt,Bd=new G,zd=new G,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new G,Vo=new Vn,Ni=new G,La=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Vo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ho,Vo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ss=new G,kd=new ot,Hd=new ot,dn=class extends La{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Hd),t.subVectors(Hd,kd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cu=class extends Br{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Da=class extends Or{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uu=class extends Br{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Na=class extends Or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends La{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Br{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tu=new WeakMap,Fa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{tu.has(a)===!0?(i&&i(tu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),tu.set(l,c),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=-90,_r=1,zr=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(xr,_r,e,t);i.layers=this.layers,this.add(i);let r=new dn(xr,_r,e,t);r.layers=this.layers,this.add(r);let a=new dn(xr,_r,e,t);a.layers=this.layers,this.add(a);let o=new dn(xr,_r,e,t);o.layers=this.layers,this.add(o);let l=new dn(xr,_r,e,t);l.layers=this.layers,this.add(l);let c=new dn(xr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ml=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wu="\\[\\]\\.:\\/",Ym=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",Km="[^"+Wu.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Xu),Zm=/(WCOD+)?/.source.replace("WCOD",Km),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),Qm=new RegExp("^"+$m+Zm+Jm+jm+"$"),eg=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],du=class{constructor(e,t,n){let i=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(t.objectIndex)||Go.includes(i)||Go.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=du;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var Vd=new pt,Oa=class{constructor(e,t,n=0,i=1/0){this.ray=new ws(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,n=[]){return fu(e,this,n,t),n.sort(Gd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)fu(e[i],this,n,t);return n.sort(Gd),n}};function Gd(s,e){return s.distance-e.distance}function fu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)fu(r[a],e,t,!0)}}var pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function qu(s,e,t,n){let i=tg(n);switch(t){case Lu:return s*e;case Sl:return s*e/i.components*i.byteLength;case bl:return s*e/i.components*i.byteLength;case Gi:return s*e*2/i.components*i.byteLength;case wl:return s*e*2/i.components*i.byteLength;case Du:return s*e*3/i.components*i.byteLength;case ni:return s*e*4/i.components*i.byteLength;case Tl:return s*e*4/i.components*i.byteLength;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Ka:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $a:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(s){switch(s){case ti:case Ru:return{byteLength:1,components:1};case Gr:case Cu:case $n:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Ri:case vl:case Kn:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ig(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=s.HALF_FLOAT;else if(u instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let x=1;x<d.length;x++){let S=d[f],p=d[x];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,S=d.length;x<S;x++){let p=d[x];s.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_g=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,t0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,n0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,f0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,V0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ux=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ax=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ex=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Rx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:ug,aomap_pars_fragment:hg,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:vg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Sg,color_fragment:bg,color_pars_fragment:wg,color_pars_vertex:Tg,color_vertex:Ag,common:Eg,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:$g,envmap_vertex:zg,fog_vertex:kg,fog_pars_vertex:Hg,fog_fragment:Vg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Kg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:u0,map_pars_fragment:h0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:b0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:k0,shadowmap_vertex:H0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:K0,tonemapping_fragment:$0,tonemapping_pars_fragment:Z0,transmission_fragment:J0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:ex,uv_vertex:tx,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ax,cube_vert:ox,cube_frag:lx,depth_vert:cx,depth_frag:ux,distance_vert:hx,distance_frag:dx,equirect_vert:fx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:vx,meshlambert_frag:yx,meshmatcap_vert:Mx,meshmatcap_frag:Sx,meshnormal_vert:bx,meshnormal_frag:wx,meshphong_vert:Tx,meshphong_frag:Ax,meshphysical_vert:Ex,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Ix,points_vert:Px,points_frag:Lx,shadow_vert:Dx,shadow_frag:Nx,sprite_vert:Ux,sprite_frag:Fx},eo=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ur(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Zs});r.uniforms.tEquirect.value=t;let a=new yn(i,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=Kt),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zr(1,10,null),this._boxMesh=new yn(new Ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ps||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(s,e,t){return new eo(s,{minFilter:_i,generateMipmaps:e,type:$n,colorSpace:vn,depthBuffer:t})}function Yr(s,e,t){return new Qn({name:s,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:qn,blending:Zs,depthTest:!1,depthWrite:!1})}function Cf(s){return Yr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function If(s){return Yr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ox=256,Pf=256,Bx=512,$u=class{constructor(e){this._cubeMapGenerator=new oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ja(6/r),16),Ox),o=Math.min(2*a,Pf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lc(a,!1,!1),n.texture.minFilter=Kt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ps||e.mapping===Rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ja(i),Pf),Bx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function zx(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ze={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},qi={basic:{uniforms:Bn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Bn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Bn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Bn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Bn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new st(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Bn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Bn([ze.points,ze.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Bn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Bn([ze.common,ze.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Bn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Bn([ze.sprite,ze.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Bn([ze.common,ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Bn([ze.lights,ze.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};qi.physical={uniforms:Bn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var rc={r:0,b:0,g:0},kx=new pt,Jf=new ft;Jf.set(-1,0,0,0,1,0,0,0,1);function Hx(s,e,t,n,i,r){let a=new st(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,x=null;function S(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ps||m===Rs||m===js||m===Va)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=e.get(M)}return M}function p(C){let M=C.background,m=f.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(C,m));let A=C.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==A){let z=M.image;if(!(z&&(M.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;x===null&&(x=new $u(s)),m.renderTarget=x.fromTexture(M,A,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=A}return m.renderTarget.texture}function g(C){let M=!1,m=S(C);m===null?T(a,o):m&&m.isColor&&(T(m,1),M=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(C,M){let m=S(M);m&&m.isCubeTexture?(c===void 0&&(c=new yn(new Ur(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:er(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,z,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=wt.getTransfer(m.colorSpace)!==Ht,(u!==m||h!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new yn(new $s(2,2),new Qn({name:"BackgroundMaterial",uniforms:er(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=wt.getTransfer(m.colorSpace)!==Ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,M){C.getRGB(rc,Gu(s)),t.buffers.color.setClear(rc.r,rc.g,rc.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:g,addToRenderList:R,dispose:E}}function Vx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(k,w,N,W,Y){let se=!1,J=h(k,W,N,w);r!==J&&(r=J,c(r.object)),se=f(k,W,N,Y),se&&x(k,W,N,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,E(k,w,N,W),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function u(k){return s.deleteVertexArray(k)}function h(k,w,N,W){let Y=W.wireframe===!0,se=n[w.id];se===void 0&&(se={},n[w.id]=se);let J=k.isInstancedMesh===!0?k.id:0,ue=se[J];ue===void 0&&(ue={},se[J]=ue);let ee=ue[N.id];ee===void 0&&(ee={},ue[N.id]=ee);let re=ee[Y];return re===void 0&&(re=d(l()),ee[Y]=re),re}function d(k){let w=[],N=[],W=[];for(let Y=0;Y<t;Y++)w[Y]=0,N[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:W,object:k,attributes:{},index:null}}function f(k,w,N,W){let Y=r.attributes,se=w.attributes,J=0,ue=N.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Ee=Y[ee],we=se[ee];if(we===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(we=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(we=k.instanceColor)),Ee===void 0||Ee.attribute!==we||we&&Ee.data!==we.data)return!0;J++}return r.attributesNum!==J||r.index!==W}function x(k,w,N,W){let Y={},se=w.attributes,J=0,ue=N.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let Ee=se[ee];Ee===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(Ee=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(Ee=k.instanceColor));let we={};we.attribute=Ee,Ee&&Ee.data&&(we.data=Ee.data),Y[ee]=we,J++}r.attributes=Y,r.attributesNum=J,r.index=W}function S(){let k=r.newAttributes;for(let w=0,N=k.length;w<N;w++)k[w]=0}function p(k){g(k,0)}function g(k,w){let N=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;N[k]=1,W[k]===0&&(s.enableVertexAttribArray(k),W[k]=1),Y[k]!==w&&(s.vertexAttribDivisor(k,w),Y[k]=w)}function R(){let k=r.newAttributes,w=r.enabledAttributes;for(let N=0,W=w.length;N<W;N++)w[N]!==k[N]&&(s.disableVertexAttribArray(N),w[N]=0)}function T(k,w,N,W,Y,se,J){J===!0?s.vertexAttribIPointer(k,w,N,Y,se):s.vertexAttribPointer(k,w,N,W,Y,se)}function E(k,w,N,W){S();let Y=W.attributes,se=N.getAttributes(),J=w.defaultAttributeValues;for(let ue in se){let ee=se[ue];if(ee.location>=0){let re=Y[ue];if(re===void 0&&(ue==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),ue==="instanceColor"&&k.instanceColor&&(re=k.instanceColor)),re!==void 0){let Ee=re.normalized,we=re.itemSize,lt=e.get(re);if(lt===void 0)continue;let oe=lt.buffer,Pe=lt.type,Fe=lt.bytesPerElement,qe=Pe===s.INT||Pe===s.UNSIGNED_INT||re.gpuType===vl;if(re.isInterleavedBufferAttribute){let fe=re.data,Re=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,tt=re.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ge=0;Ge<ee.locationSize;Ge++)g(ee.location+Ge,fe.meshPerAttribute);k.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ge=0;Ge<ee.locationSize;Ge++)p(ee.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Ge=0;Ge<ee.locationSize;Ge++)T(ee.location+Ge,we/ee.locationSize,Pe,Ee,Re*Fe,(tt+we/ee.locationSize*Ge)*Fe,qe)}else{if(re.isInstancedBufferAttribute){for(let fe=0;fe<ee.locationSize;fe++)g(ee.location+fe,re.meshPerAttribute);k.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let fe=0;fe<ee.locationSize;fe++)p(ee.location+fe);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let fe=0;fe<ee.locationSize;fe++)T(ee.location+fe,we/ee.locationSize,Pe,Ee,we*Fe,we/ee.locationSize*fe*Fe,qe)}}else if(J!==void 0){let Ee=J[ue];if(Ee!==void 0)switch(Ee.length){case 2:s.vertexAttrib2fv(ee.location,Ee);break;case 3:s.vertexAttrib3fv(ee.location,Ee);break;case 4:s.vertexAttrib4fv(ee.location,Ee);break;default:s.vertexAttrib1fv(ee.location,Ee)}}}}R()}function C(){z();for(let k in n){let w=n[k];for(let N in w){let W=w[N];for(let Y in W){let se=W[Y];for(let J in se)u(se[J].object),delete se[J];delete W[Y]}}delete n[k]}}function M(k){if(n[k.id]===void 0)return;let w=n[k.id];for(let N in w){let W=w[N];for(let Y in W){let se=W[Y];for(let J in se)u(se[J].object),delete se[J];delete W[Y]}}delete n[k.id]}function m(k){for(let w in n){let N=n[w];for(let W in N){let Y=N[W];if(Y[k.id]===void 0)continue;let se=Y[k.id];for(let J in se)u(se[J].object),delete se[J];delete Y[k.id]}}}function A(k){for(let w in n){let N=n[w],W=k.isInstancedMesh===!0?k.id:0,Y=N[W];if(Y!==void 0){for(let se in Y){let J=Y[se];for(let ue in J)u(J[ue].object),delete J[ue];delete Y[se]}delete N[W],Object.keys(N).length===0&&delete n[w]}}}function z(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:p,disableUnusedAttributes:R}}function Gx(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==ni&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let A=m===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ti&&m!==Kn&&!A&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),R=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:R,maxVaryings:T,maxFragmentUniforms:E,maxSamples:C,samples:M}}function Xx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new li,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,S=h.clipIntersection,p=h.clipShadows,g=s.get(h);if(!i||x===null||x.length===0||r&&!p)r?u(null):c();else{let R=r?0:n,T=R*4,E=g.clippingState||null;l.value=E,E=u(x,d,T,f);for(let C=0;C!==T;++C)E[C]=t[C];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,x){let S=h!==null?h.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let g=f+S*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,E=f;T!==S;++T,E+=4)a.copy(h[T]).applyMatrix4(R,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Lf=256,qx=3,Yx=20,jf=256,Qf=16,Kx=3,$x=new G,Zx=new st,qr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=$x}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Zx));let p=new zr(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,Ja(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Rs?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lc(e,!1,!1),n=Math.log2(e)-qx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jx(),this._integrationMaterial=jx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Kx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Jx(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jx(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qx(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function e_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===js||f===Va)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new eo(x.height);return S.fromEquirectangularTexture(s,d),e.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===js||f===Va,S=f===ps||f===Rs;if(x||S){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new qr(s)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let R=d.image;return x&&R&&R.height>0||S&&R&&l(R)?(n===null&&(n=new qr(s)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===js?d.mapping=ps:f===Va&&(d.mapping=Rs),d}function l(d){let f=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function t_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&gi("WebGLRenderer: "+n+" extension not supported."),i}}}function n_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,S){return i[S.id]!==void 0||(S.addEventListener("dispose",o),i[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(x){let S=x.attributes;for(let p in S)e.update(S[p],s.ARRAY_BUFFER)}function h(x){let S=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let R=S!==null?S.count:p.count-1,T=p.count>=65535?Cr:Rr,E=new T(Math.ceil(R/3)*6,1),C=E.array;if(S!==null){let m=S.array;g=S.version;for(let A=0,z=0;A<R;A+=3){let I=m[A+0],k=m[A+1],w=m[A+2];C[z++]=I,C[z++]=k,C[z++]=k,C[z++]=w,C[z++]=w,C[z++]=I}}else{g=p.version;for(let m=0,A=0;m<R;m+=3){let z=m+0,I=m+1,k=m+2;C[A++]=z,C[A++]=I,C[A++]=I,C[A++]=k,C[A++]=k,C[A++]=z}}E.version=g;let M=r.get(x);M&&e.remove(M),r.set(x,E)}function d(x){let S=r.get(x);if(S){let p=x.index;p!==null&&S.version<p.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in i){let S=i[x].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function i_(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let S=0;for(let p=0;p<f;p++)S+=d[p];t.update(S,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function s_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function r_(s,e,t){let n=new WeakMap,i=new St;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let z=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),S===!0&&(T=3);let E=o.attributes.position.count*T,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*C*4*h),m=new xa(M,E,C,h);m.type=Kn,m.needsUpdate=!0;let A=T*4;for(let I=0;I<h;I++){let k=p[I],w=g[I],N=R[I],W=E*C*4*I;for(let Y=0;Y<k.count;Y++){let se=Y*A;f===!0&&(i.fromBufferAttribute(k,Y),M[W+se+0]=i.x,M[W+se+1]=i.y,M[W+se+2]=i.z,M[W+se+3]=0),x===!0&&(i.fromBufferAttribute(w,Y),M[W+se+4]=i.x,M[W+se+5]=i.y,M[W+se+6]=i.z,M[W+se+7]=0),S===!0&&(i.fromBufferAttribute(N,Y),M[W+se+8]=i.x,M[W+se+9]=i.y,M[W+se+10]=i.z,M[W+se+11]=N.itemSize===4?i.w:1)}}d={count:h,texture:m,size:new ot(E,C)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function a_(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var o_={[Mu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[Au]:"AGX_TONE_MAPPING",[Ha]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function l_(s,e,t,n,i,r){let a=new In(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Wn;u.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Cn([0,2,0,0,2,0],2));let h=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new yn(u,h),f=new ds(-1,1,1,-1,0,1),x=null,S=null,p=!1,g,R=null,T=[],E=!1,C=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let A=0;A<T.length;A++){let z=T[A];z.setSize&&z.setSize(M,m)}},this.setEffects=function(M){T=M,E=T.length>0&&T[0].isRenderPass===!0;let m=a.width,A=a.height;T.length>0&&o===null&&(o=new In(m,A,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new In(m,A,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let z=i===!0&&T.some(I=>I.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new as(m,A),r===!0&&(c.format=Vi,c.type=Qs)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let I=0;I<T.length;I++){let k=T[I];k.setSize&&k.setSize(m,A),z&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,m){if(p||M.toneMapping===Hi&&T.length===0)return!1;if(R=m,m!==null){let A=m.width,z=m.height;(a.width!==A||a.height!==z)&&this.setSize(A,z)}return E===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=g,p=!0;let m=performance.now(),A=(m-C)/1e3;C=m;let z=a,I=o;for(let k=0;k<T.length;k++){let w=T[k];w.enabled!==!1&&(w.render(M,I,z,A),w.needsSwap!==!1&&(z=I,I=I===o?l:o))}if(x!==M.outputColorSpace||S!==M.toneMapping){x=M.outputColorSpace,S=M.toneMapping,h.defines={},wt.getTransfer(x)===Ht&&(h.defines.SRGB_TRANSFER="");let k=o_[S];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=z.texture,M.setRenderTarget(R),M.render(d,f),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ep=new ln,tp=new as(1,1),np=new Aa(1),ip=new xa,sp=new tl,rp=new Ta,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function Kr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Df[i];if(r===void 0&&(r=new Float32Array(i),Df[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function uc(s,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function c_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function h_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function d_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function f_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Of.set(n),s.uniformMatrix2fv(this.addr,!1,Of),Sn(t,n)}}function p_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Ff.set(n),s.uniformMatrix3fv(this.addr,!1,Ff),Sn(t,n)}}function m_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Uf.set(n),s.uniformMatrix4fv(this.addr,!1,Uf),Sn(t,n)}}function g_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function y_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function S_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function hc(s){return s.version===0&&(s.compareFunction=Ou,s.needsUpdate=!0),s}function w_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hc(tp):r=ep,t.setTexture2D(e||r,i)}function T_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sp,i)}function A_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hc(np):r=rp,t.setTextureCube(e||r,i)}function E_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ip,i)}function R_(s){switch(s){case 5126:return c_;case 35664:return u_;case 35665:return h_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}function C_(s,e){s.uniform1fv(this.addr,e)}function I_(s,e){let t=Kr(e,this.size,2);s.uniform2fv(this.addr,t)}function P_(s,e){let t=Kr(e,this.size,3);s.uniform3fv(this.addr,t)}function L_(s,e){let t=Kr(e,this.size,4);s.uniform4fv(this.addr,t)}function D_(s,e){let t=Kr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function N_(s,e){let t=Kr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function U_(s,e){let t=Kr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F_(s,e){s.uniform1iv(this.addr,e)}function O_(s,e){s.uniform2iv(this.addr,e)}function B_(s,e){s.uniform3iv(this.addr,e)}function z_(s,e){s.uniform4iv(this.addr,e)}function k_(s,e){s.uniform1uiv(this.addr,e)}function H_(s,e){s.uniform2uiv(this.addr,e)}function V_(s,e){s.uniform3uiv(this.addr,e)}function G_(s,e){s.uniform4uiv(this.addr,e)}function W_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=hc(tp):a=ep;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function X_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||sp,r[a])}function q_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=hc(np):a=rp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Y_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ip,r[a])}function K_(s){switch(s){case 5126:return C_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return k_;case 36294:return H_;case 36295:return V_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}var Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R_(t.type)}},Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Bf(s,e){s.seq.push(e),s.map[e.id]=e}function $_(s,e,t){let n=s.name,i=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bf(t,c===void 0?new Zu(o,s,e):new Ju(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new ju(o),Bf(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function zf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Z_=37297,J_=0;function j_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kf=new ft;function Q_(s){wt._getMatrix(kf,wt.workingColorSpace,s);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(s)){case ma:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+j_(s.getShaderSource(e),o)}else return r}function ev(s,e){let t=Q_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[Mu]:"Linear",[Su]:"Reinhard",[bu]:"Cineon",[wu]:"ACESFilmic",[Au]:"AgX",[Ha]:"Neutral",[Tu]:"Custom"};function nv(s,e){let t=tv[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new G;function iv(){wt.getLuminanceCoefficients(ac);let s=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function rv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function av(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Qa(s){return s!==""}function Vf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(s){return s.replace(ov,lv)}function lv(s,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qu(t)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(s){return s.replace(cv,uv)}function uv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hv={[Ba]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function dv(s){return hv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[Rs]:"ENVMAP_MODE_REFRACTION"};function pv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[yu]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function gv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":mv[s.combine]||"ENVMAP_BLENDING_NONE"}function xv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=pv(t),h=gv(t),d=sv(t),f=rv(r),x=i.createProgram(),S,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),p.length>0&&(p+=`
`)):(S=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Qu(a),a=Vf(a,t),a=Gf(a,t),o=Qu(o),o=Vf(o,t),o=Gf(o,t),a=Wf(a),o=Wf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=g+S+a,T=g+p+o,E=zf(i,i.VERTEX_SHADER,R),C=zf(i,i.FRAGMENT_SHADER,T);i.attachShader(x,E),i.attachShader(x,C),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function M(I){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(x)||"",w=i.getShaderInfoLog(E)||"",N=i.getShaderInfoLog(C)||"",W=k.trim(),Y=w.trim(),se=N.trim(),J=!0,ue=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,C);else{let ee=Hf(i,E,"vertex"),re=Hf(i,C,"fragment");at("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ee+`
`+re)}else W!==""?Qe("WebGLProgram: Program Info Log:",W):(Y===""||se==="")&&(ue=!1);ue&&(I.diagnostics={runnable:J,programLog:W,vertexShader:{log:Y,prefix:S},fragmentShader:{log:se,prefix:p}})}i.deleteShader(E),i.deleteShader(C),m=new Xr(i,x),A=av(i,x)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(x,Z_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var _v=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=_v++,this.code=e,this.usedTimes=0}};function vv(s){return s===Gi||s===Ka||s===$a}function yv(s,e,t,n,i,r){let a=new Ar,o=new eh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,A,z,I,k,w){let N=I.fog,W=k.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,se=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,J=e.get(m.envMap||Y,se),ue=d[m.type],ee=n.precision;m.precision!==null&&(ee=n.getMaxPrecision(m.precision),ee!==m.precision&&Qe("WebGLProgram.getParameters:",m.precision,"not supported, using",ee,"instead."));let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=re!==void 0?re.length:0,we=0;W.morphAttributes.position!==void 0&&(we=1),W.morphAttributes.normal!==void 0&&(we=2),W.morphAttributes.color!==void 0&&(we=3);let lt,oe,Pe,Fe;if(ue){let Ce=qi[ue];lt=Ce.vertexShader,oe=Ce.fragmentShader}else{lt=m.vertexShader,oe=m.fragmentShader;let Ce=o.getVertexShaderStage(m),it=o.getFragmentShaderStage(m);o.update(m,Ce,it),Pe=Ce.id,Fe=it.id}let qe=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Re=k.isInstancedMesh===!0,tt=k.isBatchedMesh===!0,Ge=!!m.map,_t=!!m.matcap,vt=!!J,ct=vt&&J.isPMREMTexture===!0,F=!!m.aoMap,le=!!m.lightMap,ge=!!m.bumpMap&&m.wireframe===!1,ye=!!m.normalMap,Le=!!m.displacementMap,je=!!m.emissiveMap,Mt=!!m.metalnessMap,At=!!m.roughnessMap,xt=m.anisotropy>0,B=m.clearcoat>0,Wt=m.diffuseRoughness>0,It=m.dispersion>0,Nt=m.retroreflectivity>0,Me=m.iridescence>0,zt=m.sheen>0,Be=m.transmission>0,nt=xt&&!!m.anisotropyMap,y=B&&!!m.clearcoatMap,v=B&&!!m.clearcoatNormalMap,X=B&&!!m.clearcoatRoughnessMap,de=Wt&&!!m.diffuseRoughnessMap,$=Me&&!!m.iridescenceMap,j=Me&&!!m.iridescenceThicknessMap,Te=zt&&!!m.sheenColorMap,ne=zt&&!!m.sheenRoughnessMap,ae=!!m.specularMap,be=!!m.specularColorMap,Ue=!!m.specularIntensityMap,U=Be&&!!m.transmissionMap,ie=Be&&!!m.thicknessMap,me=!!m.gradientMap,_e=!!m.alphaMap,Se=m.alphaTest>0,De=!!m.alphaHash,Je=!!m.extensions,pe=Hi;m.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(pe=s.toneMapping);let ut=ct?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ye={shaderID:ue,shaderType:m.type,shaderName:m.name,vertexShader:lt,fragmentShader:oe,defines:m.defines,customVertexShaderID:Pe,customFragmentShaderID:Fe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ee,batching:tt,batchingColor:tt&&k._colorsTexture!==null,instancing:Re,instancingColor:Re&&k.instanceColor!==null,instancingMorph:Re&&k.morphTexture!==null,outputColorSpace:qe===null?s.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ge,matcap:_t,envMap:vt,envMapMode:vt&&J.mapping,envMapPMREM:ct,envMapMaxLod:ct?ut.length-1:null,envMapSize:ct?ut[0].width:null,aoMap:F,lightMap:le,bumpMap:ge,normalMap:ye,displacementMap:Le,emissiveMap:je,normalMapObjectSpace:ye&&m.normalMapType===pf,normalMapTangentSpace:ye&&m.normalMapType===nc,packedNormalMap:ye&&m.normalMapType===nc&&vv(m.normalMap.format),metalnessMap:Mt,roughnessMap:At,anisotropy:xt,anisotropyMap:nt,clearcoat:B,clearcoatMap:y,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:Wt,diffuseRoughnessMap:de,dispersion:It,retroreflection:Nt,iridescence:Me,iridescenceMap:$,iridescenceThicknessMap:j,sheen:zt,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:be,specularIntensityMap:Ue,transmission:Be,transmissionMap:U,thicknessMap:ie,gradientMap:me,opaque:m.transparent===!1&&m.blending===Hr&&m.alphaToCoverage===!1,alphaMap:_e,alphaTest:Se,alphaHash:De,combine:m.combine,mapUv:Ge&&f(m.map.channel),aoMapUv:F&&f(m.aoMap.channel),lightMapUv:le&&f(m.lightMap.channel),bumpMapUv:ge&&f(m.bumpMap.channel),normalMapUv:ye&&f(m.normalMap.channel),displacementMapUv:Le&&f(m.displacementMap.channel),emissiveMapUv:je&&f(m.emissiveMap.channel),metalnessMapUv:Mt&&f(m.metalnessMap.channel),roughnessMapUv:At&&f(m.roughnessMap.channel),anisotropyMapUv:nt&&f(m.anisotropyMap.channel),clearcoatMapUv:y&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:j&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(m.sheenRoughnessMap.channel),specularMapUv:ae&&f(m.specularMap.channel),specularColorMapUv:be&&f(m.specularColorMap.channel),specularIntensityMapUv:Ue&&f(m.specularIntensityMap.channel),transmissionMapUv:U&&f(m.transmissionMap.channel),thicknessMapUv:ie&&f(m.thicknessMap.channel),alphaMapUv:_e&&f(m.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ye||xt),vertexNormals:!!W.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(Ge||_e),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||W.attributes.normal===void 0&&ye===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:we,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ge&&m.map.isVideoTexture===!0&&wt.getTransfer(m.map.colorSpace)===Ht,decodeVideoTextureEmissive:je&&m.emissiveMap.isVideoTexture===!0&&wt.getTransfer(m.emissiveMap.colorSpace)===Ht,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yn,flipSided:m.side===qn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function S(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let z in m.defines)A.push(z),A.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(p(A,m),g(A,m)),A.push(m.customProgramCacheKey),A.join()}function p(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function g(m,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function R(m){let A=d[m.type],z;if(A){let I=qi[A];z=Af.clone(I.uniforms)}else z=m.uniforms;return z}function T(m,A){let z=u.get(A);return z!==void 0?++z.usedTimes:(z=new xv(s,A,m,i),c.push(z),u.set(A,z)),z}function E(m){if(--m.usedTimes===0){let A=c.indexOf(m);c[A]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:R,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:M}}function Mv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Sv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function qf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,S,p,g){let R=s[e];return R===void 0?(R={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:p,group:g},s[e]=R):(R.id=d.id,R.object=d,R.geometry=f,R.material=x,R.materialVariant=a(d),R.groupOrder=S,R.renderOrder=d.renderOrder,R.z=p,R.group=g),e++,R}function l(d,f,x,S,p,g,R){R.reversedDepth===!0&&(p=-p);let T=o(d,f,x,S,p,g);x.transmission>0?n.push(T):x.transparent===!0?i.push(T):t.push(T)}function c(d,f,x,S,p,g){let R=o(d,f,x,S,p,g);x.transmission>0?n.unshift(R):x.transparent===!0?i.unshift(R):t.unshift(R)}function u(d,f){t.length>1&&t.sort(d||Sv),n.length>1&&n.sort(f||qf),i.length>1&&i.sort(f||qf)}function h(){for(let d=e,f=s.length;d<f;d++){let x=s[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function bv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Yf,s.set(n,[a])):i>=r.length?(a=new Yf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function wv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new st};break;case"SpotLight":t={position:new G,direction:new G,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function Tv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Av=0;function Ev(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Rv(s){let e=new wv,t=Tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new pt,a=new pt;function o(c){let u=0,h=0,d=0,f=0,x=0,S=0,p=0,g=0,R=0,T=0,E=0,C=0,M=0,m=0,A=0,z=0;c.sort(Ev);for(let k=0,w=c.length;k<w;k++){let N=c[k],W=N.color,Y=N.intensity,se=N.distance,J=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Gi?J=N.shadow.map.texture:J=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=W.r*Y,h+=W.g*Y,d+=W.b*Y;else if(N.isSunLight){let ue=e.get(N);if(ue.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,re=t.get(N);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[x]=re,n.sunShadowMap[x]=J;let Ee=ee.getViewportCount();for(let we=0;we<Ee;we++)n.sunShadowMatrix[S+we]=ee.getMatrix(we),n.sunShadowCascade[S+we]=ee._cascadeData[we];S+=Ee,x++}n.sun[f]=ue,f++}else if(N.isDirectionalLight){let ue=e.get(N);if(ue.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,re=t.get(N);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,n.directionalShadow[p]=re,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=N.shadow.matrix,C++}n.directional[p]=ue,p++}else if(N.isSpotLight){let ue=e.get(N);ue.position.setFromMatrixPosition(N.matrixWorld),ue.color.copy(W).multiplyScalar(Y),ue.distance=se,ue.coneCos=Math.cos(N.angle),ue.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ue.decay=N.decay,n.spot[R]=ue;let ee=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,ee.updateMatrices(N),N.castShadow&&z++),n.spotLightMatrix[R]=ee.matrix,N.castShadow){let re=t.get(N);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,n.spotShadow[R]=re,n.spotShadowMap[R]=J,m++}R++}else if(N.isRectAreaLight){let ue=e.get(N);ue.color.copy(W).multiplyScalar(Y),ue.halfWidth.set(N.width*.5,0,0),ue.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=ue,T++}else if(N.isPointLight){let ue=e.get(N);if(ue.color.copy(N.color).multiplyScalar(N.intensity),ue.distance=N.distance,ue.decay=N.decay,N.castShadow){let ee=N.shadow,re=t.get(N);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,re.shadowCameraNear=ee.camera.near,re.shadowCameraFar=ee.camera.far,n.pointShadow[g]=re,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=N.shadow.matrix,M++}n.point[g]=ue,g++}else if(N.isHemisphereLight){let ue=e.get(N);ue.skyColor.copy(N.color).multiplyScalar(Y),ue.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[E]=ue,E++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==R||I.rectAreaLength!==T||I.hemiLength!==E||I.numSunShadows!==x||I.numDirectionalShadows!==C||I.numPointShadows!==M||I.numSpotShadows!==m||I.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=R,n.rectArea.length=T,n.point.length=g,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=R,I.rectAreaLength=T,I.hemiLength=E,I.numSunShadows=x,I.numDirectionalShadows=C,I.numPointShadows=M,I.numSpotShadows=m,I.numSpotMaps=A,n.version=Av++)}function l(c,u){let h=0,d=0,f=0,x=0,S=0,p=0,g=u.matrixWorldInverse;for(let R=0,T=c.length;R<T;R++){let E=c[R];if(E.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),d++}else if(E.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Kf(s){let e=new Rv(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Kf(s),e.set(i,[o])):r>=a.length?(o=new Kf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Dv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],$f=new pt,ja=new G,Ku=new G;function Nv(s,e,t){let n=new As,i=new ot,r=new ot,a=new St,o=new al,l=new ol,c={},u=t.maxTextureSize,h={[xi]:qn,[qn]:xi,[Yn]:Yn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Wn;x.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new yn(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let g=this.type;this.render=function(M,m,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===qd&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba);let z=s.getRenderTarget(),I=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),w=s.state;w.setBlending(Zs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let N=g!==this.type;N&&m.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Y=>Y.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Y=M.length;W<Y;W++){let se=M[W],J=se.shadow;if(J===void 0){Qe("WebGLShadowMap:",se,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let ue=J.getFrameExtents();i.multiply(ue),r.copy(J.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ue.x),i.x=r.x*ue.x,J.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ue.y),i.y=r.y*ue.y,J.mapSize.y=r.y));let ee=s.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ee,J.map===null||N===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===kr){if(se.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new In(i.x,i.y,{format:Gi,type:$n,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),J.map.texture.name=se.name+".shadowMap",J.map.depthTexture=new as(i.x,i.y,Kn),J.map.depthTexture.name=se.name+".shadowMapDepth",J.map.depthTexture.format=Oi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Zt,J.map.depthTexture.magFilter=Zt}else se.isPointLight?(J.map=new eo(i.x),J.map.depthTexture=new Aa(i.x,Ri)):(J.map=new In(i.x,i.y),J.map.depthTexture=new as(i.x,i.y,Ri)),J.map.depthTexture.name=se.name+".shadowMap",J.map.depthTexture.format=Oi,this.type===Ba?(J.map.depthTexture.compareFunction=ee?Fu:Uu,J.map.depthTexture.minFilter=Kt,J.map.depthTexture.magFilter=Kt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Zt,J.map.depthTexture.magFilter=Zt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);let re=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();se.isPointLight!==!0&&J.updateMatrices(se,A);let Ee=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:A.layers;for(let we=0;we<re;we++){let lt=J.getCamera(we);if(se.isPointLight){let oe=J.camera,Pe=J.matrix,Fe=se.distance||oe.far;Fe!==oe.far&&(oe.far=Fe,oe.updateProjectionMatrix()),ja.setFromMatrixPosition(se.matrixWorld),oe.position.copy(ja),Ku.copy(oe.position),Ku.add(Lv[we]),oe.up.copy(Dv[we]),oe.lookAt(Ku),oe.updateMatrixWorld(),Pe.makeTranslation(-ja.x,-ja.y,-ja.z),$f.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),J._frustum.setFromProjectionMatrix($f,oe.coordinateSystem,oe.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)s.setRenderTarget(J.map,we),s.clear();else{we===0&&(s.setRenderTarget(J.map),s.clear());let oe=J.getViewport(we);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),w.viewport(a)}n=J.getFrustum(we),E(m,A,lt,se,Ee,this.type)}J.isPointLightShadow!==!0&&this.type===kr&&R(J,A),J.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(z,I,k)};function R(M,m){let A=e.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new In(i.x,i.y,{format:Gi,type:$n}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(m,null,A,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(m,null,A,f,S,null)}function T(M,m,A,z){let I=null,k=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)I=k;else if(I=A.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let w=I.uuid,N=m.uuid,W=c[w];W===void 0&&(W={},c[w]=W);let Y=W[N];Y===void 0&&(Y=I.clone(),W[N]=Y,m.addEventListener("dispose",C)),I=Y}if(I.visible=m.visible,I.wireframe=m.wireframe,z===kr?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:h[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let w=s.properties.get(I);w.light=A}return I}function E(M,m,A,z,I,k){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===kr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let W=e.update(M),Y=M.material;if(Array.isArray(Y)){let se=W.groups;for(let J=0,ue=se.length;J<ue;J++){let ee=se[J],re=Y[ee.materialIndex];if(re&&re.visible){let Ee=T(M,re,z,k);M.onBeforeShadow(s,M,m,A,W,Ee,ee),s.renderBufferDirect(A,null,W,Ee,M,ee),M.onAfterShadow(s,M,m,A,W,Ee,ee)}}}else if(Y.visible){let se=T(M,Y,z,k);M.onBeforeShadow(s,M,m,A,W,se,null),s.renderBufferDirect(A,null,W,se,M,null),M.onAfterShadow(s,M,m,A,W,se,null)}}let N=M.children;for(let W=0,Y=N.length;W<Y;W++)E(N[W],m,A,z,I,k)}function C(M){M.target.removeEventListener("dispose",C);for(let A in c){let z=c[A],I=M.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function Uv(s,e){function t(){let U=!1,ie=new St,me=null,_e=new St(0,0,0,0);return{setMask:function(Se){me!==Se&&!U&&(s.colorMask(Se,Se,Se,Se),me=Se)},setLocked:function(Se){U=Se},setClear:function(Se,De,Je,pe,ut){ut===!0&&(Se*=pe,De*=pe,Je*=pe),ie.set(Se,De,Je,pe),_e.equals(ie)===!1&&(s.clearColor(Se,De,Je,pe),_e.copy(ie))},reset:function(){U=!1,me=null,_e.set(-1,0,0,0)}}}function n(){let U=!1,ie=!1,me=null,_e=null,Se=null;return{setReversed:function(De){if(ie!==De){let Je=e.get("EXT_clip_control");De?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ie=De;let pe=Se;Se=null,this.setClear(pe)}},getReversed:function(){return ie},setTest:function(De){De?fe(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(De){me!==De&&!U&&(s.depthMask(De),me=De)},setFunc:function(De){if(ie&&(De=wf[De]),_e!==De){switch(De){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case yr:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Zo:s.depthFunc(s.GEQUAL);break;case Jo:s.depthFunc(s.GREATER);break;case jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=De}},setLocked:function(De){U=De},setClear:function(De){Se!==De&&(Se=De,ie&&(De=1-De),s.clearDepth(De))},reset:function(){U=!1,me=null,_e=null,Se=null,ie=!1}}}function i(){let U=!1,ie=null,me=null,_e=null,Se=null,De=null,Je=null,pe=null,ut=null;return{setTest:function(Ye){U||(Ye?fe(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(Ye){ie!==Ye&&!U&&(s.stencilMask(Ye),ie=Ye)},setFunc:function(Ye,Ce,it){(me!==Ye||_e!==Ce||Se!==it)&&(s.stencilFunc(Ye,Ce,it),me=Ye,_e=Ce,Se=it)},setOp:function(Ye,Ce,it){(De!==Ye||Je!==Ce||pe!==it)&&(s.stencilOp(Ye,Ce,it),De=Ye,Je=Ce,pe=it)},setLocked:function(Ye){U=Ye},setClear:function(Ye){ut!==Ye&&(s.clearStencil(Ye),ut=Ye)},reset:function(){U=!1,ie=null,me=null,_e=null,Se=null,De=null,Je=null,pe=null,ut=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],S=null,p=!1,g=null,R=null,T=null,E=null,C=null,M=null,m=null,A=new st(0,0,0),z=0,I=!1,k=null,w=null,N=null,W=null,Y=null,se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ue=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),J=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),J=ue>=2);let re=null,Ee={},we=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),oe=new St().fromArray(we),Pe=new St().fromArray(lt);function Fe(U,ie,me,_e){let Se=new Uint8Array(4),De=s.createTexture();s.bindTexture(U,De),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<me;Je++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(ie+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return De}let qe={};qe[s.TEXTURE_2D]=Fe(s.TEXTURE_2D,s.TEXTURE_2D,1),qe[s.TEXTURE_CUBE_MAP]=Fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[s.TEXTURE_2D_ARRAY]=Fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),qe[s.TEXTURE_3D]=Fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(s.DEPTH_TEST),a.setFunc(yr),ye(!1),Le(mu),fe(s.CULL_FACE),le(Zs);function fe(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Re(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function tt(U,ie){return U===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ie&&d[s.READ_FRAMEBUFFER]===ie?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ie),d[s.DRAW_FRAMEBUFFER]=ie,d[s.READ_FRAMEBUFFER]=ie,!0):d[U]===ie?!1:(s.bindFramebuffer(U,ie),d[U]=ie,!0)}function Ge(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),d[U]||null}function _t(U,ie){let me=x,_e=!1;if(U){me=f.get(ie),me===void 0&&(me=[],f.set(ie,me));let Se=U.textures;if(me.length!==Se.length||me[0]!==s.COLOR_ATTACHMENT0){for(let De=0,Je=Se.length;De<Je;De++)me[De]=s.COLOR_ATTACHMENT0+De;me.length=Se.length,_e=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,_e=!0);_e&&s.drawBuffers(me)}function vt(U){return S!==U?(s.useProgram(U),S=U,!0):!1}let ct={[Js]:s.FUNC_ADD,[Yd]:s.FUNC_SUBTRACT,[Kd]:s.FUNC_REVERSE_SUBTRACT};ct[$d]=s.MIN,ct[Zd]=s.MAX;let F={[xl]:s.ZERO,[za]:s.ONE,[Jd]:s.SRC_COLOR,[vu]:s.SRC_ALPHA,[sf]:s.SRC_ALPHA_SATURATE,[tf]:s.DST_COLOR,[Qd]:s.DST_ALPHA,[jd]:s.ONE_MINUS_SRC_COLOR,[ka]:s.ONE_MINUS_SRC_ALPHA,[nf]:s.ONE_MINUS_DST_COLOR,[ef]:s.ONE_MINUS_DST_ALPHA,[rf]:s.CONSTANT_COLOR,[af]:s.ONE_MINUS_CONSTANT_COLOR,[of]:s.CONSTANT_ALPHA,[lf]:s.ONE_MINUS_CONSTANT_ALPHA};function le(U,ie,me,_e,Se,De,Je,pe,ut,Ye){if(U===Zs){p===!0&&(Re(s.BLEND),p=!1);return}if(p===!1&&(fe(s.BLEND),p=!0),U!==gl){if(U!==g||Ye!==I){if((R!==Js||C!==Js)&&(s.blendEquation(s.FUNC_ADD),R=Js,C=Js),Ye)switch(U){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFunc(s.ONE,s.ONE);break;case xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:at("WebGLState: Invalid blending: ",U);break}else switch(U){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",U);break}T=null,E=null,M=null,m=null,A.set(0,0,0),z=0,g=U,I=Ye}return}Se=Se||ie,De=De||me,Je=Je||_e,(ie!==R||Se!==C)&&(s.blendEquationSeparate(ct[ie],ct[Se]),R=ie,C=Se),(me!==T||_e!==E||De!==M||Je!==m)&&(s.blendFuncSeparate(F[me],F[_e],F[De],F[Je]),T=me,E=_e,M=De,m=Je),(pe.equals(A)===!1||ut!==z)&&(s.blendColor(pe.r,pe.g,pe.b,ut),A.copy(pe),z=ut),g=U,I=!1}function ge(U,ie){U.side===Yn?Re(s.CULL_FACE):fe(s.CULL_FACE);let me=U.side===qn;ie&&(me=!me),ye(me),U.blending===Hr&&U.transparent===!1?le(Zs):le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let _e=U.stencilWrite;o.setTest(_e),_e&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(U){k!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),k=U)}function Le(U){U!==Wd?(fe(s.CULL_FACE),U!==w&&(U===mu?s.cullFace(s.BACK):U===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),w=U}function je(U){U!==N&&(J&&s.lineWidth(U),N=U)}function Mt(U,ie,me){U?(fe(s.POLYGON_OFFSET_FILL),(W!==ie||Y!==me)&&(W=ie,Y=me,a.getReversed()&&(ie=-ie,me=-me),s.polygonOffset(ie,me))):Re(s.POLYGON_OFFSET_FILL)}function At(U){U?fe(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function xt(U){U===void 0&&(U=s.TEXTURE0+se-1),re!==U&&(s.activeTexture(U),re=U)}function B(U,ie,me){me===void 0&&(re===null?me=s.TEXTURE0+se-1:me=re);let _e=Ee[me];_e===void 0&&(_e={type:void 0,texture:void 0},Ee[me]=_e),(_e.type!==U||_e.texture!==ie)&&(re!==me&&(s.activeTexture(me),re=me),s.bindTexture(U,ie||qe[U]),_e.type=U,_e.texture=ie)}function Wt(){let U=Ee[re];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function It(){try{s.compressedTexImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Me(){try{s.texSubImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function zt(){try{s.texSubImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Be(){try{s.compressedTexSubImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function y(){try{s.texStorage2D(...arguments)}catch(U){at("WebGLState:",U)}}function v(){try{s.texStorage3D(...arguments)}catch(U){at("WebGLState:",U)}}function X(){try{s.texImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function de(){try{s.texImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function $(U){return h[U]!==void 0?h[U]:s.getParameter(U)}function j(U,ie){h[U]!==ie&&(s.pixelStorei(U,ie),h[U]=ie)}function Te(U){oe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function ne(U){Pe.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Pe.copy(U))}function ae(U,ie){let me=c.get(ie);me===void 0&&(me=new WeakMap,c.set(ie,me));let _e=me.get(U);_e===void 0&&(_e=s.getUniformBlockIndex(ie,U.name),s.uniformBlockBinding(ie,_e,_e),me.set(U,_e))}function be(U,ie,me){let Se=c.get(ie).get(U);l[Se]!==me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Se,me),l[Se]=me)}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,Ee={},d={},l={},f=new WeakMap,x=[],S=null,p=!1,g=null,R=null,T=null,E=null,C=null,M=null,m=null,A=new st(0,0,0),z=0,I=!1,k=null,w=null,N=null,W=null,Y=null,oe.set(0,0,s.canvas.width,s.canvas.height),Pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Re,bindFramebuffer:tt,getBoundFramebuffer:Ge,drawBuffers:_t,useProgram:vt,setBlending:le,setMaterial:ge,setFlipSided:ye,setCullFace:Le,setLineWidth:je,setPolygonOffset:Mt,setScissorTest:At,activeTexture:xt,bindTexture:B,unbindTexture:Wt,compressedTexImage2D:It,compressedTexImage3D:Nt,texImage2D:X,texImage3D:de,pixelStorei:j,getParameter:$,updateUBOMapping:ae,uniformBlockBinding:be,texStorage2D:y,texStorage3D:v,texSubImage2D:Me,texSubImage3D:zt,compressedTexSubImage2D:Be,compressedTexSubImage3D:nt,scissor:Te,viewport:ne,reset:Ue}}function Fv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,S=new FinalizationRegistry(y=>x.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return p?new OffscreenCanvas(y,v):br("canvas")}function R(y,v,X){let de=1,$=nt(y);if(($.width>X||$.height>X)&&(de=X/Math.max($.width,$.height)),de<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let j=Math.floor(de*$.width),Te=Math.floor(de*$.height);d===void 0&&(d=g(j,Te));let ne=v?g(j,Te):d;return ne.width=j,ne.height=Te,ne.getContext("2d").drawImage(y,0,0,j,Te),Qe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+Te+")."),ne}else return"data"in y&&Qe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function T(y){return y.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){s.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(y,v,X,de,$,j=!1){if(y!==null){if(s[y]!==void 0)return s[y];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=v;if(v===s.RED&&(X===s.FLOAT&&(ne=s.R32F),X===s.HALF_FLOAT&&(ne=s.R16F),X===s.UNSIGNED_BYTE&&(ne=s.R8),X===s.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),X===s.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),v===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.R8UI),X===s.UNSIGNED_SHORT&&(ne=s.R16UI),X===s.UNSIGNED_INT&&(ne=s.R32UI),X===s.BYTE&&(ne=s.R8I),X===s.SHORT&&(ne=s.R16I),X===s.INT&&(ne=s.R32I)),v===s.RG&&(X===s.FLOAT&&(ne=s.RG32F),X===s.HALF_FLOAT&&(ne=s.RG16F),X===s.UNSIGNED_BYTE&&(ne=s.RG8),X===s.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),X===s.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.RG8UI),X===s.UNSIGNED_SHORT&&(ne=s.RG16UI),X===s.UNSIGNED_INT&&(ne=s.RG32UI),X===s.BYTE&&(ne=s.RG8I),X===s.SHORT&&(ne=s.RG16I),X===s.INT&&(ne=s.RG32I)),v===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),X===s.UNSIGNED_INT&&(ne=s.RGB32UI),X===s.BYTE&&(ne=s.RGB8I),X===s.SHORT&&(ne=s.RGB16I),X===s.INT&&(ne=s.RGB32I)),v===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),X===s.UNSIGNED_INT&&(ne=s.RGBA32UI),X===s.BYTE&&(ne=s.RGBA8I),X===s.SHORT&&(ne=s.RGBA16I),X===s.INT&&(ne=s.RGBA32I)),v===s.RGB&&(X===s.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),X===s.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),v===s.RGBA){let ae=j?ma:wt.getTransfer($);X===s.FLOAT&&(ne=s.RGBA32F),X===s.HALF_FLOAT&&(ne=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ne=ae===Ht?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),X===s.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function m(y,v){let X;return y?v===null||v===Ri||v===Qs?X=s.DEPTH24_STENCIL8:v===Kn?X=s.DEPTH32F_STENCIL8:v===Gr&&(X=s.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ri||v===Qs?X=s.DEPTH_COMPONENT24:v===Kn?X=s.DEPTH_COMPONENT32F:v===Gr&&(X=s.DEPTH_COMPONENT16),X}function A(y,v){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==Zt&&y.minFilter!==Kt?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function z(y){let v=new WeakRef(y);n.get(y).__ref=v,x.add(v),S.register(y,v,v)}function I(y){let v=n.get(y).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function k(y){N(y.target)}function w(y){W(y.target)}function N(y){y.removeEventListener("dispose",k),I(y),se(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&h.delete(y)}function W(y){y.removeEventListener("dispose",w),I(y),ue(y)}function Y(){for(let y of x){let v=y.deref();v!==void 0&&(v.isRenderTarget===!0?W(v):N(v))}x.clear(),h.clear()}function se(y){let v=n.get(y);if(v.__webglInit===void 0)return;let X=y.source,de=f.get(X);if(de){let $=de[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&J(y),Object.keys(de).length===0&&f.delete(X)}n.remove(y)}function J(y){let v=n.get(y);s.deleteTexture(v.__webglTexture);let X=y.source,de=f.get(X);delete de[v.__cacheKey],a.memory.textures--}function ue(y){let v=n.get(y);v.__depthDisposeCallback&&v.__depthDisposeCallback();let X=y.depthTexture;if(X&&X.renderTarget===y&&N(X),y.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let j=0;j<v.__webglFramebuffer[$].length;j++)s.deleteFramebuffer(v.__webglFramebuffer[$][j]);else s.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)s.deleteFramebuffer(v.__webglFramebuffer[$]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let de=y.textures;for(let $=0,j=de.length;$<j;$++){let Te=n.get(de[$]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(de[$])}n.remove(y)}let ee=0;function re(){ee=0}function Ee(){return ee}function we(y){ee=y}function lt(){let y=ee;return y>=i.maxTextures&&Qe("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+i.maxTextures),ee+=1,y}function oe(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.mipmapsAutoUpdate),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function Pe(y,v){let X=n.get(y);if(y.isVideoTexture&&zt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&X.__version!==y.version){let de=y.image;if(de===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{le(X,y,v);return}}else y.isExternalTexture&&(X.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+v)}function Fe(y,v){let X=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&X.__version!==y.version){le(X,y,v);return}else y.isExternalTexture&&(X.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+v)}function qe(y,v){let X=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&X.__version!==y.version){le(X,y,v);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+v)}function fe(y,v){let X=n.get(y);if(y.version>0&&X.__version!==y.version){ge(X,y,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+v)}let Re={[Fi]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[Mr]:s.MIRRORED_REPEAT},tt={[Zt]:s.NEAREST,[Vr]:s.NEAREST_MIPMAP_NEAREST,[Ga]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[_l]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},Ge={[gf]:s.NEVER,[Ou]:s.ALWAYS,[xf]:s.LESS,[Uu]:s.LEQUAL,[_f]:s.EQUAL,[Fu]:s.GEQUAL,[vf]:s.GREATER,[yf]:s.NOTEQUAL};function _t(y,v){let X=v.magFilter,de=v.minFilter;if(v.type===Kn&&v.format!==Oi&&v.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((X!==Zt||de!==Zt&&de!==Vr)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Zt,de=de!==Zt&&de!==Kt&&v.mipmaps.length>0?Vr:Zt),s.texParameteri(y,s.TEXTURE_WRAP_S,Re[v.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,Re[v.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,Re[v.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,tt[X]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,tt[de]),v.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,Ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Zt||v.minFilter!==Ga&&v.minFilter!==_i||v.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(y,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function vt(y,v){let X=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",k),z(v));let de=v.source,$=f.get(de);$===void 0&&($={},f.set(de,$));let j=oe(v);if(j!==y.__cacheKey){$[j]===void 0&&($[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),$[j].usedTimes++;let Te=$[y.__cacheKey];Te!==void 0&&($[y.__cacheKey].usedTimes--,Te.usedTimes===0&&J(v)),y.__cacheKey=j,y.__webglTexture=$[j].texture}return X}function ct(y,v,X){return Math.floor(Math.floor(y/X)/v)}function F(y,v,X,de){let j=y.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,X,de,v.data);else{j.sort((Ue,U)=>Ue.start-U.start);let Te=0;for(let Ue=1;Ue<j.length;Ue++){let U=j[Te],ie=j[Ue],me=U.start+U.count,_e=ct(ie.start,v.width,4),Se=ct(U.start,v.width,4);ie.start<=me+1&&_e===Se&&ct(ie.start+ie.count-1,v.width,4)===_e?U.count=Math.max(U.count,ie.start+ie.count-U.start):(++Te,j[Te]=ie)}j.length=Te+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),be=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Ue=0,U=j.length;Ue<U;Ue++){let ie=j[Ue],me=Math.floor(ie.start/4),_e=Math.ceil(ie.count/4),Se=me%v.width,De=Math.floor(me/v.width),Je=_e,pe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,De),t.texSubImage2D(s.TEXTURE_2D,0,Se,De,Je,pe,X,de,v.data)}y.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function le(y,v,X){let de=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(de=s.TEXTURE_3D);let $=vt(y,v),j=v.source;t.bindTexture(de,y.__webglTexture,s.TEXTURE0+X);let Te=n.get(j);if(j.version!==Te.__version||$===!0){if(t.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let pe=wt.getPrimaries(wt.workingColorSpace),ut=v.colorSpace===vi?null:wt.getPrimaries(v.colorSpace),Ye=v.colorSpace===vi||pe===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let ae=R(v.image,!1,i.maxTextureSize);ae=Be(v,ae);let be=r.convert(v.format,v.colorSpace),Ue=r.convert(v.type),U=M(v.internalFormat,be,Ue,v.normalized,v.colorSpace,v.isVideoTexture);_t(de,v);let ie,me=v.mipmaps,_e=v.isVideoTexture!==!0,Se=Te.__version===void 0||$===!0,De=j.dataReady,Je=A(v,ae);if(v.isDepthTexture)U=m(v.format===Vi,v.type),Se&&(_e?t.texStorage2D(s.TEXTURE_2D,1,U,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,U,ae.width,ae.height,0,be,Ue,null));else if(v.isDataTexture)if(me.length>0){_e&&Se&&t.texStorage2D(s.TEXTURE_2D,Je,U,me[0].width,me[0].height);for(let pe=0,ut=me.length;pe<ut;pe++)ie=me[pe],_e?De&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,ie.width,ie.height,be,Ue,ie.data):t.texImage2D(s.TEXTURE_2D,pe,U,ie.width,ie.height,0,be,Ue,ie.data);v.generateMipmaps=!1}else _e?(Se&&t.texStorage2D(s.TEXTURE_2D,Je,U,ae.width,ae.height),De&&F(v,ae,be,Ue)):t.texImage2D(s.TEXTURE_2D,0,U,ae.width,ae.height,0,be,Ue,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){_e&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,U,me[0].width,me[0].height,ae.depth);for(let pe=0,ut=me.length;pe<ut;pe++)if(ie=me[pe],v.format!==ni)if(be!==null)if(_e){if(De)if(v.layerUpdates.size>0){let Ye=qu(ie.width,ie.height,v.format,v.type);for(let Ce of v.layerUpdates){let it=ie.data.subarray(Ce*Ye/ie.data.BYTES_PER_ELEMENT,(Ce+1)*Ye/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Ce,ie.width,ie.height,1,be,it)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,ae.depth,be,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,U,ie.width,ie.height,ae.depth,0,ie.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?De&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,ae.depth,be,Ue,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,U,ie.width,ie.height,ae.depth,0,be,Ue,ie.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{_e&&Se&&t.texStorage2D(s.TEXTURE_2D,Je,U,me[0].width,me[0].height);for(let pe=0,ut=me.length;pe<ut;pe++)ie=me[pe],v.format!==ni?be!==null?_e?De&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,ie.width,ie.height,be,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,U,ie.width,ie.height,0,ie.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?De&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,ie.width,ie.height,be,Ue,ie.data):t.texImage2D(s.TEXTURE_2D,pe,U,ie.width,ie.height,0,be,Ue,ie.data)}else if(v.isDataArrayTexture)if(_e){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,U,ae.width,ae.height,ae.depth),De)if(v.layerUpdates.size>0){let pe=qu(ae.width,ae.height,v.format,v.type);for(let ut of v.layerUpdates){let Ye=ae.data.subarray(ut*pe/ae.data.BYTES_PER_ELEMENT,(ut+1)*pe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,ae.width,ae.height,1,be,Ue,Ye)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,Ue,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,U,ae.width,ae.height,ae.depth,0,be,Ue,ae.data);else if(v.isData3DTexture)_e?(Se&&t.texStorage3D(s.TEXTURE_3D,Je,U,ae.width,ae.height,ae.depth),De&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,Ue,ae.data)):t.texImage3D(s.TEXTURE_3D,0,U,ae.width,ae.height,ae.depth,0,be,Ue,ae.data);else if(v.isFramebufferTexture){if(Se)if(_e)t.texStorage2D(s.TEXTURE_2D,Je,U,ae.width,ae.height);else{let pe=ae.width,ut=ae.height;for(let Ye=0;Ye<Je;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,U,pe,ut,0,be,Ue,null),pe>>=1,ut>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let pe=s.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==pe){pe.appendChild(ae),h.add(v),pe.onpaint=it=>{let Rt=it.changedElements;for(let en of h)Rt.includes(en.image)&&(en.needsUpdate=!0)},pe.requestPaint();return}let ut;try{ut=pe.getElementImageDefaultSize(ae)}catch(it){if(it.name!=="InvalidStateError")throw it;pe.requestPaint();return}let Ye=Math.ceil(ut.width),Ce=Math.ceil(ut.height);if(Ye===0||Ce===0)return;(Se||y.__width!==Ye||y.__height!==Ce)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ye,Ce,0,s.RGBA,s.UNSIGNED_BYTE,null),y.__width=Ye,y.__height=Ce),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ae,{width:Ye,height:Ce}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(me.length>0){if(_e&&Se){let pe=nt(me[0]);t.texStorage2D(s.TEXTURE_2D,Je,U,pe.width,pe.height)}for(let pe=0,ut=me.length;pe<ut;pe++)ie=me[pe],_e?De&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,be,Ue,ie):t.texImage2D(s.TEXTURE_2D,pe,U,be,Ue,ie);v.generateMipmaps=!1}else if(_e){if(Se){let pe=nt(ae);t.texStorage2D(s.TEXTURE_2D,Je,U,pe.width,pe.height)}De&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Ue,ae)}else t.texImage2D(s.TEXTURE_2D,0,U,be,Ue,ae);T(v)&&v.mipmapsAutoUpdate===!0&&E(de),Te.__version=j.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ge(y,v,X){if(v.image.length!==6)return;let de=vt(y,v),$=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+X);let j=n.get($);if($.version!==j.__version||de===!0){t.activeTexture(s.TEXTURE0+X);let Te=wt.getPrimaries(wt.workingColorSpace),ne=v.colorSpace===vi?null:wt.getPrimaries(v.colorSpace),ae=v.colorSpace===vi||Te===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,Ue=v.image[0]&&v.image[0].isDataTexture,U=[];for(let Ce=0;Ce<6;Ce++)!be&&!Ue?U[Ce]=R(v.image[Ce],!0,i.maxCubemapSize):U[Ce]=Ue?v.image[Ce].image:v.image[Ce],U[Ce]=Be(v,U[Ce]);let ie=U[0],me=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),Se=M(v.internalFormat,me,_e,v.normalized,v.colorSpace),De=v.isVideoTexture!==!0,Je=j.__version===void 0||de===!0,pe=$.dataReady,ut=A(v,ie);_t(s.TEXTURE_CUBE_MAP,v);let Ye;if(v.isDepthTexture){if(Se=m(v.format===Vi,v.type),Je)if(De)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Se,ie.width,ie.height,0,me,_e,null)}else if(be){De&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Se,ie.width,ie.height);for(let Ce=0;Ce<6;Ce++){Ye=U[Ce].mipmaps;for(let it=0;it<Ye.length;it++){let Rt=Ye[it];v.format!==ni?me!==null?De?pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it,0,0,Rt.width,Rt.height,me,Rt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it,Se,Rt.width,Rt.height,0,Rt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it,0,0,Rt.width,Rt.height,me,_e,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it,Se,Rt.width,Rt.height,0,me,_e,Rt.data)}}}else{if(Ye=v.mipmaps,De&&Je){Ye.length>0&&ut++;let Ce=nt(U[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Se,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ue){De?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,U[Ce].width,U[Ce].height,me,_e,U[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Se,U[Ce].width,U[Ce].height,0,me,_e,U[Ce].data);for(let it=0;it<Ye.length;it++){let en=Ye[it].image[Ce].image;De?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it+1,0,0,en.width,en.height,me,_e,en.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it+1,Se,en.width,en.height,0,me,_e,en.data)}}else{De?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,me,_e,U[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Se,me,_e,U[Ce]);for(let it=0;it<Ye.length;it++){let Rt=Ye[it];De?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it+1,0,0,me,_e,Rt.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,it+1,Se,me,_e,Rt.image[Ce])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),j.__version=$.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ye(y,v,X,de,$,j){let Te=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),ae=M(X.internalFormat,Te,ne,X.normalized,X.colorSpace),be=n.get(v),Ue=n.get(X);if(Ue.__renderTarget=v,!be.__hasExternalTextures){let U=Math.max(1,v.width>>j),ie=Math.max(1,v.height>>j);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,j,ae,U,ie,v.depth,0,Te,ne,null):t.texImage2D($,j,ae,U,ie,0,Te,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,y),Me(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,$,Ue.__webglTexture,0,Nt(v)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,$,Ue.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(y,v,X){if(s.bindRenderbuffer(s.RENDERBUFFER,y),v.depthBuffer){let de=v.depthTexture,$=de&&de.isDepthTexture?de.type:null,j=m(v.stencilBuffer,$),Te=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Me(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(v),j,v.width,v.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(v),j,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,j,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,y)}else{let de=v.textures;for(let $=0;$<de.length;$++){let j=de[$],Te=r.convert(j.format,j.colorSpace),ne=r.convert(j.type),ae=M(j.internalFormat,Te,ne,j.normalized,j.colorSpace);Me(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(v),ae,v.width,v.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(v),ae,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ae,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function je(y,v,X){let de=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(v.depthTexture);$.__renderTarget=v;let j=de?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||j.width!==v.width||j.height!==v.height)&&(j.width=v.width,j.height=v.height,v.depthTexture.needsUpdate=!0),de?fe(v.depthTexture,0):Pe(v.depthTexture,0);let Te=$.__webglTexture,ne=Nt(v),ae=de?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,be=v.depthTexture.format===Vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Oi)Me(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ae,Te,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,be,ae,Te,0);else if(v.depthTexture.format===Vi)Me(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,ae,Te,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,be,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(y){let v=n.get(y),X=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let de=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),de){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,de.removeEventListener("dispose",$)};de.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=de}if(y.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)je(v.__webglFramebuffer[de],y,de);else y.texture.mipmaps.length>0?je(v.__webglFramebuffer[0],y,0):je(v.__webglFramebuffer,y,0);else if(X){v.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[de]),v.__webglDepthbuffer[de]===void 0)v.__webglDepthbuffer[de]=s.createRenderbuffer(),Le(v.__webglDepthbuffer[de],y,!1);else{let $=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,j)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Le(v.__webglDepthbuffer,y,!1);else{let $=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,j)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function At(y,v,X){let de=n.get(y);v!==void 0&&ye(de.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Mt(y)}function xt(y){let v=y.texture,X=n.get(y),de=n.get(v);y.addEventListener("dispose",w),z(y);let $=y.textures,j=y.isWebGLCubeRenderTarget===!0,Te=$.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=v.version,a.memory.textures++),j){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let ae=0;ae<v.mipmaps.length;ae++)X.__webglFramebuffer[ne][ae]=s.createFramebuffer()}else X.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<v.mipmaps.length;ne++)X.__webglFramebuffer[ne]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ne=0,ae=$.length;ne<ae;ne++){let be=n.get($[ne]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),a.memory.textures++)}if(y.samples>0&&Me(y)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let ae=$[ne];X.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let be=r.convert(ae.format,ae.colorSpace),Ue=r.convert(ae.type),U=M(ae.internalFormat,be,Ue,ae.normalized,ae.colorSpace,y.isXRRenderTarget===!0),ie=Nt(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,U,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Le(X.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),_t(s.TEXTURE_CUBE_MAP,v);for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)ye(X.__webglFramebuffer[ne][ae],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else ye(X.__webglFramebuffer[ne],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(v)?E(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ae=$.length;ne<ae;ne++){let be=$[ne],Ue=n.get(be),U=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(U=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(U,Ue.__webglTexture),_t(U,be),ye(X.__webglFramebuffer,y,be,s.COLOR_ATTACHMENT0+ne,U,0),T(be)&&E(U)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ne=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,de.__webglTexture),_t(ne,v),v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)ye(X.__webglFramebuffer[ae],y,v,s.COLOR_ATTACHMENT0,ne,ae);else ye(X.__webglFramebuffer,y,v,s.COLOR_ATTACHMENT0,ne,0);T(v)?E(ne):v.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Mt(y)}function B(y){let v=y.textures;for(let X=0,de=v.length;X<de;X++){let $=v[X];if(T($)&&$.mipmapsAutoUpdate===!0){let j=C(y),Te=n.get($).__webglTexture;t.bindTexture(j,Te),E(j),t.unbindTexture()}}}let Wt=[];function It(y){if(y.samples>0){if(Me(y)===!1){let v=y.textures,X=y.width,de=y.height,$=s.COLOR_BUFFER_BIT,j=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(y),ne=v.length>1;if(ne)for(let be=0;be<v.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<v.length;be++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let Ue=n.get(v[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ue,0)}s.blitFramebuffer(0,0,X,de,0,0,X,de,$,s.NEAREST),l===!0&&(Wt.length=0,Wt.push(s.COLOR_ATTACHMENT0+be),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Wt.push(j),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<v.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let Ue=n.get(v[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Ue,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let v=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Nt(y){return Math.min(i.maxSamples,y.samples)}function Me(y){let v=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function zt(y){let v=a.render.frame;u.get(y)!==v&&(u.set(y,v),y.update())}function Be(y,v){let X=y.colorSpace,de=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||X!==vn&&X!==vi&&(wt.getTransfer(X)===Ht?(de!==ni||$!==ti)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",X)),v}function nt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=re,this.getTextureUnits=Ee,this.setTextureUnits=we,this.setTexture2D=Pe,this.setTexture2DArray=Fe,this.setTexture3D=qe,this.setTextureCube=fe,this.rebindTextures=At,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Me,this.dispose=Y}function Ov(s,e){function t(n,i=vi){let r,a=wt.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===vl)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===$n)return s.HALF_FLOAT;if(n===Lu)return s.ALPHA;if(n===Du)return s.RGB;if(n===ni)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Vi)return s.DEPTH_STENCIL;if(n===Sl)return s.RED;if(n===bl)return s.RED_INTEGER;if(n===Gi)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(a===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ka||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===$a||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yn(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Bi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,S=typeof XRWebGLBinding<"u",p=new nh,g={},R=t.getContextAttributes(),T=null,E=null,C=[],M=[],m=new ot,A=null,z=null,I=new dn;I.viewport=new St;let k=new dn;k.viewport=new St;let w=[I,k],N=new ml,W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Pe=C[oe];return Pe===void 0&&(Pe=new Er,C[oe]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Pe=C[oe];return Pe===void 0&&(Pe=new Er,C[oe]=Pe),Pe.getGripSpace()},this.getHand=function(oe){let Pe=C[oe];return Pe===void 0&&(Pe=new Er,C[oe]=Pe),Pe.getHandSpace()};function se(oe){let Pe=M.indexOf(oe.inputSource);if(Pe===-1)return;let Fe=C[Pe];Fe!==void 0&&(Fe.update(oe.inputSource,oe.frame,c||a),Fe.dispatchEvent({type:oe.type,data:oe.inputSource}))}function J(){i.removeEventListener("select",se),i.removeEventListener("selectstart",se),i.removeEventListener("selectend",se),i.removeEventListener("squeeze",se),i.removeEventListener("squeezestart",se),i.removeEventListener("squeezeend",se),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",ue);for(let oe=0;oe<C.length;oe++){let Pe=M[oe];Pe!==null&&(M[oe]=null,C[oe].disconnect(Pe))}W=null,Y=null,p.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(T),f=null,d=null,h=null,i=null,E=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(m.width,m.height,!1),z!==null){let oe=z.camera;oe.fov=z.fov,oe.zoom=z.zoom,oe.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",se),i.addEventListener("selectstart",se),i.addEventListener("selectend",se),i.addEventListener("squeeze",se),i.addEventListener("squeezestart",se),i.addEventListener("squeezeend",se),i.addEventListener("end",J),i.addEventListener("inputsourceschange",ue),R.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,qe=null,fe=null;R.depth&&(fe=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=R.stencil?Vi:Oi,qe=R.stencil?Qs:Ri);let Re={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new In(d.textureWidth,d.textureHeight,{format:ni,type:ti,depthTexture:new as(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Fe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new In(f.framebufferWidth,f.framebufferHeight,{format:ni,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ue(oe){for(let Pe=0;Pe<oe.removed.length;Pe++){let Fe=oe.removed[Pe],qe=M.indexOf(Fe);qe>=0&&(M[qe]=null,C[qe].disconnect(Fe))}for(let Pe=0;Pe<oe.added.length;Pe++){let Fe=oe.added[Pe],qe=M.indexOf(Fe);if(qe===-1){for(let Re=0;Re<C.length;Re++)if(Re>=M.length){M.push(Fe),qe=Re;break}else if(M[Re]===null){M[Re]=Fe,qe=Re;break}if(qe===-1)break}let fe=C[qe];fe&&fe.connect(Fe)}}function ee(oe,Pe){Pe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Pe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let Pe=oe.near,Fe=oe.far;p.texture!==null&&(p.depthNear>0&&(Pe=p.depthNear),p.depthFar>0&&(Fe=p.depthFar)),N.near=k.near=I.near=Pe,N.far=k.far=I.far=Fe,(W!==N.near||Y!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,Y=N.far),N.layers.mask=oe.layers.mask|6,I.layers.mask=N.layers.mask&-5,k.layers.mask=N.layers.mask&-3;let qe=oe.parent,fe=N.cameras;ee(N,qe);for(let Re=0;Re<fe.length;Re++)ee(fe[Re],qe);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&oe.isPerspectiveCamera&&(z={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,N,qe)};function re(oe,Pe,Fe){Fe===null?oe.matrix.copy(Pe.matrixWorld):(oe.matrix.copy(Fe.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Pe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=qs*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(oe){return g[oe]};let Ee=null;function we(oe,Pe){if(u=Pe.getViewerPose(c||a),x=Pe,u!==null){let Fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let qe=!1;Fe.length!==N.cameras.length&&(N.cameras.length=0,qe=!0);for(let Ge=0;Ge<Fe.length;Ge++){let _t=Fe[Ge],vt=null;if(f!==null)vt=f.getViewport(_t);else{let F=h.getViewSubImage(d,_t);vt=F.viewport,Ge===0&&(e.setRenderTargetTextures(E,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(E))}let ct=w[Ge];ct===void 0&&(ct=new dn,ct.layers.enable(Ge),ct.viewport=new St,w[Ge]=ct),ct.matrix.fromArray(_t.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(_t.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(vt.x,vt.y,vt.width,vt.height),Ge===0&&(N.matrix.copy(ct.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),qe===!0&&N.cameras.push(ct)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let Ge=h.getDepthInformation(Fe[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,i.renderState)}if(fe&&fe.includes("camera-access")&&S){e.state.unbindTexture(),h=n.getBinding();for(let Ge=0;Ge<Fe.length;Ge++){let _t=Fe[Ge].camera;if(_t){let vt=g[_t];vt||(vt=new Ea,g[_t]=vt);let ct=h.getCameraImage(_t);vt.sourceTexture=ct}}}}for(let Fe=0;Fe<C.length;Fe++){let qe=M[Fe],fe=C[Fe];qe!==null&&fe!==void 0&&fe.update(qe,Pe,c||a)}Ee&&Ee(oe,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),x=null}let lt=new Zf;lt.setAnimationLoop(we),this.setAnimationLoop=function(oe){Ee=oe},this.dispose=function(){}}},kv=new pt,ap=new ft;ap.set(-1,0,0,0,1,0,0,0,1);function Hv(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Gu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,R,T,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),S(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,R,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let R=e.get(g),T=R.envMap,E=R.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ap),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,R,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*R,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,R){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function S(p,g){let R=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vv(s,e,t,n){let i={},r={};function a(R,T){let E=T.program;n.uniformBlockBinding(R,E,i[R.id])}function o(R,T){let E=i[R.id];E===void 0&&(x(R),E=l(R),i[R.id]=E,R.addEventListener("dispose",p));let C=T.program;n.updateUBOMapping(R,C);let M=e.render.frame;r[R.id]!==M&&(c(R),r[R.id]=M)}function l(R){let T=s.createBuffer(),E=R.__size,C=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,C),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(R){let T=i[R.id],E=R.uniforms,C=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let M=0,m=E.length;M<m;M++){let A=E[M];if(Array.isArray(A))for(let z=0,I=A.length;z<I;z++)u(A[z],M,z,C);else u(A,M,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(R,T,E,C){if(d(R,T,E,C)===!0){let M=R.__offset,m=R.value;if(Array.isArray(m)){let A=0;for(let z=0;z<m.length;z++){let I=m[z],k=S(I,!0);h(I,R.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,R.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,R.__data)}}function h(R,T,E){typeof R=="number"||typeof R=="boolean"?T[E]=R:R.isMatrix3?(T[E]=R.elements[0],T[E+1]=R.elements[1],T[E+2]=R.elements[2],T[E+3]=0,T[E+4]=R.elements[3],T[E+5]=R.elements[4],T[E+6]=R.elements[5],T[E+7]=0,T[E+8]=R.elements[6],T[E+9]=R.elements[7],T[E+10]=R.elements[8],T[E+11]=0):ArrayBuffer.isView(R)?T.set(R.subarray(0,T.length-E),E):R.toArray(T,E)}function d(R,T,E,C){let M=R.value,m=T+"_"+E;if(Array.isArray(M)){C[m]===void 0&&(C[m]=[]);let A=C[m],z=!1;for(let I=0;I<M.length;I++)f(M[I],A,I)===!0&&(z=!0);return z}return f(M,C,m)}function f(R,T,E){if(T[E]===void 0)return typeof R=="number"||typeof R=="boolean"?T[E]=R:ArrayBuffer.isView(R)?T[E]=R.slice():T[E]=R.clone(),!0;{let C=T[E];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return T[E]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(C.equals(R)===!1)return C.copy(R),!0}}return!1}function x(R){let T=R.uniforms,E=0,C=16;for(let m=0,A=T.length;m<A;m++){let z=Array.isArray(T[m])?T[m]:[T[m]];for(let I=0,k=z.length;I<k;I++){let w=z[I],N=Array.isArray(w.value)?w.value:[w.value],W=Array.isArray(T[m])||Array.isArray(w.value),Y=E;for(let J=0,ue=N.length;J<ue;J++){let ee=N[J],re=S(ee,W),Ee=E%C,we=Ee%re.boundary,lt=Ee+we;E+=we,lt!==0&&C-lt<re.storage&&(E+=C-lt),J===0&&(Y=E),E+=re.storage}let se=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new se((E-Y)/Float32Array.BYTES_PER_ELEMENT),w.__offset=Y}}let M=E%C;return M>0&&(E+=C-M),R.__size=E,R.__cache={},this}function S(R,T){let E={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(E.boundary=4,E.storage=4):R.isVector2?(E.boundary=8,E.storage=8):R.isVector3||R.isColor?(E.boundary=16,E.storage=12):R.isVector4?(E.boundary=16,E.storage=16):R.isMatrix3?(E.boundary=16,E.storage=48):R.isMatrix4?(E.boundary=16,E.storage=64):R.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(E.boundary=16,E.storage=R.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",R),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(R){let T=R.target;T.removeEventListener("dispose",p),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(let R in i)s.deleteBuffer(i[R]);i={},r={}}return{bind:a,update:o,dispose:g}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Wv(){return Xi===null&&(Xi=new Ts(Gv,16,16,Gi,$n),Xi.name="DFG_LUT",Xi.minFilter=Kt,Xi.magFilter=Kt,Xi.wrapS=Hn,Xi.wrapT=Hn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var cc=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=f,p=new Set([Tl,wl,bl]),g=new Set([ti,Ri,Gr,Qs,yl,Ml]),R=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,m=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,w=null,N=null,W=null,Y=null;this._outputColorSpace=hn;let se=0,J=0,ue=null,ee=-1,re=null,Ee=new St,we=new St,lt=null,oe=new st(0),Pe=0,Fe=t.width,qe=t.height,fe=1,Re=null,tt=null,Ge=new St(0,0,Fe,qe),_t=new St(0,0,Fe,qe),vt=!1,ct=new As,F=new nl,le=!1,ge=!1,ye=new pt,Le=new G,je=new St,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function xt(){return ue===null?fe:1}let B=n;function Wt(b,O){return t.getContext(b,O)}let It,Nt,Me,zt,Be,nt,y,v,X,de,$,j,Te,ne,ae,be,Ue,U,ie,me,_e,Se,De;try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let O="webgl2";if(B=Wt(O,b),B===null)throw Wt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(b){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),at("WebGLRenderer: "+b.message),b}function Je(){It=new t_(B),It.init(),_e=new Ov(B,It),Nt=new Wx(B,It,e,_e),Me=new Uv(B,It),Nt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),N=B.createFramebuffer(),W=B.createFramebuffer(),Y=B.createFramebuffer(),zt=new s_(B),Be=new Mv,nt=new Fv(B,It,Me,Be,Nt,_e,zt),y=new e_(I),v=new ig(B),Se=new Vx(B,v),X=new n_(B,v,zt,Se),de=new a_(B,X,v,Se,zt),U=new r_(B,Nt,nt),ae=new Xx(Be),$=new yv(I,y,It,Nt,Se,ae),j=new Hv(I,Be),Te=new bv,ne=new Cv(It),Ue=new Hx(I,y,Me,de,x,l),be=new Nv(I,de,Nt),De=new Vv(B,zt,Nt,Me),ie=new Gx(B,It,zt),me=new i_(B,It,zt),zt.programs=$.programs,I.capabilities=Nt,I.extensions=It,I.properties=Be,I.renderLists=Te,I.shadowMap=be,I.state=Me,I.info=zt}S!==ti&&(z=new l_(S,t.width,t.height,o,i,r));let pe=new ih(I,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=It.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=It.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(b){b===void 0||b===fe||(fe=b,this.setSize(Fe,qe,!1))},this.getSize=function(b){return b.set(Fe,qe)},this.setSize=function(b,O,Q=!0){if(pe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=b,qe=O,t.width=Math.floor(b*fe),t.height=Math.floor(O*fe),Q===!0&&(t.style.width=b+"px",t.style.height=O+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(Fe*fe,qe*fe).floor()},this.setDrawingBufferSize=function(b,O,Q){Fe=b,qe=O,fe=Q,t.width=Math.floor(b*Q),t.height=Math.floor(O*Q),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(S===ti){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ee)},this.getViewport=function(b){return b.copy(Ge)},this.setViewport=function(b,O,Q,K){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,O,Q,K),Me.viewport(Ee.copy(Ge).multiplyScalar(xt()).round())},this.getScissor=function(b){return b.copy(_t)},this.setScissor=function(b,O,Q,K){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,O,Q,K),Me.scissor(we.copy(_t).multiplyScalar(xt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(b){Me.setScissorTest(vt=b)},this.setOpaqueSort=function(b){Re=b},this.setTransparentSort=function(b){tt=b},this.getClearColor=function(b){return b.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,Q=!0){let K=0;if(b){let Z=!1;if(ue!==null){let Ie=ue.texture.format;Z=p.has(Ie)}if(Z){let Ie=ue.texture.type,ke=g.has(Ie),P=Ue.getClearColor(),V=Ue.getClearAlpha(),te=P.r,ve=P.g,Ve=P.b;ke?(R[0]=te,R[1]=ve,R[2]=Ve,R[3]=V,B.clearBufferuiv(B.COLOR,0,R)):(T[0]=te,T[1]=ve,T[2]=Ve,T[3]=V,B.clearBufferiv(B.COLOR,0,T))}else K|=B.COLOR_BUFFER_BIT}O&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),w=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),z!==null&&z.dispose(),Ue.dispose(),Te.dispose(),ne.dispose(),nt.dispose(),Be.dispose(),y.dispose(),de.dispose(),X.dispose(),Se.dispose(),De.dispose(),$.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Nn),pe.removeEventListener("sessionend",Ot),ii.stop()};function ut(b){b.preventDefault(),ga("WebGLRenderer: Context Lost."),k=!0}function Ye(){ga("WebGLRenderer: Context Restored."),k=!1;let b=zt.autoReset,O=be.enabled,Q=be.autoUpdate,K=be.needsUpdate,Z=be.type;Je(),zt.autoReset=b,be.enabled=O,be.autoUpdate=Q,be.needsUpdate=K,be.type=Z}function Ce(b){at("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){let O=b.target;O.removeEventListener("dispose",it),Rt(O)}function Rt(b){en(b),Be.remove(b)}function en(b){let O=Be.get(b).programs;O!==void 0&&(O.forEach(function(Q){$.releaseProgram(Q)}),(b.isShaderMaterial||b.isNodeMaterial)&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,Q,K,Z,Ie){O===null&&(O=Mt);let ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,P=an(b,O,Q,K,Z);Me.setMaterial(K,ke);let V=Q.index,te=1;if(K.wireframe===!0){if(V=X.getWireframeAttribute(Q),V===void 0)return;te=2}let ve=Q.drawRange,Ve=Q.attributes.position,He=ve.start*te,ht=(ve.start+ve.count)*te;Ie!==null&&(He=Math.max(He,Ie.start*te),ht=Math.min(ht,(Ie.start+Ie.count)*te)),V!==null?(He=Math.max(He,0),ht=Math.min(ht,V.count)):Ve!=null&&(He=Math.max(He,0),ht=Math.min(ht,Ve.count));let Pt=ht-He;if(Pt<0||Pt===1/0)return;Se.setup(Z,K,P,Q,V);let Dt,Ut=ie;if(V!==null&&(Dt=v.get(V),Ut=me,Ut.setIndex(Dt)),Z.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*xt()),Ut.setMode(B.LINES)):Ut.setMode(B.TRIANGLES);else if(Z.isLine){let Jt=K.linewidth;Jt===void 0&&(Jt=1),Me.setLineWidth(Jt*xt()),Z.isLineSegments?Ut.setMode(B.LINES):Z.isLineLoop?Ut.setMode(B.LINE_LOOP):Ut.setMode(B.LINE_STRIP)}else Z.isPoints?Ut.setMode(B.POINTS):Z.isSprite&&Ut.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,We=Z._multiDrawCounts,cn=Z._multiDrawCount,Ft=V?v.get(V).bytesPerElement:1,An=Be.get(K).currentProgram.getUniforms();for(let pn=0;pn<cn;pn++)An.setValue(B,"_gl_DrawID",pn),Ut.render(Jt[pn]/Ft,We[pn])}else if(Z.isInstancedMesh)Ut.renderInstances(He,Pt,Z.count);else if(Q.isInstancedBufferGeometry){let Jt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,We=Math.min(Q.instanceCount,Jt);Ut.renderInstances(He,Pt,We)}else Ut.render(He,Pt)};function ui(b,O,Q,K){w!==null&&b.isNodeMaterial&&w.setObject(K,b),le===!0&&ae.setState(b,Q,!1),b.transparent===!0&&b.side===Yn&&b.forceSinglePass===!1?(b.side=qn,b.needsUpdate=!0,si(b,O,K),b.side=xi,b.needsUpdate=!0,si(b,O,K),b.side=Yn):si(b,O,K)}this.compile=function(b,O,Q=null){Q===null&&(Q=b),w!==null&&w.renderStart(b,O,Q),M=ne.get(Q),M.init(O),A.push(M),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),b!==Q&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),w!==null&&w.updateLights(M.state.lightsArray),ge=this.localClippingEnabled,le=ae.init(this.clippingPlanes,ge),le===!0&&ae.setGlobalState(this.clippingPlanes,O),w!==null&&be.render(M.state.shadowsArray,Q,O);let K=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let ke=0;ke<Ie.length;ke++){let P=Ie[ke];ui(P,Q,O,Z),K.add(P)}else ui(Ie,Q,O,Z),K.add(Ie)}),M=A.pop(),w!==null&&w.renderEnd(),K},this.compileAsync=function(b,O,Q=null){let K=this.compile(b,O,Q);return new Promise(Z=>{function Ie(){if(K.forEach(function(ke){let V=Be.get(ke).currentProgram;(V===void 0||V.isReady())&&K.delete(ke)}),K.size===0){Z(b);return}setTimeout(Ie,10)}It.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Mi=null;function ms(b){Mi&&Mi(b)}function Nn(){ii.stop()}function Ot(){ii.start()}let ii=new Zf;ii.setAnimationLoop(ms),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(b){Mi=b,pe.setAnimationLoop(b),b===null?ii.stop():ii.start()},pe.addEventListener("sessionstart",Nn),pe.addEventListener("sessionend",Ot),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;w!==null&&w.renderStart(b,O);let Q=pe.enabled===!0&&pe.isPresenting===!0,K=z!==null&&(ue===null||Q)&&z.begin(I,ue);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(O),O=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,O,ue),M=ne.get(b,A.length),M.init(O),M.state.textureUnits=nt.getTextureUnits(),A.push(M),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?F.setFromArrayCamera(O):ct.setFromProjectionMatrix(ye,mi,O.reversedDepth),ge=this.localClippingEnabled,le=ae.init(this.clippingPlanes,ge),C=Te.get(b,m.length),C.init(),m.push(C),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let ke=I.xr.getDepthSensingMesh();ke!==null&&Ii(ke,O,-1/0,I.sortObjects)}Ii(b,O,0,I.sortObjects),C.finish(),w!==null&&w.updateLights(M.state.lightsArray),I.sortObjects===!0&&C.sort(Re,tt),At=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,At&&Ue.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),le===!0&&ae.beginShadows();let Z=M.state.shadowsArray;if(be.render(Z,b,O),le===!0&&ae.endShadows(),(K&&z.hasRenderPass())===!1){let ke=C.opaque,P=C.transmissive;if(M.setupLights(),O.isArrayCamera){let V=O.cameras;if(P.length>0)for(let te=0,ve=V.length;te<ve;te++){let Ve=V[te];Tn(ke,P,b,Ve)}At&&Ue.render(b);for(let te=0,ve=V.length;te<ve;te++){let Ve=V[te];xn(C,b,Ve,Ve.viewport)}}else P.length>0&&Tn(ke,P,b,O),At&&Ue.render(b),xn(C,b,O)}ue!==null&&J===0&&(nt.updateMultisampleRenderTarget(ue),nt.updateRenderTargetMipmap(ue)),K&&z.end(I),b.isScene===!0&&b.onAfterRender(I,b,O),Se.resetDefaultState(),ee=-1,re=null,A.pop(),A.length>0?(M=A[A.length-1],nt.setTextureUnits(M.state.textureUnits),le===!0&&ae.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,w!==null&&w.renderEnd()};function Ii(b,O,Q,K){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let ke=O.isArrayCamera?F:ct;if(!b.frustumCulled||b.intersectsFrustum(ke)){K&&je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);let P=de.update(b),V=b.material;V.visible&&C.push(b,P,V,Q,je.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let ke=O.isArrayCamera?F:ct;if(!b.frustumCulled||b.intersectsFrustum(ke)){let P=de.update(b),V=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),je.copy(b.boundingSphere.center)):(P.boundingSphere===null&&P.computeBoundingSphere(),je.copy(P.boundingSphere.center)),je.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(V)){let te=P.groups;for(let ve=0,Ve=te.length;ve<Ve;ve++){let He=te[ve],ht=V[He.materialIndex];ht&&ht.visible&&C.push(b,P,ht,Q,je.z,He,O)}}else V.visible&&C.push(b,P,V,Q,je.z,null,O)}}}let Ie=b.children;for(let ke=0,P=Ie.length;ke<P;ke++)Ii(Ie[ke],O,Q,K)}function xn(b,O,Q,K){let{opaque:Z,transmissive:Ie,transparent:ke}=b;M.setupLightsView(Q),le===!0&&ae.setGlobalState(I.clippingPlanes,Q),K&&Me.viewport(Ee.copy(K)),Z.length>0&&Pi(Z,O,Q),Ie.length>0&&Pi(Ie,O,Q),ke.length>0&&Pi(ke,O,Q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Tn(b,O,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let He=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new In(1,1,{generateMipmaps:!0,type:He?$n:ti,minFilter:_i,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ie=M.state.transmissionRenderTarget[K.id],ke=K.viewport||Ee;Ie.setSize(ke.z*I.transmissionResolutionScale,ke.w*I.transmissionResolutionScale);let P=I.getRenderTarget(),V=I.getActiveCubeFace(),te=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor(oe),Pe=I.getClearAlpha(),Pe<1&&I.setClearColor(16777215,.5),I.clear(),At&&Ue.render(Q);let ve=I.toneMapping;I.toneMapping=Hi;let Ve=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),le===!0&&ae.setGlobalState(I.clippingPlanes,K),Pi(b,Q,K),nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie),It.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,Pt=O.length;ht<Pt;ht++){let Dt=O[ht],{object:Ut,geometry:Jt,material:We,group:cn}=Dt;if(We.side===Yn&&Ut.layers.test(K.layers)){let Ft=We.side;We.side=qn,We.needsUpdate=!0,ir(Ut,Q,K,Jt,We,cn),We.side=Ft,We.needsUpdate=!0,He=!0}}He===!0&&(nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie))}I.setRenderTarget(P,V,te),I.setClearColor(oe,Pe),Ve!==void 0&&(K.viewport=Ve),I.toneMapping=ve}function Pi(b,O,Q){let K=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Ie=b.length;Z<Ie;Z++){let ke=b[Z],{object:P,geometry:V,group:te}=ke,ve=ke.material;ve.allowOverride===!0&&K!==null&&(ve=K),P.layers.test(Q.layers)&&ir(P,O,Q,V,ve,te)}}function ir(b,O,Q,K,Z,Ie){w!==null&&Z.isNodeMaterial&&w.setObject(b,Z),b.onBeforeRender(I,O,Q,K,Z,Ie),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(I,O,Q,K,b,Ie),Z.transparent===!0&&Z.side===Yn&&Z.forceSinglePass===!1?(Z.side=qn,Z.needsUpdate=!0,I.renderBufferDirect(Q,O,K,Z,b,Ie),Z.side=xi,Z.needsUpdate=!0,I.renderBufferDirect(Q,O,K,Z,b,Ie),Z.side=Yn):I.renderBufferDirect(Q,O,K,Z,b,Ie),b.onAfterRender(I,O,Q,K,Z,Ie)}function gs(b){let O=0;for(let Q of b)Q.texture!==null&&O++;return O}function si(b,O,Q){O.isScene!==!0&&(O=Mt);let K=Be.get(b),Z=M.state.lights,Ie=M.state.shadowsArray,ke=Z.state.version,P=$.getParameters(b,Z.state,Ie,O,Q,M.state.lightProbeGridArray),V=$.getProgramCacheKey(P),te=K.programs;K.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;K.envMap=y.get(b.envMap||K.environment,ve),K.envMapRotation=K.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,te===void 0&&(b.addEventListener("dispose",it),te=new Map,K.programs=te,K.programVariants=new Map);let Ve=te.get(V);if(Ve!==void 0){if(K.currentProgram===Ve&&K.lightsStateVersion===ke)return Ki(b,P),Ve}else P.uniforms=$.getUniforms(b),w!==null&&b.isNodeMaterial&&w.build(b,Q,P),b.onBeforeCompile(P,I),Ve=$.acquireProgram(P,V),te.set(V,Ve),K.uniforms=P.uniforms;let He=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(He.clippingPlanes=ae.uniform),Ki(b,P),K.needsLights=_s(b),K.lightsStateVersion=ke,K.needsLights&&(He.ambientLightColor.value=Z.state.ambient,He.sunLights.value=Z.state.sun,He.sunLightShadows.value=Z.state.sunShadow,He.directionalLights.value=Z.state.directional,He.directionalLightShadows.value=Z.state.directionalShadow,He.spotLights.value=Z.state.spot,He.spotLightShadows.value=Z.state.spotShadow,He.rectAreaLights.value=Z.state.rectArea,He.ltc_1.value=Z.state.rectAreaLTC1,He.ltc_2.value=Z.state.rectAreaLTC2,He.pointLights.value=Z.state.point,He.pointLightShadows.value=Z.state.pointShadow,He.hemisphereLights.value=Z.state.hemi,He.sunShadowMatrix.value=Z.state.sunShadowMatrix,He.sunShadowCascade.value=Z.state.sunShadowCascade,He.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,He.spotLightMatrix.value=Z.state.spotLightMatrix,He.spotLightMap.value=Z.state.spotLightMap,He.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=gs(M.state.lightProbeGridArray),K.currentProgram=Ve,K.uniformsList=null,Ve}function Ls(b,O,Q,K,Z){let Ie=Be.get(b),ke=Ie.currentProgram.id+","+K+","+Z,P=Ie.programVariants.get(ke);return P===void 0?(P=si(b,O,Q),Ie.programVariants.set(ke,P)):(Ie.currentProgram=P,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=Z),P}function xs(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Xr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Ki(b,O){let Q=Be.get(b);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function an(b,O,Q,K,Z){O.isScene!==!0&&(O=Mt),nt.resetTextureUnits();let Ie=O.fog,ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,P=ue===null?I.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:wt.workingColorSpace,V=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,te=y.get(K.envMap||ke,V),ve=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ve=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!Q.morphAttributes.position,ht=!!Q.morphAttributes.normal,Pt=!!Q.morphAttributes.color,Dt=Hi;K.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Dt=I.toneMapping);let Ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Jt=Ut!==void 0?Ut.length:0,We=Be.get(K),cn=M.state.lights;if(le===!0&&(ge===!0||b!==re)){let Vt=b===re&&K.id===ee;ae.setState(K,b,Vt)}let Ft=!1,An=!1;K.version===We.__version?We.needsLights&&We.lightsStateVersion!==cn.state.version||Z.isBatchedMesh&&We.batching===!1||!Z.isBatchedMesh&&We.batching===!0||Z.isBatchedMesh&&We.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&We.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&We.instancing===!1||!Z.isInstancedMesh&&We.instancing===!0||Z.isSkinnedMesh&&We.skinning===!1||!Z.isSkinnedMesh&&We.skinning===!0||Z.isInstancedMesh&&We.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&We.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&We.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&We.instancingMorph===!1&&Z.morphTexture!==null||We.envMap!==te||K.fog===!0&&We.fog!==Ie||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ae.numPlanes||We.numIntersection!==ae.numIntersection)||We.vertexAlphas!==ve||We.vertexTangents!==Ve||We.morphTargets!==He||We.morphNormals!==ht||We.morphColors!==Pt||We.morphTargetsCount!==Jt||We.numLightProbeGrids!==gs(M.state.lightProbeGridArray)?Ft=!0:(We.outputColorSpace!==P||We.toneMapping!==Dt)&&(An=!0):(Ft=!0,We.__version=K.version);let pn=We.currentProgram;(Ft===!0||An===!0)&&(pn=An===!0?Ls(K,O,Z,P,Dt):si(K,O,Z),w&&K.isNodeMaterial&&w.onUpdateProgram(K,pn,We));let Ns=!1,hi=!1,mn=!1,rt=pn.getUniforms(),tn=We.uniforms;if(Me.useProgram(pn.program)&&(Ns=!0,hi=!0,mn=!0),K.id!==ee&&(ee=K.id,hi=!0),Ns||re!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),rt.setValue(B,"projectionMatrix",b.projectionMatrix),rt.setValue(B,"viewMatrix",b.matrixWorldInverse);let on=rt.map.cameraPosition;on!==void 0&&on.setValue(B,Le.setFromMatrixPosition(b.matrixWorld)),Nt.logarithmicDepthBuffer&&rt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&rt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,hi=!0,mn=!0)}if(We.needsLights&&(cn.state.sunShadowMap.length>0&&rt.setValue(B,"sunShadowMap",cn.state.sunShadowMap,nt),cn.state.directionalShadowMap.length>0&&rt.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,nt),cn.state.spotShadowMap.length>0&&rt.setValue(B,"spotShadowMap",cn.state.spotShadowMap,nt),cn.state.pointShadowMap.length>0&&rt.setValue(B,"pointShadowMap",cn.state.pointShadowMap,nt)),Z.isSkinnedMesh){rt.setOptional(B,Z,"bindMatrix"),rt.setOptional(B,Z,"bindMatrixInverse");let Vt=Z.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),rt.setValue(B,"boneTexture",Vt.boneTexture,nt))}Z.isBatchedMesh&&(rt.setOptional(B,Z,"batchingTexture"),rt.setValue(B,"batchingTexture",Z._matricesTexture,nt),rt.setOptional(B,Z,"batchingIdTexture"),rt.setValue(B,"batchingIdTexture",Z._indirectTexture,nt),rt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&rt.setValue(B,"batchingColorTexture",Z._colorsTexture,nt));let _n=Q.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&U.update(Z,Q,pn),(hi||We.receiveShadow!==Z.receiveShadow)&&(We.receiveShadow=Z.receiveShadow,rt.setValue(B,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Wv()),hi){if(rt.setValue(B,"toneMappingExposure",I.toneMappingExposure),We.needsLights&&Ds(tn,mn),Ie&&K.fog===!0&&j.refreshFogUniforms(tn,Ie),j.refreshMaterialUniforms(tn,K,fe,qe,M.state.transmissionRenderTarget[b.id]),We.needsLights&&We.numLightProbeGrids>0){let Vt=E,on=0;for(let di of M.state.lightProbeGridArray)di.texture!==null&&(Vt.textures[on]=di.texture,Vt.min[on]=di.boundingBox.min,Vt.max[on]=di.boundingBox.max,Vt.resolution[on]=di.resolution,Vt.intensity[on]=di.intensity,on++);for(let di in Vt)Vt[di].length=on;tn.probesSH.value=Vt.textures,tn.probesMin.value=Vt.min,tn.probesMax.value=Vt.max,tn.probesResolution.value=Vt.resolution,tn.probesIntensity.value=Vt.intensity}Xr.upload(B,xs(We),tn,nt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Xr.upload(B,xs(We),tn,nt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&rt.setValue(B,"center",Z.center),rt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),rt.setValue(B,"normalMatrix",Z.normalMatrix),rt.setValue(B,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let Vt=K.uniformsGroups;for(let on=0,di=Vt.length;on<di;on++){let Us=Vt[on];De.update(Us,pn),De.bind(Us,pn)}}return pn}function Ds(b,O){b.ambientLightColor.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function _s(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(b,O,Q){let K=Be.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=O,Be.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let Q=Be.get(b);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,Q=0){ue=b,se=O,J=Q;let K=null,Z=!1,Ie=!1;if(b){let P=Be.get(b);if(P.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(B.FRAMEBUFFER,P.__webglFramebuffer),Ee.copy(b.viewport),we.copy(b.scissor),lt=b.scissorTest,Me.viewport(Ee),Me.scissor(we),Me.setScissorTest(lt),ee=-1;return}else if(P.__webglFramebuffer===void 0)nt.setupRenderTarget(b);else if(P.__hasExternalTextures)nt.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ve=b.depthTexture;if(P.__boundDepthTexture!==ve){if(ve!==null&&Be.has(ve)&&(b.width!==ve.image.width||b.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(b)}}let V=b.texture;(V.isData3DTexture||V.isDataArrayTexture||V.isCompressedArrayTexture)&&(Ie=!0);let te=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(te[O])?K=te[O][Q]:K=te[O],Z=!0):b.samples>0&&nt.useMultisampledRTT(b)===!1?K=Be.get(b).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[Q]:K=te,Ee.copy(b.viewport),we.copy(b.scissor),lt=b.scissorTest}else Ee.copy(Ge).multiplyScalar(fe).round(),we.copy(_t).multiplyScalar(fe).round(),lt=vt;if(Q!==0&&(K=N),Me.bindFramebuffer(B.FRAMEBUFFER,K)&&Me.drawBuffers(b,K),Me.viewport(Ee),Me.scissor(we),Me.setScissorTest(lt),Z){let P=Be.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,P.__webglTexture,Q)}else if(Ie){let P=O;for(let V=0;V<b.textures.length;V++){let te=Be.get(b.textures[V]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+V,te.__webglTexture,Q,P)}}else if(b!==null&&Q!==0){let P=Be.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,P.__webglTexture,Q)}ee=-1};function Pn(b){let O=Be.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=Nt.textureFormatReadable(b.format),O.__typeReadable=Nt.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,Q,K,Z,Ie,ke,P=0){if(!(b&&b.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let V=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(V=V[ke]),Array.isArray(V)&&(V=V[0]),V){let te=Me.getBoundFramebuffer(B.READ_FRAMEBUFFER);Me.bindFramebuffer(B.READ_FRAMEBUFFER,V);try{let ve=b.textures[P],Ve=ve.format,He=ve.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+P);let ht=Pn(ve);if(ht.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-K&&Q>=0&&Q<=b.height-Z&&B.readPixels(O,Q,K,Z,_e.convert(Ve),_e.convert(He),Ie)}finally{Me.bindFramebuffer(B.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(b,O,Q,K,Z,Ie,ke,P=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let V=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(V=V[ke]),Array.isArray(V)&&(V=V[0]),V)if(O>=0&&O<=b.width-K&&Q>=0&&Q<=b.height-Z){let te=Me.getBoundFramebuffer(B.READ_FRAMEBUFFER);Me.bindFramebuffer(B.READ_FRAMEBUFFER,V);let ve=b.textures[P],Ve=ve.format,He=ve.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+P);let ht=Pn(ve);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pt),B.bufferData(B.PIXEL_PACK_BUFFER,Ie.byteLength,B.STREAM_READ),B.readPixels(O,Q,K,Z,_e.convert(Ve),_e.convert(He),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(B.READ_FRAMEBUFFER,te);let Dt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bf(B,Dt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ie),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Pt),B.deleteSync(Dt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,Q=0){let K=Math.pow(2,-Q),Z=Math.floor(b.image.width*K),Ie=Math.floor(b.image.height*K),ke=O!==null?O.x:0,P=O!==null?O.y:0;nt.setTexture2D(b,0),Me.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,ke,P,Z,Ie),Me.unbindTexture()},this.copyTextureToTexture=function(b,O,Q=null,K=null,Z=0,Ie=0){let ke,P,V,te,ve,Ve,He,ht,Pt,Dt=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(Q!==null)ke=Q.max.x-Q.min.x,P=Q.max.y-Q.min.y,V=Q.isBox3?Q.max.z-Q.min.z:1,te=Q.min.x,ve=Q.min.y,Ve=Q.isBox3?Q.min.z:0;else{let rt=Math.pow(2,-Z);ke=Math.floor(b.width*rt),P=Math.floor(b.height*rt),b.isDataArrayTexture?V=Dt.depth:b.isData3DTexture?V=Math.floor(Dt.depth*rt):V=1,te=0,ve=0,Ve=0}K!==null?(He=K.x,ht=K.y,Pt=K.z):(He=0,ht=0,Pt=0);let Ut=_e.convert(O.format),Jt=_e.convert(O.type),We;O.isData3DTexture?(nt.setTexture3D(O,0),We=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(nt.setTexture2DArray(O,0),We=B.TEXTURE_2D_ARRAY):(nt.setTexture2D(O,0),We=B.TEXTURE_2D),Me.activeTexture(B.TEXTURE0),Me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),Me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Me.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=Me.getParameter(B.UNPACK_ROW_LENGTH),Ft=Me.getParameter(B.UNPACK_IMAGE_HEIGHT),An=Me.getParameter(B.UNPACK_SKIP_PIXELS),pn=Me.getParameter(B.UNPACK_SKIP_ROWS),Ns=Me.getParameter(B.UNPACK_SKIP_IMAGES);Me.pixelStorei(B.UNPACK_ROW_LENGTH,Dt.width),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt.height),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,te),Me.pixelStorei(B.UNPACK_SKIP_ROWS,ve),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);let hi=b.isDataArrayTexture||b.isData3DTexture,mn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let rt=Be.get(b),tn=Be.get(O),_n=Be.get(rt.__renderTarget),Vt=Be.get(tn.__renderTarget);Me.bindFramebuffer(B.READ_FRAMEBUFFER,_n.__webglFramebuffer),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let on=0;on<V;on++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,Z,Ve+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.get(O).__webglTexture,Ie,Pt+on)),B.blitFramebuffer(te,ve,te+ke,ve+P,He,ht,He+ke,ht+P,B.DEPTH_BUFFER_BIT,B.NEAREST);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||Be.has(b)){let rt=Be.get(b),tn=Be.get(O);Me.bindFramebuffer(B.READ_FRAMEBUFFER,W),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let _n=0;_n<V;_n++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.__webglTexture,Z,Ve+_n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rt.__webglTexture,Z),mn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,Ie,Pt+_n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,Ie),Z!==0?B.blitFramebuffer(te,ve,te+ke,ve+P,He,ht,He+ke,ht+P,B.COLOR_BUFFER_BIT,B.NEAREST):mn?B.copyTexSubImage3D(We,Ie,He,ht,Pt+_n,te,ve,ke,P):B.copyTexSubImage2D(We,Ie,He,ht,te,ve,ke,P);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else mn?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(We,Ie,He,ht,Pt,ke,P,V,Ut,Jt,Dt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(We,Ie,He,ht,Pt,Dt.width,Dt.height,V,Ut,Dt.data):B.texSubImage3D(We,Ie,He,ht,Pt,ke,P,V,Ut,Jt,Dt):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ie,He,ht,ke,P,Ut,Jt,Dt.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ie,He,ht,Dt.width,Dt.height,Ut,Dt.data):B.texSubImage2D(B.TEXTURE_2D,Ie,He,ht,ke,P,Ut,Jt,Dt);Me.pixelStorei(B.UNPACK_ROW_LENGTH,cn),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ft),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,An),Me.pixelStorei(B.UNPACK_SKIP_ROWS,pn),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,Ns),Ie===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(We),Me.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?nt.setTextureCube(b,0):b.isData3DTexture?nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?nt.setTexture2DArray(b,0):nt.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){se=0,J=0,ue=null,Me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Xv=new Float64Array(1),Ob=new Int32Array(Xv.buffer);function rh(s,e){if(e===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Wr||e===Za){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Wr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function op(s){let e=new Map,t=new Map,n=s.clone();return lp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)lp(s.children[n],e.children[n],t)}var dc=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new fc(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fc(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ah(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);a=fs.resolveURL(c,this.path)}else a=fs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fp){try{a[Tt.KHR_BINARY_GLTF]=new Eh(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Tt.KHR_MATERIALS_UNLIT:a[h]=new uh;break;case Tt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Rh(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:a[h]=new Ch;break;case Tt.KHR_MESH_QUANTIZATION:a[h]=new Ih;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function qv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function rn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ch=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new st(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],vn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ua(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Na(u),c.distance=h;break;case"spot":c=new Da(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},uh=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return jn}extendParams(e,t,n){let i=[];e.color=new st(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(i)}},hh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ot(r,r)}return Promise.all(i)}},fh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},ph=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,hn)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},xh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(r[0],r[1],r[2],vn),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,hn)),Promise.all(i)}},Mh=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Xn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},wh=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Th=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},fc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Ah=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let S=new pt,p=new G,g=new Vn,R=new G(1,1,1),T=new Ma(x.geometry,x.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&R.fromBufferAttribute(l.SCALE,C),T.setMatrixAt(C,S.compose(p,g,R));let E=null;for(let C in l)if(C==="_COLOR_0"){let M=l[C];T.instanceColor=new rs(M.array,M.itemSize,M.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(E===null){let m=T.geometry;E=new Wn,E.name=m.name;for(let A in m.attributes)E.setAttribute(A,m.attributes[A]);for(let A in m.morphAttributes)E.morphAttributes[A]=m.morphAttributes[A];m.index!==null&&E.setIndex(m.index),E.morphTargetsRelative=m.morphTargetsRelative;for(let A of m.groups)E.addGroup(A.start,A.count,A.materialIndex);m.boundingBox!==null&&(E.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(E.boundingSphere=m.boundingSphere.clone()),E.drawRange.start=m.drawRange.start,E.drawRange.count=m.drawRange.count,E.userData=Object.assign({},m.userData),T.geometry=E}let M=l[C];E.setAttribute(C,new rs(M.array,M.itemSize,M.normalized))}fn.prototype.copy.call(T,x),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},fp="glTF",to=12,cp={JSON:1313821514,BIN:5130562},Eh=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,to),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-to,r=new DataView(e,to),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===cp.JSON){let c=new Uint8Array(e,to+a,o);this.content=n.decode(c)}else if(l===cp.BIN){let c=to+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Lh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Lh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=$r[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let x in f.attributes){let S=f.attributes[x],p=l[x];p!==void 0&&(S.normalized=p)}h(f)},o,c,vn,d)})})}},Ch=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ih=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},pc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,x=e*c,S=x-c,p=-2*f+3*d,g=f-d,R=1-p,T=g-d+h;for(let E=0;E!==o;E++){let C=a[S+E+o],M=a[S+E+l]*u,m=a[x+E+o],A=a[x+E]*u;r[E]=R*C+T*M+p*m+g*A}return r}},Yv=new Vn,Ph=class extends pc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Yv.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},up={9728:Zt,9729:Kt,9984:Vr,9985:_l,9986:Ga,9987:_i},hp={33071:Hn,33648:Mr,10497:Fi},ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kv={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},oh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $v(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),s.DefaultMaterial}function tr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Jv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jv(s){let e,t=s.extensions&&s.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=s.indices+":"+lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lh(s.targets[n]);return e}function lh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ey=new pt,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Pa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return tr(r,o,i),Yi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(fs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ah[i.type],o=$r[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Dn(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ah[i.type],c=$r[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,S,p;if(f&&f!==h){let g=Math.floor(d/f),R="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,T=t.cache.get(R);T||(S=new c(o,g*f,i.count*f/u),T=new Ir(S,f/u),t.cache.add(R,T)),p=new Pr(T,l,d%f/u,x)}else o===null?S=new c(i.count*l):S=new c(o,d,i.count*l),p=new Dn(S,l,x);if(i.sparse!==void 0){let g=ah.SCALAR,R=$r[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,C=new R(a[1],T,i.sparse.count*g),M=new c(a[2],E,i.sparse.count*l);o!==null&&(p=new Dn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,A=C.length;m<A;m++){let z=C[m];if(p.setX(z,M[m*l]),l>=2&&p.setY(z,M[m*l+1]),l>=3&&p.setZ(z,M[m*l+2]),l>=4&&p.setW(z,M[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=x}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=up[d.magFilter]||Kt,u.minFilter=up[d.minFilter]||_i,u.wrapS=hp[d.wrapS]||Fi,u.wrapT=hp[d.wrapT]||Fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Zt&&u.minFilter!==Kt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,x){t.parse(d,f,x)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,x){let S=f;t.isImageBitmapLoader===!0&&(S=function(p){let g=new ln(p);g.needsUpdate=!0,f(g)}),t.load(fs.resolveURL(d,r.path),S,void 0,x)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Yi(d,a),d.userData.mimeType=a.mimeType||Qv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Nr,Jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Dr,Jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return os}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let h=i[Tt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],vn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,hn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Yn);let u=r.alphaMode||oh.OPAQUE;if(u===oh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===oh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==jn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ot(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==jn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==jn){let h=r.emissiveFactor;o.emissive=new st().setRGB(h[0],h[1],h[2],vn)}return r.emissiveTexture!==void 0&&a!==jn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&tr(i,h,r),h})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return dp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=jv(c),h=i[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=dp(new Wn,c,t),c.mode===yi.TRIANGLE_STRIP?d=d.then(f=>rh(f,Za)):c.mode===yi.TRIANGLE_FAN&&(d=d.then(f=>rh(f,Wr))),i[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?$v(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let S=u[f],p=a[f],g,R=c[f];if(p.mode===yi.TRIANGLES||p.mode===yi.TRIANGLE_STRIP||p.mode===yi.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,E=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");T&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&E?new va(S,R):new yn(S,R),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===yi.LINES)g=new Sa(S,R);else if(p.mode===yi.LINE_STRIP)g=new Ks(S,R);else if(p.mode===yi.LINE_LOOP)g=new ba(S,R);else if(p.mode===yi.POINTS)g=new wa(S,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Jv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Yi(g,r),p.extensions&&tr(i,g,p),t.assignFinalMaterial(g),h.push(g)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&tr(i,h[0],r),h[0];let d=new ci;r.extensions&&tr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(sc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new pt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ya(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],x=i.samplers[f.sampler],S=f.target,p=S.node,g=i.parameters!==void 0?i.parameters[x.input]:x.input,R=i.parameters!==void 0?i.parameters[x.output]:x.output;S.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",R)),c.push(x),u.push(S))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],S=h[3],p=h[4],g=[];for(let T=0,E=d.length;T<E;T++){let C=d[T],M=f[T],m=x[T],A=S[T],z=p[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,M,m,A,z);if(I)for(let k=0;k<I.length;k++)g.push(I[k])}let R=new Ia(r,void 0,g);return Yi(R,i),R})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ey)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Lr:c.length>1?u=new ci:c.length===1?u=c[0]:u=new fn,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&tr(n,u,r),r.matrix!==void 0){let h=new pt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ci;n.name&&(r.name=i.createUniqueName(n.name)),Yi(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(op(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof Jn||d instanceof ln)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Cs[r.path]===Cs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Cs[r.path]){case Cs.weights:u=cs;break;case Cs.rotation:u=us;break;case Cs.translation:case Cs.scale:u=Es;break;default:n.itemSize===1?u=cs:u=Es;break}let h=i.interpolation!==void 0?Kv[i.interpolation]:Xs,d=this._getArrayFromAccessor(n);for(let f=0,x=l.length;f<x;f++){let S=new u(l[f]+"."+Cs[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof us?Ph:pc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ty(s,e,t){let n=e.attributes,i=new Gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),o.normalized){let u=Dh($r[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,l=new G;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let S=Dh($r[d.componentType]);l.multiplyScalar(S)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function dp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Lh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return wt.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Yi(s,e),ty(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Zv(s,e.targets,t):s})}var pp=Math.PI*2,Ci=(s,e,t)=>Math.min(t,Math.max(e,s)),mc=class{constructor(e,t,n,i){this.cam=e,this.el=t,this.wake=n,this.calm=i,this.enabled=!1,this.min=3,this.max=40,this.box=null,this.p=new Map,this.off=[],this.c={az:0,po:.5,r:20,x:0,y:0,z:0},this.g={...this.c},this.v={az:0,po:0,x:0,z:0},this.t=0,this.pan=!1,this.live=!1;let r=(a,o,l)=>{t.addEventListener(a,o,l),this.off.push(()=>t.removeEventListener(a,o,l))};r("pointerdown",a=>this.down(a)),r("pointermove",a=>this.move(a));for(let a of["pointerup","pointercancel","lostpointercapture"])r(a,o=>this.up(o));r("wheel",a=>this.wheel(a),{passive:!1})}set(e,t,n){let i=t.clone().normalize();Object.assign(this.g,{az:Math.atan2(i.x,i.z),po:Math.acos(Ci(i.y,-1,1)),r:n,x:e.x,y:e.y,z:e.z}),Object.assign(this.c,this.g),this.stop(),this.place()}stop(){this.v.az=this.v.po=this.v.x=this.v.z=0}get held(){return this.p.size>0}place(){let{az:e,po:t,r:n,x:i,y:r,z:a}=this.c,o=Math.sin(t);this.cam.position.set(i+n*o*Math.sin(e),r+n*Math.cos(t),a+n*o*Math.cos(e)),this.cam.lookAt(i,r,a),this.cam.updateMatrixWorld()}down(e){if(!(!this.enabled||this.p.size>1)){try{this.el.setPointerCapture(e.pointerId)}catch{}this.p.set(e.pointerId,[e.clientX,e.clientY]),this.stop(),Object.assign(this.g,this.c),this.pan=e.pointerType==="mouse"&&(e.button!==0||e.shiftKey||e.ctrlKey||e.metaKey),this.t=e.timeStamp,this.wake()}}move(e){let t=this.p.get(e.pointerId);if(!t||!this.enabled)return;let n=this.el.clientHeight||1,i=e.clientX-t[0],r=e.clientY-t[1],a=Math.max(1,e.timeStamp-this.t)/1e3;if(this.p.size===1)this.pan?this.shift(i,r,n,a):this.spin(-pp*i/n,-pp*r/n,a),t[0]=e.clientX,t[1]=e.clientY;else{let o=[...this.p.entries()].find(([d])=>d!==e.pointerId)[1],l=Math.hypot(t[0]-o[0],t[1]-o[1]),c=Math.atan2(t[1]-o[1],t[0]-o[0]);t[0]=e.clientX,t[1]=e.clientY;let u=Math.hypot(t[0]-o[0],t[1]-o[1]),h=Math.atan2(t[1]-o[1],t[0]-o[0]);l>8&&u>8&&(this.zoom(l/u),this.g.az+=Math.atan2(Math.sin(h-c),Math.cos(h-c))),this.shift(i/2,r/2,n,a),this.v.az=0}this.t=e.timeStamp,this.wake()}spin(e,t,n){let i=this.g,r=i.po;i.az+=e,i.po=Ci(i.po+t,.02,1.35);let a=1-Math.exp(-n*30),o=this.v;o.az+=(Ci(e/n,-9,9)-o.az)*a,o.po+=(Ci((i.po-r)/n,-9,9)-o.po)*a}shift(e,t,n,i){let r=this.g,a=2*r.r*Math.tan(this.cam.fov*Math.PI/360)/n,o=Math.sin(r.az),l=Math.cos(r.az),c=-e*a,u=-t*a/Math.max(.45,Math.cos(r.po)),h=c*l+u*o,d=-c*o+u*l;r.x+=h,r.z+=d,this.keep();let f=1-Math.exp(-i*30),x=this.v;x.x+=(Ci(h/i,-14,14)-x.x)*f,x.z+=(Ci(d/i,-14,14)-x.z)*f}keep(){let e=this.box,t=this.g;e&&(t.x=Ci(t.x,e[0],e[1]),t.z=Ci(t.z,e[2],e[3]))}zoom(e){this.g.r=Ci(this.g.r*e,this.min,this.max)}up(e){if(this.p.delete(e.pointerId)){if(this.p.size){this.stop();return}(e.timeStamp-this.t>70||this.calm())&&this.stop(),this.wake()}}wheel(e){if(!this.enabled)return;e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1;this.zoom(Math.exp(Ci(e.deltaY*t,-160,160)*(e.ctrlKey?.009:.0014))),this.wake()}update(e){let t=this.g,n=this.c,i=this.v,r=!1;if(!this.p.size&&(i.az||i.po||i.x||i.z)){let u=Math.exp(-e*4.2),h=(1-u)/4.2;t.az+=i.az*h,t.po=Ci(t.po+i.po*h,.02,1.35),t.x+=i.x*h,t.z+=i.z*h,this.keep();for(let d in i)i[d]*=u;Math.abs(i.az)+Math.abs(i.po)<.012&&Math.abs(i.x)+Math.abs(i.z)<.02&&this.stop(),r=!0}let a=this.calm(),o=a?1:1-Math.exp(-e*26),l=a?1:1-Math.exp(-e*(this.p.size?26:13)),c=Math.abs(t.az-n.az)+Math.abs(t.po-n.po)+(Math.abs(t.r-n.r)+Math.abs(t.x-n.x)+Math.abs(t.z-n.z))/Math.max(4,n.r);if(c>2e-4){for(let u in n)n[u]+=(t[u]-n[u])*(u==="r"?l:o);r=!0}else c>0&&(Object.assign(n,t),r=!0);return r&&this.place(),r}dispose(){this.off.forEach(e=>e()),this.p.clear()}};var no=28,Qt={uK:{value:new G(1,0,1)},uRes:{value:new ot(1,1)},uVig:{value:.12},uWB:{value:new G(1,1,1)},uAmb:{value:new G},uExt:{value:1},uLite:{value:0},uPass:{value:0},tPlanar:{value:null},uPlanarM:{value:new pt},uPlanar:{value:new St(0,1,1,1)}},Is={bicubic:!0,glossTaps:!0,planar:!1},mp=`
uniform vec3 uK; uniform vec2 uRes; uniform float uVig; uniform vec3 uWB; uniform float uPass; uniform vec3 uAmb; uniform float uExt; uniform float uLite;
varying vec3 vWP;
float hash12( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
// ruido triangular de +-1/255 en pantalla: rompe las bandas de 8 bits en las paredes lisas
vec3 ditherOut( vec3 c ) { if ( uPass > 0.5 ) return c; vec2 p = gl_FragCoord.xy; float n = hash12( p ) + hash12( p + 47.7 ) - 1.0; return c + n / 255.0; }
float lum( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec4 finish( vec4 c ) {
  if ( uPass > 0.5 ) return vec4( min( c.rgb, vec3( 64.0 ) ), c.a ); // alfa = cobertura
  vec2 p = gl_FragCoord.xy / uRes - 0.5; return vec4( c.rgb * uWB * ( 1.0 - uVig * dot( p, p ) * 2.0 ), c.a );
}`,ny=`
uniform samplerCube tEnvDay; uniform samplerCube tEnvOn; uniform vec3 uPPos; uniform vec3 uPMin; uniform vec3 uPMax; uniform vec4 uEdges[ ${no} ]; uniform int uEdgeN; uniform vec2 uAvg;
vec3 envAt( vec3 d, float lod ) {
  vec3 a = textureLod( tEnvDay, d, lod ).rgb; vec3 r = a * ( uK.x + uAmb );
  if ( uK.y > 0.001 ) r += max( textureLod( tEnvOn, d, lod ).rgb - a, 0.0 ) * uK.y;
  return r;
}
float lodOf( float r ) { return ENV_LOD * r * ( 2.0 - r ); }
float cross2( vec2 a, vec2 b ) { return a.x * b.y - a.y * b.x; }
// distancia horizontal hasta las paredes reales de la habitacion (poligono) o su caja, en la direccion unitaria d
float wallHit( vec3 P, vec2 d ) {
  float t = 40.0;
  if ( uEdgeN > 0 && uLite < 0.5 ) {
    for ( int i = 0; i < ${no}; i ++ ) { if ( i >= uEdgeN ) break;
      vec2 a = uEdges[ i ].xy, e = uEdges[ i ].zw - a; float den = cross2( d, e );
      if ( den < -1e-5 ) { vec2 q = a - P.xz; float s = cross2( q, d ) / den; float h = cross2( q, e ) / den;
        if ( s > -0.002 && s < 1.002 && h > -0.05 ) t = min( t, max( h, 0.001 ) ); }
    }
  } else {
    vec2 p = clamp( P.xz, uPMin.xz, uPMax.xz ); vec2 s = vec2( d.x < 0.0 ? min( d.x, -1e-4 ) : max( d.x, 1e-4 ), d.y < 0.0 ? min( d.y, -1e-4 ) : max( d.y, 1e-4 ) );
    vec2 m = max( ( uPMax.xz - p ) / s, ( uPMin.xz - p ) / s ); t = max( min( m.x, m.y ), 0.001 );
  }
  return t;
}
vec3 envSpec( vec3 P, vec3 R, float r, float w, float lh ) {
  float t = R.y > 0.0 ? ( uPMax.y - P.y ) / max( R.y, 1e-4 ) : ( uPMin.y - P.y ) / min( R.y, -1e-4 );
  t = min( clamp( t, 0.0, 40.0 ), w / max( lh, 1e-3 ) ); vec3 q = P + R * t - uPPos; float l = max( length( q ), 0.05 );
  float rr = clamp( t / l * r, 0.0, r ); return envAt( q / l, lodOf( mix( rr, r, r ) ) );
}`,iy=`
uniform sampler2D tLmDay; uniform sampler2D tLmLamp; uniform vec4 uLm; varying vec2 vLm;
vec3 lmTex( sampler2D t, vec2 uv ) {
#ifdef LM_BICUBIC
  if ( uLite > 0.5 ) { vec3 q = texture2D( t, uv ).rgb; return q * q; }
  vec2 st = uv * uLm.zw - 0.5, i = floor( st ), f = st - i, f2 = f * f, f3 = f2 * f, o = 1.0 - f;
  vec2 w0 = o * o * o / 6.0, w1 = ( 4.0 - 6.0 * f2 + 3.0 * f3 ) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = ( i - 0.5 + w1 / g0 ) / uLm.zw, h1 = ( i + 1.5 + w3 / g1 ) / uLm.zw;
  vec3 c = g0.y * ( g0.x * texture2D( t, h0 ).rgb + g1.x * texture2D( t, vec2( h1.x, h0.y ) ).rgb ) + g1.y * ( g0.x * texture2D( t, vec2( h0.x, h1.y ) ).rgb + g1.x * texture2D( t, h1 ).rgb );
#else
  vec3 c = texture2D( t, uv ).rgb;
#endif
  return c * c;
}`,sy=`
uniform sampler2D tPlanar; uniform mat4 uPlanarM; uniform vec4 uPlanar;
vec4 planarSpec( vec3 P, vec3 N, float NoV, float r, vec3 R ) { // rgb premultiplicado, a = cobertura
  vec4 q = uPlanarM * vec4( P.x, 0.0, P.z, 1.0 ); vec2 uv = q.xy / q.w; uv += N.xz * 0.06;
  float d = length( cameraPosition - P ), a = max( r * r, 0.002 ), lh = length( R.xz );
  vec2 dh = R.xz / max( lh, 1e-4 ); float wd = wallHit( P, dh ); float s = min( ( uPMax.y - P.y ) / max( R.y, 0.02 ), wd / max( lh, 1e-3 ) ); // el borron crece con la distancia a lo reflejado
  float k = s / ( s + d ); float ry = 2.0 * a * k / ( 2.0 * uPlanar.z ); // radio vertical (uv)
  float rx = ry * clamp( NoV, 0.15, 1.0 ); float asp = uRes.y / uRes.x;
  float lod = clamp( log2( max( max( rx * 0.8, ry * 0.32 ) * uPlanar.y, 1.0 ) ), 0.0, uPlanar.w );
  // no muestrear mas alla del pie de la pared: ahi el reflejo ve por debajo del muro y se cuela la luz de fuera
  vec4 qb = uPlanarM * vec4( P.x + dh.x * wd, 0.0, P.z + dh.y * wd, 1.0 ); vec2 ub = qb.xy / qb.w - uv; vec2 sc = vec2( 1.0 / asp, 1.0 ); float L2 = max( dot( ub * sc, ub * sc ), 1e-9 ); float tm = qb.w > 0.0 ? max( 0.0, 1.0 - 1.3 * exp2( lod ) / ( uPlanar.y * sqrt( L2 ) ) ) : 1e3;
  vec4 c = vec4( 0.0 ); float ws = 0.0;
  for ( int j = -3; j <= 3; j ++ ) { float x = float( j ) * 0.62; float w = 1.0 / ( ( 1.0 + x * x ) * ( 1.0 + x * x ) );
    for ( int i = -1; i <= 1; i ++ ) { float y = float( i ) * 0.8; float w2 = w * ( i == 0 ? 1.0 : 0.5 );
      vec2 e = vec2( y * rx * asp, x * ry ); e -= ub * max( 0.0, dot( e * sc, ub * sc ) / L2 - tm ); vec2 o = uv + e; c += textureLod( tPlanar, clamp( o, 0.002, 0.998 ), lod ) * w2; ws += w2; } }
  // a menos de ~3 texeles del pie del muro no hay muestra fiable: decide la sonda
  return c / ws * smoothstep( 1.5, 5.0, sqrt( L2 ) * uPlanar.y );
}`,ry=`
  vec3 geometryViewDir = normalize( vViewPosition );
#ifdef GLASS
  normal = faceforward( normal, - geometryViewDir, normal );
#endif
  float NoV = saturate( dot( normal, geometryViewDir ) );
  vec3 Nw = transformNormalByInverseViewMatrix( normal, viewMatrix );
  vec3 Vw = normalize( cameraPosition - vWP );
  float rgh = material.roughness;
  vec2 dfg = textureLod( dfgLUT, vec2( rgh, NoV ), 0.0 ).rg;
  vec3 specA = material.specularColorBlended * dfg.x + material.specularF90 * dfg.y;
  float occ = 1.0;
#ifdef HAS_LM
  vec3 E = lmTex( tLmDay, vLm ) * uLm.x * ( uK.x + uAmb );
  if ( uK.y > 0.001 && uLm.y > 0.0 ) E += lmTex( tLmLamp, vLm ) * uLm.y * uK.y;
  float ratio = lum( E ) / max( uAvg.x * uK.x + uAvg.y * uK.y, 1e-4 );
  occ = mix( smoothstep( 0.02, 0.4, ratio ), min( ratio, 1.0 ), rgh );
#else
  vec3 E = envAt( Nw, ENV_LOD );
#endif
  vec3 Rw = reflect( - Vw, Nw ); vec3 spec;
#ifdef PLANAR
  if ( uPlanar.x > 0.5 && vWP.y < 0.02 && Nw.y > 0.8 ) {
    vec4 ps = planarSpec( vWP, Nw, NoV, rgh, Rw ); spec = ps.rgb / max( ps.a, 1e-3 ); float cv = smoothstep( 0.0, 0.25, ps.a );
    if ( cv < 1.0 ) { float lh = length( Rw.xz ); spec = mix( envSpec( vWP, Rw, rgh, wallHit( vWP, Rw.xz / max( lh, 1e-4 ) ), lh ), spec, cv ); }
  }
  else
#endif
  {
#ifdef GLOSS_TAPS
    if ( uLite < 0.5 && rgh < 0.5 && rgh > 0.06 && NoV < 0.85 && Nw.y > 0.9 ) { // suelo: lobulo GGX alargado, el brillo de las ventanas se estira hacia el observador
      vec3 T = normalize( Vw - Nw * dot( Nw, Vw ) + vec3( 1e-5 ) ); float a = rgh * rgh, rx = rgh * sqrt( clamp( NoV, 0.3, 1.0 ) ), ws = 0.0; spec = vec3( 0.0 );
      float lh = length( Rw.xz ), wd = wallHit( vWP, Rw.xz / max( lh, 1e-4 ) );
      for ( int j = -2; j <= 2; j ++ ) { float x = float( j ) * 0.75; vec3 R = reflect( - Vw, normalize( Nw + T * a * x ) ); float w = R.y > 0.0 ? 1.0 / ( ( 1.0 + x * x ) * ( 1.0 + x * x ) ) : 0.0;
        if ( w > 0.0 ) { spec += envSpec( vWP, R, rx, wd, length( R.xz ) ) * w; ws += w; } }
      spec /= max( ws, 1e-3 );
    } else
#endif
    { vec3 R = normalize( mix( Rw, Nw, rgh * rgh * rgh * rgh ) ); float lh = length( R.xz ); spec = envSpec( vWP, R, rgh, wallHit( vWP, R.xz / max( lh, 1e-4 ) ), lh ); }
  }
  reflectedLight.indirectDiffuse = material.diffuseContribution * E * ( 1.0 - max3( specA ) );
  reflectedLight.indirectSpecular = spec * specA * occ * uK.z;
#ifdef EMISSIVE_LAMP
  totalEmissiveRadiance *= uK.y;
#endif`,ay=`varying vec3 vWP;
#ifdef HAS_LM
#ifndef USE_UV1
attribute vec2 uv1;
#endif
varying vec2 vLm;
#endif
`,oy=`vWP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#ifdef HAS_LM
vLm = uv1;
#endif
`;function gp(s,e){let t=s.isMeshStandardMaterial?s.clone():new os({map:s.map||null,color:s.color?s.color.clone():16777215,roughness:.9,metalness:0,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest,side:s.side,name:s.name});t.isMeshPhysicalMaterial&&(t.transmission=0,t.clearcoat=0,t.sheen=0,t.iridescence=0,t.anisotropy=0,t.dispersion=0,t.thickness=0),t.envMap=null,t.lightMap=null,t.aoMap=null,t.alphaTest>0&&!t.transparent&&(t.alphaToCoverage=!0);let n=e.glass&&t.roughness>.25;e.glass&&(t.transparent=!0,t.depthWrite=!1,t.side=Yn,t.map=null,t.roughness=Math.min(t.roughness,.05),t.roughnessMap=null,t.metalness=0,t.metalnessMap=null,t.normalMap=null,t.blending=gl,t.blendSrc=za,t.blendDst=ka,t.blendSrcAlpha=xl,t.blendDstAlpha=za);let i=()=>["HAS_LM","EMISSIVE_LAMP","GLASS","FROST"].filter((r,a)=>[e.lm,e.emissive,e.glass,n][a]).concat(e.lm&&Is.bicubic?["LM_BICUBIC"]:[],Is.glossTaps&&!e.glass?["GLOSS_TAPS"]:[],Is.planar&&e.lm?["PLANAR"]:[]);return t.customProgramCacheKey=()=>"casa:"+i().join(",")+":"+e.envLod,t.onBeforeCompile=r=>{let a=i();Object.assign(r.uniforms,Qt,e.room,e.lm||{});let o=a.map(c=>`#define ${c}
`).join("")+`#define ENV_LOD ${e.envLod.toFixed(1)}
`;r.vertexShader=o+r.vertexShader.replace("#include <common>",`#include <common>
`+ay).replace("#include <project_vertex>",`#include <project_vertex>
`+oy);let l=o+r.fragmentShader.replace("#include <common>",`#include <common>
`+mp).replace("void main() {",ny+(e.lm?iy:"")+(a.includes("PLANAR")?sy:"")+`
void main() {`).replace("#include <lights_fragment_begin>",ry).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","");e.glass?l=l.replace("#include <opaque_fragment>",`
      { float F = 0.04 + 0.96 * pow( 1.0 - NoV, 5.0 ); vec3 tint = vec3( 0.62, 0.80, 0.72 ); float a = 0.045 + 0.05 * ( 1.0 - NoV );
        gl_FragColor = vec4( spec * F * uK.z + tint * a * lum( envAt( Nw, ENV_LOD ) ), a + F * ( 1.0 - a ) );
#ifdef FROST
        vec3 q = vWP - uPPos; gl_FragColor = vec4( envAt( normalize( q ), 1.6 ) * 0.94 + spec * F, 0.96 ); // esmerilado: lo que la sonda ve en ese cristal, difuminado
#endif
      }`):l=l.replace("#include <opaque_fragment>","#include <opaque_fragment>"),l=l.replace("#include <tonemapping_fragment>","gl_FragColor = finish( gl_FragColor"+(e.glass?` );
#ifndef FROST
if ( uPass > 0.5 ) discard;
#endif
`:" );")+`
#include <tonemapping_fragment>`),r.fragmentShader=l.replace("#include <dithering_fragment>",e.glass?"":"gl_FragColor.rgb = ditherOut( gl_FragColor.rgb );")},t}function xp(s,e){let n=s.isMeshStandardMaterial&&(s.emissiveMap||s.emissive.getHex()!==0),i=n?s.emissiveMap:s.map,r=n?s.emissive.clone().multiplyScalar(s.emissiveIntensity):s.color.clone();return new Qn({name:"exterior",side:Yn,defines:i?{USE_TEX:1}:{},uniforms:{...Qt,tex:{value:i},col:{value:r},gain:{value:e}},vertexShader:`varying vec3 vWP; varying vec2 vT;
void main() { vT = uv; vec4 w = modelMatrix * vec4( position, 1.0 ); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`#include <common>

${mp}
uniform sampler2D tex; uniform vec3 col; uniform float gain; varying vec2 vT;
void main() { vec3 c = col * ( gain * uK.x + vec3( 0.010, 0.013, 0.023 ) * max( 0.0, 1.0 - uK.x ) ) * uExt;
#ifdef USE_TEX
 c *= texture2D( tex, vT ).rgb;
#endif
 gl_FragColor = finish( vec4( c, 1.0 ) );
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb = ditherOut( gl_FragColor.rgb );
}`})}function _p(s){return new jn({color:s.color?s.color.clone():3815220,map:s.map||null,side:s.side,toneMapped:!1,name:"cap"})}var gc=class{constructor(e){this.r=e,this.cam=new ds(-1,1,1,-1,0,1),this.scene=new Ys,this.mesh=new yn(new $s(2,2)),this.mesh.frustumCulled=!1,this.scene.add(this.mesh);let t="varying vec2 vT; void main() { vT = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }";this.lm=new Qn({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},s:{value:new ot},band:{value:1}},vertexShader:t,fragmentShader:`
      varying vec2 vT; uniform sampler2D t; uniform vec2 s; uniform float band;
      float h( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
      void main() {
        vec3 c = texture2D( t, vT ).rgb, a = c * 2.0, w = vec3( 2.0 );
        if ( band > 0.5 ) { float a0 = h( gl_FragCoord.xy ) * 6.2831853;
          for ( int i = 0; i < 20; i ++ ) { float r = 1.0 + 8.0 * sqrt( float( i ) / 20.0 ); float g = a0 + float( i ) * 2.3999632; vec3 v = texture2D( t, vT + vec2( cos( g ), sin( g ) ) * r / s ).rgb;
            vec3 k = 1.0 - smoothstep( vec3( 2.2 / 255.0 ), vec3( 4.2 / 255.0 ), abs( v - c ) ); k *= min( k.x, min( k.y, k.z ) ); a += v * k; w += k; } }
        vec3 o = pow( a / w, vec3( 1.1 ) ); // sqrt( v^2.2 )
        vec3 n = vec3( h( gl_FragCoord.xy + 17.0 ), h( gl_FragCoord.xy + 71.0 ), h( gl_FragCoord.xy + 113.0 ) ) - 0.5;
        gl_FragColor = vec4( o + n / 1023.0, 1.0 ); }`}),this.eq=new Qn({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},k:{value:1}},vertexShader:t,fragmentShader:"varying vec2 vT; uniform sampler2D t; uniform float k; void main() { gl_FragColor = vec4( pow( texture2D( t, vec2( vT.x, 1.0 - vT.y ) ).rgb, vec3( 2.2 ) ) * k, 1.0 ); }"})}dispose(){this.lm.dispose(),this.eq.dispose(),this.mesh.geometry.dispose()}tex(e){let t=new ln(e);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=t.magFilter=Kt,t.colorSpace=vi,t.needsUpdate=!0,t}draw(e,t){let n=this.r.getRenderTarget();this.mesh.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam),this.r.setRenderTarget(n)}lightmap(e,t){let n=this.tex(e),i=e.width,r=e.height,a=new In(i,r,{depthBuffer:!1,generateMipmaps:!1,minFilter:Kt,magFilter:Kt,wrapS:Hn,wrapT:Hn,colorSpace:vi});return a.texture.type="UNSIGNED_INT_2_10_10_10_REV",a.texture.internalFormat="RGB10_A2",this.lm.uniforms.t.value=n,this.lm.uniforms.s.value.set(i,r),this.lm.uniforms.band.value=t?1:0,this.draw(this.lm,a),n.dispose(),e.close&&e.close(),a.texture}equirect(e,t){let n=this.tex(e),i=Math.min(1024,e.width||1024),r=new In(i,i/2,{type:$n,depthBuffer:!1,minFilter:Kt,magFilter:Kt,colorSpace:vn,generateMipmaps:!1});return r.texture.mapping=js,r.texture.wrapS=Fi,this.eq.uniforms.t.value=n,this.eq.uniforms.k.value=t,this.draw(this.eq,r),n.dispose(),r}};var yp=(s,e,t)=>{let[n,i]=t[0],[r,a]=t[1],o=r-n,l=a-i,c=o*o+l*l,u=c>0?Math.max(0,Math.min(1,((s-n)*o+(e-i)*l)/c)):0;return[n+o*u,i+l*u]},bn=(s,e,t)=>{let n=yp(s,e,t);return Math.hypot(s-n[0],e-n[1])};function vp(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[a,o]=t[i],[l,c]=t[r];o>e!=c>e&&s<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}var Zr=s=>{let e=0;for(let t=0,n=s.length-1;t<s.length;n=t++)e+=s[n][0]*s[t][1]-s[t][0]*s[n][1];return e/2},ly=(s,e,t)=>{let[n,i]=t,r=(a,o,l)=>(o[0]-a[0])*(l[1]-a[1])-(o[1]-a[1])*(l[0]-a[0]);return r(s,e,n)*r(s,e,i)<0&&r(n,i,s)*r(n,i,e)<0},xc=class{constructor(e){this.rooms=(e.rooms||[]).map(a=>({...a,poly:Zr(a.poly)<0?a.poly.slice().reverse():a.poly})),this.doors=(e.doors||[]).filter(a=>a.seg_closed),this.walls=(e.colliders||[]).filter(a=>a&&a.length===2),this.walls.length||(this.walls=this.fromRooms());let t=1e9,n=1e9,i=-1e9,r=-1e9;for(let a of this.rooms)for(let[o,l]of a.poly)t=Math.min(t,o),n=Math.min(n,l),i=Math.max(i,o),r=Math.max(r,l);this.bounds=[t,n,i,r],this.c=.05,this.ox=t-.3,this.oy=n-.3,this.w=Math.ceil((i-t+.6)/this.c),this.h=Math.ceil((r-n+.6)/this.c),this.base=new Uint8Array(this.w*this.h);for(let a=0;a<this.h;a++)for(let o=0;o<this.w;o++){let[l,c]=this.xy(o,a);this.base[a*this.w+o]=this.allowed(l,c)?0:1}for(let a of this.walls)this.stamp(this.base,a,.18+.01);this.dyn=new Map,this.ghost=new Set,this.findGhosts(),this.prune((e.views||[]).map(a=>a.pos))}xy(e,t){return[this.ox+(e+.5)*this.c,this.oy+(t+.5)*this.c]}ij(e,t){return[Math.max(0,Math.min(this.w-1,Math.floor((e-this.ox)/this.c))),Math.max(0,Math.min(this.h-1,Math.floor((t-this.oy)/this.c)))]}fromRooms(){let e=[];for(let t of this.rooms)for(let n=0;n<t.poly.length;n++){let i=t.poly[n],r=t.poly[(n+1)%t.poly.length],a=Math.hypot(r[0]-i[0],r[1]-i[1]);if(a<.001)continue;let o=[(r[0]-i[0])/a,(r[1]-i[1])/a],l=[];for(let h of this.doors){let d=h.seg_closed.map(f=>[(f[0]-i[0])*o[0]+(f[1]-i[1])*o[1],Math.abs((f[0]-i[0])*-o[1]+(f[1]-i[1])*o[0])]);d[0][1]<.25&&d[1][1]<.25&&l.push([Math.min(d[0][0],d[1][0]),Math.max(d[0][0],d[1][0])])}l.sort((h,d)=>h[0]-d[0]);let c=0,u=(h,d)=>d-h>.01&&e.push([[i[0]+o[0]*h,i[1]+o[1]*h],[i[0]+o[0]*d,i[1]+o[1]*d]]);for(let[h,d]of l)u(c,Math.min(a,h)),c=Math.max(c,d);u(c,a)}return e}allowed(e,t){for(let n of this.rooms)if(vp(e,t,n.poly))return!0;for(let n of this.rooms)for(let i=0;i<n.poly.length;i++)if(bn(e,t,[n.poly[i],n.poly[(i+1)%n.poly.length]])<.2)return!0;return!1}stamp(e,t,n){let[i,r]=this.ij(Math.min(t[0][0],t[1][0])-n,Math.min(t[0][1],t[1][1])-n),[a,o]=this.ij(Math.max(t[0][0],t[1][0])+n,Math.max(t[0][1],t[1][1])+n);for(let l=r;l<=o;l++)for(let c=i;c<=a;c++){let[u,h]=this.xy(c,l);bn(u,h,t)<n&&(e[l*this.w+c]=1)}}setDoor(e,t){t?this.dyn.set(e,t):this.dyn.delete(e),this._g=null}grid(){if(!this._g){this._g=this.base.slice();for(let[e,t]of this.dyn)this.ghost.has(e)||this.stamp(this._g,t,.18+.01)}return this._g}flood(e,t){let n=new Uint8Array(e.length),i=[t];if(e[t])return n;n[t]=1;let r=this.w;for(;i.length;){let a=i.pop(),o=a%r;for(let l of[o>0?a-1:-1,o<r-1?a+1:-1,a-r,a+r])l>=0&&l<e.length&&!e[l]&&!n[l]&&(n[l]=1,i.push(l))}return n}findGhosts(){let e=this.rooms.slice().sort((l,c)=>Math.abs(Zr(c.poly))-Math.abs(Zr(l.poly)))[0];if(!e)return;let t=e.poly.reduce((l,c)=>[l[0]+c[0]/e.poly.length,l[1]+c[1]/e.poly.length],[0,0]),n=this.nearestFree(t[0],t[1],this.base,3);if(!n)return;this.seed=n;let i=this.ij(n[0],n[1]),r=i[1]*this.w+i[0],a=l=>{let c=this.base.slice(),u=new Uint8Array(c.length);for(let x of l)this.stamp(c,x,.18+.01),this.stamp(u,x,.18+.12);let h=this.flood(this.base,r),d=this.flood(c,r),f=0;for(let x=0;x<h.length;x++)h[x]&&!d[x]&&!u[x]&&f++;return f*this.c*this.c},o=[];for(let l of this.doors)l.seg_open&&(a([l.seg_open])>.05?this.ghost.add(l.id):o.push(l));if(o.length&&a(o.map(l=>l.seg_open))>.05)for(let l of o)this.ghost.add(l.id);this.openGhost=new Set(this.ghost),this.ghost.clear()}prune(e){let t=new Uint8Array(this.base.length),n=[this.seed,...e.map(i=>this.nearestFree(i[0],i[1],this.base,.4))].filter(Boolean);for(let i of n){let[r,a]=this.ij(i[0],i[1]),o=a*this.w+r;if(t[o]||this.base[o])continue;let l=this.flood(this.base,o);for(let c=0;c<l.length;c++)l[c]&&(t[c]=1)}if(n.length)for(let i=0;i<t.length;i++)t[i]||(this.base[i]=1);this._g=null}nearestFree(e,t,n=this.grid(),i=1.2){let[r,a]=this.ij(e,t),o=null,l=1e9,c=Math.ceil(i/this.c);for(let u=Math.max(0,a-c);u<=Math.min(this.h-1,a+c);u++)for(let h=Math.max(0,r-c);h<=Math.min(this.w-1,r+c);h++)if(!n[u*this.w+h]){let[d,f]=this.xy(h,u),x=Math.hypot(d-e,f-t);x<l&&(l=x,o=[d,f])}return o&&!n[a*this.w+r]?[e,t]:o&&l<=i?o:null}planGrid(e){let t=this.base.slice();for(let n of e)this.stamp(t,n,.18+.01);return t}segs(){return[...this.walls,...[...this.dyn].filter(([e])=>!this.ghost.has(e)).map(([,e])=>e)]}roomAt(e,t){for(let r of this.rooms)if(vp(e,t,r.poly))return r;let n=null,i=.3;for(let r of this.rooms)for(let a=0;a<r.poly.length;a++){let o=bn(e,t,[r.poly[a],r.poly[(a+1)%r.poly.length]]);o<i&&(i=o,n=r)}return n}hits(e,t,n,i=.18){return bn(e,t,n)<i}move(e,t,n,i){let r=Math.hypot(n,i);if(r<1e-7)return[e,t];let a=Math.max(1,Math.ceil(r/(.18*.45))),o=this.segs();n/=a,i/=a;for(let l=0;l<a;l++){let c=e+n,u=t+i;for(let d=0;d<5;d++){let f=0,x=null;for(let g of o){let R=yp(c,u,g),T=Math.hypot(c-R[0],u-R[1]);.18-T>f+1e-9&&(f=.18-T,x=[R,T])}if(!x)break;let[S,p]=x;if(p<1e-6){c=e,u=t;break}c+=(c-S[0])/p*f,u+=(u-S[1])/p*f}let h=!this.allowed(c,u);if(!h){for(let d of o)if(ly([e,t],[c,u],d)||bn(c,u,d)<.18*.55&&bn(c,u,d)<bn(e,t,d)){h=!0;break}}if(h)return[e,t];e=c,t=u}return[e,t]}los(e,t,n=this.grid()){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(i/(this.c*.5));for(let a=1;a<r;a++){let[o,l]=this.ij(e[0]+(t[0]-e[0])*a/r,e[1]+(t[1]-e[1])*a/r);if(n[l*this.w+o])return!1}return!0}path(e,t,n=this.grid()){let i=this.w,r=n.length,a=this.nearestFree(t[0],t[1],n,.7),o=this.nearestFree(e[0],e[1],n,.5);if(!a||!o)return null;if(this.los(o,a,n))return[e,a];let[l,c]=this.ij(...o),[u,h]=this.ij(...a),d=c*i+l,f=h*i+u,x=new Float64Array(r).fill(1e9),S=new Int32Array(r).fill(-1),p=[[0,d]];x[d]=0;let g=M=>{p.push(M);let m=p.length-1;for(;m>0;){let A=m-1>>1;if(p[A][0]<=p[m][0])break;[p[A],p[m]]=[p[m],p[A]],m=A}},R=()=>{let M=p[0],m=p.pop();if(p.length){p[0]=m;let A=0;for(;;){let z=A,I=2*A+1,k=I+1;if(I<p.length&&p[I][0]<p[z][0]&&(z=I),k<p.length&&p[k][0]<p[z][0]&&(z=k),z===A)break;[p[z],p[A]]=[p[A],p[z]],A=z}}return M};for(;p.length;){let[M,m]=R();if(m===f)break;if(M>x[m])continue;let A=m%i;for(let z=-1;z<=1;z++)for(let I=-1;I<=1;I++){if(!I&&!z)continue;let k=A+I,w=m+I+z*i;if(k<0||k>=i||w<0||w>=r||n[w]||I&&z&&(n[m+I]||n[m+z*i]))continue;let N=M+(I&&z?1.4142:1);N<x[w]&&(x[w]=N,S[w]=m,g([N,w]))}}if(S[f]<0)return null;let T=[a];for(let M=f;M!==d;M=S[M])T.push(this.xy(M%i,Math.floor(M/i)));T.push(o),T.reverse();let E=[T[0]],C=0;for(;C<T.length-1;){let M=T.length-1;for(;M>C+1&&!this.los(T[C],T[M],n);)M--;E.push(T[M]),C=M}return E[0]=e,E}};var Mp=.2,_c=(s,e,t)=>(e[0]-s[0])*(t[1]-s[1])-(e[1]-s[1])*(t[0]-s[0]),Sp=(s,e,t)=>_c(s,e,t[0])*_c(s,e,t[1])<0&&_c(t[0],t[1],s)*_c(t[0],t[1],e)<0,bp=s=>{let[e,t]=s.seg_closed,[n,i]=s.seg_open,r=[t[0]-e[0],t[1]-e[1]],a=[i[0]-n[0],i[1]-n[1]];return Math.abs(r[0]*a[1]-r[1]*a[0])<.2*Math.hypot(...r)*Math.hypot(...a)||Math.hypot(...a)<.2};function cy(s,e,t){return Sp(s,e,t)?0:Math.min(bn(s[0],s[1],t),bn(e[0],e[1],t),bn(t[0][0],t[0][1],[s,e]),bn(t[1][0],t[1][1],[s,e]))}function Ps(s,e,t,n=Mp){let[i,r]=s.seg_closed;if(bn(e,t,s.seg_closed)<n)return!0;if(bp(s))return!1;let a=Math.hypot(r[0]-i[0],r[1]-i[1]),o=s.seg_open[1],l=e-i[0],c=t-i[1];if(Math.hypot(l,c)>a+n)return!1;if(bn(e,t,s.seg_open)<n)return!0;let h=Math.atan2(r[1]-i[1],r[0]-i[0]),d=Math.atan2(o[1]-i[1],o[0]-i[0]),f=p=>Math.atan2(Math.sin(p),Math.cos(p)),x=f(d-h),S=f(Math.atan2(c,l)-h);return x>=0?S>=0&&S<=x:S<=0&&S>=x}function io(s,e){let t=[],n=[];for(let i of e){let r=!1,a=1e9;for(let o=1;o<s.length;o++)Sp(s[o-1],s[o],i.seg_closed)&&(r=!0),a=Math.min(a,cy(s[o-1],s[o],i.seg_open));r?t.push(i.id):a<Mp-.02&&!bp(i)&&n.push(i.id)}return{open:t,shut:n}}var uy=[[16,0],[-4,21],[-15,21],[4,0],[-15,-21],[-4,-21]],vc=class{constructor(e){this.layer=e,this.g=et("svg",{class:"ar","aria-hidden":"true",focusable:"false"}),this.box=he("div",{class:"arb"}),e.append(this.g,this.box),this.items=[],this.key=""}set(e){let t=e.map(i=>i.key+"@"+i.ang.toFixed(2)).join("|");if(t===this.key)return;this.key=t;let n=this.box.contains(document.activeElement);this.g.replaceChildren(),this.box.replaceChildren(),this.items=e.map(i=>{let r=et("path",{class:"s"}),a=et("path",{class:"f"});this.g.append(r,a);let o=i.label?he("span",{class:"tag",text:i.label}):null,l=he("button",{type:"button",class:"arrow","aria-label":i.name,"data-go":i.key,tabindex:"0"},o);return l.addEventListener("click",c=>{c.detail===0&&i.go()}),l.addEventListener("focus",()=>{a.classList.add("on")}),l.addEventListener("blur",()=>{a.classList.remove("on")}),l.addEventListener("pointerenter",()=>a.classList.add("hot")),l.addEventListener("pointerleave",()=>a.classList.remove("hot")),this.box.append(l),{...i,b:l,p:a,sh:r,tag:o,w:0}});{let i=this.items.slice().sort((o,l)=>o.ang-l.ang),r=i.length;for(let o of i)o.dir=o.ang;let a=Math.min(1,6.2/Math.max(1,r));if(r>1)for(let o=0;o<40;o++)for(let l=0;l<r;l++){let c=i[l],u=i[(l+1)%r],h=u.dir-c.dir+(l===r-1?Math.PI*2:0);h<a&&(c.dir-=(a-h)/4,u.dir+=(a-h)/4)}}for(let i of this.items)i.tag&&(i.w=i.tag.offsetWidth,i.h=i.tag.offsetHeight);n&&this.items.length&&(this.refocus=!0)}show(e){this.layer.classList.toggle("hide",!e)}find(e){let t=e&&e.closest&&e.closest("[data-go]");return t?this.items.find(n=>n.b===t):null}draw(e,t,n,i,r,a,o=0){if(!this.items.length){this.rects=[];return}let l=Math.min(i,r)<560,c=l?84:100,u=l?1:1.3,h=o?Math.max(i/2,o+c+96):i/2,d=.5,f=0;for(let T=0;T<2;T++){f=r-a-(l?22:30)-c*Math.sin(d)-8*u;let E=Math.atan((f/r*2-1)*Math.tan(n/2));d=gt(E-t,33*Ln,64*Ln)}let x=Math.sin(d),S=Math.cos(d),p=7*c,g=(T,E)=>{let C=1/(1+T*S/p);return[h+E*C,f-T*x*C]},R=[];for(let T of this.items){let E=T.dir-e,C=Math.cos(E),M=Math.sin(E),m=(k,w)=>g(C*(c+k)-M*w,M*(c+k)+C*w),z="M"+uy.map(([k,w])=>m(k*u,w*u)).map(k=>k[0].toFixed(1)+" "+k[1].toFixed(1)).join("L")+"Z";T.p.setAttribute("d",z),T.sh.setAttribute("d",z);let I=m(-1,0);T.b.style.transform=`translate(${(I[0]-28).toFixed(1)}px,${(I[1]-24).toFixed(1)}px)`,T.c=C,T.m=I,T.x=m(24*u,0),T.xs=M}for(let T of this.items.slice().sort((E,C)=>C.c-E.c))if(T.tag){let E=T.w||80,C=T.h||28,M=23*u,m=17*u,[A,z]=T.m,I=re=>gt(re,o+8,i-E-8),k=r-a-C-4,w=I(T.x[0]-E/2+gt(T.xs*1.6,-1,1)*(E/2+6)),N=Math.min(k,T.x[1]-C/2+(T.c>.35?-(C/2+4)*Math.min(1,T.c*1.3):T.c<-.35?(C/2+2)*-T.c:0)),W=(re,Ee)=>re<o+8||re+E>i-8||Ee>k||this.items.some(we=>re<we.m[0]+M&&re+E>we.m[0]-M&&Ee<we.m[1]+m&&Ee+C>we.m[1]-m)||R.some(we=>re<we.x+we.w+4&&re+E+4>we.x&&Ee<we.y+we.h+3&&Ee+C+3>we.y),Y=T.xs<0?-1:1,se=re=>[re>0?A+M+5:A-M-5-E,Math.min(k,z-C/2)],J=[I(A-E/2+Y*E/4),z-m-C-3],[ue,ee]=[[w,N],se(Y),J,se(-Y),[J[0],J[1]-C-4]].find(re=>!W(...re))||[w,N];R.push({x:ue,y:ee,w:E,h:C}),T.tag.style.transform=`translate(${(ue-T.m[0]+28).toFixed(1)}px,${(ee-T.m[1]+24).toFixed(1)}px)`}if(this.rects=R.concat(this.items.map(T=>({x:T.m[0]-24*u,y:T.m[1]-18*u,w:48*u,h:36*u}))),this.refocus){this.refocus=!1;let T=this.items.slice().sort((E,C)=>C.c-E.c)[0];T&&T.b.focus({preventScroll:!0})}}};var hy=1.8,dy=2.05,fy=.4,py=.52,Uh=(s,e,t,n)=>s*n-e*t,my=(s,e,[t,n])=>{let i=e[0]-s[0],r=e[1]-s[1],a=n[0]-t[0],o=n[1]-t[1],l=Uh(i,r,a,o);if(Math.abs(l)<1e-9)return!1;let c=Uh(t[0]-s[0],t[1]-s[1],a,o)/l,u=Uh(t[0]-s[0],t[1]-s[1],i,r)/l;return c>.01&&c<.99&&u>-.01&&u<1.01},yc=class{constructor(e,t,n,i){this.list=t||[],this.lit=n,this.go=i,this.at=null,this.want=null,this.shown=!1,this.px=null,this.hold=3e3,this.v=new G,this.icon=et("svg",{viewBox:"0 0 20 21",width:20,height:21,"aria-hidden":"true"},[et("path",{class:"b",d:"M10 1.8a5.7 5.7 0 0 0-3.4 10.3c.6.5.9 1.1.9 1.9h5c0-.8.3-1.4.9-1.9A5.7 5.7 0 0 0 10 1.8Z"}),et("path",{d:"M7.7 16.6h4.6M8.7 19h2.6"})]),this.text=he("span"),this.b=he("button",{type:"button",class:"sw"},[this.icon,this.text]),this.b.addEventListener("click",()=>this.toggle());for(let r of["pointerenter","focus"])this.b.addEventListener(r,a=>{a.pointerType!=="touch"&&clearTimeout(this.h)});for(let r of["pointerleave","blur"])this.b.addEventListener(r,()=>{this.shown&&this.count()});e.append(this.b),this.label()}label(){let e=!!this.lit();e!==this.on&&(this.on=e,this.text.textContent=e?"Apagar luces":"Encender luces",this.b.setAttribute("aria-label",e?"Apagar las luces de toda la casa":"Encender las luces de toda la casa"),this.b.classList.toggle("lit",e))}count(){clearTimeout(this.h),this.h=setTimeout(()=>this.show(!1),this.hold)}toggle(){this.go(),this.label(),this.at&&(this.show(!0),this.count())}hit(e,t,n=30){return!!this.at&&this.px&&Math.hypot(e-this.px[0],t-this.px[1])<Math.max(n,this.px[2])}pick(e,t){let n=null,i=1e9;for(let o of this.list){let l=o===this.at,c=o.pos[0]-e.x,u=o.pos[1]-e.y,h=Math.hypot(c,u);if(h>(l?dy:hy)||-(c*o.n[0]+u*o.n[1])<.12)continue;let d=Math.abs(Bs(Math.atan2(c,u)-e.yaw));if(d>(l?py:fy))continue;let f=h+d*2;f<i&&(i=f,n=o)}if(!n)return null;let r=[e.x,e.y],a=[n.pos[0]+n.n[0]*.08,n.pos[1]+n.n[1]*.08];return t().some(o=>my(r,a,o))?null:n}update(e,t,n,i,r,a,o,l=[]){this.label();let c=a?this.pick(e,o):null,u=0,h=0;if(c){let d=this.v.set(c.pos[0]+c.n[0]*.01,c.pos[2],-c.pos[1]),f=d.distanceTo(t.position);d.project(t),u=(d.x*.5+.5)*n,h=(.5-d.y*.5)*i;let x=.046/f*i/(2*Math.tan(t.fov*Math.PI/360));if(d.z>1||u<8||u>n-8||h<70||h>i-r-8)c=null;else{this.px=[u,h,x];let S=this.w||(this.w=this.b.offsetWidth||140),p=gt(u-S/2,10,n-S-10),g=Math.min(h-x-52,i-r-52);for(let R=0;R<9;R++){let T=l.find(E=>p<E.x+E.w+4&&p+S+4>E.x&&g<E.y+E.h&&g+44>E.y);if(!T)break;g=T.y-48}this.b.style.transform=`translate3d(${p.toFixed(1)}px,${Math.max(76,g).toFixed(1)}px,0)`}}if(this.at=c,c!==this.want){if(this.want=c,clearTimeout(this.t),!c){this.show(!1);return}this.t=setTimeout(()=>{this.want===c&&this.show(!0)},this.shown?0:170)}}show(e){e!==this.shown&&(this.shown=e,e?this.count():clearTimeout(this.h),this.b.classList.toggle("on",e),!e&&document.activeElement===this.b&&this.b.blur())}dispose(){clearTimeout(this.t),clearTimeout(this.h),this.b.remove()}};var Mc={eco:{dpr:1.25,bicubic:!1,gloss:!1,planar:!1,aniso:2,max:7e5},movil:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:105e4},tableta:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:24e5},media:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:8,max:6e6},alta:{dpr:2,bicubic:!0,gloss:!0,planar:!0,aniso:16,max:9e6}},so=(s,e)=>{for(let t=s;t;t=t.parent)if(t.userData&&t.userData[e]!==void 0&&t.userData[e]!==null&&t.userData[e]!=="")return t.userData[e]},Tp=(s,e)=>{for(let t=s;t;t=t.parent)if(t.name&&e.test(t.name))return!0;return!1},Fh=s=>s!==void 0&&s!==0&&s!=="0"&&s!==!1,Ap=new G(0,1,0),Ep=.09,gy=/Mac/.test(navigator.platform||navigator.userAgent)?1:-1;function Rp(s){let{host:e,sc:t,graph:n,set:i,on:r}=s,a=new Set(t.closets||[]),o=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight),c=!1,u=!1,h=he("canvas",{class:"gl",tabindex:"0",role:"application","aria-label":"Vista en 3D. Usa las flechas del teclado para andar y girar, o el tabulador para elegir una de las flechas del suelo."}),d=he("canvas",{class:"fade","aria-hidden":"true"}),f=et("svg",{class:"over","aria-hidden":"true"}),x=he("div",{class:"labels","aria-hidden":"true"}),S=he("div",{class:"arrows"});e.append(h,d,f,x,S);let p=new vc(S),g=new yc(e,t.switches,()=>i.lamps,()=>{r.lamps&&r.lamps(),Ot()}),R=()=>{let _=I.walls.slice();for(let L of Y.values())L.seg&&_.push(Nt(L,L.t));return _},T,E,C,M,m,A,z,I=new xc(t),k=s.profile,w={x:0,y:0,eye:i.eye,yaw:0,pitch:0,yawT:0,pitchT:0,vx:0,vy:0,wheel:0,turn:0,zoom:1,zoomT:1},N={doll:!1,measure:!1,locked:!1},W={day:i.day,lamp:i.lamps?1:0,exp:1},Y=new Map,se={},J=[],ue=[],ee=[],re=[],Ee=[],we=[],lt=[],oe=1,Pe=1,Fe=t.exposure??1,qe=new Set,fe=null,Re=null,tt=null,Ge=new Map(n.nodes.map(_=>[_.id,_])),_t=[],vt=_=>{_t.includes(_)||_t.push(_)},ct=_=>{let L=I.rooms.find(H=>H.id===_),D=Array.from({length:no},()=>new St);return!L||L.poly.length>no?{e:D,n:0}:(L.poly.forEach((H,q)=>{let ce=L.poly[(q+1)%L.poly.length];D[q].set(H[0],-H[1],ce[0],-ce[1])}),{e:D,n:L.poly.length})},F=(_,L)=>{let D=!I.rooms.some(Ne=>Ne.id===_)&&L.pos?I.roomAt(L.pos[0],-L.pos[2]):null,H=D?D.id:_,{e:q,n:ce}=ct(H),Ae=I.rooms.find(Ne=>Ne.id===H),Ke=L.min||[-30,0,-30],$e=L.max||[30,2.6,30];return{uPPos:{value:new G(...L.pos||[(Ke[0]+$e[0])/2,1.4,(Ke[2]+$e[2])/2])},uPMin:{value:new G(...Ke)},uPMax:{value:new G($e[0],Ae&&Ae.h?Math.max(Ae.h,.5):$e[1],$e[2])},uEdges:{value:q},uEdgeN:{value:ce}}},le=_=>{let L={};for(let D of["tEnvDay","tEnvOn","uPPos","uPMin","uPMax","uEdges","uEdgeN","uAvg"])L[D]=_[D];return L},ge=()=>{if(c)throw Object.assign(new Error("cerrado"),{closed:!0})},ye=async _=>{if(k!=="eco"||Math.max(_.width,_.height)<=512||_.width>_.height*4)return _;try{let L=await createImageBitmap(_,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:_.width>>1,resizeHeight:_.height>>1,resizeQuality:"high"});return _.close&&_.close(),L}catch{return _}};async function Le(_){let L=(xe,Ze)=>{ge(),r.progress&&r.progress(xe,Ze)},D=Mc[k];try{T=new cc({canvas:h,antialias:k!=="eco",alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{throw Object.assign(new Error("webgl"),{webgl:!0})}T.toneMapping=Ha,T.outputColorSpace=hn,T.info.autoReset=!1,T.debug.checkShaderErrors=!!globalThis.__casaDebug,h.addEventListener("webglcontextlost",xe=>{xe.preventDefault(),!c&&(u=!1,cancelAnimationFrame(Rt),Rt=0,r.lost&&r.lost())}),E=new Ys,C=new dn(i.fov,o/l,.04,150),C.rotation.order="YXZ",M=new dn(32,o/l,.5,120),A=new gc(T),ne(),L(0,"Descargando");let H=await _.get("geo");ge();let q=await je(H);ge();let ce=new Ts(new Uint8Array(4),1,1);ce.needsUpdate=!0,ue.push(ce);let Ae={};for(let[xe,Ze]of Object.entries(t.lightmaps||{})){let dt={tLmDay:{value:ce},tLmLamp:{value:ce},uLm:{value:new St(0,0,1,1)}},Bt=!1;for(let Lt of["day","lamp"]){let Xt=`lm/${xe}/${Lt}`;if(!Ze[Lt]||!_.has(Xt)){vt(Xt);continue}let Gt=await ye(await ho(await _.get(Xt),_.mime(Xt)));ge();let qt=Gt.width,Rn=Gt.height,Un=A.lightmap(Gt,t.deband!==!1&&qt>1);ue.push(Un),dt[Lt==="day"?"tLmDay":"tLmLamp"].value=Un,(Lt==="day"||!Bt)&&(dt.uLm.value.z=qt,dt.uLm.value.w=Rn),Lt==="day"?(dt.uLm.value.x=Ze[Lt].scale??1,Bt=!0):dt.uLm.value.y=Ze[Lt].scale??1,await lo()}Ae[xe]=dt}let Ke=new qr(T),$e=5,Ne=document.createElement("canvas");Ne.width=32,Ne.height=16;let Xe=Ne.getContext("2d",{willReadFrequently:!0}),mt=[],Oe=(xe,Ze,dt)=>{Xe.drawImage(xe,0,0,32,16);let Bt=Xe.getImageData(0,0,32,16).data,Lt=0,Xt=0,Gt=[];for(let qt=0;qt<16;qt++){let Rn=Math.cos(((qt+.5)/16-.5)*Math.PI);for(let Un=0;Un<32;Un++){let Si=(qt*32+Un)*4,ea=Ze*(.2126*(Bt[Si]/255)**2.2+.7152*(Bt[Si+1]/255)**2.2+.0722*(Bt[Si+2]/255)**2.2);Gt.push(ea),Lt+=Rn*Math.min(1.5,ea),Xt+=Rn}}if(dt){Gt.sort((Rn,Un)=>Un-Rn);let qt=(Gt[0]+Gt[1]+Gt[2]+Gt[3]+Gt[4])/5;qt>2.5*Lt/Xt&&mt.push(qt)}return Lt/Xt},yt=async(xe,Ze,dt)=>{let Bt=`pr/${xe}/${Ze}`;if(!dt||!_.has(Bt))return null;let Lt=await ho(await _.get(Bt),_.mime(Bt));ge();let Xt=Oe(Lt,dt.scale??1,Ze==="day"),Gt=A.equirect(Lt,dt.scale??1);Lt.close&&Lt.close();let qt=Ke.fromEquirectangular(Gt.texture);return Gt.dispose(),ue.push(qt),$e=qt.texture.mipmaps.length-1,await lo(),{tex:qt.texture,mean:Xt}};for(let[xe,Ze]of Object.entries(t.probes||{})){let dt=await yt(xe,"day",Ze.day),Bt=await yt(xe,"on",Ze.on);if(!dt&&!Bt)continue;let Lt=dt||Bt,Xt=Bt||dt;se[xe]={...F(xe,Ze),tEnvDay:{value:Lt.tex},tEnvOn:{value:Xt.tex},uAvg:{value:new ot(Lt.mean,Math.max(0,Xt.mean-Lt.mean))},pos:Ze.pos}}if(Ke.dispose(),!Object.keys(se).length)throw new Error("sin sondas");let Ct=(xe,Ze)=>{if(se[xe])return se[xe];let dt=null,Bt=1e9;for(let[Lt,Xt]of Object.entries(se)){let Gt=Xt.pos||[0,0,0],qt=Ze?Math.hypot(Gt[0]-Ze.x,Gt[2]-Ze.z):0;qt<Bt&&(Bt=qt,dt=Lt)}return se[xe||"?"]={...se[dt],alias:!0}};{let xe=I.rooms.filter(Ze=>se[Ze.id]).sort((Ze,dt)=>Math.abs(Zr(dt.poly))-Math.abs(Zr(Ze.poly)))[0];Pe=Math.max(.02,xe?se[xe.id].uAvg.value.x:uo(Object.values(se).map(Ze=>Ze.uAvg.value.x)))}let kt=q.scene;kt.updateMatrixWorld(!0);let $t=new Map,En=new Gn,jt=new G,fi=(xe,Ze)=>{if(!$t.has(xe)){let dt=Ze();$t.set(xe,dt),J.push(dt)}return $t.get(xe)};t.white_balance&&Qt.uWB.value.fromArray(t.white_balance),t.vignette!==void 0&&(Qt.uVig.value=t.vignette),kt.traverse(xe=>{if(xe.userData.door)try{Mt(xe,typeof xe.userData.door=="string"?JSON.parse(xe.userData.door):xe.userData.door)}catch{vt("puerta "+xe.name)}if(!xe.isMesh)return;let Ze=Array.isArray(xe.material)?xe.material[0]:xe.material,dt=Tp(xe,/^ceil/i);En.setFromObject(xe),En.getCenter(jt);let Bt=so(xe,"room");if(!Bt){let Rn=I.roomAt(jt.x,-jt.z);Bt=Rn&&Rn.id}let Lt=so(xe,"lm");if(Lt&&(!Ae[Lt]||!xe.geometry.attributes.uv1)&&(Lt=null),Tp(xe,/^cap/i)){xe.material=fi("cap:"+Ze.uuid,()=>_p(Ze)),we.push(xe),xe.visible=!1;return}if(Fh(so(xe,"exterior"))){xe.material=fi("ext:"+Ze.uuid,()=>xp(Ze,t.exteriorGain??1)),lt.push(xe);return}let Xt=Fh(so(xe,"glass")),Gt=Fh(so(xe,"emissive")),qt=Ct(Bt,jt);xe.material=fi([Ze.uuid,Lt,Bt,Xt,Gt].join("|"),()=>gp(Ze,{room:le(qt),lm:Lt?Ae[Lt]:null,glass:Xt,emissive:Gt,envLod:$e})),Xt&&(xe.renderOrder=5),dt&&Ee.push(xe),Xt||re.push(xe),xe.userData._ceil=dt});{let xe=new G,Ze=new G,dt=new G;for(let Bt of[...re]){let Lt=Bt.geometry.attributes.position,Xt=Bt.geometry.index,Gt=Xt?Xt.count:Lt.count,qt=0;for(let Rn=0;Rn<Gt&&qt<Ep;Rn+=3){let Un=Si=>Xt?Xt.getX(Rn+Si):Rn+Si;xe.fromBufferAttribute(Lt,Un(0)),Ze.fromBufferAttribute(Lt,Un(1)).sub(xe),dt.fromBufferAttribute(Lt,Un(2)).sub(xe),qt+=Ze.cross(dt).length()/2}qt<Ep&&ee.push(Bt)}}E.add(kt),E.traverse(xe=>{xe.updateMatrix(),xe.matrixAutoUpdate=!1}),E.updateMatrixWorld(!0);for(let xe of Y.values()){let Ze=I.doors.find(dt=>dt.id===xe.id);xe.seg=Ze,xe.name=Ze&&Ze.name||xe.id,xe.t=xe.target=xe.at==="closed"?0:1,Me(xe)}Ft();{let xe=new Set;for(let Ze of J)Ze.metalnessMap&&(Ze.metalness>0?xe.add(Ze.metalnessMap.source):Ze.metalnessMap=null);for(let Ze of J)for(let dt of[Ze.roughnessMap,Ze.normalMap])dt&&dt.format===ni&&!xe.has(dt.source)&&(dt===Ze.normalMap||dt!==Ze.map)&&(dt.format=Gi)}let Zi=new Map,Os=xe=>{!xe||xe.userData.im===void 0||(Zi.has(xe.userData.im)||Zi.set(xe.userData.im,new Set),Zi.get(xe.userData.im).add(xe))};for(let xe of J){for(let Ze of["map","roughnessMap","metalnessMap","normalMap","bumpMap","alphaMap","emissiveMap"])Os(xe[Ze]);xe.uniforms&&xe.uniforms.tex&&Os(xe.uniforms.tex.value)}let Ec=T.capabilities.getMaxAnisotropy(),sr=[],ao=[...Zi.keys()].sort((xe,Ze)=>xe-Ze),Qr=0;for(let xe of ao){let Ze=`tx/${xe}`;if(!_.has(Ze)){vt(Ze);continue}let dt=await ye(await ho(await _.get(Ze),_.mime(Ze)));ge();for(let Gt of lt){let qt=Gt.material.uniforms,Rn=qt.tex.value;if(!Rn||Rn.userData.im!==xe)continue;let Un=qt.col.value;Xe.drawImage(dt,0,0,32,16);let Si=Xe.getImageData(0,0,32,16).data,ea=0;for(let ta=0;ta<Si.length;ta+=4)ea+=.2126*Un.r*(Si[ta]/255)**2.2+.7152*Un.g*(Si[ta+1]/255)**2.2+.0722*Un.b*(Si[ta+2]/255)**2.2;sr.push(qt.gain.value*ea/512)}let Bt=[...Zi.get(xe)];Bt[0].source.data=dt,Bt[0].source.needsUpdate=!0;for(let Gt of Bt)Gt.anisotropy=Math.min(D.aniso,Ec),Gt.needsUpdate=!0,T.initTexture(Gt),ue.push(Gt);let Lt=dt.width,Xt=dt.height;dt.close&&dt.close(),Bt[0].source.data={width:Lt,height:Xt,close(){}},L(.55+.3*++Qr/ao.length,"Preparando el 3D"),await(Qr%3?lo():co())}{let xe=sr.filter(dt=>dt>.001),Ze=mt.length?uo(mt):2;oe=t.exteriorReflect??gt(Ze/(xe.length?uo(xe):.45),1,20)}w.eye=i.eye,P(s.start||n.start),W.exp=Ce(),L(.88,"Preparando el 3D"),await co(),Ue();try{await Promise.race([T.compileAsync(E,C),new Promise(xe=>setTimeout(xe,25e3))])}catch{}return ge(),L(.97),it(),await co(),ge(),u=!0,Ue(),it(),Fs(),U(),L(1),Ot(),$h}function je(_){let L=new dc;return L.register(D=>(D.loadImageSource=function(H){let q=this.sourceCache;return q[H]!==void 0?q[H].then(ce=>ce.clone()):q[H]=Promise.resolve().then(()=>{let ce=new ln;return ce.userData.im=H,ce})},{name:"imagenes_aparte"})),new Promise((D,H)=>L.parse(_.buffer,"",D,H))}function Mt(_,L){let D=L.id||_.name;_.updateMatrix(),Y.set(D,{id:D,node:_,type:L.type==="slide"?"slide":"hinge",at:L.at==="closed"?"closed":"open",dOpen:+L.open||0,dClosed:+L.closed||0,q0:_.quaternion.clone(),p0:_.position.clone(),t:1,target:1}),_.traverse(H=>{H.userData.doorId=D})}let At=new Vn,xt=new G,B=_=>_*_*(3-2*_);function Wt(_){let L=B(_.t),D=_.at==="open"?_.dClosed*(1-L):_.dOpen*L,H=_.node;_.type==="slide"?H.position.copy(_.p0).add(xt.set(D,0,0).applyQuaternion(_.q0)):H.quaternion.copy(_.q0).multiply(At.setFromAxisAngle(Ap,D)),H.updateMatrix(),H.updateMatrixWorld(!0)}let It=_=>_.seg?_.t===0?_.seg.seg_closed:_.t===1?_.seg.seg_open:null:null;function Nt(_,L){let[D,H]=_.seg.seg_closed,q=_.seg.seg_open[1],ce=B(L);if(_.type==="slide")return[D,[H[0]+(q[0]-H[0])*ce,H[1]+(q[1]-H[1])*ce]];let Ae=Math.atan2(H[1]-D[1],H[0]-D[0]),Ke=Ae+Bs(Math.atan2(q[1]-D[1],q[0]-D[0])-Ae)*ce,$e=Math.hypot(H[0]-D[0],H[1]-D[1]);return[D,[D[0]+Math.cos(Ke)*$e,D[1]+Math.sin(Ke)*$e]]}function Me(_){Wt(_);let L=It(_);_.wait=!1,L?I.hits(w.x,w.y,L,.18+.01)?(I.setDoor(_.id,null),_.wait=!0):I.setDoor(_.id,L):I.setDoor(_.id,null),r.doors&&r.doors()}function zt(_,L){let D=L?1:0;_.target!==D&&(_.target=D,I.setDoor(_.id,null),L||qe.delete(_.id),bi()&&(_.t=D,Me(_)),Ot())}let Be=(_,L)=>{_.t=_.target=L?1:0,Me(_)};function nt(_){let L=!1;for(let D of Y.values())if(D.t!==D.target){let H=_/(D.type==="slide"?.8:.65),q=D.t<D.target?Math.min(D.target,D.t+H):Math.max(D.target,D.t-H);if(D.seg&&!N.doll){let ce=Nt(D,D.t),Ae=Nt(D,q),Ke=bn(w.x,w.y,ce),$e=bn(w.x,w.y,Ae);if($e<.2&&$e<Ke){D.held=(D.held||0)+_,L=!0,D.held>.5&&!fe&&(D.held=0,v([D]));continue}}D.held=0,D.t=q,q===D.target?Me(D):Wt(D),L=!0}else D.wait&&It(D)&&!I.hits(w.x,w.y,It(D),.18+.02)&&(I.setDoor(D.id,It(D)),D.wait=!1);if(!fe&&!Re&&qe.size)for(let D of[...qe]){let H=Y.get(D),q=tt&&Ge.get(tt);H&&!(q&&(q.doors||[]).includes(D))&&!Ps(H.seg,w.x,w.y,.22)&&zt(H,!1)}return L}function y(_){let L=I.grid(),D=null,H=1e9,[q,ce]=I.ij(w.x,w.y),Ae=Math.ceil(1.6/I.c);for(let Ke=Math.max(0,ce-Ae);Ke<=Math.min(I.h-1,ce+Ae);Ke++)for(let $e=Math.max(0,q-Ae);$e<=Math.min(I.w-1,q+Ae);$e++){if(L[Ke*I.w+$e])continue;let[Ne,Xe]=I.xy($e,Ke),mt=Math.hypot(Ne-w.x,Xe-w.y);mt>=H||_.some(Oe=>Ps(Oe.seg,Ne,Xe,.25))||I.los([w.x,w.y],[Ne,Xe],I.base)&&(H=mt,D=[Ne,Xe])}return D}function v(_){let L=y(_);return L?(tt=null,Ki([{k:"go",pts:[[w.x,w.y],L]}],!0),!0):!1}function X(_,L){let D=Y.get(_);if(!D)return!1;let H=L===void 0?D.target<.5:!!L;if(D.seg&&Ps(D.seg,w.x,w.y,.1)&&!N.doll){let q=y([D]);if(q)return tt=null,Ki([{k:"go",pts:[[w.x,w.y],q]},{k:"door",open:H?[_]:[],shut:H?[]:[_],keep:!0}],!0),H}return zt(D,H),H}let de=null,$=new dn,j={move:1,cur:1,adaptive:!0,n:0,sum:0,hi:0,base:16.7,hold:0,good:0,back:4e3,probe:null,up:0,low:0,other:1},Te=()=>{let _=Mc[k];return Math.min(window.devicePixelRatio||1,_.dpr,Math.sqrt(_.max/(o*l)))};function ne(){let _=Mc[k];Is.bicubic=_.bicubic&&t.lm_filter!=="bilinear",Is.glossTaps=_.gloss,Is.planar=_.planar,Qt.tPlanar.value=null,Qt.uPlanar.value.x=0,j.move=j.cur=1,!_.planar&&de&&(de.dispose(),de=null)}function ae(_){if(!(!Mc[_]||_===k)){k=_,ne();for(let L of J)L.needsUpdate=!0;be(1,!0),Ot()}}function be(_,L){!L&&Math.abs(_-j.cur)<.01||(j.cur=_,T.setPixelRatio(Te()*_),T.setSize(o,l,!1))}function Ue(){let _=o/l;o=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight),T&&(be(j.cur,!0),M.aspect=o/l,M.updateProjectionMatrix(),f.setAttribute("viewBox",`0 0 ${o} ${l}`),N.doll&&te(Math.abs(Math.log(o/l/_))>.2),Ot())}async function U(){let _=[],L=0;for(let D=0;D<14;D++)await new Promise(H=>{let q=!1,ce=Ae=>{q||(q=!0,L&&Ae&&_.push(Ae-L),L=Ae||0,H())};requestAnimationFrame(ce),setTimeout(()=>ce(0),120)});_.sort((D,H)=>D-H),_.length>5&&(j.base=gt(_[Math.floor(_.length*.3)],8,34))}function ie(_){if(!j.adaptive||_>250||(j.n++,j.sum+=_,j.hi=Math.max(j.hi,_),j.n<20))return;let L=(j.sum-j.hi)/(j.n-1);j.n=j.sum=j.hi=0;let D=performance.now(),H=Math.max(j.base,1e3/60);if(j.probe&&j.probe.n<3&&L>j.probe.avg*.93&&++j.probe.n>=3){j.move=j.probe.from,j.base=Math.min(L,50),j.probe=null,j.hold=D+2e4;return}L>H*1.2?(j.probe||(j.probe={from:j.move,avg:L,n:0}),j.move=gt(j.move*gt(Math.sqrt(H*1.05/L),.72,.93),.45,1),D-j.up<5e3&&(j.back=Math.min(j.back*2,6e4)),j.hold=D+j.back,j.good=0,j.move<.6&&!N.doll&&k==="alta"&&s.canDrop&&++j.low>=3&&ae("media")):(j.probe=null,L<H*1.08&&j.move<1&&D>j.hold&&++j.good>=3&&(j.move=Math.min(1,j.move*1.08),j.up=D,j.good=0))}let me=new st,_e=new li,Se=new St,De=new St,Je=new ot;function pe(_){T.getDrawingBufferSize(Je);let L=Math.max(16,Math.round(Je.x*.5)),D=Math.max(16,Math.round(Je.y*.5));de?(de.width!==L||de.height!==D)&&de.setSize(L,D):de=new In(L,D,{type:$n,generateMipmaps:!0,minFilter:_i,magFilter:Kt,colorSpace:vn}),_.updateMatrixWorld();let H=_.matrixWorld.elements;$.position.set(H[12],-H[13],H[14]),$.up.set(H[4],-H[5],H[6]),xt.set(H[12]-H[8],-(H[13]-H[9]),H[14]-H[10]),$.lookAt(xt),$.updateMatrixWorld(),$.projectionMatrix.copy(_.projectionMatrix),Qt.uPlanarM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply($.projectionMatrix).multiply($.matrixWorldInverse),_e.setFromNormalAndCoplanarPoint(Ap,xt.set(0,.006,0)).applyMatrix4($.matrixWorldInverse),Se.set(_e.normal.x,_e.normal.y,_e.normal.z,_e.constant);let q=$.projectionMatrix.elements;De.set((Math.sign(Se.x)+q[8])/q[0],(Math.sign(Se.y)+q[9])/q[5],-1,(1+q[10])/q[14]),Se.multiplyScalar(2/Se.dot(De)),q[2]=Se.x,q[6]=Se.y,q[10]=Se.z+1,q[14]=Se.w,$.projectionMatrixInverse.copy($.projectionMatrix).invert();let ce=T.getRenderTarget();Qt.uPass.value=1,Qt.uPlanar.value.x=0,Qt.tPlanar.value=null,cn.visible=!1,T.setRenderTarget(de),T.setClearColor(0,0),T.clear(),T.render(E,$),T.setRenderTarget(ce),cn.visible=!0,Qt.uPass.value=0,Qt.tPlanar.value=de.texture,Qt.uPlanar.value.set(1,D,Math.tan(_.fov*Ln/2),Math.max(0,Math.floor(Math.log2(Math.max(L,D)))-2))}let ut=()=>{let _=o/l,L=Math.tan(i.fov*Ln/2)*(_<1.25?Math.pow(1.25/_,.36):1)/w.zoom;return gt(2*Math.atan(L)/Ln,18,104)};function Ye(){return N.doll?M:(C.position.set(w.x,w.eye,-w.y),C.rotation.set(w.pitch,-w.yaw,0,"YXZ"),C.fov=ut(),C.aspect=o/l,C.updateProjectionMatrix(),C.updateMatrixWorld(),C)}function Ce(){if(!i.auto||N.doll)return 1;let _=I.roomAt(w.x,w.y),L=_&&se[_.id],D=L?L.uAvg.value:{x:Pe,y:0},H=Math.max(.001,D.x*W.day+D.y*W.lamp);return I.rooms.some(q=>q.exposure>0)?(_&&_.exposure>0?_.exposure:1)*(t.lightAdaptation!==!1?gt(Math.pow(Math.max(.001,D.x)/H,.4),.7,1.8):1):gt(Math.pow(Pe/H,.55),.55,2.6)}function it(_){let L=Ye();T.info.reset(),T.toneMappingExposure=Fe*Math.pow(2,i.exp)*W.exp,Qt.uK.value.set(W.day,W.lamp,1);{let ce=.03*gt(1-W.day-W.lamp,0,1);Qt.uAmb.value.set(ce*.8,ce*.95,ce*1.35)}let D=1/(Fe*Math.pow(W.exp,.8));T.getDrawingBufferSize(Qt.uRes.value),Is.planar&&!N.doll&&L.rotation.x<L.fov*Ln/2?(Qt.uExt.value=oe,pe(L)):Qt.uPlanar.value.x=0,Qt.uExt.value=D,N.doll?T.setClearColor(15001830,1):T.setClearColor(me.setHex(10465988).multiplyScalar(gt(W.day,0,1.2)),1);let q=Qt.uVig.value;(N.doll||_)&&(Qt.uVig.value=0),Qt.uLite.value=N.doll&&!_?1:0,T.render(E,L),Qt.uVig.value=q}let Rt=0,en=0,ui=!0,Mi=0,ms=0,Nn=!1;function Ot(){ui=!0,!Rt&&u&&!c&&!Nn&&(en=0,Rt=requestAnimationFrame(Ii))}function ii(){!Rt&&u&&!c&&!Nn&&(en=0,Rt=requestAnimationFrame(Ii))}function Ii(_){if(Rt=0,!u||c||Nn)return;let L=en?Math.min(.1,(_-en)/1e3):1/60,D=Pi(L);D?(en&&ie(_-en),be(j.move),Mi=_):j.cur<1&&_-Mi>(N.doll?700:160)&&!(N.doll&&m.held)&&(be(1),ui=!0),(D||ui)&&(ui=!1,it(),Fs(),ms++),en=_,D||j.cur<1||ui?Rt=requestAnimationFrame(Ii):(en=0,r.still&&r.still())}let xn=new Set,Tn=(..._)=>_.some(L=>xn.has(L));function Pi(_){let L=jt=>1-Math.exp(-_*jt),D=nt(_),H=(jt,fi,Zi)=>{let Os=fi-W[jt];Math.abs(Os)>.0015?(W[jt]+=Os*L(Zi),D=!0):W[jt]=fi};if(H("day",i.day,9),H("lamp",i.lamps?1:0,9),H("exp",Ce(),3.75),w.eye!==i.eye){let jt=i.eye-w.eye;Math.abs(jt)<.001?w.eye=i.eye:(w.eye+=jt*L(12),D=!0)}if(N.doll)return m.update(_)&&(D=!0),D;Math.abs(w.zoomT-w.zoom)>.002?(w.zoom+=(w.zoomT-w.zoom)*L(14),D=!0):w.zoom=w.zoomT;let q=(Tn("ArrowRight","KeyE")?1:0)-(Tn("ArrowLeft","KeyQ")?1:0);w.turn+=(q*1.5-w.turn)*L(10),Math.abs(w.turn)>.004?(si(w.turn*_),D=!0):w.turn=0;let ce=s.sensors&&s.sensors.target(_),Ae=N.locked?1:L(28);if(ce){w.yawT=w.yaw+Bs(ce.yaw-w.yaw),w.pitchT=ce.pitch;let jt=Math.abs(w.yawT-w.yaw)+Math.abs(w.pitchT-w.pitch);Ae=L(15+260*jt),ce.settling&&(D=!0),jt<35e-5&&(Ae=0)}let Ke=w.yawT-w.yaw,$e=w.pitchT-w.pitch;Ae&&Math.abs(Ke)+Math.abs($e)>1e-4&&(w.yaw+=Ke*Ae,w.pitch+=$e*Ae,D=!0);let Ne=(Tn("KeyW","ArrowUp")?1:0)-(Tn("KeyS","ArrowDown")?1:0),Xe=(Tn("KeyD")?1:0)-(Tn("KeyA")?1:0),mt=Math.hypot(Ne,Xe);mt&&xs&&(fe||Re)?Ne=Xe=0:mt&&(Ls(),Ne/=mt,Xe/=mt);let Oe=Tn("ShiftLeft","ShiftRight")?2.8:1.4,yt=Math.sin(w.yaw),Ct=Math.cos(w.yaw),kt=L(Ne||Xe?9:11);w.vx+=((yt*Ne+Ct*Xe)*Oe-w.vx)*kt,w.vy+=((Ct*Ne-yt*Xe)*Oe-w.vy)*kt;let $t=w.vx*_,En=w.vy*_;if(Math.hypot(w.vx,w.vy)<.008&&(w.vx=w.vy=0,$t=En=0),Math.abs(w.wheel)>.002){let jt=w.wheel*L(11);w.wheel-=jt,$t+=yt*jt,En+=Ct*jt}else w.wheel=0;if($t||En){if(D=!0,tt=null,ir($t,En),fe)return D;gs(w.x+$t*6,w.y+En*6)&&($t=En=0);let[jt,fi]=I.move(w.x,w.y,$t,En);Math.hypot(jt-w.x,fi-w.y)<Math.hypot($t,En)*.02&&(w.wheel*=.3),w.x=jt,w.y=fi}return(fe||Re)&&(D=!0,an(_)),D}function ir(_,L){let D=Math.hypot(_,L);if(D<1e-5)return;let H=ce=>[w.x+_/D*ce,w.y+L/D*ce],q=[w.x,w.y];for(let ce of Y.values())if(!(!ce.seg||ce.t!==ce.target)){if(ce.t===0)!a.has(ce.id)&&io([q,H(.55)],[ce.seg]).open.length&&X(ce.id,!0);else if(a.has(ce.id)&&!io([q,H(.9)],[ce.seg]).open.length&&io([q,H(.9)],[ce.seg]).shut.length){let Ae=ce.seg.seg_open[0][0]+ce.seg.seg_open[1][0]-2*w.x,Ke=ce.seg.seg_open[0][1]+ce.seg.seg_open[1][1]-2*w.y;Ae*_+Ke*L>0&&(!Ps(ce.seg,w.x,w.y,.1)||bn(w.x,w.y,ce.seg.seg_open)<.3)&&X(ce.id,!1)}}}let gs=(_,L)=>{for(let D of Y.values())if(D.seg&&D.target===0&&D.t>0&&Ps(D.seg,_,L,.16)&&!Ps(D.seg,w.x,w.y,.02))return!0;return!1};function si(_){s.sensors&&s.sensors.on?s.sensors.drag(_):w.yawT+=_}function Ls(){(fe||Re)&&(fe=null,Re=null)}let xs=!1;function Ki(_,L=!1){if(xs=L,w.wheel=w.vx=w.vy=0,Re=null,fe=_.slice(),Jt.visible=!1,bi())for(;fe;)an(9);Ot()}function an(_){if(Re){Re.t+=_;let D=gt(Re.t/Re.T,0,1),q=D*D*D*(D*(6*D-15)+10)*Re.L,ce=Re.pts,Ae=0;for(;Ae<ce.length-2&&q>Re.d[Ae];)q-=Re.d[Ae++];let Ke=Re.d[Ae]?Math.min(1,q/Re.d[Ae]):1;if(w.x=ce[Ae][0]+(ce[Ae+1][0]-ce[Ae][0])*Ke,w.y=ce[Ae][1]+(ce[Ae+1][1]-ce[Ae][1])*Ke,D<1)return;Re=null}let L=fe&&fe[0];if(!L){fe=null;return}if(L.k==="go"){fe.shift();let D=Ds(L.pts),H=D.slice(1).map((ce,Ae)=>Math.hypot(ce[0]-D[Ae][0],ce[1]-D[Ae][1])),q=H.reduce((ce,Ae)=>ce+Ae,0);if(q<.01)return an(0);Re={pts:D,d:H,L:q,t:0,T:gt(.45+q/2.1,.6,4.2)},bi()&&(Re.T=.01);return}if(L.k==="door"){let D=!0;for(let[H,q]of[[L.open,1],[L.shut,0]])for(let ce of H){let Ae=Y.get(ce);Ae&&(Ae.target!==q&&(q&&a.has(ce)&&!L.keep&&qe.add(ce),zt(Ae,!!q)),(Ae.type==="slide"&&q?Ae.t<.85:Ae.t!==q)&&(D=!1))}L.t=(L.t||0)+_,(D||L.t>3)&&(fe.shift(),_||an(0));return}if(L.k==="face"){fe.shift(),s.sensors&&s.sensors.on||(w.yawT=w.yaw+Bs(L.yaw-w.yaw),w.pitchT=L.pitch??-.1);return}L.k==="end"&&(fe.shift(),L.fn()),fe&&!fe.length&&(fe=null)}function Ds(_){if(_.length<3)return _;let L=[_[0]];for(let D=1;D<_.length-1;D++){let H=_[D-1],q=_[D],ce=_[D+1],Ae=Math.hypot(H[0]-q[0],H[1]-q[1]),Ke=Math.hypot(ce[0]-q[0],ce[1]-q[1]),$e=Math.min(.22,Ae*.45,Ke*.45);if($e<.03){L.push(q);continue}let Ne=[q[0]+(H[0]-q[0])/Ae*$e,q[1]+(H[1]-q[1])/Ae*$e],Xe=[q[0]+(ce[0]-q[0])/Ke*$e,q[1]+(ce[1]-q[1])/Ke*$e];for(let mt=0;mt<=5;mt++){let Oe=mt/5;L.push([(1-Oe)**2*Ne[0]+2*Oe*(1-Oe)*q[0]+Oe*Oe*Xe[0],(1-Oe)**2*Ne[1]+2*Oe*(1-Oe)*q[1]+Oe*Oe*Xe[1]])}}return L.push(_[_.length-1]),L}let _s=()=>{if(tt){let _=Ge.get(tt);if(Math.hypot(_.x-w.x,_.y-w.y)<.14)return _}for(let _ of Ge.values())if(Math.hypot(_.x-w.x,_.y-w.y)<.14)return _;return null},Pn=()=>[...Y.values()].filter(_=>_.seg&&_.target===1&&!a.has(_.id)&&!I.openGhost.has(_.id)).map(_=>_.seg.seg_open);function b(_,L={}){let{open:D,shut:H}=io(_,I.doors),q=[...new Set([...D,...L.open||[]])],ce=H.filter($e=>!q.includes($e)&&Y.get($e)&&Y.get($e).target===1),Ae=[...q.filter($e=>Y.get($e)&&Y.get($e).t<1),...ce].map($e=>Y.get($e)),Ke=[];if(Ae.some($e=>Ps($e.seg,w.x,w.y,.1))){let $e=y(Ae);if($e){Ke.push({k:"go",pts:[[w.x,w.y],$e]});let Ne=I.planGrid([...Pn(),...q.map(Xe=>Y.get(Xe)).filter(Xe=>Xe&&Xe.seg).map(Xe=>Xe.seg.seg_open)]);_=I.path($e,_[_.length-1],Ne)||[$e,..._]}}return(q.length||ce.length)&&Ke.push({k:"door",open:q,shut:ce}),Ke.push({k:"go",pts:_}),L.face!==void 0&&Ke.push({k:"face",yaw:L.face,pitch:L.pitch}),Ke.push({k:"end",fn:()=>{tt=L.node||null,r.arrive&&r.arrive(tt)}}),w.zoomT=1,Ki(Ke),!0}function O(_,L,D=[]){let H=I.planGrid([...Pn(),...D.map(q=>Y.get(q)).filter(q=>q&&q.seg).map(q=>q.seg.seg_open)]);return I.path([w.x,w.y],[_,L],H)}function Q(_){let L=Ge.get(_);if(!L)return!1;let D=_s(),H=null,q=D&&n.edges.find(ce=>ce.a===D.id&&ce.b===_||ce.b===D.id&&ce.a===_);if(D&&D.id===_)return!0;if(q){let ce=q.a===D.id?q.via:q.via.slice().reverse();H=[[w.x,w.y],...ce,[L.x,L.y]]}else H=O(L.x,L.y,L.doors);return H?b(H,{node:_,open:L.doors,face:L.doors?L.yaw:void 0,pitch:L.doors?-.12:void 0}):(r.hint&&r.hint("Desde aquí no se puede llegar a ese punto.",2400),!1)}function K(_,L){let D=O(_,L);return D?b(D):(r.hint&&r.hint("Desde aquí no se puede llegar a ese punto.",2400),!1)}function Z(){let _=[],L=_s(),D=I.planGrid(Pn()),H=I.roomAt(w.x,w.y),q=[w.x,w.y],ce=Ne=>Math.atan2(Ne[0]-w.x,Ne[1]-w.y),Ae=Ne=>t.rooms.find(Xe=>Xe.id===Ne),Ke=(Ne,Xe,mt)=>{let Oe=Ae(Ne.room),yt=!H||Oe.id!==H.id,Ct=Ne.label||(yt?Oe.short||Oe.name:"");_.push({key:Ne.id,ang:ce(Xe),label:Ct,name:`Ir a ${Ct||Oe.name}${Ne.doors?" ("+Oe.name.toLowerCase()+")":""}${Ct?"":", más adelante"}`,w:mt,go:()=>Q(Ne.id)})},$e=Ne=>{let Xe=I.doors.filter(mt=>Ne.doors.includes(mt.id));return[0,1].map(mt=>Xe.reduce((Oe,yt)=>Oe+(yt.seg_closed[0][mt]+yt.seg_closed[1][mt])/2,0)/Xe.length)};if(L)for(let Ne of n.edges){if(Ne.a!==L.id&&Ne.b!==L.id)continue;let Xe=Ge.get(Ne.a===L.id?Ne.b:Ne.a),mt=Ne.a===L.id?Ne.via:Ne.via.slice().reverse();Ke(Xe,Xe.doors?$e(Xe):Ne.mid||mt.find(Oe=>Math.hypot(Oe[0]-w.x,Oe[1]-w.y)>.35)||[Xe.x,Xe.y],0)}else{let Ne=(Oe,yt)=>I.los(Oe,yt,D),Xe=n.nodes.filter(Oe=>!Oe.doors&&H&&Oe.room===H.id&&Ne(q,[Oe.x,Oe.y])).map(Oe=>({n:Oe,d:Math.hypot(Oe.x-w.x,Oe.y-w.y)}));for(let{n:Oe,d:yt}of Xe)yt>.45&&Ke(Oe,[Oe.x,Oe.y],yt);for(let{n:Oe,d:yt}of Xe)for(let Ct of n.edges){if(Ct.a!==Oe.id&&Ct.b!==Oe.id)continue;let kt=Ge.get(Ct.a===Oe.id?Ct.b:Ct.a),$t=Ct.a===Oe.id?Ct.via:Ct.via.slice().reverse();if(kt.room===Oe.room&&!kt.doors)continue;let En=kt.doors?$e(kt):Ct.mid?Ct.mid:$t.length?$t[Math.min(1,$t.length-1)]:[kt.x,kt.y];Ke(kt,En,yt+.2)}_.sort((Oe,yt)=>Oe.w-yt.w);let mt=[];for(let Oe of _)mt.some(yt=>yt.key===Oe.key||Math.abs(Bs(yt.ang-Oe.ang))<(Oe.label&&!yt.label?.35:.6))||mt.push(Oe);if(_.length=0,_.push(...mt.slice(0,6)),!_.length){let Oe=null;for(let Ct of n.nodes)if(!Ct.doors){let kt=Math.hypot(Ct.x-w.x,Ct.y-w.y);(!Oe||kt<Oe.d)&&(Oe={n:Ct,d:kt})}let yt=Oe&&I.path(q,[Oe.n.x,Oe.n.y],D);yt&&yt.length>1&&Ke(Oe.n,yt[1],0)}}return _.sort((Ne,Xe)=>Ne.ang-Xe.ang)}function Ie(_){if(bi()||!u||Nn){_(),Ot();return}let L=d;L.width=h.width,L.height=h.height,it(),L.getContext("2d").drawImage(h,0,0),L.style.transition="none",L.style.opacity=1,_(),Ot(),requestAnimationFrame(()=>requestAnimationFrame(()=>{L.style.transition="opacity .32s ease",L.style.opacity=0,setTimeout(()=>{L.style.opacity==="0"&&(L.width=L.height=1)},420)}))}function ke(_,L,D,H){let q=Number.isFinite(_)&&Number.isFinite(L),ce=()=>{let Ke=null,$e=1e9;for(let Ne of Ge.values()){let Xe=Ne.doors?1e8:Math.hypot(Ne.x-(q?_:0),Ne.y-(q?L:0));Xe<$e&&($e=Xe,Ke=Ne)}return[Ke.x,Ke.y]},Ae=q&&I.nearestFree(_,L,I.base,.6)||ce();fe=Re=null,w.wheel=w.vx=w.vy=w.turn=0,w.zoom=w.zoomT=1,w.x=Ae[0],w.y=Ae[1],D!==void 0&&(w.yaw=w.yawT=D,s.sensors&&s.sensors.on||(w.pitch=w.pitchT=gt(H??0,-1.45,1.45)),s.sensors&&(s.sensors.anchor=!0)),tt=null,W.exp=Ce();for(let Ke of Y.values())Ke.t===Ke.target&&Me(Ke)}function P(_){if(typeof _=="string"){let L=Ge.get(_);ke(L.x,L.y,L.yaw,L.doors?-.12:-.05),tt=L.id;for(let D of L.doors||[])qe.add(D),Be(Y.get(D),!0)}else ke(_.x,_.y,_.yaw,_.pitch)}function V(_,L){let D=n.nodes.find(q=>q.room===_);if(!D)return!1;let H=()=>{N.doll&&ve(!1,!0),P(D.id)};return L||u?Ie(H):H(),!0}function te(_){let[L,D,H,q]=I.bounds,ce=Math.min(l*.45,s.inset()+8),Ae=Math.min(l*.25,78),Ke=new G(-.2,.86,.5).normalize(),$e=new G((L+H)/2,.6,-(D+q)/2);if(!_)return;let Ne=[];for(let yt of I.rooms)for(let[Ct,kt]of yt.poly)for(let $t of[-.6,2.7])Ne.push(new G(Ct,$t,-kt));let Xe=new G,mt=14,Oe=$e.clone();for(let yt=0;yt<14;yt++){M.position.copy(Oe).addScaledVector(Ke,mt),M.lookAt(Oe),M.updateMatrixWorld();let Ct=1e9,kt=-1e9,$t=1e9,En=-1e9;for(let ao of Ne){Xe.copy(ao).project(M);let Qr=(Xe.x*.5+.5)*o,xe=(.5-Xe.y*.5)*l;Ct=Math.min(Ct,Qr),kt=Math.max(kt,Qr),$t=Math.min($t,xe),En=Math.max(En,xe)}let jt=Math.max((kt-Ct)/Math.max(80,o-36),(En-$t)/Math.max(80,l-Ae-ce-16));mt*=1+(jt-1)*.9;let fi=2*mt*Math.tan(16*Ln)/l,Zi=((Ct+kt)/2-o/2)*fi,Os=(($t+En)/2-(Ae+l-ce)/2)*fi,Ec=new G().setFromMatrixColumn(M.matrixWorld,0),sr=new G().setFromMatrixColumn(M.matrixWorld,1);Oe.addScaledVector(Ec,Zi*.9),sr.y=0,sr.normalize(),Oe.addScaledVector(sr,-Os*1.05)}m.min=3,m.max=mt*1.6,m.set(Oe,Ke,mt)}function ve(_,L){if(_===N.doll)return;let D=()=>{N.doll=_;{let H=j.move;j.move=j.other,j.other=H,j.n=j.sum=j.hi=j.good=0,j.probe=null}for(let H of ee)H.visible=!_;Ls(),Vh();for(let H of Ee)H.visible=!_;for(let H of we)H.visible=_;for(let H of lt)H.visible=!_;Jt.visible=!1,m.enabled=_,xn.clear(),_&&te(!0),W.exp=Ce(),Pt(_),r.doll&&r.doll(_)};L?D():Ie(D)}let Ve=_=>_.areaPlan??_.area;function He(_){let L=_[0],D=-1,H=_.map(Ne=>Ne[0]),q=_.map(Ne=>Ne[1]),ce=Math.min(...H),Ae=Math.max(...H),Ke=Math.min(...q),$e=Math.max(...q);for(let Ne=1;Ne<16;Ne++)for(let Xe=1;Xe<16;Xe++){let mt=ce+(Ae-ce)*Ne/16,Oe=Ke+($e-Ke)*Xe/16,yt=I.rooms.find(kt=>kt.poly===_);if(yt&&I.roomAt(mt,Oe)!==yt)continue;let Ct=1e9;for(let kt=0,$t=_.length-1;kt<_.length;$t=kt++)Ct=Math.min(Ct,bn(mt,Oe,[_[kt],_[$t]]));Ct>D&&(D=Ct,L=[mt,Oe])}return L}let ht=[];function Pt(_){if(ht.forEach(L=>L.remove()),ht=[],!!_)for(let L of I.rooms.slice().sort((D,H)=>H.area-D.area)){if((L.area||0)<3)continue;let D=He(L.poly),H=he("div",{class:"rl"},[he("b",{text:L.short||L.name}),he("span",{text:un(Ve(L))+" m²"})]);H.p=[D[0],.9,-D[1]],x.append(H),ht.push(H)}}let Dt=new Oa,Ut=new ot,Jt,We,cn;function Ft(){cn=new ci;let _=(L,D,H)=>{let q=new yn(new Ra(L,D,48).rotateX(-Math.PI/2),new jn({color:16777215,transparent:!0,opacity:H,toneMapped:!1,depthWrite:!1}));return q.renderOrder=9,q.visible=!1,q.matrixAutoUpdate=!1,cn.add(q),q};Jt=_(.14,.17,.9),We=_(.001,.05,.9),E.add(cn),m=new mc(M,h,Ot,bi);{let[L,D,H,q]=I.bounds;m.box=[L,H,-q,-D]}h.style.touchAction="none"}function An(_){for(let L of[Jt,We])L.visible=!!_,_&&(L.position.set(_.x,_.y+.005,_.z),L.updateMatrix(),L.updateMatrixWorld(!0))}function pn(_,L){let D=N.doll?M:C;N.doll||Ye(),Ut.set(_/o*2-1,-(L/l)*2+1),Dt.setFromCamera(Ut,D);let H=Dt.intersectObjects(N.doll?re.filter(q=>!q.userData._ceil):re,!1);for(let q of H){let ce=q.object.material;if(ce.transparent&&!q.object.userData.doorId&&ce.opacity<.5)continue;let Ae=q.face.normal.clone().transformDirection(q.object.matrixWorld);if(Ae.dot(Dt.ray.direction)>0){if(ce.side===xi)continue;Ae.negate()}return{p:q.point,n:Ae,o:q.object,d:q.distance,face:q.face}}return null}let Ns=_=>_&&_.n.y>.85&&_.p.y<.12;function hi(_,L){if(g.hit(_,L,N.locked?60:30))return g.toggle(),"luces";let D=pn(_,L);if(N.measure)return Dp(D,_,L);if(!D)return null;if(N.doll){let H=I.roomAt(D.p.x,-D.p.z);return H?(r.enter&&r.enter(H.id),"enter"):null}if(D.o.userData.doorId&&D.d<6){let H=D.o.userData.doorId,q=X(H);return qe.delete(H),r.hint&&r.hint(`${Y.get(H).name}: ${q?"puerta abierta":"puerta cerrada"}`,1500),"door"}if(Ns(D)){let H=K(D.p.x,-D.p.z);return H&&!bi()&&An(D.p),H?"floor":null}return null}let mn=new Map,rt=null,tn=0,_n=null,Vt=0,on=4;function di(_,L){let D=Ye().fov*Ln/l*1.15;si(-_*D),s.sensors&&s.sensors.on||(w.pitchT=gt(w.pitchT+L*D,-1.45,1.45)),Ot()}let Us=_=>{let L=e.getBoundingClientRect();return[_.clientX-L.left,_.clientY-L.top]},jr={pointerdown(_){if(!u)return;let L=p.find(_.target);if(!(_.target!==h&&!L)){if(N.doll){rt={x:_.clientX,y:_.clientY,t:performance.now(),moved:!1,b:_.button},mn.set(_.pointerId,Us(_));return}if(L||h.focus({preventScroll:!0}),mn.set(_.pointerId,Us(_)),mn.size===1?rt={x:_.clientX,y:_.clientY,t:performance.now(),moved:!1,b:_.button,arrow:L}:(rt&&(rt.moved=!0),tn=0),!N.locked)try{e.setPointerCapture(_.pointerId)}catch{}L&&L.p.classList.add("hot")}},pointermove(_){if(!u)return;if(N.locked){if(!_.movementX&&!_.movementY)return;si(_.movementX*.0021),w.pitchT=gt(w.pitchT-_.movementY*.0021,-1.45,1.45),Ot(),N.measure&&Hh(o/2,l/2);return}let L=mn.get(_.pointerId),D=Us(_);if(!L){_.pointerType==="mouse"&&_.target===h&&Hh(...D);return}if(mn.set(_.pointerId,D),rt&&!rt.moved&&Math.hypot(_.clientX-rt.x,_.clientY-rt.y)>(_.pointerType==="touch"?9:4)&&(rt.moved=!0,rt.arrow&&rt.arrow.p.classList.remove("hot"),Re||An(null),e.classList.add("drag")),!N.doll){if(mn.size===1)rt&&rt.moved&&di(D[0]-L[0],D[1]-L[1]);else if(mn.size===2){let[H,q]=[...mn.values()],ce=Math.hypot(H[0]-q[0],H[1]-q[1]);tn&&(w.zoomT=gt(w.zoomT*ce/tn,.75,2.6),w.zoom=w.zoomT,Ot()),tn=ce}}},up(_){let L=mn.delete(_.pointerId);if(mn.size<2&&(tn=0),mn.size)return;e.classList.remove("drag");let D=rt;if(rt=null,!!D&&(D.arrow&&D.arrow.p.classList.remove("hot"),!(!L||D.moved||_.type!=="pointerup"||D.b!==0||performance.now()-D.t>700))){if(D.arrow){D.arrow.go();return}N.locked?hi(o/2,l/2):hi(...Us(_))}},wheel(_){if(!u||N.doll){_.target===h&&_.preventDefault();return}_.preventDefault();let L=_.deltaMode===1?16:_.deltaMode===2?l:1;if(_.ctrlKey){w.zoomT=gt(w.zoomT*Math.exp(-_.deltaY*L*.008),.75,2.6),Ot();return}Ls(),An(null),w.wheel=gt(w.wheel+gt(_.deltaY*L,-120,120)*.0038*gy,-2.2,2.2),Math.abs(_.deltaX)>Math.abs(_.deltaY)&&si(gt(_.deltaX*L,-80,80)*.0016),Ot()}},kh=[],zn=(_,L,D,H)=>{_.addEventListener(L,D,H),kh.push(()=>_.removeEventListener(L,D,H))};zn(e,"pointerdown",jr.pointerdown),zn(e,"pointermove",jr.pointermove),zn(e,"pointerup",jr.up),zn(e,"pointercancel",jr.up),zn(e,"wheel",jr.wheel,{passive:!1}),zn(e,"contextmenu",_=>_.preventDefault()),zn(e,"pointerleave",()=>{Jt&&Jt.visible&&!Re&&(An(null),Ot())});let Tc=0;zn(e,"gesturestart",_=>{_.preventDefault(),Tc=w.zoomT}),zn(e,"gesturechange",_=>{_.preventDefault(),Tc&&!N.doll&&!mn.size&&(w.zoomT=gt(Tc*_.scale,.75,2.6),Ot())}),zn(e,"gestureend",_=>_.preventDefault());function Pp(_,L){Ut.set(_/o*2-1,-(L/l)*2+1),Dt.setFromCamera(Ut,M);let{origin:D,direction:H}=Dt.ray,q=H.y<-.001?-D.y/H.y:-1;return q>0?I.roomAt(D.x+H.x*q,-(D.z+H.z*q)):null}function Hh(_,L){let D=performance.now();if(_n){_n.x=_,_n.y=L;return}_n={x:_,y:L},setTimeout(()=>{let H=_n;if(_n=null,Vt=performance.now(),rt||!u||c||Nn||Re||fe)return;if(N.doll&&!N.measure){h.classList.toggle("door",!!Pp(H.x,H.y));return}let q=pn(H.x,H.y);if(on=performance.now()-Vt,h.classList.toggle("door",!!(q&&!N.measure&&(N.doll||q.o.userData.doorId))),N.measure){nn.b=Gh(q,H.x,H.y),Fs();return}let ce=Jt.visible,Ae=!N.doll&&!N.locked&&Ns(q);An(Ae?q.p:null),(Ae||ce)&&Ot()},gt(Vt+Math.max(33,on*5)-D,0,400))}function Vh(){document.pointerLockElement&&document.exitPointerLock()}function Lp(){if(h.requestPointerLock)try{let _=h.requestPointerLock();_&&_.catch&&_.catch(()=>{})}catch{}}zn(document,"pointerlockchange",()=>{N.locked=document.pointerLockElement===h,e.classList.toggle("locked",N.locked),An(null),N.locked&&r.hint&&r.hint("Mueve el ratón para mirar. Pulsa Esc para soltarlo.",3e3),Ot()});let nn={items:[],a:null,b:null};function Gh(_,L,D){if(!_)return null;let H=N.doll?M:C,q=_.o.geometry.attributes.position,ce=null,Ae=14;for(let Ke of[_.face.a,_.face.b,_.face.c]){let $e=new G().fromBufferAttribute(q,Ke).applyMatrix4(_.o.matrixWorld),Ne=$e.clone().project(H),Xe=Math.hypot((Ne.x*.5+.5)*o-L,(.5-Ne.y*.5)*l-D);Xe<Ae&&(Ae=Xe,ce=$e)}return{p:ce||_.p.clone(),n:_.n.clone()}}function Dp(_,L,D){let H=Gh(_,L,D);return H?(nn.a?(nn.items.push([nn.a,H]),nn.a=nn.b=null,r.hint&&r.hint("Marca otros dos puntos para medir de nuevo.",0)):(nn.a=H,nn.b=null,r.hint&&r.hint("Ahora marca el segundo punto.",0)),Fs(),"measure"):null}let Np=(_,L)=>{let D=L.p.clone().sub(_.p),H={total:D.length(),h:Math.hypot(D.x,D.z),v:Math.abs(D.y),gap:null};if(Math.abs(_.n.dot(L.n))>.995){let q=Math.abs(D.dot(_.n));q>.02&&Math.abs(q-H.total)>.004&&(H.gap=q)}return H};function Up(_){N.measure=_,e.classList.toggle("measure",_),nn.a=nn.b=null,_?(An(null),r.hint&&r.hint("Marca el primer punto sobre cualquier superficie.",0)):(nn.items=[],r.hint&&r.hint("")),Ot()}let Li=new G,$i=new G;function Wh(_,L,D){Li.copy(_).applyMatrix4(D.matrixWorldInverse),$i.copy(L).applyMatrix4(D.matrixWorldInverse);let H=-.05;return Li.z>H&&$i.z>H?null:(Li.z>H?Li.lerp($i,(Li.z-H)/(Li.z-$i.z)):$i.z>H&&$i.lerp(Li,($i.z-H)/($i.z-Li.z)),[Li,$i].map(q=>(q.applyMatrix4(D.projectionMatrix),[(q.x*.5+.5)*o,(.5-q.y*.5)*l])))}function Fp(_){f.replaceChildren(),x.querySelectorAll(".ml").forEach(H=>H.remove());let L=[...nn.items];nn.a&&nn.b&&L.push([nn.a,nn.b]);let D=H=>f.append(et("circle",{cx:H[0].toFixed(1),cy:H[1].toFixed(1),r:5,class:"md"}));for(let[H,q]of L){let ce=Wh(H.p,q.p,_);if(!ce)continue;let[Ae,Ke]=ce,$e=`M${Ae[0].toFixed(1)} ${Ae[1].toFixed(1)}L${Ke[0].toFixed(1)} ${Ke[1].toFixed(1)}`;f.append(et("path",{d:$e,class:"m0"}),et("path",{d:$e,class:"m1"})),D(Ae),D(Ke);let Ne=Np(H,q),Xe=he("div",{class:"ml"},[he("b",{text:un(Ne.total)+" m"}),Ne.gap!==null?he("span",{text:`entre superficies ${un(Ne.gap)} m`}):Ne.h>.02&&Ne.v>.02?he("span",{text:`horizontal ${un(Ne.h)}, vertical ${un(Ne.v)}`}):null]);Xe.style.transform=`translate(${gt((Ae[0]+Ke[0])/2,80,o-80).toFixed(1)}px,${gt((Ae[1]+Ke[1])/2,80,l-40).toFixed(1)}px) translate(-50%,-50%)`,x.append(Xe)}if(nn.a&&N.measure){let H=Wh(nn.a.p,nn.a.p,_);H&&D(H[0])}}let Ac,Xh=!1;function Fs(){let _=N.doll?M:C;if((N.measure||Xh)&&(Fp(_),Xh=N.measure),N.doll){let q=[];for(let ce of ht){let Ae=Li.set(...ce.p).project(M),Ke=(Ae.x*.5+.5)*o,$e=(.5-Ae.y*.5)*l;ce.w=ce.w||ce.offsetWidth;let Ne=Oe=>q.some(yt=>Math.abs(yt.x-Ke)<(yt.w+ce.w)/2&&Math.abs(yt.y-$e)<(yt.h+Oe)/2),Xe=Math.min(o,l)>=430&&!Ne(48),mt=Xe||!Ne(28);ce.full!==Xe&&(ce.full=Xe,ce.classList.toggle("nm",!Xe)),ce.ok!==mt&&(ce.ok=mt,ce.style.visibility=mt?"":"hidden"),mt&&q.push({x:Ke,y:$e,w:ce.w,h:Xe?48:28}),mt&&(ce.style.transform=`translate3d(${Ke.toFixed(1)}px,${$e.toFixed(1)}px,0) translate(-50%,-50%)`)}}let L=!N.doll&&!N.measure&&!fe&&!Re;p.show(L),L&&(Math.hypot(w.vx,w.vy)<.05&&Math.abs(w.wheel)<.02&&![...Y.values()].some(q=>q.t!==q.target)&&p.set(Z()),p.draw(w.yaw,w.pitch,C.fov*Ln,o,l,s.inset(),s.insetLeft()),Jt.visible&&!_n&&We.visible&&qh&&(An(null),ui=!0)),qh=!!Re,g.update(w,C,o,l,s.inset(),!N.doll&&!N.measure&&!fe&&!Re&&Math.hypot(w.vx,w.vy)<.25,R,L?p.rects:[]);let D=I.roomAt(w.x,w.y),H=D?D.id:Ac;H!==Ac&&(Ac=H,r.room&&r.room(H)),r.moved&&r.moved(w)}let qh=!1;function Op(){let _=o,L=l,D=Math.max(1,1920/Math.max(o,l)),H=Math.round(o*D),q=Math.round(l*D);An(null),o=H,l=q,T.setPixelRatio(1),T.setSize(H,q,!1),M.aspect=H/q,M.updateProjectionMatrix(),it(!0);let ce=document.createElement("canvas");return ce.width=H,ce.height=q,ce.getContext("2d").drawImage(h,0,0),o=_,l=L,Ue(),ce}let Bp=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);zn(window,"keydown",_=>{if(!u||Nn||N.doll||_.metaKey||_.ctrlKey||_.altKey||!Bp.has(_.code))return;let L=_.target;L.matches&&L.matches("input,select,textarea,[role=tab],[role=radio]")||(_.code.startsWith("Arrow")&&_.preventDefault(),xn.add(_.code),N.measure||An(null),Ot())}),zn(window,"keyup",_=>xn.delete(_.code)),zn(window,"blur",()=>xn.clear()),zn(document,"visibilitychange",()=>{xn.clear(),en=0,document.hidden||Ot()});let Yh=new ResizeObserver(()=>{Nn||(Ue(),u&&!c&&(it(),Fs()))});Yh.observe(e);function zp(){if(!c){c=!0,u=!1,cancelAnimationFrame(Rt),Rt=0,Yh.disconnect(),kh.forEach(_=>_()),Vh(),m&&m.dispose(),E&&E.traverse(_=>{_.geometry&&_.geometry.dispose()});for(let _ of J)_.dispose();for(let _ of ue)_.dispose&&_.dispose();if(de&&de.dispose(),Qt.tPlanar.value=null,A&&A.dispose(),T){T.dispose();try{T.forceContextLoss()}catch{}}h.width=h.height=1;for(let _ of[h,d,f,x,S])_.remove();g.dispose(),re=Ee=we=lt=[]}}let Kh=()=>{for(;fe;)an(9);for(let _ of Y.values())_.t!==_.target&&(_.t=_.target,Me(_));W.day=i.day,W.lamp=i.lamps?1:0,W.exp=Ce(),w.eye=i.eye,w.zoom=w.zoomT,s.sensors&&s.sensors.on||(w.yaw=w.yawT,w.pitch=w.pitchT)},$h={load:Le,dispose:zp,resize:Ue,wake:Ot,nudge:ii,setDoll:ve,setMeasure:Up,setProfile:ae,capture:Op,enter:V,goNode:Q,goPoint:K,lock:Lp,exits:Z,nav:I,get ready(){return u},pose:()=>({x:w.x,y:w.y,yaw:w.yaw,pitch:w.pitch}),turnTo(_){P(_),Ot()},get profile(){return k},focus:()=>h.focus({preventScroll:!0}),canvas:h,pause(_){Nn!==_&&(Nn=_,xn.clear(),_?(cancelAnimationFrame(Rt),Rt=0):(Ue(),Ot()))},clearMeasures(){nn.items=[],nn.a=nn.b=null,Fs()},get measuring(){return N.measure},get marks(){return nn.items.length+(nn.a?1:0)},doorState:()=>[...Y.values()].filter(_=>_.seg).map(_=>({id:_.id,open:_.target===1})),test:{keys:xn,settle:Kh,render(){Kh(),it(),Fs()},tapAt:hi,castAt:pn,switches:g,toggleDoor:X,doors:Y,nodes:Ge,graph:n,P:w,leaf:Nt,mode:N,nav:I,state:()=>({x:w.x,y:w.y,eye:w.eye,yaw:w.yaw,pitch:w.pitch,room:(I.roomAt(w.x,w.y)||{}).id,node:(_s()||{}).id,moving:!!(fe||Re),running:!!Rt,frames:ms,profile:k,fov:C&&C.fov,buffer:[h.width,h.height],scale:j.cur,doll:m&&{...m.c},tiny:ee.length,info:T&&{tex:T.info.memory.textures,geo:T.info.memory.geometries,calls:T.info.render.calls}}),adaptive(_){j.adaptive=_,_||(j.move=1)},step:Pi,log:_t,jump:ke,lose(){T.forceContextLoss()}}};return $h}var Jr=Math.PI/180,Oh=s=>Math.atan2(Math.sin(s),Math.cos(s)),xy=()=>{let s=globalThis.screen&&screen.orientation;return((s&&typeof s.angle=="number"?s.angle:typeof window.orientation=="number"?window.orientation:0)%360+360)%360};function _y(s,e,t,n=0){let i=s*Jr,r=e*Jr,a=t*Jr,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),h=Math.cos(a),d=Math.sin(a),f=-(o*d+l*u*h),x=-(l*d-o*u*h),S=-(c*h),p=Math.asin(Math.max(-1,Math.min(1,S))),g=Math.min(1,Math.max(0,(Math.abs(p)/Jr-65)/20)),R=g*g*(3-2*g),T=f,E=x;if(R>0){let C=Math.sin(n*Jr),M=Math.cos(n*Jr),m=C*(o*h-l*u*d)-M*l*c,A=C*(l*h+o*u*d)+M*o*c,z=Math.hypot(f,x);T=f*(1-R)+(f*z-S*m)*R,E=x*(1-R)+(x*z-S*A)*R}return{yaw:Math.atan2(T,E),pitch:p}}var Ip=()=>"DeviceOrientationEvent"in window&&(navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches),Sc=class{constructor({pose:e,wake:t,onChange:n}){Object.assign(this,{pose:e,wake:t,onChange:n}),this.on=!1,this.anchor=!0,this.yawOff=0,this.pitchOff=0,this.raw=null,this.seen=0,this.lock=null,this.h=i=>this.event(i),Cp().addEventListener("visibilitychange",()=>{this.on&&(document.hidden?this.mute():this.listen())}),Cp().addEventListener("pointerup",()=>{this.on&&!this.lock&&this.awake()})}async start(){if(this.on)return"ok";if(!("DeviceOrientationEvent"in window))return"none";let e=window.DeviceOrientationEvent.requestPermission;if(typeof e=="function"){let n;try{n=await e.call(window.DeviceOrientationEvent)}catch{n="denied"}if(n==="prompt")return"prompt";if(n!=="granted")return"denied"}this.on=!0,this.seen=0,this.raw=null,this.listen(),this.onChange("start");let t=await new Promise(n=>{let i=performance.now(),r=()=>{this.on?this.seen?n(!0):performance.now()-i>1800?n(!1):setTimeout(r,60):n(!1)};r()});return this.on?t?(this.awake(),"ok"):(this.stop(),"none"):"off"}listen(){this.anchor=!0,this.kind=null,addEventListener("deviceorientation",this.h),addEventListener("deviceorientationabsolute",this.h),this.seen&&this.awake()}mute(){removeEventListener("deviceorientation",this.h),removeEventListener("deviceorientationabsolute",this.h),this.lock&&(this.lock.release().catch(()=>{}),this.lock=null)}stop(){this.on&&(this.on=!1,this.mute(),this.onChange("stop"))}async awake(){try{navigator.wakeLock&&!this.lock&&!document.hidden&&(this.lock=await navigator.wakeLock.request("screen"),this.lock.addEventListener("release",()=>{this.lock=null}),this.on||this.lock.release())}catch{this.lock=null}}event(e){if(e.alpha===null||e.alpha===void 0||e.beta===null||e.gamma===null)return;let t=e.type==="deviceorientation"?"rel":"abs";if(t==="abs"&&this.kind==="rel")return;t!==this.kind&&(this.kind=t,this.anchor=!0);let n=_y(e.alpha,e.beta,e.gamma,xy());if(this.raw=n,this.seen++,this.anchor){let i=this.pose();this.yawOff=Oh(i.yaw-n.yaw),this.pitchOff=i.pitch-n.pitch,this.anchor=!1}this.wake()}drag(e){this.yawOff=Oh(this.yawOff+e)}target(e){return!this.on||this.anchor||!this.raw?null:(this.pitchOff*=Math.exp(-e*2.6),Math.abs(this.pitchOff)<8e-4&&(this.pitchOff=0),{yaw:Oh(this.raw.yaw+this.yawOff),pitch:Math.max(-1.45,Math.min(1.45,this.raw.pitch+this.pitchOff)),settling:this.pitchOff!==0})}},Cp=()=>document;var vy={share:"M12 15V3.5M7.5 7.5L12 3l4.5 4.5M5 12v8h14v-8",more:"M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0",down:"M6 9.5l6 6 6-6",close:"M6 6l12 12M18 6L6 18",phone:"M8.5 3.5h7a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM3.5 8.5c-1.2 2.3-1.2 4.7 0 7M20.5 8.5c1.2 2.3 1.2 4.7 0 7M11 18h2",plus:"M12 5v14M5 12h14",minus:"M5 12h14",fit:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",ruler:"M3.5 16.5l13-13 4 4-13 13zM7 13l2 2M10 10l2 2M13 7l2 2"},bc=s=>et("svg",{viewBox:"0 0 24 24",class:"i","aria-hidden":"true",focusable:"false"},[et("path",{d:vy[s]})]),wn={get(s,e){try{return JSON.parse(localStorage.getItem(s))??e}catch{return e}},set(s,e){try{e===null?localStorage.removeItem(s):localStorage.setItem(s,JSON.stringify(e))}catch{}}},wc=navigator.userAgent,nr=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches,ro=/iPhone|iPod|iPad/.test(wc)||/Macintosh/.test(wc)&&navigator.maxTouchPoints>1,Bh=ro&&!/iPhone|iPod/.test(wc),zh=nr&&Math.min(screen.width,screen.height)<700;function yy(){let s=navigator.hardwareConcurrency||4,e=navigator.deviceMemory||0;return zh?"lite":Bh?Math.max(screen.width,screen.height)>=1180&&s>=8?"media":"lite":nr&&!(/Windows|CrOS/.test(wc)&&matchMedia("(any-pointer: fine)").matches)?e>=8?"media":"lite":e&&e<4?"lite":"alta"}async function mw({root:s,key:e,cfg:t,at:n,remembered:i,forget:r}){let a=document,o=await Rc(e,n(t.index.file),"indice",t.index.size),l=JSON.parse(new TextDecoder().decode(await Cc(o))),{plan:c,scene:u,graph:h,sets:d}=l,f={day:1,exp:0,fov:68,eye:1.5,auto:!0,lamps:!0,quality:"auto",dims:!zh,furn:!0,...u.defaults||{},...wn.get("visor3d",{})};delete f.qual;let x=()=>wn.set("visor3d",{day:f.day,fov:f.fov,eye:f.eye,lamps:f.lamps,quality:f.quality,dims:f.dims,furn:f.furn}),S=P=>u.rooms.find(V=>V.id===P)||c.rooms.find(V=>V.id===P),p=(P,V,te,ve,Ve)=>he("button",{type:"button",class:P,"aria-label":Ve?void 0:V,title:Ve?void 0:V,onclick:ve},[te&&bc(te),Ve&&he("span",{text:Ve})]),g=he("section",{class:"stage planv","aria-label":"Plano"}),R=he("div",{class:"vh"}),T=he("div",{class:"curtain"}),E=he("section",{class:"stage walkv","aria-label":"Recorrido en 3D"},[R,T]),C=he("b"),M=he("span"),m=he("button",{type:"button",class:"where","aria-haspopup":"dialog",onclick:()=>ge(ye.rooms,m)},[he("span",{class:"wt"},[C,M]),bc("down")]),A=p("ic","Compartir","share",()=>{ye.share.reset(),ge(ye.share,A)}),z=p("ic","Ajustes","more",()=>{B(),ge(ye.more,z)}),I=he("header",{class:"top"},[m,he("div",{class:"tr"},[A,z])]),k=he("p",{class:"hint",role:"status","aria-live":"polite",hidden:!0}),w=he("p",{class:"sr","aria-live":"polite"}),N=(P,V)=>{let te=he("button",{type:"button",class:"chip","aria-pressed":String(!!f[V]),onclick:()=>{f[V]=!f[V],te.setAttribute("aria-pressed",String(f[V])),Be.toggle(V,f[V]),x()}},[he("i"),he("span",{text:P})]);return te},W=he("div",{class:"scale","aria-hidden":"true"},[he("i"),he("span")]),Y=he("div",{class:"card",hidden:!0,role:"group","aria-label":"Habitación elegida"}),se=he("div",{class:"pb"},[N("Medidas","dims"),N("Muebles","furn"),W]),J=he("p",{class:"note",text:c.note}),ue=Bh?"iPad":"móvil",ee="Mirar moviendo el "+ue,re=he("button",{type:"button",class:"sens","aria-pressed":"false",hidden:!0,onclick:()=>Ie()},[bc("phone"),he("span",{text:ee})]),Ee=p("sens","","close",()=>{y.setMeasure(!1),an()},"Dejar de medir");Ee.hidden=!0;let we=he("div",{class:"ctx"},[J,se,Y,re,Ee]),lt=(P,V,te)=>he("button",{type:"button",role:"tab",class:"tab",id:"t-"+P,"aria-selected":"false","data-m":P,onclick:()=>Pn(P)},[he("i"),he("span",{text:V}),te&&he("span",{class:"lg",text:te})]),oe=[lt("plan","Plano"),lt("walk","Recorrer"," en 3D"),lt("doll","Maqueta")],Pe=he("div",{class:"modes",role:"tablist","aria-label":"Modo de ver la casa"},oe);Pe.addEventListener("keydown",P=>{let V=P.key==="ArrowRight"?1:P.key==="ArrowLeft"?-1:0;if(!V)return;P.preventDefault();let te=(oe.indexOf(a.activeElement)+V+3)%3;oe[te].focus(),Pn(oe[te].dataset.m)});let Fe=he("footer",{class:"dock"},[we,Pe]),qe=he("div",{class:"mini",hidden:!0}),fe=he("div",{class:"zoom"},[p("ic","Acercar","plus",()=>Be.zoom(1.4)),p("ic","Alejar","minus",()=>Be.zoom(1/1.4)),p("ic","Ver todo el plano","fit",()=>Be.home(300))]);s.append(g,E,I,fe,qe,k,w,Fe);let Re=0,tt=(P,V=2400)=>{clearTimeout(Re),k.textContent=P||"",k.hidden=!P,P&&V&&(Re=setTimeout(()=>{k.hidden=!0},V))},Ge=()=>innerWidth>innerHeight&&innerHeight<500,_t=()=>{if(Ge())return 10;let P=Fe.getBoundingClientRect(),V=s.getBoundingClientRect();return Math.max(0,V.bottom-P.top)},vt=null,ct=null,F=he("div",{class:"scrim",hidden:!0,onclick:()=>ge(null)});s.append(F);let le=(P,V)=>{let te=he("section",{class:"sheet",id:"s-"+P,role:"dialog","aria-labelledby":"h-"+P,tabindex:"-1",hidden:!0},[he("div",{class:"sh"},[he("h2",{id:"h-"+P,text:V}),p("ic","Cerrar","close",()=>ge(null))]),he("div",{class:"sb"})]);return s.append(te),te};function ge(P,V){vt&&(vt.hidden=!0),vt===P&&(P=null);let te=vt;vt=P,F.hidden=!P,P?(ct=V||ct,P.hidden=!1,P.focus({preventScroll:!0})):te&&(ct&&ct.isConnected&&ct.offsetParent&&ct.focus({preventScroll:!0}),ct=null)}s.addEventListener("gesturestart",P=>P.preventDefault()),s.addEventListener("keydown",P=>{if(vt&&P.key==="Tab"){let V=[...vt.querySelectorAll("button,input,select,a[href]")].filter(ve=>ve.offsetParent);if(!V.length)return;let te=V.indexOf(a.activeElement);(P.shiftKey?te<=0:te===V.length-1)&&(P.preventDefault(),V[P.shiftKey?V.length-1:0].focus())}});let ye={rooms:le("rooms","Habitaciones"),more:le("more","Ajustes"),share:le("share","Compartir"),sens:le("sens",ee),help:le("help","Cómo se usa")},Le=P=>he("button",{type:"button",class:"row",onclick:()=>{ge(null),$==="plan"?(Be.select(P.id),Be.center(P.id)):b(P.id)}},[he("span",{text:P.name}),he("span",{class:"m2",text:un(P.area)+" m²"})]);ye.rooms.lastChild.append(he("div",{class:"rows"},c.rooms.filter(P=>!P.closet).sort((P,V)=>V.area-P.area).map(Le)),he("div",{class:"rows sm"},c.rooms.filter(P=>P.closet).map(Le)),he("p",{class:"total"},[he("span",{text:"Superficie útil total"}),he("b",{text:un(c.total)+" m²"})]),he("p",{class:"fine",text:c.note}));{let P=he("input",{type:"checkbox"}),V=he("p",{class:"fine",role:"status"}),te=typeof navigator.share=="function",ve=()=>{let Pt=new URL(n("./"));return P.checked&&(Pt.hash=O()),Pt.href},Ve=he("input",{type:"text",readonly:!0,class:"link","aria-label":"Enlace",hidden:!0}),He=async()=>{try{await navigator.clipboard.writeText(ve()),V.textContent="Enlace copiado. Manda la contraseña aparte."}catch{Ve.hidden=!1,Ve.value=ve(),Ve.focus(),Ve.select();let Dt=!1;try{Dt=a.execCommand("copy")}catch{}V.textContent=Dt?"Enlace copiado. Manda la contraseña aparte.":"Copia el enlace del recuadro. Manda la contraseña aparte."}},ht=async()=>{V.textContent="";try{await navigator.share({title:"Vivienda en 3D",url:ve()}),V.textContent="Recuerda mandar la contraseña aparte."}catch(Pt){Pt&&Pt.name!=="AbortError"&&He()}};ye.share.lastChild.append(he("p",{text:"Quien abra el enlace necesitará la contraseña. No va incluida: mándala aparte, por ejemplo en una llamada."}),he("label",{class:"check"},[P,he("span",{text:"Abrir justo en lo que estoy viendo"})]),he("div",{class:"acts"},[te&&he("button",{type:"button",class:"pri",onclick:ht,text:"Compartir enlace"}),he("button",{type:"button",class:te?"sec":"pri",onclick:He,text:"Copiar enlace"})]),Ve,V),ye.share.reset=()=>{V.textContent="",Ve.hidden=!0}}let je=(P,V,te,ve,Ve,He)=>{let ht=he("output",{text:He(f[V])}),Pt=he("input",{type:"range",min:te,max:ve,step:Ve});return Pt.value=f[V],Pt.addEventListener("input",()=>{f[V]=+Pt.value,ht.textContent=He(f[V]),x(),y&&y.wake()}),he("label",{class:"rng"},[he("span",{text:P}),ht,Pt])},Mt=(P,V,te)=>{let ve=he("input",{type:"checkbox",role:"switch"});return ve.checked=V,ve.addEventListener("change",()=>te(ve.checked)),he("label",{class:"sw"},[he("span",{text:P}),ve,he("i")])},At=()=>a.fullscreenElement||a.webkitFullscreenElement,xt=a.documentElement.requestFullscreen||a.documentElement.webkitRequestFullscreen;function B(){let P=ye.more.lastChild,V=$!=="plan",te=$==="walk",ve=he("select",{},[["auto","Automática"],["lite","Ligera, para móviles"],["media","Equilibrada"],["alta","Alta, con reflejos en el suelo"]].map(([Ve,He])=>he("option",{value:Ve,text:He})));ve.value=f.quality,ve.addEventListener("change",()=>xs(ve.value)),P.replaceChildren(...[V&&Mt("Lámparas encendidas",f.lamps,Ve=>{f.lamps=Ve,x(),y&&y.wake()}),V&&je("Luz de día","day",0,1.5,.01,Ve=>Ve<.005?"de noche":Math.round(Ve*100)+" %"),te&&je("Altura de los ojos","eye",1,1.9,.01,Ve=>un(Ve)+" m"),te&&je("Campo de visión","fov",45,90,1,Ve=>Math.round(Ve)+"°"),V&&he("div",{class:"acts"},[he("button",{type:"button",class:"sec",onclick:()=>{ge(null),y&&y.ready&&y.setMeasure(!0),an()}},[bc("ruler"),he("span",{text:"Medir"})]),he("button",{type:"button",class:"sec",onclick:It,text:"Guardar imagen"})]),he("label",{class:"sel"},[he("span",{text:"Calidad del 3D"}),ve]),he("div",{class:"rows"},[he("button",{type:"button",class:"row",onclick:()=>Me(),text:"Cómo se usa"}),xt&&!(ro&&!Bh)&&he("button",{type:"button",class:"row",onclick:Wt,text:At()?"Salir de pantalla completa":"Pantalla completa"}),te&&!nr&&he("button",{type:"button",class:"row",onclick:()=>{ge(null),y&&y.lock()},text:"Mirar con el ratón sin pulsar"}),he("button",{type:"button",class:"row",onclick:async()=>{await r(),gs()},text:i?"Olvidar la contraseña en este dispositivo":"Cerrar y volver a pedir la contraseña"})]),he("p",{class:"fine",text:c.note})].filter(Boolean))}function Wt(){ge(null);try{let P=At()?(a.exitFullscreen||a.webkitExitFullscreen).call(a):xt.call(a.documentElement);P&&P.catch&&P.catch(()=>tt("Este navegador no deja usar la pantalla completa."))}catch{tt("Este navegador no deja usar la pantalla completa.")}}function It(){ge(null),!(!y||!y.ready)&&y.capture().toBlob(P=>{let V=URL.createObjectURL(P);he("a",{href:V,download:"vivienda.png"}).click(),setTimeout(()=>URL.revokeObjectURL(V),2e4),tt("Imagen lista.")},"image/png")}let Nt=nr?[["Mirar","Arrastra con un dedo"],[`Mover el ${ue}`,`Toca «${ee}» y gira sobre ti`],["Avanzar","Toca una flecha o cualquier punto del suelo"],["Acercar la vista","Pellizca con dos dedos"],["Luces","Acércate a un interruptor y míralo: aparece el botón"],["Puertas","Toca una para abrirla o cerrarla"],["Maqueta","Gírala con un dedo y toca una habitación para entrar"]]:[["Mirar","Arrastra con el ratón"],["Avanzar","Haz clic en una flecha o en el suelo"],["Andar","Teclas W A S D, flechas del teclado o la rueda"],["Luces","Acércate a un interruptor y míralo: aparece el botón"],["Puertas","Haz clic en una para abrirla o cerrarla"],["Maqueta","Gírala arrastrando y haz clic en una habitación para entrar"],["Atajos","1, 2 y 3 cambian de modo, L enciende las lámparas y M mide"]];ye.help.lastChild.append(he("dl",{class:"help"},Nt.flatMap(([P,V])=>[he("dt",{text:P}),he("dd",{text:V})])),he("div",{class:"acts"},[he("button",{type:"button",class:"pri",onclick:()=>ge(null),text:"Entendido"})]));function Me(){wn.set("visor3dAyuda",1),ge(ye.help)}let Be=Jh({host:g,plan:c,area:()=>{let P=innerWidth,V=innerHeight;if(Ge())return{top:10,bottom:10,left:Math.min(290,P*.36),right:74};let te=I.getBoundingClientRect(),ve=Fe.getBoundingClientRect();return{top:te.bottom+4,bottom:Math.max(0,V-ve.top)+6,left:P>900?76:10,right:P>900?76:10}},onSelect:P=>nt(P),onView:P=>{let V=[.5,1,2,5].find(te=>te*P>=38)||5;W.firstChild.style.width=(V*P).toFixed(1)+"px",W.lastChild.textContent=un(V,V<1?1:0)+" m"}});Be.toggle("dims",f.dims),Be.toggle("furn",f.furn);function nt(P){if(Y.hidden=!P,se.hidden=J.hidden=!!P,!P)return;let V=S(P),te=c.rooms.find(ve=>ve.id===P);Y.replaceChildren(he("div",{class:"ct"},[he("b",{text:te.name}),he("span",{text:`${un(te.area)} m², techo a ${un(te.h||V.h)} m`})]),he("button",{type:"button",class:"pri",onclick:()=>b(P),text:"Entrar"}),p("ic","Quitar la selección","close",()=>Be.select(null))),w.textContent=`${te.name}, ${un(te.area)} metros cuadrados`}let y=null,v=null,X=null,de=null,$="plan",j=null,Te=null,ne=null,ae=0,be=0,Ue=null,U="visor3dUso",ie=new Sc({pose:()=>y?y.pose():{yaw:0,pitch:0},wake:()=>y&&y.nudge(),onChange:()=>an()}),me=()=>wn.get(U,{}).drop?"lite":f.quality!=="auto"?f.quality:yy(),_e=()=>me()==="lite"?"lite":"full",Se=()=>{let P=me();return P==="lite"?(wn.get(U,{}).drop||0)>1?"eco":zh?"movil":"tableta":P==="media"&&nr?"tableta":P},De=P=>{let V=wn.get(U,{}).drop||0;return Math.min(P,V?V+1:me()==="lite"?2:1)},Je=P=>{let V=wn.get(U,{});wn.set(U,{...V,st:P,t:Date.now()})},pe=()=>{let P=wn.get(U,{});P.st&&(delete P.st,wn.set(U,P))},ut=!1;{let P=wn.get(U,{});if(P.st&&Date.now()-P.t<15*6e4){let V=De(3);wn.set(U,{drop:V,t:Date.now()}),ut=!0,V>=3&&(ne="crash")}else P.drop&&Date.now()-P.t>7*864e5&&wn.set(U,null)}addEventListener("pagehide",pe),a.addEventListener("visibilitychange",()=>{a.hidden?pe():y&&y.ready&&$!=="plan"&&Je("run")});let Ye=he("i"),Ce=he("p",{class:"ld",role:"status"}),it=he("div",{class:"acts"}),Rt=et("path",{d:"M132 128A128 128 0 0 0 4 0",pathLength:"100",class:"a1"}),en=et("path",{d:"M4 128H132",class:"lf"}),ui=he("div",{class:"br",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-label":"Carga del 3D"},[Ye]);T.append(he("div",{class:"cb"},[et("svg",{viewBox:"0 0 132 132",class:"dr","aria-hidden":"true"},[et("path",{d:"M132 128A128 128 0 0 0 4 0",class:"a0"}),Rt,et("path",{d:"M-40 128H4M132 128H176",class:"wl"}),en]),ui,Ce,it]));let Mi=0,ms=0,Nn="";function Ot(){let P=gt(Mi*.72+ms*.28,0,1);Ye.style.transform=`scaleX(${P})`,Rt.style.strokeDashoffset=100-P*100,en.style.transform=`rotate(${-90*P}deg)`,ui.setAttribute("aria-valuenow",Math.round(P*100)),oe[1].firstChild.style.transform=oe[2].firstChild.style.transform=`scaleX(${P})`,Ce.textContent=Mi<1?Nn:"Preparando el 3D"}let ii=P=>un(P/1e6,1),Ii=(P="Ver el plano")=>he("button",{type:"button",class:"sec",onclick:()=>Pn("plan"),text:P});function xn(P,V,te){Ce.textContent=P,s.classList.add("stuck"),s.classList.remove("busy"),it.replaceChildren(...[te&&he("button",{type:"button",class:"pri",onclick:te,text:V}),Ii()].filter(Boolean))}let Tn=()=>Pi().then(()=>{Ds(),an()}).catch(()=>{});function Pi(){if(y&&y.ready)return Promise.resolve(y);if(X)return X;if(ne)return Promise.reject(new Error(ne));s.classList.remove("stuck"),s.classList.add("busy"),it.replaceChildren(Ii("Ver el plano mientras tanto")),Mi=ms=0,Je("load");let P=v=new oo({key:e,at:n,set:d[_e()],onProgress:(te,ve)=>{P===v&&(Mi=gt(te/ve,0,1),Nn=`Descargando: ${ii(gt(te,0,ve))} de ${ii(ve)} MB`,Ot())}});Nn=`Descargando: 0,0 de ${ii(v.total)} MB`,Ot();let V=y=Rp({host:R,sc:u,graph:h,set:f,profile:Se(),canDrop:f.quality==="auto",sensors:ie,start:Ue,inset:_t,insetLeft:()=>Ge()?Fe.getBoundingClientRect().right:0,on:{lamps:()=>{f.lamps=!f.lamps,x()},progress:te=>{ms=te,Ot()},hint:tt,enter:te=>b(te,!0),room:te=>{if(Te=te,$==="walk"){Ki(),j&&j.room(te);let ve=S(te);ve&&(w.textContent="Estás en: "+ve.name)}},moved:te=>{j&&j.pose(te,Math.min(1,Math.atan(Math.tan(f.fov*Ln/2)*Math.min(1.6,R.clientWidth/R.clientHeight))))},still:()=>{y&&y.ready&&(Ue=y.pose()),$==="walk"&&K()},lost:()=>Ls()}});return X=V.load(P).then(te=>{if(V!==y)return null;if(X=null,v=null,s.classList.remove("busy"),s.classList.add("ready3d"),$==="plan"?pe():Je("run"),de){let ve=de;de=null,ve()}else $==="plan"&&(te.pause(!0),tt(ut?"La última vez el 3D se quedó sin memoria, así que he abierto una versión más ligera.":"El recorrido en 3D ya está listo.",ut?5e3:2600),ut=!1);return an(),te}).catch(te=>{if(V!==y||te&&te.closed)return null;X=null,pe(),P.stop(),y.ready!==void 0&&y.dispose(),y=null,v=null;let ve=()=>Tn();if(te&&te.gone){if(ir())return null;xn("Falta una parte de la descarga. Puede que la página se esté actualizando.","Reintentar",ve)}else te&&te.damaged?xn("Un archivo ha llegado dañado. Recarga la página; si sigue igual, avisa a quien te pasó el enlace.","Recargar la página",gs):te&&te.net?xn("Se ha cortado la descarga. Comprueba la conexión.","Reintentar",ve):te&&te.webgl?(ne="webgl",xn("Este navegador no puede mostrar el 3D. Prueba con Safari o Chrome actualizados. El plano sí funciona.")):(console.warn(te),xn("No se ha podido abrir el 3D.","Reintentar en versión ligera",()=>{wn.set(U,{drop:De(2),t:Date.now()}),Tn()}));throw $==="plan"&&tt("El 3D no se ha podido cargar. Toca «Recorrer» para reintentarlo.",5e3),te}),X.catch(()=>{}),X}function ir(){let P="visor3dAct";try{let V=+sessionStorage.getItem(P)||0;if(Date.now()-V<10*6e4)return!1;sessionStorage.setItem(P,Date.now())}catch{return!1}return tt("La página se ha actualizado. La vuelvo a cargar.",0),fetch(n("./"),{cache:"reload"}).catch(()=>{}).then(()=>setTimeout(gs,1400)),!0}let gs=()=>{if(pe(),y){let P=y;y=null,P.dispose()}setTimeout(()=>location.reload(),60)};function si(P){if(y){y.ready&&(Ue=y.pose());let te=y;y=null,te.dispose()}v&&(v.stop(),v=null),X=null,ne=null,s.classList.remove("ready3d"),P&&tt(P,3500);let V=Tn();return an(),V}function Ls(){Date.now()-be>3e5&&(ae=0),be=Date.now(),a.hidden||ae++;let P=()=>{if(a.hidden){a.addEventListener("visibilitychange",P,{once:!0});return}if(ae>1&&wn.set(U,{drop:De(2),t:Date.now()}),ae>3){y&&(y.dispose(),y=null),X=null,xn("El navegador se ha quedado sin memoria. Cierra otras pestañas e inténtalo de nuevo.","Reintentar",()=>{ae=1,Tn()}),an();return}si(ae>1?"He recuperado la vista en una versión más ligera.":"He recuperado la vista donde estabas.")};P()}function xs(P){let V=_e();f.quality=P,x();let te=wn.get(U,{});if(delete te.drop,wn.set(U,te),ae=0,!y){ne==="crash"&&(ne=null);return}V!==_e()||!y.ready?si("Cambiando la calidad…"):y.setProfile(Se())}function Ki(){let P=$==="walk"&&Te&&(c.rooms.find(V=>V.id===Te)||S(Te));C.textContent=P?P.name:"Toda la casa",M.textContent=P?P.area?un(P.area)+" m²":"":un(c.total)+" m² útiles"}function an(){let P=!!(y&&y.ready),V=P&&y.measuring,te=$==="plan";s.dataset.mode=$;for(let ve of oe){let Ve=ve.dataset.m===$;ve.setAttribute("aria-selected",String(Ve)),ve.tabIndex=Ve?0:-1}g.inert=!te,E.inert=te,T.hidden=te||P,R.inert=!P,J.hidden=se.hidden=!te||!!Be.chosen,Y.hidden=!te||!Be.chosen,re.hidden=!($==="walk"&&P&&nr&&Ip()&&!V),re.setAttribute("aria-pressed",String(ie.on)),re.lastChild.textContent=ie.on?"Mirar con el dedo":ee,Ee.hidden=!V,fe.hidden=!te,qe.hidden=$!=="walk"||!P,Ki(),P&&(Be.pose(y.pose()),y.wake())}function Ds(){if(!(!y||!y.ready)){if($==="plan"){ie.stop(),y.setMeasure(!1),y.pause(!0),pe();return}y.pause(!1),Je("run"),$==="doll"&&ie.stop(),y.setDoll($==="doll"),$==="doll"&&!_s&&(_s=!0,tt(nr?"Gira la maqueta con un dedo. Toca una habitación para entrar.":"Arrastra para girar. Haz clic en una habitación para entrar.",4200)),$==="walk"&&(j||(j=jh(qe,c,(P,V)=>y&&y.ready&&y.goPoint(P,V)),j.room(Te),j.pose(y.pose(),.6)),wn.get("visor3dAyuda",0)||Me())}}let _s=!1;function Pn(P){if(P===$&&(P==="plan"||y&&y.ready)){P==="plan"&&Be.home(300);return}$=P,de=null,ge(null),tt(""),P!=="plan"&&!(y&&y.ready)&&(ne==="crash"?xn("El 3D ha fallado varias veces en este aparato. Puedes probar otra vez con la versión más ligera.","Probar el 3D",()=>{ne=null,wn.set(U,{drop:2,t:Date.now()}),Tn()}):!ne&&!s.classList.contains("stuck")&&Tn()),Ds(),an(),K()}function b(P,V){let te=()=>{let ve=$==="doll"||!!V;$="walk",y.pause(!1),y.enter(P,ve),Ds(),an(),K()};if(ge(null),y&&y.ready){te();return}$!=="walk"&&($="plan",Pn("walk")),ne||(de=te),an()}let O=()=>{if($==="plan")return"#v=p";if($==="doll")return"#v=m";let P=y&&y.ready?y.pose():Ue;if(!P)return"#v=r";let V=te=>Math.round(te);return`#v=r.${V(P.x*100)}.${V(P.y*100)}.${V((P.yaw/Ln%360+360)%360)}.${V(P.pitch/Ln)}`},Q=0,K=()=>{clearTimeout(Q),Q=setTimeout(()=>{try{history.replaceState(null,"",O())}catch{}},350)},Z=()=>{let P=/[#&]v=([prm])(?:\.(-?\d+)\.(-?\d+)\.(-?\d+)\.(-?\d+))?/.exec(location.hash);return P?{m:{p:"plan",r:"walk",m:"doll"}[P[1]],at:P[2]!==void 0?{x:P[2]/100,y:P[3]/100,yaw:P[4]*Ln,pitch:gt(P[5]*Ln,-1.4,1.4)}:null}:null};addEventListener("hashchange",()=>{let P=Z();P&&(P.at&&(Ue=P.at,y&&y.ready&&y.turnTo(P.at)),P.m!==$&&Pn(P.m))});async function Ie(){if(ie.on){ie.stop();return}let P=ie.start();re.classList.add("wait");let V=await P;if(re.classList.remove("wait"),an(),V==="ok"){tt(`Gira sobre ti y mueve el ${ue} para mirar. También puedes arrastrar.`,4200);return}if(V==="off")return;if(V==="prompt"){tt("Toca otra vez el botón y elige «Permitir».",5e3);return}let te=He=>he("li",{text:He}),ve=V==="denied",Ve=ve?ro?["Cierra Safari del todo: desliza hacia arriba y quítalo de las apps abiertas.","Vuelve a abrir el enlace.","Toca el botón y elige «Permitir»."]:["Toca el icono que hay a la izquierda de la dirección.","En «Permisos», activa «Sensores de movimiento».","Vuelve a cargar la página."]:[ro?"Abre el enlace en Safari, no dentro de otra aplicación.":"Abre el enlace en Chrome, no dentro de otra aplicación.",ro?"Si sigue igual, cierra Safari del todo y ábrelo de nuevo.":"En los ajustes de Chrome, dentro de «Configuración de sitios», activa «Sensores de movimiento»."];ye.sens.lastChild.replaceChildren(he("p",{text:ve?"El navegador no ha dado permiso para usar los sensores de movimiento. Para activarlo:":"Este aparato no está enviando datos de movimiento. Prueba esto:"}),he("ol",{},Ve.map(te)),he("p",{text:"Mientras tanto puedes mirar arrastrando con el dedo."}),he("div",{class:"acts"},[he("button",{type:"button",class:"pri",onclick:()=>ge(null),text:"Entendido"})])),ge(ye.sens,re)}addEventListener("keydown",P=>{if(P.metaKey||P.ctrlKey||P.altKey||P.repeat)return;if(P.key==="Escape"){vt?ge(null):y&&y.ready&&y.measuring?y.marks?(y.clearMeasures(),tt("Medidas borradas.",1500)):(y.setMeasure(!1),an()):Be.chosen&&Be.select(null);return}if(vt||P.target.matches&&P.target.matches("input,select"))return;let V=P.key.toLowerCase();V==="1"?Pn("plan"):V==="2"?Pn("walk"):V==="3"?Pn("doll"):$==="plan"?V==="+"?Be.zoom(1.4):V==="-"?Be.zoom(1/1.4):V==="0"&&Be.home(300):V==="l"?(f.lamps=!f.lamps,x(),y&&y.wake(),tt(f.lamps?"Lámparas encendidas":"Lámparas apagadas",1400)):V==="m"&&y&&y.ready&&(y.setMeasure(!y.measuring),an())}),globalThis.__casaDebug&&(globalThis.__casa={get view(){return y},plan:Be,sensors:ie,S:f,go:Pn,enter:b,get mode(){return $},ensure:Pi,quality:me,profile:Se,setQuality:xs,core:l,sheets:ye,sheet:ge});let ke=Z();ke&&ke.at&&(Ue=ke.at),an(),requestAnimationFrame(()=>Be.resize()),ke&&ke.m!=="plan"?Pn(ke.m):!ne&&!(navigator.connection&&navigator.connection.saveData)&&setTimeout(()=>{!y&&!X&&Tn()},bi()?0:450)}export{yy as pickQuality,mw as start};
