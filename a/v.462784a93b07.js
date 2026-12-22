var Fp=globalThis.crypto.subtle,Op=new TextEncoder;var Bp=s=>Op.encode("v1|"+s);async function Xh(s,e,t){return new Uint8Array(await Fp.decrypt({name:"AES-GCM",iv:t.subarray(0,12),additionalData:Bp(e),tagLength:128},s,t.subarray(12)))}var zp=s=>new Promise(e=>setTimeout(e,s)),kp=()=>navigator.onLine===!1?new Promise(s=>{let e=()=>{removeEventListener("online",e),s()};addEventListener("online",e),setTimeout(e,15e3)}):null;async function Hp(s,e,t,n){let i=new AbortController,r=0,a=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};a();let o=0;try{let l=await fetch(s,{signal:i.signal,cache:n?"reload":"default",credentials:"same-origin"});if(!l.ok)throw Object.assign(new Error("HTTP "+l.status),{gone:l.status===404||l.status===410});let c=new Uint8Array(e),u=l.body&&l.body.getReader?l.body.getReader():null;if(u)for(;;){let{done:h,value:d}=await u.read();if(h)break;if(a(),o+d.length>e)throw u.cancel().catch(()=>{}),Object.assign(new Error("tamaño inesperado"),{damaged:!0});c.set(d,o),o+=d.length,t(d.length)}else{let h=new Uint8Array(await l.arrayBuffer());if(h.length!==e)throw Object.assign(new Error("tamaño inesperado"),{damaged:!0});c.set(h),o=e,t(e)}if(o!==e)throw new Error("descarga incompleta");return c}catch(l){throw t(-o),l}finally{clearTimeout(r)}}async function Ac(s,e,t,n,i=()=>{},r=5){for(let a=0;;a++)try{let o=await Hp(e,n,i,a>0);try{return await Xh(s,t,o)}catch{throw i(-n),Object.assign(new Error("trozo dañado"),{damaged:!0})}}catch(o){if(a+1>=r||o.gone&&a>=2||o.damaged&&a>=1){let l=new Error(o.damaged?"dañado":"red");throw l.net=!o.damaged,l.damaged=!!o.damaged,l.gone=!!o.gone,l.cause=o,l}await kp(),await zp(Math.min(6e3,400*2**a)*(.8+Math.random()*.4))}}async function Ec(s){let e=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}var ao=class{constructor({key:e,at:t,set:n,onProgress:i}){Object.assign(this,{key:e,at:t,set:n,onProgress:i}),this.total=n.chunks.reduce((a,o)=>a+o.size,0),this.done=0,this.off=[];let r=0;for(let a of n.chunks)this.off.push(r),r+=a.size-28;this.assets=new Map(n.assets.map(a=>[a.name,a])),this.left=n.chunks.map(()=>0);for(let a of n.assets)for(let o of this.span(a))this.left[o]++;this.slot=n.chunks.map(()=>{let a={};return a.p=new Promise((o,l)=>{a.ok=o,a.ko=l}),a.p.catch(()=>{}),a}),this.next=0,this.stopped=!1,this.failed=null;for(let a=0;a<4;a++)this.run()}span(e){let t=[];for(let n=0;n<this.off.length;n++){let i=this.off[n],r=i+this.set.chunks[n].size-28;e.off<r&&e.off+e.len>i&&t.push(n)}return t}async run(){for(;!this.stopped&&this.next<this.slot.length;){let e=this.next++,t=this.set.chunks[e];try{let n=await Ac(this.key,this.at(t.file),"d|"+t.id,t.size,i=>{this.done+=i,this.onProgress&&this.onProgress(this.done,this.total)});this.slot[e].ok(n),this.slot[e].u=1}catch(n){this.stopped=!0,this.failed=n;for(let i of this.slot)i.ko(n)}}}stop(){this.stopped=!0}has(e){return this.assets.has(e)}mime(e){return this.assets.get(e).mime}async get(e){let t=this.assets.get(e);if(!t)return null;let n=new Uint8Array(t.len);for(let i of this.span(t)){let r=await this.slot[i].p,a=this.off[i],o=Math.max(t.off,a),l=Math.min(t.off+t.len,a+r.length);n.set(r.subarray(o-a,l-a),o-t.off),--this.left[i]===0&&(this.slot[i].p=null)}return t.gz&&(n=await Ec(n)),n}};var In=Math.PI/180,_t=(s,e,t)=>Math.max(e,Math.min(t,s)),my=Math.PI*2,cn=(s,e=2)=>s.toFixed(e).replace(".",",").replace("-","−"),bi=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ea=s=>Math.atan2(Math.sin(s),Math.cos(s));var oo=()=>new Promise(s=>{let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),s()},e.port2.postMessage(0)}),lo=()=>new Promise(s=>{let e=!1,t=()=>{e||(e=!0,s())};requestAnimationFrame(t),setTimeout(t,60)}),co=s=>(s=s.slice().sort((e,t)=>e-t),s[s.length>>1]);async function uo(s,e){let t=new Blob([s],{type:e}),n={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{return await createImageBitmap(t,n)}catch{try{return await createImageBitmap(t)}catch{}}let i=URL.createObjectURL(t),r=new Image;try{await new Promise((a,o)=>{r.onload=a,r.onerror=()=>o(new Error("imagen ilegible")),r.src=i})}finally{URL.revokeObjectURL(i)}return r}var Vp="http://www.w3.org/2000/svg",it=(s,e={},t=[])=>{let n=document.createElementNS(Vp,s);for(let i in e)e[i]!==void 0&&n.setAttribute(i,e[i]);for(let i of t)n.append(i);return n},he=(s,e={},t=[])=>{let n=document.createElement(s);for(let i in e)i==="text"?n.textContent=e[i]:i.startsWith("on")?n.addEventListener(i.slice(2),e[i]):e[i]!==void 0&&e[i]!==!1&&n.setAttribute(i,e[i]===!0?"":e[i]);for(let i of[].concat(t))i&&n.append(i);return n};var sn=s=>+s.toFixed(3),ho=s=>`${sn(s[0])} ${sn(-s[1])}`,ai=(s,e=!0)=>"M"+s.map(ho).join("L")+(e?"Z":""),Gp=(s,e,t,n,i,r)=>it("rect",{x:sn(s),y:sn(-n),width:sn(t-s),height:sn(n-e),class:i,rx:r}),ta=(s,e,t)=>it("path",{d:ai([s,e],!1),class:t}),Wp=(s,e,t,n)=>it("circle",{cx:sn(s),cy:sn(-e),r:t,class:n}),Xp=(s,e,t,n,i)=>it("ellipse",{cx:sn(s),cy:sn(-e),rx:t,ry:n,class:i});function qp(s){let e=[];e.push(it("path",{d:s.walls.map(t=>t.map(n=>ai(n)).join("")).join(""),class:"wall","fill-rule":"evenodd"}));for(let t of s.windows){let n=(i,r)=>[i[0]+t.n[0]*r,i[1]+t.n[1]*r];e.push(it("path",{d:ai([n(t.a,-.005),n(t.b,-.005),n(t.b,t.t+.005),n(t.a,t.t+.005)]),class:"win"}),ta(n(t.a,t.t/2),n(t.b,t.t/2),"pane"))}for(let t of s.doors){let n=Math.atan2(t.shut[1]-t.h[1],t.shut[0]-t.h[0]),i=Math.atan2(t.open[1]-t.h[1],t.open[0]-t.h[0]),r=Math.sin(i-n)<0;e.push(it("path",{d:`M${ho(t.shut)}A${t.w} ${t.w} 0 0 ${r?1:0} ${ho(t.open)}`,class:"swing"}),ta(t.h,t.open,"leaf"))}return e}var Yp={r:(s,e,t,n,i,r)=>Gp(s,e,t,n,i,r),c:Wp,e:Xp,l:(s,e,t,n,i)=>ta([s,e],[t,n],i)},Kp=s=>s.furn.map(([e,...t])=>Yp[e](...t));function qh(s){let{host:e,plan:t}=s,n=it("svg",{class:"plan",role:"group","aria-label":"Plano de la vivienda"}),i=it("g",{class:"world"}),r=it("g",{class:"top"});n.append(i,r),e.append(n);let a=(U,ae)=>{let me=it("g",{class:U},ae);return i.append(me),me},o=new Map;a("floors",t.rooms.map(U=>{let ae=it("path",{d:ai(U.poly),class:"room","data-room":U.id,role:"button",tabindex:U.closet?"-1":"0","aria-label":`${U.name}, ${cn(U.area)} metros cuadrados`});return o.set(U.id,{...U,e:ae}),ae})),t.closet3&&i.append(it("path",{d:ai(t.closet3),class:"cl3"}));let l=a("furn",Kp(t));a("beams",t.beams.map(([U,ae])=>ta(U,ae,"beam"))),a("base",[...qp(t),...t.fronts.map(([U,ae])=>ta(U,ae,"front"))]);let c=it("path",{class:"sel"});i.append(c);let u=U=>[(U.a[0]+U.b[0])/2,(U.a[1]+U.b[1])/2],h=U=>Math.hypot(U.b[0]-U.a[0],U.b[1]-U.a[1]),f=t.dims.filter((U,ae)=>!t.dims.some((me,Se)=>me!==U&&Math.abs(h(me)-h(U))<.006&&Math.hypot(u(me)[0]-u(U)[0],u(me)[1]-u(U)[1])<1.2&&(Math.abs(me.off)<Math.abs(U.off)||Math.abs(me.off)===Math.abs(U.off)&&Se<ae))).map(U=>{let ae=Math.hypot(U.b[0]-U.a[0],U.b[1]-U.a[1]),me=[(U.b[0]-U.a[0])/ae,(U.b[1]-U.a[1])/ae],Se=[-me[1],me[0]],De=[U.a[0]+Se[0]*U.off,U.a[1]+Se[1]*U.off],Je=[U.b[0]+Se[0]*U.off,U.b[1]+Se[1]*U.off];return{...U,L:ae,u:me,n:Se,pa:De,pb:Je,sg:Math.sign(U.off)||1,txt:U.label||cn(ae)}}),x=a("dims",f.map(U=>{let ae=ai([U.pa,U.pb],!1);if(U.off)for(let[me,Se]of[[U.pa,U.a],[U.pb,U.b]])ae+=ai([[Se[0]+U.n[0]*.03*U.sg,Se[1]+U.n[1]*.03*U.sg],[me[0]+U.n[0]*.08*U.sg,me[1]+U.n[1]*.08*U.sg]],!1);for(let me of[U.pa,U.pb]){let Se=[(U.u[0]+U.n[0])*.055,(U.u[1]+U.n[1])*.055];ae+=ai([[me[0]-Se[0],me[1]-Se[1]],[me[0]+Se[0],me[1]+Se[1]]],!1)}return U.l=it("path",{d:ae,class:"dim"})})),b=it("g",{class:"me"},[it("path",{class:"cone"}),it("circle",{r:.13})]);b.setAttribute("visibility","hidden"),i.append(b);let p=t.rooms.map(U=>{let ae=U.poly.map(Je=>Je[0]),me=it("text",{class:"rn"}),Se=it("text",{class:"ra"});Se.textContent=cn(U.area)+" m²";let De=it("g",{class:"lab"+(U.closet?" cl":"")},[me,Se]);return r.append(De),{r:U,g:De,n:me,a:Se,wide:U.wide||(Math.max(...ae)-Math.min(...ae))*(U.closet?1:.92),at:U.label,long:U.closet&&U.short||U.name,short:U.tiny||U.short||U.name}}),m=t.closet3&&t.closet3Name?(()=>{let U=it("text",{class:"rn"}),ae=it("g",{class:"lab cl"},[U]);return U.textContent=t.closet3Name,r.append(ae),{g:ae,at:t.closet3.reduce((me,Se)=>[me[0]+Se[0]/4,me[1]+Se[1]/4],[0,0])}})():null;if(t.entry){let[U,ae]=t.entry;i.append(it("path",{d:`M${ho([U,ae-.95])}V${sn(-(ae-.44))}`,class:"entry"}),it("path",{d:ai([[U-.09,ae-.5],[U,ae-.34],[U+.09,ae-.5]]),class:"entryh"}))}let E=t.entry?it("text",{class:"et"}):null;E&&(E.textContent=t.entryName||"",r.append(E));for(let U of f)U.t=it("text",{class:"dt"}),U.t.textContent=U.txt,r.append(U.t);let R=f.slice().sort((U,ae)=>U.small-ae.small||(ae.off!==0)-(U.off!==0)||ae.L-U.L),A=1,C=1,T=40,g=0,M=0,O=40,_=!0,D=null,W=0,F=0,X=!1,j=()=>Math.max(O*8,260),ce=(U,ae)=>U.length*ae*.49;function Z(){let U=s.area(),ae=_?.5:.1,[me,Se,De,Je]=t.bounds,mt=De-me+2*ae,wt=Je-Se+2*ae,vt=Math.max(60,A-U.left-U.right),B=Math.max(60,C-U.top-U.bottom),kt=Math.min(vt/mt,B/wt,110);return{k:kt,tx:U.left+vt/2-(me+De)/2*kt,ty:U.top+B/2+(Se+Je)/2*kt}}function ue(){let[U,ae,me,Se]=t.bounds;T=_t(T,O*.7,j());let De=A/2,Je=C/2;g=_t(g,De-me*T,De-U*T),M=_t(M,Je+ae*T,Je+Se*T)}let ee=(U,ae)=>U.setAttribute("visibility",ae?"visible":"hidden"),re=(U,ae,me,Se=!0)=>{ee(U,Se),Se&&U.setAttribute("transform",`translate(${ae.toFixed(1)} ${me.toFixed(1)})`)};function we(){W=0,i.setAttribute("transform",`matrix(${T} 0 0 ${T} ${g} ${M})`);let U=De=>[g+De[0]*T,M-De[1]*T],ae=_t(9.5+T*.1,12.5,18);n.style.setProperty("--fs",ae.toFixed(1)+"px");let me=[],Se=De=>me.some(Je=>Math.abs(Je[0]-De[0])<Je[2]+De[2]&&Math.abs(Je[1]-De[1])<Je[3]+De[3]);for(let De of p){let[Je,mt]=U(De.at),wt=De.wide*T,vt=ce(De.long,De.r.closet?14:ae)<wt-(De.r.closet?8:0)?De.long:!De.r.closet&&ce(De.short,ae)<wt+4?De.short:"";De.n.textContent!==vt&&(De.n.textContent=vt);let B=De.r.closet;De.a.setAttribute("y",(ae*1.12).toFixed(1)),re(De.g,Je,mt+(B?ae*.33:-ae*.1),!!vt),De.a.setAttribute("visibility",B||!vt?"hidden":"inherit"),vt&&me.push(B?[Je,mt,ce(vt,13)/2,8]:[Je,mt+ae*.3,Math.max(ce(vt,ae),ce(De.a.textContent,ae))/2,ae*1.05])}if(m){let[De,Je]=U(m.at);re(m.g,De,Je+ae*.33,2.08*T>62)}if(E){let[De,Je]=U([t.entry[0]-.16,t.entry[1]-.72]);re(E,De,Je+4,T>24)}for(let De of R){let Je=De.L*T,mt=ce(De.txt,13),wt=_&&Je>mt+(De.small?26:12)&&!(De.small&&T<62),vt=null,[B,kt]=U(De.pa),[Rt,Nt]=U(De.pb),Te=De.off>=0?1:-1;if(wt){let Fe=Math.abs(De.u[0]),tt=Math.abs(De.u[1]);for(let S of[.5,.34,.66,.2,.8]){if(S!==.5&&Math.min(S,1-S)*Je<mt/2+4)continue;let y=[B+(Rt-B)*S+De.n[0]*Te*9,kt+(Nt-kt)*S-De.n[1]*Te*9,(mt*Fe+13*tt)/2,(mt*tt+13*Fe)/2];if(!Se(y)){vt=y;break}}wt=!!vt}if(ee(De.l,wt),ee(De.t,wt),!wt)continue;me.push(vt);let Gt=Math.atan2(Nt-kt,Rt-B)*180/Math.PI;Gt>90&&(Gt-=180),Gt<=-90&&(Gt+=180),De.t.setAttribute("transform",`translate(${vt[0].toFixed(1)} ${vt[1].toFixed(1)}) rotate(${Gt.toFixed(1)})`)}s.onView&&s.onView(T)}let Ee=()=>{W||(W=requestAnimationFrame(we))};function lt(U,ae=320){if(cancelAnimationFrame(F),bi()||!ae){({k:T,tx:g,ty:M}=U),ue(),Ee();return}let me={k:T,tx:g,ty:M},Se=performance.now(),De=(mt,wt,vt)=>(wt-vt)/mt,Je=mt=>{let wt=1-(1-_t((mt-Se)/ae,0,1))**3;T=me.k*(U.k/me.k)**wt;let vt=(B,kt,Rt)=>B-(De(me.k,B,kt)+(De(U.k,B,Rt)-De(me.k,B,kt))*wt)*T;g=vt(A/2,me.tx,U.tx),M=vt(C/2,me.ty,U.ty),Ee(),wt<1&&(F=requestAnimationFrame(Je))};F=requestAnimationFrame(Je)}function oe(U){X=!1;let ae=Z();O=ae.k,lt(ae,U)}function Re(){A=Math.max(1,e.clientWidth),C=Math.max(1,e.clientHeight),n.setAttribute("viewBox",`0 0 ${A} ${C}`);let U=Z();O=U.k,X?ue():(cancelAnimationFrame(F),{k:T,tx:g,ty:M}=U),Ee()}function ge(U,ae=A/2,me=C/2){cancelAnimationFrame(F);let Se=_t(T*U,O*.7,j());g=ae-(ae-g)*Se/T,M=me-(me-M)*Se/T,T=Se,X=!0,ue(),Ee()}function Le(U,ae){D=U&&o.has(U)?U:null;for(let[me,Se]of o)Se.e.classList.toggle("on",me===D),Se.e.setAttribute("aria-pressed",me===D);c.setAttribute("d",D?ai(o.get(D).poly):""),ae||s.onSelect(D)}let xe=new Map,We=null,ht=null,Ze=0,St=U=>{let ae=n.getBoundingClientRect();return[U.clientX-ae.left,U.clientY-ae.top]};n.addEventListener("pointerdown",U=>{cancelAnimationFrame(F),xe.set(U.pointerId,St(U)),xe.size===1?We={p:St(U),t:performance.now(),room:U.target.closest&&U.target.closest("[data-room]")}:We&&(We.moved=!0),ht=null;try{n.setPointerCapture(U.pointerId)}catch{}}),n.addEventListener("pointermove",U=>{let ae=xe.get(U.pointerId);if(!ae)return;let me=St(U);if(xe.set(U.pointerId,me),We&&!We.moved&&Math.hypot(me[0]-We.p[0],me[1]-We.p[1])>(U.pointerType==="touch"?9:4)&&(We.moved=!0),!(!We||!We.moved))if(xe.size===1)g+=me[0]-ae[0],M+=me[1]-ae[1],X=!0,ue(),Ee();else{let[Se,De]=[...xe.values()],Je=Math.hypot(Se[0]-De[0],Se[1]-De[1]),mt=[(Se[0]+De[0])/2,(Se[1]+De[1])/2];ht&&(g+=mt[0]-ht.m[0],M+=mt[1]-ht.m[1],ge(Je/ht.d,mt[0],mt[1])),ht={d:Je,m:mt}}});let bt=U=>{if(!xe.delete(U.pointerId)||(ht=null,xe.size))return;let ae=We;if(We=null,!ae||ae.moved||U.type!=="pointerup"||performance.now()-ae.t>700)return;let me=performance.now();if(me-Ze<300){let Se=St(U);ge(1.8,Se[0],Se[1]),Ze=0;return}Ze=me,Le(ae.room?ae.room.dataset.room:null)};n.addEventListener("pointerup",bt),n.addEventListener("pointercancel",bt),n.addEventListener("wheel",U=>{U.preventDefault();let ae=U.deltaMode===1?16:U.deltaMode===2?C:1,me=St(U);ge(Math.exp(-_t(U.deltaY*ae,-120,120)*(U.ctrlKey?.01:.0022)),me[0],me[1])},{passive:!1});for(let U of["gesturestart","gesturechange","gestureend"])n.addEventListener(U,ae=>ae.preventDefault());n.addEventListener("keydown",U=>{let ae=U.target.closest&&U.target.closest("[data-room]");ae&&(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),Le(ae.dataset.room))}),new ResizeObserver(Re).observe(e),Re();let ct=(U,ae)=>`M0 0L${sn(-Math.sin(ae)*U)} ${sn(-Math.cos(ae)*U)}A${U} ${U} 0 0 1 ${sn(Math.sin(ae)*U)} ${sn(-Math.cos(ae)*U)}Z`;return{select:Le,zoom:ge,home:oe,resize:Re,root:n,get chosen(){return D},get scale(){return T},get moved(){return X},rooms:o,toggle(U,ae){U==="dims"?(_=ae,ee(x,ae),X||oe(220),Ee()):ee(l,ae)},pose(U,ae=.45){ee(b,!!U),U&&(b.setAttribute("transform",`translate(${sn(U.x)} ${sn(-U.y)}) rotate(${(U.yaw*180/Math.PI).toFixed(1)})`),b.firstChild.setAttribute("d",ct(1.15,ae)))},center(U){let ae=o.get(U);if(!ae)return;let me=ae.poly.map(wt=>wt[0]),Se=ae.poly.map(wt=>wt[1]),De=s.area(),Je=(Math.min(...me)+Math.max(...me))/2,mt=(Math.min(...Se)+Math.max(...Se))/2;T<=O*1.05||(X=!0,lt({k:T,tx:(De.left+A-De.right)/2-Je*T,ty:(De.top+C-De.bottom)/2+mt*T}))}}}function Yh(s,e,t){let[n,i,r,a]=e.bounds,o=.15,l=it("svg",{viewBox:`${n-o} ${-a-o} ${r-n+2*o} ${a-i+2*o}`,class:"plan minis",role:"img","aria-label":"Plano pequeño: pulsa en un punto para ir allí"}),c=new Map;for(let h of e.rooms){let d=it("path",{d:ai(h.poly),class:"room"});c.set(h.id,d),l.append(d)}l.append(it("path",{d:e.walls.map(h=>h.map(d=>ai(d)).join("")).join(""),class:"wall","fill-rule":"evenodd"}));for(let h of e.windows){let d=(f,x)=>[f[0]+h.n[0]*x,f[1]+h.n[1]*x];l.append(it("path",{d:ai([d(h.a,.02),d(h.b,.02),d(h.b,h.t),d(h.a,h.t)]),class:"win"}))}let u=it("g",{class:"me"},[it("path",{class:"cone"}),it("circle",{r:.19})]);return l.append(u),s.append(l),l.addEventListener("click",h=>{let d=new DOMPoint(h.clientX,h.clientY).matrixTransform(l.getScreenCTM().inverse());t(d.x,-d.y)}),{root:l,pose(h,d){u.setAttribute("transform",`translate(${sn(h.x)} ${sn(-h.y)}) rotate(${(h.yaw*180/Math.PI).toFixed(1)})`);let f=1.7;u.firstChild.setAttribute("d",`M0 0L${sn(-Math.sin(d)*f)} ${sn(-Math.cos(d)*f)}A${f} ${f} 0 0 1 ${sn(Math.sin(d)*f)} ${sn(-Math.cos(d)*f)}Z`)},room(h){for(let[d,f]of c)f.classList.toggle("on",d===h)}}}var zd=0,fu=1,kd=2;var Oa=1,Hd=2,Br=3,gi=0,Xn=1,qn=2,$s=0,zr=1,pu=2,mu=3,gu=4,ml=5;var Zs=100,Vd=101,Gd=102,Wd=103,Xd=104,gl=200,Ba=201,qd=202,Yd=203,xu=204,za=205,Kd=206,$d=207,Zd=208,Jd=209,jd=210,Qd=211,ef=212,tf=213,nf=214,Xo=0,qo=1,Yo=2,_r=3,Ko=4,$o=5,Zo=6,Jo=7,_u=0,sf=1,rf=2,Vi=0,vu=1,yu=2,Mu=3,Su=4,bu=5,wu=6,ka=7,eu="attached",af="detached",Tu=300,xs=301,Cs=302,Js=303,Ha=304,Oi=1e3,kn=1001,vr=1002,Jt=1003,kr=1004;var Va=1005;var Kt=1006,xl=1007;var xi=1008;var ni=1009,Au=1010,Eu=1011,Hr=1012,_l=1013,Ri=1014,Yn=1015,Kn=1016,vl=1017,yl=1018,js=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,ii=1023,Bi=1026,Gi=1027,Ml=1028,Sl=1029,Wi=1030,bl=1031;var wl=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,Tl=35840,Al=35841,El=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Ya=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Kl=37821,$l=36492,Zl=36494,Jl=36495,jl=36283,Ql=36284,Ka=36285,ec=36286;var Gs=2300,Ws=2301,Go=2302,tu=2303,nu=2400,iu=2401,su=2402,of=2500;var Lu=0,$a=1,Vr=2,lf=3200;var tc=0,cf=1,_i="",un="srgb",xn="srgb-linear",pa="linear",zt="srgb";var Wo=7680;var uf=519,hf=512,df=513,ff=514,Du=515,pf=516,mf=517,Nu=518,Uu=519,Fu=35044;var Ou="300 es",pi=2e3,yr=2001;function $p(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zp.Float16Array=Float16Array);function Jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gf(){let s=Mr("canvas");return s.style.display="block",s}var Kh={},Sr=null;function ma(...s){let e="THREE."+s.shift();Sr?Sr("log",e,...s):console.log(e,...s)}function xf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function je(...s){s=xf(s);let e="THREE."+s.shift();if(Sr)Sr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function rt(...s){s=xf(s);let e="THREE."+s.shift();if(Sr)Sr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function mi(...s){let e=s.join(" ");e in Kh||(Kh[e]=!0,je(...s))}function _f(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vf={[Xo]:Xo,[Yo]:Zo,[Ko]:Ko,[_r]:$o,[qo]:qo,[Zo]:Yo,[Jo]:Jo,[$o]:_r},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,da=Math.PI/180,Xs=180/Math.PI;function Xi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function It(s,e,t){return Math.max(e,Math.min(t,s))}function Bu(s,e){return(s%e+e)%e}function jp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qp(s,e,t){return s!==e?(t-s)/(e-s):0}function fa(s,e,t){return(1-t)*s+t*e}function em(s,e,t,n){return fa(s,e,1-Math.exp(-t*n))}function tm(s,e=1){return e-Math.abs(Bu(s,e*2)-e)}function nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rm(s,e){return s+Math.random()*(e-s)}function am(s){return s*(.5-Math.random())}function om(s){s!==void 0&&($h=s);let e=$h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lm(s){return s*da}function cm(s){return s*Xs}function um(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function hm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Za(s){return Math.pow(2,Math.floor(Math.log2(s)))}function dm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*u,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ku(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ic={DEG2RAD:da,RAD2DEG:Xs,generateUUID:Xi,clamp:It,euclideanModulo:Bu,mapLinear:jp,inverseLerp:Qp,lerp:fa,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:am,seededRandom:om,degToRad:lm,radToDeg:cm,isPowerOfTwo:um,ceilPowerOfTwo:hm,floorPowerOfTwo:Za,setQuaternionFromProperEuler:dm,normalize:ku,denormalize:zu},at=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],b=r[a+3];if(h!==b||l!==d||c!==f||u!==x){let p=l*d+c*f+u*x+h*b;p<0&&(d=-d,f=-f,x=-x,b=-b,p=-p);let m=1-o;if(p<.9995){let E=Math.acos(p),R=Math.sin(E);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R,l=l*m+d*o,c=c*m+f*o,u=u*m+x*o,h=h*m+b*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+x*o,h=h*m+b*o;let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-o*f,e[t+2]=c*x+u*f+o*d-l*h,e[t+3]=u*x-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new V,Zh=new Hn,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],b=i[0],p=i[3],m=i[6],E=i[1],R=i[4],A=i[7],C=i[2],T=i[5],g=i[8];return r[0]=a*b+o*E+l*C,r[3]=a*p+o*R+l*T,r[6]=a*m+o*A+l*g,r[1]=c*b+u*E+h*C,r[4]=c*p+u*R+h*T,r[7]=c*m+u*A+h*g,r[2]=d*b+f*E+x*C,r[5]=d*p+f*R+x*T,r[8]=d*m+f*A+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,x=t*h+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=h*b,e[1]=(i*c-u*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(u*t-i*l)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new dt,Jh=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let s={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?pa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xn]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var At=fm();function as(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ir,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Mr("canvas")),ir.width=e.width,ir.height=e.height;let i=ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ic(i[a].image)):r.push(Ic(i[a]))}else r=Ic(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ic(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var mm=0,Pc=new V,ln=class s extends zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=kn,i=kn,r=Kt,a=xi,o=ii,l=ni,c=s.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Xi(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Tu;ln.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,A=(f+1)/2,C=(m+1)/2,T=(u+d)/4,g=(h+b)/4,M=(x+p)/4;return R>A&&R>C?R<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(R),i=T/n,r=g/n):A>C?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=T/i,r=M/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=g/r,i=M/r),this.set(n,i,r,t),this}let E=Math.sqrt((p-x)*(p-x)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(h-b)/E,this.z=(d-u)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new br(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,x,b,p)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,x,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=x,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,x=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,b=c*h;t[0]=d+b*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-x,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,b=c*h;t[0]=d-b*o,t[4]=-a*h,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,x=o*u,b=o*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,b=o*c;t[0]=l*u,t[4]=b-d*h,t[8]=x*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,xm)}lookAt(e,t,n){let i=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ys.crossVectors(n,oi),ys.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ys.crossVectors(n,oi)),ys.normalize(),fo.crossVectors(oi,ys),i[0]=ys.x,i[4]=fo.x,i[8]=oi.x,i[1]=ys.y,i[5]=fo.y,i[9]=oi.y,i[2]=ys.z,i[6]=fo.z,i[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],b=n[6],p=n[10],m=n[14],E=n[3],R=n[7],A=n[11],C=n[15],T=i[0],g=i[4],M=i[8],O=i[12],_=i[1],D=i[5],W=i[9],F=i[13],X=i[2],j=i[6],ce=i[10],Z=i[14],ue=i[3],ee=i[7],re=i[11],we=i[15];return r[0]=a*T+o*_+l*X+c*ue,r[4]=a*g+o*D+l*j+c*ee,r[8]=a*M+o*W+l*ce+c*re,r[12]=a*O+o*F+l*Z+c*we,r[1]=u*T+h*_+d*X+f*ue,r[5]=u*g+h*D+d*j+f*ee,r[9]=u*M+h*W+d*ce+f*re,r[13]=u*O+h*F+d*Z+f*we,r[2]=x*T+b*_+p*X+m*ue,r[6]=x*g+b*D+p*j+m*ee,r[10]=x*M+b*W+p*ce+m*re,r[14]=x*O+b*F+p*Z+m*we,r[3]=E*T+R*_+A*X+C*ue,r[7]=E*g+R*D+A*j+C*ee,r[11]=E*M+R*W+A*ce+C*re,r[15]=E*O+R*F+A*Z+C*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],b=e[7],p=e[11],m=e[15],E=l*f-c*d,R=o*f-c*h,A=o*d-l*h,C=a*f-c*u,T=a*d-l*u,g=a*h-o*u;return t*(b*E-p*R+m*A)-n*(x*E-p*C+m*T)+i*(x*R-b*C+m*g)-r*(x*A-b*T+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],b=e[13],p=e[14],m=e[15],E=t*o-n*a,R=t*l-i*a,A=t*c-r*a,C=n*l-i*o,T=n*c-r*o,g=i*c-r*l,M=u*b-h*x,O=u*p-d*x,_=u*m-f*x,D=h*p-d*b,W=h*m-f*b,F=d*m-f*p,X=E*F-R*W+A*D+C*_-T*O+g*M;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/X;return e[0]=(o*F-l*W+c*D)*j,e[1]=(i*W-n*F-r*D)*j,e[2]=(b*g-p*T+m*C)*j,e[3]=(d*T-h*g-f*C)*j,e[4]=(l*_-a*F-c*O)*j,e[5]=(t*F-i*_+r*O)*j,e[6]=(p*A-x*g-m*R)*j,e[7]=(u*g-d*A+f*R)*j,e[8]=(a*W-o*_+c*M)*j,e[9]=(n*_-t*W-r*M)*j,e[10]=(x*T-b*A+m*E)*j,e[11]=(h*A-u*T-f*E)*j,e[12]=(o*O-a*D-l*M)*j,e[13]=(t*D-n*O+i*M)*j,e[14]=(b*R-x*C-p*E)*j,e[15]=(u*C-h*R+d*E)*j,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,x=r*h,b=a*u,p=a*h,m=o*h,E=l*c,R=l*u,A=l*h,C=n.x,T=n.y,g=n.z;return i[0]=(1-(b+m))*C,i[1]=(f+A)*C,i[2]=(x-R)*C,i[3]=0,i[4]=(f-A)*T,i[5]=(1-(d+m))*T,i[6]=(p+E)*T,i[7]=0,i[8]=(x+R)*g,i[9]=(p-E)*g,i[10]=(1-(d+b))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(i[0],i[1],i[2]).length(),o=sr.set(i[4],i[5],i[6]).length(),l=sr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,u=1/o,h=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===pi)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===yr)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=pi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===pi)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===yr)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new V,wi=new ft,gm=new V(0,0,0),xm=new V(1,1,1),ys=new V,fo=new V,oi=new V,Qh=new ft,ed=new Hn,os=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,td=new V,rr=new Hn,es=new ft,po=new V,na=new V,vm=new V,ym=new Hn,nd=new V(1,0,0),id=new V(0,1,0),sd=new V(0,0,1),rd={type:"added"},Mm={type:"removed"},ar={type:"childadded",child:null},Lc={type:"childremoved",child:null},Dc=!0,Nc=!0,dn=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new os,n=new Hn,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new dt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Dc,this.matrixWorldAutoUpdate=Nc,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(na,po,this.up):es.lookAt(po,na,this.up),this.quaternion.setFromRotationMatrix(es),i&&(es.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(es),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),ar.child=e,this.dispatchEvent(ar),ar.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mm),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc=e}};dn.DEFAULT_UP=new V(0,1,0);var ui=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Uc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=At.workingColorSpace){if(e=Bu(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uc(a,r,e+1/3),this.g=Uc(a,r,e),this.b=Uc(a,r,e-1/3)}return At.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return At.workingToColorSpace(Fn.copy(this),e),Math.round(It(Fn.r*255,0,255))*65536+Math.round(It(Fn.g*255,0,255))*256+Math.round(It(Fn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,i=Fn.g,r=Fn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=un){At.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,i=Fn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Bs),Ti.s===0&&(Ti.h=Bs.h),Bs.s===0&&(Bs.h=Ti.h);let n=fa(Ti.h,Bs.h,t),i=fa(Ti.s,Bs.s,t),r=fa(Ti.l,Bs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new st;st.NAMES=yf;var qs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new V,ts=new V,Fc=new V,ns=new V,or=new V,lr=new V,ad=new V,Oc=new V,Bc=new V,zc=new V,kc=new yt,Hc=new yt,Vc=new yt,xa=class s{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),ts.subVectors(n,t),Fc.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(ts),l=Ai.dot(Fc),c=ts.dot(ts),u=ts.dot(Fc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return kc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(kc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),ts.subVectors(e,t),Ai.cross(ts).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ai.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;or.subVectors(i,n),lr.subVectors(r,n),Oc.subVectors(e,n);let l=or.dot(Oc),c=lr.dot(Oc);if(l<=0&&c<=0)return t.copy(n);Bc.subVectors(e,i);let u=or.dot(Bc),h=lr.dot(Bc);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(or,a);zc.subVectors(e,r);let f=or.dot(zc),x=lr.dot(zc);if(x>=0&&f<=x)return t.copy(r);let b=f*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(lr,o);let p=u*x-f*h;if(p<=0&&h-u>=0&&f-x>=0)return ad.subVectors(r,i),o=(h-u)/(h-u+(f-x)),t.copy(i).addScaledVector(ad,o);let m=1/(p+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ia),go.subVectors(this.max,ia),cr.subVectors(e.a,ia),ur.subVectors(e.b,ia),hr.subVectors(e.c,ia),!Gc(bm,cr,ur,hr,go)))return!1;Ms.subVectors(ur,cr),Ss.subVectors(hr,ur),zs.subVectors(cr,hr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-zs.z,zs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,zs.z,0,-zs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-zs.y,zs.x,0];return Gc(t,cr,ur,hr,go)?(xo.crossVectors(Ms,Ss),t=[xo.x,xo.y,xo.z],Gc(t,cr,ur,hr,go)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new V,new V,new V,new V,new V,new V,new V,new V],Ei=new V,mo=new Vn,cr=new V,ur=new V,hr=new V,Ms=new V,Ss=new V,zs=new V,ia=new V,go=new V,xo=new V,ks=new V,bm=[1,0,0,0,1,0,0,0,1];function Gc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ks.fromArray(s,r);let o=i.x*Math.abs(ks.x)+i.y*Math.abs(ks.y)+i.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gn=new V,_o=new at,wm=0,Pn=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ku(e,this.array)}};var Ar=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var An=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tm=new Vn,sa=new V,Wc=new V,Jn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Wc)),this.expandByPoint(sa.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,fi=new ft,Xc=new dn,dr=new V,li=new Vn,ra=new Vn,Ni=new V,vo=new V,yo=new V,Gn=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($p(e)?Er:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,li.min),yo.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(vo.addVectors(li.min,ra.min),yo.addVectors(li.max,ra.max),li.expandByPoint(vo),li.expandByPoint(yo)):(li.expandByPoint(ra.min),li.expandByPoint(ra.max))}li.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ni.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(e,c),Ni.add(dr)),i=Math.max(i,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new V,l[O]=new V;let u=new V,h=new V,d=new V,f=new at,x=new at,b=new at,p=new V,m=new V;function E(O,_,D){c[O]=c[_]=c[D]=1,u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,O),x.fromBufferAttribute(r,_),b.fromBufferAttribute(r,D),h.sub(u),d.sub(u),x.sub(f),b.sub(f);let W=1/(x.x*b.y-b.x*x.y);isFinite(W)&&(p.copy(h).multiplyScalar(b.y).addScaledVector(d,-x.y).multiplyScalar(W),m.copy(d).multiplyScalar(x.x).addScaledVector(h,-b.x).multiplyScalar(W),o[O].add(p),o[_].add(p),o[D].add(p),l[O].add(m),l[_].add(m),l[D].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let O=0,_=R.length;O<_;++O){let D=R[O],W=D.start,F=D.count;for(let X=W,j=Math.min(e.count,W+F);X<j;X+=3)E(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let A=new V,C=new V,T=new V,g=new V;function M(O){T.fromBufferAttribute(i,O),g.copy(T);let _=o[O];A.copy(_),A.sub(T.multiplyScalar(T.dot(_))).normalize(),A.lengthSq()===0&&(Math.abs(g.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(g,A).normalize()),C.crossVectors(g,_);let W=C.dot(l[O])<0?-1:1;a.setXYZW(O,A.x,A.y,A.z,W)}for(let O=0,_=n.count;O<_;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),b=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let m=0;m<u;m++)d[x++]=c[f++]}return new Pn(d,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function od(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var zn=new V,Cr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ku(e,this.data.array)}},qc=new V,Em=new V,Rm=new dt,ci=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qc.subVectors(n,t).cross(Em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(qc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),i=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cm=0,jn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=zr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=za,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ss=new V,Yc=new V,Mo=new V,So=new V,Ts=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yc.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=So.dot(this.direction),l=-So.dot(Mo),c=So.lengthSq(),u=Math.abs(1-a*a),h,d,f,x;if(u>0)if(h=a*l-o,d=a*o-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Yc).addScaledVector(Mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),i=ss.dot(ss)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=n.x-a.x,E=n.y-a.y,R=n.z-a.z,A=Math.abs(l),C=Math.abs(c),T=Math.abs(u),g,M,O,_,D,W,F,X,j,ce,Z,ue;if(A>=C&&A>=T?(O=l,W=h,j=x,ue=m,l>=0?(g=c,M=u,_=d,D=f,F=b,X=p,ce=E,Z=R):(g=u,M=c,_=f,D=d,F=p,X=b,ce=R,Z=E)):C>=T?(O=c,W=d,j=b,ue=E,c>=0?(g=u,M=l,_=f,D=h,F=p,X=x,ce=R,Z=m):(g=l,M=u,_=h,D=f,F=x,X=p,ce=m,Z=R)):(O=u,W=f,j=p,ue=R,u>=0?(g=l,M=c,_=h,D=d,F=x,X=b,ce=m,Z=E):(g=c,M=l,_=d,D=h,F=b,X=x,ce=E,Z=m)),O===0)return null;let ee=g/O,re=M/O,we=1/O,Ee=_-ee*W,lt=D-re*W,oe=F-ee*j,Re=X-re*j,ge=ce-ee*ue,Le=Z-re*ue,xe=ge*Re-Le*oe,We=Ee*Le-lt*ge,ht=oe*lt-Re*Ee;if(i){if(xe<0||We<0||ht<0)return null}else if((xe<0||We<0||ht<0)&&(xe>0||We>0||ht>0))return null;let Ze=xe+We+ht;if(Ze===0)return null;let St=we*(xe*W+We*j+ht*ue);return(Ze>0?St<0:St>0)?null:this.at(St/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new ft,Hs=new Ts,bo=new Jn,cd=new V,wo=new V,To=new V,Ao=new V,ud=new V,hd=new V,dd=new V,Eo=new at,Ro=new at,Co=new at,Kc=new yt,Io=new yt,fd=new V,Po=new V,_n=class extends dn{constructor(e=new Gn,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Io.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Kc.fromBufferAttribute(a[c],t),o?Io.addScaledVector(Kc,h):Io.addScaledVector(Kc.sub(n),h))}n.add(Io)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(bo.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(bo,cd)===null||Hs.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=d.length;x<b;x++){let p=d[x],m=a[p.materialIndex],E=Math.max(p.start,f.start),R=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let A=E,C=R;A<C;A+=3){let T=o.getX(A),g=o.getX(A+1),M=o.getX(A+2);i=Lo(this,m,e,n,c,u,h,T,g,M),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let p=x,m=b;p<m;p+=3){let E=o.getX(p),R=o.getX(p+1),A=o.getX(p+2);i=Lo(this,a,e,n,c,u,h,E,R,A),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=d.length;x<b;x++){let p=d[x],m=a[p.materialIndex],E=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let A=E,C=R;A<C;A+=3){let T=A,g=A+1,M=A+2;i=Lo(this,m,e,n,c,u,h,T,g,M),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let p=x,m=b;p<m;p+=3){let E=p,R=p+1,A=p+2;i=Lo(this,a,e,n,c,u,h,E,R,A),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Im(s,e,t,n,i,r,a,o){let l;if(e.side===Xn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===gi,o),l===null)return null;Po.copy(o),Po.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:s}}function Lo(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,wo),s.getVertexAttribute("position",l,To),s.getVertexAttribute("position",c,Ao);let u=Im(s,e,t,n,wo,To,Ao,fd);if(u){let h=new V;xa.getBarycoord(fd,wo,To,Ao,h),i&&(s.getVertexAttribute("uv",o,Eo),s.getVertexAttribute("uv",l,Ro),s.getVertexAttribute("uv",c,Co),u.uv=new at().addScaledVector(Eo,h.x).addScaledVector(Ro,h.y).addScaledVector(Co,h.z)),r&&(s.getVertexAttribute("uv1",o,Eo),s.getVertexAttribute("uv1",l,Ro),s.getVertexAttribute("uv1",c,Co),u.uv1=new at().addScaledVector(Eo,h.x).addScaledVector(Ro,h.y).addScaledVector(Co,h.z)),a&&(s.getVertexAttribute("normal",o,ud),s.getVertexAttribute("normal",l,hd),s.getVertexAttribute("normal",c,dd),u.normal=new V().addScaledVector(ud,h.x).addScaledVector(hd,h.y).addScaledVector(dd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};xa.getNormal(wo,To,Ao,d.normal),u.face=d,u.barycoord=h}return u}var aa=new yt,pd=new yt,md=new yt,gd=new yt,oa=new yt,Do=new V,$c=new Jn,xd=new ft,Zc=new Ts,_a=class extends _n{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(i),e.ray.intersectsSphere($c)!==!1&&(xd.copy(i).invert(),Zc.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oa),n.x=oa.x,n.y=oa.y,n.z=oa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;pd.fromBufferAttribute(i.attributes.skinIndex,e),md.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(aa.copy(t),t.set(0,0,0,0)):(aa.set(t.x,t.y,t.z,1),t.set(0,0,0)),aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=md.getComponent(r);if(a!==0){let o=pd.getComponent(r);gd.copy(aa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(gd,a)}}return t.isVector4&&(t.w=aa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},As=class extends ln{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Jt,u=Jt,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=new ft,Pm=new ft,va=class s{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Pm;_d.multiplyMatrices(o,t[r]),_d.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new As(t,e,e,ii,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(je("Skeleton: No bone found with UUID:",r),a=new Ir),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ls=class extends Pn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new ft,vd=new ft,No=[],yd=new Vn,Lm=new ft,la=new _n,ca=new Jn,ya=class extends _n{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),yd.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),ca.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fr),vd.multiplyMatrices(n,fr),la.matrixWorld=vd,la.raycast(e,No);for(let a=0,o=No.length;a<o;a++){let l=No[a];l.instanceId=r,l.object=this,t.push(l)}No.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,Ml,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new Jn,Dm=new at(.5,.5),Uo=new V,Es=class{constructor(e=new ci,t=new ci,n=new ci,i=new ci,r=new ci,a=new ci){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],b=r[9],p=r[10],m=r[11],E=r[12],R=r[13],A=r[14],C=r[15];if(i[0].setComponents(c-a,f-u,m-x,C-E).normalize(),i[1].setComponents(c+a,f+u,m+x,C+E).normalize(),i[2].setComponents(c+o,f+h,m+b,C+R).normalize(),i[3].setComponents(c-o,f-h,m-b,C-R).normalize(),n)i[4].setComponents(l,d,p,A).normalize(),i[5].setComponents(c-l,f-d,m-p,C-A).normalize();else if(i[4].setComponents(c-l,f-d,m-p,C-A).normalize(),t===pi)i[5].setComponents(c+l,f+d,m+p,C+A).normalize();else if(t===yr)i[5].setComponents(l,d,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Dm.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Uo.x=i.normal.x>0?e.max.x:e.min.x,Uo.y=i.normal.y>0?e.max.y:e.min.y,Uo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new ft,tl=class s{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Es),n[i].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Es),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Pr=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new V,il=new V,Sd=new ft,ua=new Ts,Fo=new Jn,Jc=new V,bd=new V,Ys=class extends dn{constructor(e=new Gn,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)nl.fromBufferAttribute(t,i-1),il.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nl.distanceTo(il);e.setAttribute("lineDistance",new An(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Sd.copy(i).invert(),ua.copy(e.ray).applyMatrix4(Sd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let b=f,p=x-1;b<p;b+=c){let m=u.getX(b),E=u.getX(b+1),R=Oo(this,e,ua,l,m,E,b);R&&t.push(R)}if(this.isLineLoop){let b=u.getX(x-1),p=u.getX(f),m=Oo(this,e,ua,l,b,p,x-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let b=f,p=x-1;b<p;b+=c){let m=Oo(this,e,ua,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Oo(this,e,ua,l,x-1,f,x-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(nl.fromBufferAttribute(o,i),il.fromBufferAttribute(o,r),t.distanceSqToSegment(nl,il,Jc,bd)>n)return;Jc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jc);if(!(c<e.near||c>e.far))return{distance:c,point:bd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var wd=new V,Td=new V,Ma=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wd.fromBufferAttribute(t,i),Td.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wd.distanceTo(Td);e.setAttribute("lineDistance",new An(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sa=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ad=new ft,ru=new Ts,Bo=new Jn,zo=new V,ba=class extends dn{constructor(e=new Gn,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Ad.copy(i).invert(),ru.copy(e.ray).applyMatrix4(Ad);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,b=f;x<b;x++){let p=c.getX(x);zo.fromBufferAttribute(h,p),Ed(zo,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,b=f;x<b;x++)zo.fromBufferAttribute(h,x),Ed(zo,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ed(s,e,t,n,i,r,a){let o=ru.distanceSqToPoint(s);if(o<t){let l=new V;ru.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends ln{constructor(e=[],t=xs,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var cs=class extends ln{constructor(e,t,n=Ri,i,r,a,o=Jt,l=Jt,c,u=Bi,h=1){if(u!==Bi&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends cs{constructor(e,t=Ri,n=xs,i,r,a=Jt,o=Jt,l,c=Bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Aa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dr=class s extends Gn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(h,2));function x(b,p,m,E,R,A,C,T,g,M,O){let _=A/g,D=C/M,W=A/2,F=C/2,X=T/2,j=g+1,ce=M+1,Z=0,ue=0,ee=new V;for(let re=0;re<ce;re++){let we=re*D-F;for(let Ee=0;Ee<j;Ee++){let lt=Ee*_-W;ee[b]=lt*E,ee[p]=we*R,ee[m]=X,c.push(ee.x,ee.y,ee.z),ee[b]=0,ee[p]=0,ee[m]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Ee/g),h.push(1-re/M),Z+=1}}for(let re=0;re<M;re++)for(let we=0;we<g;we++){let Ee=d+we+j*re,lt=d+we+j*(re+1),oe=d+(we+1)+j*(re+1),Re=d+(we+1)+j*re;l.push(Ee,lt,Re),l.push(lt,oe,Re),ue+=6}o.addGroup(f,ue,O),f+=ue,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ks=class s extends Gn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],x=[],b=[],p=[];for(let m=0;m<u;m++){let E=m*d-a;for(let R=0;R<c;R++){let A=R*h-r;x.push(A,-E,0),b.push(0,0,1),p.push(R/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let R=E+c*m,A=E+c*(m+1),C=E+1+c*(m+1),T=E+1+c*m;f.push(R,A,T),f.push(A,C,T)}this.setIndex(f),this.setAttribute("position",new An(x,3)),this.setAttribute("normal",new An(b,3)),this.setAttribute("uv",new An(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ea=class s extends Gn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/i,f=new V,x=new at;for(let b=0;b<=i;b++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let b=0;b<i;b++){let p=b*(n+1);for(let m=0;m<n;m++){let E=m+p,R=E,A=E+n+1,C=E+n+2,T=E+1;o.push(R,A,T),o.push(A,C,T)}}this.setIndex(o),this.setAttribute("position",new An(l,3)),this.setAttribute("normal",new An(c,3)),this.setAttribute("uv",new An(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Rd(i))i.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Rd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function On(s){let e={};for(let t=0;t<s.length;t++){let n=Qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Rd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Nm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Mf={clone:Qs,merge:On},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},us=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rl=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Om(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Bm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=e,o=2*t-n;break;case su:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,l=2*n-t;break;case su:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),b=x*x,p=b*x,m=-d*p+2*d*b-d*x,E=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*x+1,R=(-1-f)*p+(1.5+f)*b+.5*x,A=f*p-f*b;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+E*a[c+C]+R*a[l+C]+A*a[h+C];return r}},ll=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},cl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends ki{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(i-t),b=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let b=a[c+x],p=a[l+x],m=f*d+x*2,E=h[m],R=h[m+1],A=e*d+x*2,C=u[A],T=u[A+1],g=km(n,t,E,C,i);r[x]=Sf(g,b,R,T,p)}return r}};function Sf(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function zm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function km(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Sf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=zm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ha(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ha(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ha(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Jp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let b=t[h+x];if(b!==t[d+x]||b!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ha(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Id(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Pd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ws;var hs=class extends ti{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Gs;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Ra.prototype.ValueTypeName="color";var ds=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};ds.prototype.ValueTypeName="number";var hl=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fs=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ti{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Gs;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="vector";var Ca=class{constructor(e="",t=-1,n=[],i=of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Vm(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Om(l);l=Cd(l,1,u),c=Cd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ds(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Ra;case"quaternion":return fs;case"bool":case"boolean":return hs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hm(s.type);if(s.times===void 0){let n=[],i=[];Bm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ha(s.settings)&&(t.settings={inTangents:ws(s.settings.inTangents,Float32Array),outTangents:ws(s.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ld(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ld(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ld(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new dl,Hi=class{constructor(e){this.manager=e!==void 0?e:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},au=class extends Error{constructor(e,t){super(e),this.response=t}},Nr=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:i});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=rs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,b=0,p=new ReadableStream({start(m){E();function E(){h.read().then(({done:R,value:A})=>{if(R)m.close();else{b+=A.byteLength;let C=new ProgressEvent("progress",{lengthComputable:x,loaded:b,total:f});for(let T=0,g=u.length;T<g;T++){let M=u[T];M.onProgress&&M.onProgress(C)}m.enqueue(A),E()}},R=>{m.error(R)})}}});return new Response(p)}else throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{Fi.add(`file:${e}`,c);let u=rs[e];delete rs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=rs[e];if(u===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=new WeakMap,fl=class extends Hi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=pr.get(a);h===void 0&&(h=[],pr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=Mr("img");function l(){u(),t&&t(this);let h=pr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Fi.remove(`image:${e}`);let d=pr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ia=class extends Hi{constructor(e){super(e)}load(e,t,n,i){let r=new ln,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ur=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var jc=new ft,Dd=new V,Nd=new V,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new V,Ho=new Hn,Ui=new V,Pa=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Ho,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ko,Ho,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},bs=new V,Ud=new at,Fd=new at,hn=class extends Pa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ou=class extends Fr{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},La=class extends Ur{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lu=class extends Fr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Da=class extends Ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ms=class extends Pa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends Fr{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Qc=new WeakMap,Ua=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Qc.has(a)===!0?(i&&i(Qc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Qc.set(l,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=-90,gr=1,Or=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(mr,gr,e,t);i.layers=this.layers,this.add(i);let r=new hn(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new hn(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new hn(mr,gr,e,t);o.layers=this.layers,this.add(o);let l=new hn(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new hn(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},pl=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vu="\\[\\]\\.:\\/",Gm=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",Wm="[^"+Vu.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Gu),qm=/(WCOD+)?/.source.replace("WCOD",Wm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),$m=new RegExp("^"+Xm+qm+Ym+Km+"$"),Zm=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],uu=class{constructor(e,t,n){let i=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(e){let t=$m.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(n)||Vo.includes(t.objectIndex)||Vo.includes(i)||Vo.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=uu;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var Od=new ft,Fa=class{constructor(e,t,n=0,i=1/0){this.ray=new Ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return hu(e,this,n,t),n.sort(Bd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)hu(e[i],this,n,t);return n.sort(Bd),n}};function Bd(s,e){return s.distance-e.distance}function hu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)hu(r[a],e,t,!0)}}var du=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Wu(s,e,t,n){let i=Jm(n);switch(t){case Iu:return s*e;case Ml:return s*e/i.components*i.byteLength;case Sl:return s*e/i.components*i.byteLength;case Wi:return s*e*2/i.components*i.byteLength;case bl:return s*e*2/i.components*i.byteLength;case Pu:return s*e*3/i.components*i.byteLength;case ii:return s*e*4/i.components*i.byteLength;case wl:return s*e*4/i.components*i.byteLength;case Ga:case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:case Rl:return Math.max(s,16)*Math.max(e,8)/4;case Tl:case El:return Math.max(s,8)*Math.max(e,8)/2;case Cl:case Il:case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Ya:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $l:case Zl:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jl:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ka:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jm(s){switch(s){case ni:case Au:return{byteLength:1,components:1};case Hr:case Eu:case Kn:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case Ri:case _l:case Yn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qm(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=s.HALF_FLOAT;else if(u instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let x=1;x<d.length;x++){let b=d[f],p=d[x];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,b=d.length;x<b;x++){let p=d[x];s.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:eg,alphahash_pars_fragment:tg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:ag,aomap_pars_fragment:og,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:ug,beginnormal_vertex:hg,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:_g,color_fragment:vg,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:Sg,common:bg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Ag,emissivemap_fragment:Eg,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:Xg,envmap_vertex:Ug,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:Bg,fog_pars_fragment:zg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Kg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:e0,lightprobes_pars_fragment:t0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:h0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:_0,normal_pars_fragment:v0,normal_pars_vertex:y0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:A0,opaque_fragment:E0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:I0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:k0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:K0,uv_pars_fragment:$0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:j0,background_vert:Q0,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:lx,equirect_vert:cx,equirect_frag:ux,linedashed_vert:hx,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:bx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ax,points_vert:Ex,points_frag:Rx,shadow_vert:Cx,shadow_frag:Ix,sprite_vert:Px,sprite_frag:Lx},Qa=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dr(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:$s});r.uniforms.tEquirect.value=t;let a=new _n(i,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=Kt),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Or(1,10,null),this._boxMesh=new _n(new Dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xs||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(s,e,t){return new Qa(s,{minFilter:xi,generateMipmaps:e,type:Kn,colorSpace:xn,depthBuffer:t})}function Xr(s,e,t){return new ei({name:s,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Xn,blending:$s,depthTest:!1,depthWrite:!1})}function wf(s){return Xr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tf(s){return Xr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,Af=256,Nx=512,Yu=class{constructor(e){this._cubeMapGenerator=new ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Za(6/r),16),Dx),o=Math.min(2*a,Af),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oc(a,!1,!1),n.texture.minFilter=Kt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ux());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===xs||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Za(i),Af),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ux(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Yi={basic:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:On([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:On([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new st(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:On([Be.points,Be.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:On([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:On([Be.common,Be.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:On([Be.sprite,Be.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:On([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:On([Be.lights,Be.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Yi.physical={uniforms:On([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var sc={r:0,b:0,g:0},Fx=new ft,qf=new dt;qf.set(-1,0,0,0,1,0,0,0,1);function Ox(s,e,t,n,i,r){let a=new st(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,x=null;function b(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let g=T.mapping;(g===xs||g===Cs||g===Js||g===Ha)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(C):T=e.get(T)}return T}function p(C){let T=C.background,g=f.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(C,g));let M=C.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new Yu(s)),g.renderTarget=x.fromTexture(T,M,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function m(C){let T=!1,g=b(C);g===null?R(a,o):g&&g.isColor&&(R(g,1),T=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(C,T){let g=b(T);g&&g.isCubeTexture?(c===void 0&&(c=new _n(new Dr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Qs(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,O,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qf),c.material.toneMapped=At.getTransfer(g.colorSpace)!==zt,(u!==g||h!==g.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new _n(new Ks(2,2),new ei({name:"BackgroundMaterial",uniforms:Qs(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=At.getTransfer(g.colorSpace)!==zt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,T){C.getRGB(sc,Hu(s)),t.buffers.color.setClear(sc.r,sc.g,sc.b,T,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:m,addToRenderList:E,dispose:A}}function Bx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,W,F,X,j){let ce=!1,Z=h(D,X,F,W);r!==Z&&(r=Z,c(r.object)),ce=f(D,X,F,j),ce&&x(D,X,F,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,A(D,W,F,X),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function h(D,W,F,X){let j=X.wireframe===!0,ce=n[W.id];ce===void 0&&(ce={},n[W.id]=ce);let Z=D.isInstancedMesh===!0?D.id:0,ue=ce[Z];ue===void 0&&(ue={},ce[Z]=ue);let ee=ue[F.id];ee===void 0&&(ee={},ue[F.id]=ee);let re=ee[j];return re===void 0&&(re=d(l()),ee[j]=re),re}function d(D){let W=[],F=[],X=[];for(let j=0;j<t;j++)W[j]=0,F[j]=0,X[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:F,attributeDivisors:X,object:D,attributes:{},index:null}}function f(D,W,F,X){let j=r.attributes,ce=W.attributes,Z=0,ue=F.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let we=j[ee],Ee=ce[ee];if(Ee===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(Ee=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(Ee=D.instanceColor)),we===void 0||we.attribute!==Ee||Ee&&we.data!==Ee.data)return!0;Z++}return r.attributesNum!==Z||r.index!==X}function x(D,W,F,X){let j={},ce=W.attributes,Z=0,ue=F.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let we=ce[ee];we===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(we=D.instanceColor));let Ee={};Ee.attribute=we,we&&we.data&&(Ee.data=we.data),j[ee]=Ee,Z++}r.attributes=j,r.attributesNum=Z,r.index=X}function b(){let D=r.newAttributes;for(let W=0,F=D.length;W<F;W++)D[W]=0}function p(D){m(D,0)}function m(D,W){let F=r.newAttributes,X=r.enabledAttributes,j=r.attributeDivisors;F[D]=1,X[D]===0&&(s.enableVertexAttribArray(D),X[D]=1),j[D]!==W&&(s.vertexAttribDivisor(D,W),j[D]=W)}function E(){let D=r.newAttributes,W=r.enabledAttributes;for(let F=0,X=W.length;F<X;F++)W[F]!==D[F]&&(s.disableVertexAttribArray(F),W[F]=0)}function R(D,W,F,X,j,ce,Z){Z===!0?s.vertexAttribIPointer(D,W,F,j,ce):s.vertexAttribPointer(D,W,F,X,j,ce)}function A(D,W,F,X){b();let j=X.attributes,ce=F.getAttributes(),Z=W.defaultAttributeValues;for(let ue in ce){let ee=ce[ue];if(ee.location>=0){let re=j[ue];if(re===void 0&&(ue==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),ue==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),re!==void 0){let we=re.normalized,Ee=re.itemSize,lt=e.get(re);if(lt===void 0)continue;let oe=lt.buffer,Re=lt.type,ge=lt.bytesPerElement,Le=Re===s.INT||Re===s.UNSIGNED_INT||re.gpuType===_l;if(re.isInterleavedBufferAttribute){let xe=re.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ht=re.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ze=0;Ze<ee.locationSize;Ze++)m(ee.location+Ze,xe.meshPerAttribute);D.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ze=0;Ze<ee.locationSize;Ze++)p(ee.location+Ze);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Ze=0;Ze<ee.locationSize;Ze++)R(ee.location+Ze,Ee/ee.locationSize,Re,we,We*ge,(ht+Ee/ee.locationSize*Ze)*ge,Le)}else{if(re.isInstancedBufferAttribute){for(let xe=0;xe<ee.locationSize;xe++)m(ee.location+xe,re.meshPerAttribute);D.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<ee.locationSize;xe++)p(ee.location+xe);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let xe=0;xe<ee.locationSize;xe++)R(ee.location+xe,Ee/ee.locationSize,Re,we,Ee*ge,Ee/ee.locationSize*xe*ge,Le)}}else if(Z!==void 0){let we=Z[ue];if(we!==void 0)switch(we.length){case 2:s.vertexAttrib2fv(ee.location,we);break;case 3:s.vertexAttrib3fv(ee.location,we);break;case 4:s.vertexAttrib4fv(ee.location,we);break;default:s.vertexAttrib1fv(ee.location,we)}}}}E()}function C(){O();for(let D in n){let W=n[D];for(let F in W){let X=W[F];for(let j in X){let ce=X[j];for(let Z in ce)u(ce[Z].object),delete ce[Z];delete X[j]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let W=n[D.id];for(let F in W){let X=W[F];for(let j in X){let ce=X[j];for(let Z in ce)u(ce[Z].object),delete ce[Z];delete X[j]}}delete n[D.id]}function g(D){for(let W in n){let F=n[W];for(let X in F){let j=F[X];if(j[D.id]===void 0)continue;let ce=j[D.id];for(let Z in ce)u(ce[Z].object),delete ce[Z];delete j[D.id]}}}function M(D){for(let W in n){let F=n[W],X=D.isInstancedMesh===!0?D.id:0,j=F[X];if(j!==void 0){for(let ce in j){let Z=j[ce];for(let ue in Z)u(Z[ue].object),delete Z[ue];delete j[ce]}delete F[X],Object.keys(F).length===0&&delete n[W]}}}function O(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:O,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:p,disableUnusedAttributes:E}}function zx(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==ii&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ni&&g!==Yn&&!M&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:A,maxSamples:C,samples:T}}function Hx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ci,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||x===null||x.length===0||r&&!p)r?u(null):c();else{let E=r?0:n,R=E*4,A=m.clippingState||null;l.value=A,A=u(x,d,R,f);for(let C=0;C!==R;++C)A[C]=t[C];m.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,x){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=l.value,x!==!0||p===null){let m=f+b*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,A=f;R!==b;++R,A+=4)a.copy(h[R]).applyMatrix4(E,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var Ef=256,Vx=3,Gx=20,Yf=256,Kf=16,Wx=3,Xx=new V,qx=new st,Wr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Xx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(qx));let p=new Or(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,Za(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Cs?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oc(e,!1,!1),n=Math.log2(e)-Vx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Kx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Wx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Yx(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function Kx(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function $x(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function Zx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Js||f===Ha)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let b=new Qa(x.height);return b.fromEquirectangularTexture(s,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Js||f===Ha,b=f===xs||f===Cs;if(x||b){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Wr(s)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let E=d.image;return x&&E&&E.height>0||b&&E&&l(E)?(n===null&&(n=new Wr(s)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Js?d.mapping=xs:f===Ha&&(d.mapping=Cs),d}function l(d){let f=0,x=6;for(let b=0;b<x;b++)d[b]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Jx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&mi("WebGLRenderer: "+n+" extension not supported."),i}}}function jx(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(x){let b=x.attributes;for(let p in b)e.update(b[p],s.ARRAY_BUFFER)}function h(x){let b=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let E=b!==null?b.count:p.count-1,R=p.count>=65535?Er:Ar,A=new R(Math.ceil(E/3)*6,1),C=A.array;if(b!==null){let g=b.array;m=b.version;for(let M=0,O=0;M<E;M+=3){let _=g[M+0],D=g[M+1],W=g[M+2];C[O++]=_,C[O++]=D,C[O++]=D,C[O++]=W,C[O++]=W,C[O++]=_}}else{m=p.version;for(let g=0,M=0;g<E;g+=3){let O=g+0,_=g+1,D=g+2;C[M++]=O,C[M++]=_,C[M++]=_,C[M++]=D,C[M++]=D,C[M++]=O}}A.version=m;let T=r.get(x);T&&e.remove(T),r.set(x,A)}function d(x){let b=r.get(x);if(b){let p=x.index;p!==null&&b.version<p.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in i){let b=i[x].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Qx(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let p=0;p<f;p++)b+=d[p];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function e_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function t_(s,e,t){let n=new WeakMap,i=new yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let O=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let A=o.attributes.position.count*R,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let T=new Float32Array(A*C*4*h),g=new ga(T,A,C,h);g.type=Yn,g.needsUpdate=!0;let M=R*4;for(let _=0;_<h;_++){let D=p[_],W=m[_],F=E[_],X=A*C*4*_;for(let j=0;j<D.count;j++){let ce=j*M;f===!0&&(i.fromBufferAttribute(D,j),T[X+ce+0]=i.x,T[X+ce+1]=i.y,T[X+ce+2]=i.z,T[X+ce+3]=0),x===!0&&(i.fromBufferAttribute(W,j),T[X+ce+4]=i.x,T[X+ce+5]=i.y,T[X+ce+6]=i.z,T[X+ce+7]=0),b===!0&&(i.fromBufferAttribute(F,j),T[X+ce+8]=i.x,T[X+ce+9]=i.y,T[X+ce+10]=i.z,T[X+ce+11]=F.itemSize===4?i.w:1)}}d={count:h,texture:g,size:new at(A,C)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function n_(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var i_={[vu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[ka]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function s_(s,e,t,n,i,r){let a=new En(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gn;u.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new An([0,2,0,0,2,0],2));let h=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _n(u,h),f=new ms(-1,1,1,-1,0,1),x=null,b=null,p=!1,m,E=null,R=[],A=!1,C=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let M=0;M<R.length;M++){let O=R[M];O.setSize&&O.setSize(T,g)}},this.setEffects=function(T){R=T,A=R.length>0&&R[0].isRenderPass===!0;let g=a.width,M=a.height;R.length>0&&o===null&&(o=new En(g,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new En(g,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let O=i===!0&&R.some(_=>_.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new cs(g,M),r===!0&&(c.format=Gi,c.type=js)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let _=0;_<R.length;_++){let D=R[_];D.setSize&&D.setSize(g,M),O&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(T,g){if(p||T.toneMapping===Vi&&R.length===0)return!1;if(E=g,g!==null){let M=g.width,O=g.height;(a.width!==M||a.height!==O)&&this.setSize(M,O)}return A===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return A},this.end=function(T){T.toneMapping=m,p=!0;let g=performance.now(),M=(g-C)/1e3;C=g;let O=a,_=o;for(let D=0;D<R.length;D++){let W=R[D];W.enabled!==!1&&(W.render(T,_,O,M),W.needsSwap!==!1&&(O=_,_=_===o?l:o))}if(x!==T.outputColorSpace||b!==T.toneMapping){x=T.outputColorSpace,b=T.toneMapping,h.defines={},At.getTransfer(x)===zt&&(h.defines.SRGB_TRANSFER="");let D=i_[b];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(E),T.render(d,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var $f=new ln,Zf=new cs(1,1),Jf=new Ta(1),jf=new ga,Qf=new el,ep=new wa,Rf=[],Cf=[],If=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function qr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Rf[i];if(r===void 0&&(r=new Float32Array(i),Rf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function vn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cc(s,e){let t=Cf[e];t===void 0&&(t=new Int32Array(e),Cf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function r_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2fv(this.addr,e),yn(t,e)}}function o_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;s.uniform3fv(this.addr,e),yn(t,e)}}function l_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4fv(this.addr,e),yn(t,e)}}function c_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Lf.set(n),s.uniformMatrix2fv(this.addr,!1,Lf),yn(t,n)}}function u_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Pf.set(n),s.uniformMatrix3fv(this.addr,!1,Pf),yn(t,n)}}function h_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;If.set(n),s.uniformMatrix4fv(this.addr,!1,If),yn(t,n)}}function d_(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function f_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2iv(this.addr,e),yn(t,e)}}function p_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3iv(this.addr,e),yn(t,e)}}function m_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4iv(this.addr,e),yn(t,e)}}function g_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function x_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2uiv(this.addr,e),yn(t,e)}}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3uiv(this.addr,e),yn(t,e)}}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4uiv(this.addr,e),yn(t,e)}}function uc(s){return s.version===0&&(s.compareFunction=Uu,s.needsUpdate=!0),s}function y_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uc(Zf):r=$f,t.setTexture2D(e||r,i)}function M_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qf,i)}function S_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uc(Jf):r=ep,t.setTextureCube(e||r,i)}function b_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jf,i)}function w_(s){switch(s){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return u_;case 35676:return h_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}function T_(s,e){s.uniform1fv(this.addr,e)}function A_(s,e){let t=qr(e,this.size,2);s.uniform2fv(this.addr,t)}function E_(s,e){let t=qr(e,this.size,3);s.uniform3fv(this.addr,t)}function R_(s,e){let t=qr(e,this.size,4);s.uniform4fv(this.addr,t)}function C_(s,e){let t=qr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I_(s,e){let t=qr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function P_(s,e){let t=qr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function L_(s,e){s.uniform1iv(this.addr,e)}function D_(s,e){s.uniform2iv(this.addr,e)}function N_(s,e){s.uniform3iv(this.addr,e)}function U_(s,e){s.uniform4iv(this.addr,e)}function F_(s,e){s.uniform1uiv(this.addr,e)}function O_(s,e){s.uniform2uiv(this.addr,e)}function B_(s,e){s.uniform3uiv(this.addr,e)}function z_(s,e){s.uniform4uiv(this.addr,e)}function k_(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uc(Zf):a=$f;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function H_(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Qf,r[a])}function V_(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=uc(Jf):a=ep;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function G_(s,e,t){let n=this.cache,i=e.length,r=cc(t,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||jf,r[a])}function W_(s){switch(s){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},$u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}},Zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function Df(s,e){s.seq.push(e),s.map[e.id]=e}function X_(s,e,t){let n=s.name,i=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),a=Xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Df(t,c===void 0?new Ku(o,s,e):new $u(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Zu(o),Df(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);X_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Nf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var q_=37297,Y_=0;function K_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Uf=new dt;function $_(s){At._getMatrix(Uf,At.workingColorSpace,s);let e=`mat3( ${Uf.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case pa:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ff(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+K_(s.getShaderSource(e),o)}else return r}function Z_(s,e){let t=$_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[vu]:"Linear",[yu]:"Reinhard",[Mu]:"Cineon",[Su]:"ACESFilmic",[wu]:"AgX",[ka]:"Neutral",[bu]:"Custom"};function j_(s,e){let t=J_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new V;function Q_(){At.getLuminanceCoefficients(rc);let s=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function tv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ja(s){return s!==""}function Of(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(s){return s.replace(iv,sv)}function sv(s,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ju(t)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(s){return s.replace(rv,av)}function av(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var ov={[Oa]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function lv(s){return ov[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[Cs]:"ENVMAP_MODE_REFRACTION"};function uv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hv={[_u]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[rf]:"ENVMAP_BLENDING_ADD"};function dv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hv[s.combine]||"ENVMAP_BLENDING_NONE"}function fv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=lv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uv(t),h=dv(t),d=ev(t),f=tv(r),x=i.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(b=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),Q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=Ju(a),a=Of(a,t),a=Bf(a,t),o=Ju(o),o=Of(o,t),o=Bf(o,t),a=zf(a),o=zf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+b+a,R=m+p+o,A=Nf(i,i.VERTEX_SHADER,E),C=Nf(i,i.FRAGMENT_SHADER,R);i.attachShader(x,A),i.attachShader(x,C),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(_){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",W=i.getShaderInfoLog(A)||"",F=i.getShaderInfoLog(C)||"",X=D.trim(),j=W.trim(),ce=F.trim(),Z=!0,ue=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,C);else{let ee=Ff(i,A,"vertex"),re=Ff(i,C,"fragment");rt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+X+`
`+ee+`
`+re)}else X!==""?je("WebGLProgram: Program Info Log:",X):(j===""||ce==="")&&(ue=!1);ue&&(_.diagnostics={runnable:Z,programLog:X,vertexShader:{log:j,prefix:b},fragmentShader:{log:ce,prefix:p}})}i.deleteShader(A),i.deleteShader(C),g=new Gr(i,x),M=nv(i,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(x,q_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}var pv=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qu(e),t.set(e,n)),n}},Qu=class{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}};function mv(s){return s===Wi||s===Ya||s===Ka}function gv(s,e,t,n,i,r){let a=new wr,o=new ju,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,M,O,_,D,W){let F=_.fog,X=D.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?_.environment:null,ce=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=e.get(g.envMap||j,ce),ue=d[g.type],ee=n.precision;g.precision!==null&&(ee=n.getMaxPrecision(g.precision),ee!==g.precision&&je("WebGLProgram.getParameters:",g.precision,"not supported, using",ee,"instead."));let re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,we=re!==void 0?re.length:0,Ee=0;X.morphAttributes.position!==void 0&&(Ee=1),X.morphAttributes.normal!==void 0&&(Ee=2),X.morphAttributes.color!==void 0&&(Ee=3);let lt,oe,Re,ge;if(ue){let Me=Yi[ue];lt=Me.vertexShader,oe=Me.fragmentShader}else{lt=g.vertexShader,oe=g.fragmentShader;let Me=o.getVertexShaderStage(g),et=o.getFragmentShaderStage(g);o.update(g,Me,et),Re=Me.id,ge=et.id}let Le=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),We=D.isInstancedMesh===!0,ht=D.isBatchedMesh===!0,Ze=!!g.map,St=!!g.matcap,bt=!!Z,ct=bt&&Z.isPMREMTexture===!0,U=!!g.aoMap,ae=!!g.lightMap,me=!!g.bumpMap&&g.wireframe===!1,Se=!!g.normalMap,De=!!g.displacementMap,Je=!!g.emissiveMap,mt=!!g.metalnessMap,wt=!!g.roughnessMap,vt=g.anisotropy>0,B=g.clearcoat>0,kt=g.diffuseRoughness>0,Rt=g.dispersion>0,Nt=g.retroreflectivity>0,Te=g.iridescence>0,Gt=g.sheen>0,Fe=g.transmission>0,tt=vt&&!!g.anisotropyMap,S=B&&!!g.clearcoatMap,y=B&&!!g.clearcoatNormalMap,G=B&&!!g.clearcoatRoughnessMap,q=kt&&!!g.diffuseRoughnessMap,J=Te&&!!g.iridescenceMap,_e=Te&&!!g.iridescenceThicknessMap,be=Gt&&!!g.sheenColorMap,ie=Gt&&!!g.sheenRoughnessMap,se=!!g.specularMap,Ce=!!g.specularColorMap,ze=!!g.specularIntensityMap,N=Fe&&!!g.transmissionMap,ne=Fe&&!!g.thicknessMap,de=!!g.gradientMap,ve=!!g.alphaMap,Ie=g.alphaTest>0,Ne=!!g.alphaHash,Qe=!!g.extensions,fe=Vi;g.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(fe=s.toneMapping);let nt=ct?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Ge={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:lt,fragmentShader:oe,defines:g.defines,customVertexShaderID:Re,customFragmentShaderID:ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ee,batching:ht,batchingColor:ht&&D._colorsTexture!==null,instancing:We,instancingColor:We&&D.instanceColor!==null,instancingMorph:We&&D.morphTexture!==null,outputColorSpace:Le===null?s.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ze,matcap:St,envMap:bt,envMapMode:bt&&Z.mapping,envMapPMREM:ct,envMapMaxLod:ct?nt.length-1:null,envMapSize:ct?nt[0].width:null,aoMap:U,lightMap:ae,bumpMap:me,normalMap:Se,displacementMap:De,emissiveMap:Je,normalMapObjectSpace:Se&&g.normalMapType===cf,normalMapTangentSpace:Se&&g.normalMapType===tc,packedNormalMap:Se&&g.normalMapType===tc&&mv(g.normalMap.format),metalnessMap:mt,roughnessMap:wt,anisotropy:vt,anisotropyMap:tt,clearcoat:B,clearcoatMap:S,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:kt,diffuseRoughnessMap:q,dispersion:Rt,retroreflection:Nt,iridescence:Te,iridescenceMap:J,iridescenceThicknessMap:_e,sheen:Gt,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Ce,specularIntensityMap:ze,transmission:Fe,transmissionMap:N,thicknessMap:ne,gradientMap:de,opaque:g.transparent===!1&&g.blending===zr&&g.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ie,alphaHash:Ne,combine:g.combine,mapUv:Ze&&f(g.map.channel),aoMapUv:U&&f(g.aoMap.channel),lightMapUv:ae&&f(g.lightMap.channel),bumpMapUv:me&&f(g.bumpMap.channel),normalMapUv:Se&&f(g.normalMap.channel),displacementMapUv:De&&f(g.displacementMap.channel),emissiveMapUv:Je&&f(g.emissiveMap.channel),metalnessMapUv:mt&&f(g.metalnessMap.channel),roughnessMapUv:wt&&f(g.roughnessMap.channel),anisotropyMapUv:tt&&f(g.anisotropyMap.channel),clearcoatMapUv:S&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(g.sheenRoughnessMap.channel),specularMapUv:se&&f(g.specularMap.channel),specularColorMapUv:Ce&&f(g.specularColorMap.channel),specularIntensityMapUv:ze&&f(g.specularIntensityMap.channel),transmissionMapUv:N&&f(g.transmissionMap.channel),thicknessMapUv:ne&&f(g.thicknessMap.channel),alphaMapUv:ve&&f(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Se||vt),vertexNormals:!!X.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(Ze||ve),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||X.attributes.normal===void 0&&Se===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ze&&g.map.isVideoTexture===!0&&At.getTransfer(g.map.colorSpace)===zt,decodeVideoTextureEmissive:Je&&g.emissiveMap.isVideoTexture===!0&&At.getTransfer(g.emissiveMap.colorSpace)===zt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qn,flipSided:g.side===Xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&g.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function b(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)M.push(O),M.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(p(M,g),m(M,g)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function E(g){let M=d[g.type],O;if(M){let _=Yi[M];O=Mf.clone(_.uniforms)}else O=g.uniforms;return O}function R(g,M){let O=u.get(M);return O!==void 0?++O.usedTimes:(O=new fv(s,M,g,i),c.push(O),u.set(M,O)),O}function A(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:E,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:T}}function xv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function _v(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Hf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,b,p,m){let E=s[e];return E===void 0?(E={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:m},s[e]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=x,E.materialVariant=a(d),E.groupOrder=b,E.renderOrder=d.renderOrder,E.z=p,E.group=m),e++,E}function l(d,f,x,b,p,m,E){E.reversedDepth===!0&&(p=-p);let R=o(d,f,x,b,p,m);x.transmission>0?n.push(R):x.transparent===!0?i.push(R):t.push(R)}function c(d,f,x,b,p,m){let E=o(d,f,x,b,p,m);x.transmission>0?n.unshift(E):x.transparent===!0?i.unshift(E):t.unshift(E)}function u(d,f){t.length>1&&t.sort(d||_v),n.length>1&&n.sort(f||Hf),i.length>1&&i.sort(f||Hf)}function h(){for(let d=e,f=s.length;d<f;d++){let x=s[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function vv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Vf,s.set(n,[a])):i>=r.length?(a=new Vf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function yv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new st};break;case"SpotLight":t={position:new V,direction:new V,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Mv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Sv=0;function bv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wv(s){let e=new yv,t=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,r=new ft,a=new ft;function o(c){let u=0,h=0,d=0,f=0,x=0,b=0,p=0,m=0,E=0,R=0,A=0,C=0,T=0,g=0,M=0,O=0;c.sort(bv);for(let D=0,W=c.length;D<W;D++){let F=c[D],X=F.color,j=F.intensity,ce=F.distance,Z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Wi?Z=F.shadow.map.texture:Z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=X.r*j,h+=X.g*j,d+=X.b*j;else if(F.isSunLight){let ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ee=F.shadow,re=t.get(F);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[x]=re,n.sunShadowMap[x]=Z;let we=ee.getViewportCount();for(let Ee=0;Ee<we;Ee++)n.sunShadowMatrix[b+Ee]=ee.getMatrix(Ee),n.sunShadowCascade[b+Ee]=ee._cascadeData[Ee];b+=we,x++}n.sun[f]=ue,f++}else if(F.isDirectionalLight){let ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ee=F.shadow,re=t.get(F);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,n.directionalShadow[p]=re,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=F.shadow.matrix,C++}n.directional[p]=ue,p++}else if(F.isSpotLight){let ue=e.get(F);ue.position.setFromMatrixPosition(F.matrixWorld),ue.color.copy(X).multiplyScalar(j),ue.distance=ce,ue.coneCos=Math.cos(F.angle),ue.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ue.decay=F.decay,n.spot[E]=ue;let ee=F.shadow;if(F.map&&(n.spotLightMap[M]=F.map,M++,ee.updateMatrices(F),F.castShadow&&O++),n.spotLightMatrix[E]=ee.matrix,F.castShadow){let re=t.get(F);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,n.spotShadow[E]=re,n.spotShadowMap[E]=Z,g++}E++}else if(F.isRectAreaLight){let ue=e.get(F);ue.color.copy(X).multiplyScalar(j),ue.halfWidth.set(F.width*.5,0,0),ue.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=ue,R++}else if(F.isPointLight){let ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),ue.distance=F.distance,ue.decay=F.decay,F.castShadow){let ee=F.shadow,re=t.get(F);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,re.shadowCameraNear=ee.camera.near,re.shadowCameraFar=ee.camera.far,n.pointShadow[m]=re,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=F.shadow.matrix,T++}n.point[m]=ue,m++}else if(F.isHemisphereLight){let ue=e.get(F);ue.skyColor.copy(F.color).multiplyScalar(j),ue.groundColor.copy(F.groundColor).multiplyScalar(j),n.hemi[A]=ue,A++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let _=n.hash;(_.sunLength!==f||_.directionalLength!==p||_.pointLength!==m||_.spotLength!==E||_.rectAreaLength!==R||_.hemiLength!==A||_.numSunShadows!==x||_.numDirectionalShadows!==C||_.numPointShadows!==T||_.numSpotShadows!==g||_.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=R,n.point.length=m,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,_.sunLength=f,_.directionalLength=p,_.pointLength=m,_.spotLength=E,_.rectAreaLength=R,_.hemiLength=A,_.numSunShadows=x,_.numDirectionalShadows=C,_.numPointShadows=T,_.numSpotShadows=g,_.numSpotMaps=M,n.version=Sv++)}function l(c,u){let h=0,d=0,f=0,x=0,b=0,p=0,m=u.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){let A=c[E];if(A.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),h++}else if(A.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(m),d++}else if(A.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(m),x++}else if(A.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(A.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Gf(s){let e=new wv(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gf(s),e.set(i,[o])):r>=a.length?(o=new Gf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,Rv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Cv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Wf=new ft,Ja=new V,qu=new V;function Iv(s,e,t){let n=new Es,i=new at,r=new at,a=new yt,o=new rl,l=new al,c={},u=t.maxTextureSize,h={[gi]:Xn,[Xn]:gi,[qn]:qn},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Gn;x.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _n(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let m=this.type;this.render=function(T,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Hd&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);let O=s.getRenderTarget(),_=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),W=s.state;W.setBlending($s),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let F=m!==this.type;F&&g.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(j=>j.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,j=T.length;X<j;X++){let ce=T[X],Z=ce.shadow;if(Z===void 0){je("WebGLShadowMap:",ce,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let ue=Z.getFrameExtents();i.multiply(ue),r.copy(Z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ue.x),i.x=r.x*ue.x,Z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ue.y),i.y=r.y*ue.y,Z.mapSize.y=r.y));let ee=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ee,Z.map===null||F===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Br){if(ce.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new En(i.x,i.y,{format:Wi,type:Kn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),Z.map.texture.name=ce.name+".shadowMap",Z.map.depthTexture=new cs(i.x,i.y,Yn),Z.map.depthTexture.name=ce.name+".shadowMapDepth",Z.map.depthTexture.format=Bi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Jt,Z.map.depthTexture.magFilter=Jt}else ce.isPointLight?(Z.map=new Qa(i.x),Z.map.depthTexture=new Ta(i.x,Ri)):(Z.map=new En(i.x,i.y),Z.map.depthTexture=new cs(i.x,i.y,Ri)),Z.map.depthTexture.name=ce.name+".shadowMap",Z.map.depthTexture.format=Bi,this.type===Oa?(Z.map.depthTexture.compareFunction=ee?Nu:Du,Z.map.depthTexture.minFilter=Kt,Z.map.depthTexture.magFilter=Kt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Jt,Z.map.depthTexture.magFilter=Jt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let re=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ce.isPointLight!==!0&&Z.updateMatrices(ce,M);let we=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:M.layers;for(let Ee=0;Ee<re;Ee++){let lt=Z.getCamera(Ee);if(ce.isPointLight){let oe=Z.camera,Re=Z.matrix,ge=ce.distance||oe.far;ge!==oe.far&&(oe.far=ge,oe.updateProjectionMatrix()),Ja.setFromMatrixPosition(ce.matrixWorld),oe.position.copy(Ja),qu.copy(oe.position),qu.add(Rv[Ee]),oe.up.copy(Cv[Ee]),oe.lookAt(qu),oe.updateMatrixWorld(),Re.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Wf.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Wf,oe.coordinateSystem,oe.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(Z.map),s.clear());let oe=Z.getViewport(Ee);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),W.viewport(a)}n=Z.getFrustum(Ee),A(g,M,lt,ce,we,this.type)}Z.isPointLightShadow!==!0&&this.type===Br&&E(Z,M),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(O,_,D)};function E(T,g){let M=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new En(i.x,i.y,{format:Wi,type:Kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(g,null,M,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(g,null,M,f,b,null)}function R(T,g,M,O){let _=null,D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)_=D;else if(_=M.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=_.uuid,F=g.uuid,X=c[W];X===void 0&&(X={},c[W]=X);let j=X[F];j===void 0&&(j=_.clone(),X[F]=j,g.addEventListener("dispose",C)),_=j}if(_.visible=g.visible,_.wireframe=g.wireframe,O===Br?_.side=g.shadowSide!==null?g.shadowSide:g.side:_.side=g.shadowSide!==null?g.shadowSide:h[g.side],_.alphaMap=g.alphaMap,_.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,_.map=g.map,_.clipShadows=g.clipShadows,_.clippingPlanes=g.clippingPlanes,_.clipIntersection=g.clipIntersection,_.displacementMap=g.displacementMap,_.displacementScale=g.displacementScale,_.displacementBias=g.displacementBias,_.wireframeLinewidth=g.wireframeLinewidth,_.linewidth=g.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=s.properties.get(_);W.light=M}return _}function A(T,g,M,O,_,D){if(T.visible===!1)return;if(T.layers.test(_)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Br)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let X=e.update(T),j=T.material;if(Array.isArray(j)){let ce=X.groups;for(let Z=0,ue=ce.length;Z<ue;Z++){let ee=ce[Z],re=j[ee.materialIndex];if(re&&re.visible){let we=R(T,re,O,D);T.onBeforeShadow(s,T,g,M,X,we,ee),s.renderBufferDirect(M,null,X,we,T,ee),T.onAfterShadow(s,T,g,M,X,we,ee)}}}else if(j.visible){let ce=R(T,j,O,D);T.onBeforeShadow(s,T,g,M,X,ce,null),s.renderBufferDirect(M,null,X,ce,T,null),T.onAfterShadow(s,T,g,M,X,ce,null)}}let F=T.children;for(let X=0,j=F.length;X<j;X++)A(F[X],g,M,O,_,D)}function C(T){T.target.removeEventListener("dispose",C);for(let M in c){let O=c[M],_=T.target.uuid;_ in O&&(O[_].dispose(),delete O[_])}}}function Pv(s,e){function t(){let N=!1,ne=new yt,de=null,ve=new yt(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!N&&(s.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){N=Ie},setClear:function(Ie,Ne,Qe,fe,nt){nt===!0&&(Ie*=fe,Ne*=fe,Qe*=fe),ne.set(Ie,Ne,Qe,fe),ve.equals(ne)===!1&&(s.clearColor(Ie,Ne,Qe,fe),ve.copy(ne))},reset:function(){N=!1,de=null,ve.set(-1,0,0,0)}}}function n(){let N=!1,ne=!1,de=null,ve=null,Ie=null;return{setReversed:function(Ne){if(ne!==Ne){let Qe=e.get("EXT_clip_control");Ne?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ne=Ne;let fe=Ie;Ie=null,this.setClear(fe)}},getReversed:function(){return ne},setTest:function(Ne){Ne?xe(s.DEPTH_TEST):We(s.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!N&&(s.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(ne&&(Ne=vf[Ne]),ve!==Ne){switch(Ne){case Xo:s.depthFunc(s.NEVER);break;case qo:s.depthFunc(s.ALWAYS);break;case Yo:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case Ko:s.depthFunc(s.EQUAL);break;case $o:s.depthFunc(s.GEQUAL);break;case Zo:s.depthFunc(s.GREATER);break;case Jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){Ie!==Ne&&(Ie=Ne,ne&&(Ne=1-Ne),s.clearDepth(Ne))},reset:function(){N=!1,de=null,ve=null,Ie=null,ne=!1}}}function i(){let N=!1,ne=null,de=null,ve=null,Ie=null,Ne=null,Qe=null,fe=null,nt=null;return{setTest:function(Ge){N||(Ge?xe(s.STENCIL_TEST):We(s.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!N&&(s.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,Me,et){(de!==Ge||ve!==Me||Ie!==et)&&(s.stencilFunc(Ge,Me,et),de=Ge,ve=Me,Ie=et)},setOp:function(Ge,Me,et){(Ne!==Ge||Qe!==Me||fe!==et)&&(s.stencilOp(Ge,Me,et),Ne=Ge,Qe=Me,fe=et)},setLocked:function(Ge){N=Ge},setClear:function(Ge){nt!==Ge&&(s.clearStencil(Ge),nt=Ge)},reset:function(){N=!1,ne=null,de=null,ve=null,Ie=null,Ne=null,Qe=null,fe=null,nt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],b=null,p=!1,m=null,E=null,R=null,A=null,C=null,T=null,g=null,M=new st(0,0,0),O=0,_=!1,D=null,W=null,F=null,X=null,j=null,ce=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ue=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Z=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Z=ue>=2);let re=null,we={},Ee=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),oe=new yt().fromArray(Ee),Re=new yt().fromArray(lt);function ge(N,ne,de,ve){let Ie=new Uint8Array(4),Ne=s.createTexture();s.bindTexture(N,Ne),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<de;Qe++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(ne+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return Ne}let Le={};Le[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),Le[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Le[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(s.DEPTH_TEST),a.setFunc(_r),Se(!1),De(fu),xe(s.CULL_FACE),ae($s);function xe(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function We(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function ht(N,ne){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ne&&d[s.READ_FRAMEBUFFER]===ne?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ne),d[s.DRAW_FRAMEBUFFER]=ne,d[s.READ_FRAMEBUFFER]=ne,!0):d[N]===ne?!1:(s.bindFramebuffer(N,ne),d[N]=ne,!0)}function Ze(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function St(N,ne){let de=x,ve=!1;if(N){de=f.get(ne),de===void 0&&(de=[],f.set(ne,de));let Ie=N.textures;if(de.length!==Ie.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Ne=0,Qe=Ie.length;Ne<Qe;Ne++)de[Ne]=s.COLOR_ATTACHMENT0+Ne;de.length=Ie.length,ve=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,ve=!0);ve&&s.drawBuffers(de)}function bt(N){return b!==N?(s.useProgram(N),b=N,!0):!1}let ct={[Zs]:s.FUNC_ADD,[Vd]:s.FUNC_SUBTRACT,[Gd]:s.FUNC_REVERSE_SUBTRACT};ct[Wd]=s.MIN,ct[Xd]=s.MAX;let U={[gl]:s.ZERO,[Ba]:s.ONE,[qd]:s.SRC_COLOR,[xu]:s.SRC_ALPHA,[jd]:s.SRC_ALPHA_SATURATE,[Zd]:s.DST_COLOR,[Kd]:s.DST_ALPHA,[Yd]:s.ONE_MINUS_SRC_COLOR,[za]:s.ONE_MINUS_SRC_ALPHA,[Jd]:s.ONE_MINUS_DST_COLOR,[$d]:s.ONE_MINUS_DST_ALPHA,[Qd]:s.CONSTANT_COLOR,[ef]:s.ONE_MINUS_CONSTANT_COLOR,[tf]:s.CONSTANT_ALPHA,[nf]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(N,ne,de,ve,Ie,Ne,Qe,fe,nt,Ge){if(N===$s){p===!0&&(We(s.BLEND),p=!1);return}if(p===!1&&(xe(s.BLEND),p=!0),N!==ml){if(N!==m||Ge!==_){if((E!==Zs||C!==Zs)&&(s.blendEquation(s.FUNC_ADD),E=Zs,C=Zs),Ge)switch(N){case zr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pu:s.blendFunc(s.ONE,s.ONE);break;case mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}R=null,A=null,T=null,g=null,M.set(0,0,0),O=0,m=N,_=Ge}return}Ie=Ie||ne,Ne=Ne||de,Qe=Qe||ve,(ne!==E||Ie!==C)&&(s.blendEquationSeparate(ct[ne],ct[Ie]),E=ne,C=Ie),(de!==R||ve!==A||Ne!==T||Qe!==g)&&(s.blendFuncSeparate(U[de],U[ve],U[Ne],U[Qe]),R=de,A=ve,T=Ne,g=Qe),(fe.equals(M)===!1||nt!==O)&&(s.blendColor(fe.r,fe.g,fe.b,nt),M.copy(fe),O=nt),m=N,_=!1}function me(N,ne){N.side===qn?We(s.CULL_FACE):xe(s.CULL_FACE);let de=N.side===Xn;ne&&(de=!de),Se(de),N.blending===zr&&N.transparent===!1?ae($s):ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):We(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function De(N){N!==zd?(xe(s.CULL_FACE),N!==W&&(N===fu?s.cullFace(s.BACK):N===kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):We(s.CULL_FACE),W=N}function Je(N){N!==F&&(Z&&s.lineWidth(N),F=N)}function mt(N,ne,de){N?(xe(s.POLYGON_OFFSET_FILL),(X!==ne||j!==de)&&(X=ne,j=de,a.getReversed()&&(ne=-ne,de=-de),s.polygonOffset(ne,de))):We(s.POLYGON_OFFSET_FILL)}function wt(N){N?xe(s.SCISSOR_TEST):We(s.SCISSOR_TEST)}function vt(N){N===void 0&&(N=s.TEXTURE0+ce-1),re!==N&&(s.activeTexture(N),re=N)}function B(N,ne,de){de===void 0&&(re===null?de=s.TEXTURE0+ce-1:de=re);let ve=we[de];ve===void 0&&(ve={type:void 0,texture:void 0},we[de]=ve),(ve.type!==N||ve.texture!==ne)&&(re!==de&&(s.activeTexture(de),re=de),s.bindTexture(N,ne||Le[N]),ve.type=N,ve.texture=ne)}function kt(){let N=we[re];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Rt(){try{s.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Te(){try{s.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Gt(){try{s.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Fe(){try{s.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function tt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function S(){try{s.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function y(){try{s.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function G(){try{s.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function q(){try{s.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function J(N){return h[N]!==void 0?h[N]:s.getParameter(N)}function _e(N,ne){h[N]!==ne&&(s.pixelStorei(N,ne),h[N]=ne)}function be(N){oe.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),oe.copy(N))}function ie(N){Re.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Re.copy(N))}function se(N,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let ve=de.get(N);ve===void 0&&(ve=s.getUniformBlockIndex(ne,N.name),s.uniformBlockBinding(ne,ve,ve),de.set(N,ve))}function Ce(N,ne,de){let Ie=c.get(ne).get(N);l[Ie]!==de&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ie,de),l[Ie]=de)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,we={},d={},l={},f=new WeakMap,x=[],b=null,p=!1,m=null,E=null,R=null,A=null,C=null,T=null,g=null,M=new st(0,0,0),O=0,_=!1,D=null,W=null,F=null,X=null,j=null,oe.set(0,0,s.canvas.width,s.canvas.height),Re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:We,bindFramebuffer:ht,getBoundFramebuffer:Ze,drawBuffers:St,useProgram:bt,setBlending:ae,setMaterial:me,setFlipSided:Se,setCullFace:De,setLineWidth:Je,setPolygonOffset:mt,setScissorTest:wt,activeTexture:vt,bindTexture:B,unbindTexture:kt,compressedTexImage2D:Rt,compressedTexImage3D:Nt,texImage2D:G,texImage3D:q,pixelStorei:_e,getParameter:J,updateUBOMapping:se,uniformBlockBinding:Ce,texStorage2D:S,texStorage3D:y,texSubImage2D:Te,texSubImage3D:Gt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:tt,scissor:be,viewport:ie,reset:ze}}function Lv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,b=new FinalizationRegistry(S=>x.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,y){return p?new OffscreenCanvas(S,y):Mr("canvas")}function E(S,y,G){let q=1,J=tt(S);if((J.width>G||J.height>G)&&(q=G/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let _e=Math.floor(q*J.width),be=Math.floor(q*J.height);d===void 0&&(d=m(_e,be));let ie=y?m(_e,be):d;return ie.width=_e,ie.height=be,ie.getContext("2d").drawImage(S,0,0,_e,be),je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+_e+"x"+be+")."),ie}else return"data"in S&&je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function R(S){return S.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function A(S){s.generateMipmap(S)}function C(S){return S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?s.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(S,y,G,q,J,_e=!1){if(S!==null){if(s[S]!==void 0)return s[S];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let be;q&&(be=e.get("EXT_texture_norm16"),be||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=y;if(y===s.RED&&(G===s.FLOAT&&(ie=s.R32F),G===s.HALF_FLOAT&&(ie=s.R16F),G===s.UNSIGNED_BYTE&&(ie=s.R8),G===s.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),G===s.SHORT&&be&&(ie=be.R16_SNORM_EXT)),y===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.R8UI),G===s.UNSIGNED_SHORT&&(ie=s.R16UI),G===s.UNSIGNED_INT&&(ie=s.R32UI),G===s.BYTE&&(ie=s.R8I),G===s.SHORT&&(ie=s.R16I),G===s.INT&&(ie=s.R32I)),y===s.RG&&(G===s.FLOAT&&(ie=s.RG32F),G===s.HALF_FLOAT&&(ie=s.RG16F),G===s.UNSIGNED_BYTE&&(ie=s.RG8),G===s.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),G===s.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RG8UI),G===s.UNSIGNED_SHORT&&(ie=s.RG16UI),G===s.UNSIGNED_INT&&(ie=s.RG32UI),G===s.BYTE&&(ie=s.RG8I),G===s.SHORT&&(ie=s.RG16I),G===s.INT&&(ie=s.RG32I)),y===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),G===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),G===s.UNSIGNED_INT&&(ie=s.RGB32UI),G===s.BYTE&&(ie=s.RGB8I),G===s.SHORT&&(ie=s.RGB16I),G===s.INT&&(ie=s.RGB32I)),y===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),G===s.UNSIGNED_INT&&(ie=s.RGBA32UI),G===s.BYTE&&(ie=s.RGBA8I),G===s.SHORT&&(ie=s.RGBA16I),G===s.INT&&(ie=s.RGBA32I)),y===s.RGB&&(G===s.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),G===s.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),y===s.RGBA){let se=_e?pa:At.getTransfer(J);G===s.FLOAT&&(ie=s.RGBA32F),G===s.HALF_FLOAT&&(ie=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ie=se===zt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),G===s.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(S,y){let G;return S?y===null||y===Ri||y===js?G=s.DEPTH24_STENCIL8:y===Yn?G=s.DEPTH32F_STENCIL8:y===Hr&&(G=s.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===js?G=s.DEPTH_COMPONENT24:y===Yn?G=s.DEPTH_COMPONENT32F:y===Hr&&(G=s.DEPTH_COMPONENT16),G}function M(S,y){return R(S)===!0||S.isFramebufferTexture&&S.minFilter!==Jt&&S.minFilter!==Kt?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function O(S){let y=new WeakRef(S);n.get(S).__ref=y,x.add(y),b.register(S,y,y)}function _(S){let y=n.get(S).__ref;y!==void 0&&(x.delete(y),b.unregister(y))}function D(S){F(S.target)}function W(S){X(S.target)}function F(S){S.removeEventListener("dispose",D),_(S),ce(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&h.delete(S)}function X(S){S.removeEventListener("dispose",W),_(S),ue(S)}function j(){for(let S of x){let y=S.deref();y!==void 0&&(y.isRenderTarget===!0?X(y):F(y))}x.clear(),h.clear()}function ce(S){let y=n.get(S);if(y.__webglInit===void 0)return;let G=S.source,q=f.get(G);if(q){let J=q[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&Z(S),Object.keys(q).length===0&&f.delete(G)}n.remove(S)}function Z(S){let y=n.get(S);s.deleteTexture(y.__webglTexture);let G=S.source,q=f.get(G);delete q[y.__cacheKey],a.memory.textures--}function ue(S){let y=n.get(S);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=S.depthTexture;if(G&&G.renderTarget===S&&F(G),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let _e=0;_e<y.__webglFramebuffer[J].length;_e++)s.deleteFramebuffer(y.__webglFramebuffer[J][_e]);else s.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)s.deleteFramebuffer(y.__webglFramebuffer[J]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let q=S.textures;for(let J=0,_e=q.length;J<_e;J++){let be=n.get(q[J]);be.__webglTexture&&(s.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(q[J])}n.remove(S)}let ee=0;function re(){ee=0}function we(){return ee}function Ee(S){ee=S}function lt(){let S=ee;return S>=i.maxTextures&&je("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+i.maxTextures),ee+=1,S}function oe(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.mipmapsAutoUpdate),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function Re(S,y){let G=n.get(S);if(S.isVideoTexture&&Gt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&G.__version!==S.version){let q=S.image;if(q===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(G,S,y);return}}else S.isExternalTexture&&(G.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+y)}function ge(S,y){let G=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){ae(G,S,y);return}else S.isExternalTexture&&(G.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+y)}function Le(S,y){let G=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){ae(G,S,y);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+y)}function xe(S,y){let G=n.get(S);if(S.version>0&&G.__version!==S.version){me(G,S,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+y)}let We={[Oi]:s.REPEAT,[kn]:s.CLAMP_TO_EDGE,[vr]:s.MIRRORED_REPEAT},ht={[Jt]:s.NEAREST,[kr]:s.NEAREST_MIPMAP_NEAREST,[Va]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[xl]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},Ze={[hf]:s.NEVER,[Uu]:s.ALWAYS,[df]:s.LESS,[Du]:s.LEQUAL,[ff]:s.EQUAL,[Nu]:s.GEQUAL,[pf]:s.GREATER,[mf]:s.NOTEQUAL};function St(S,y){let G=y.magFilter,q=y.minFilter;if(y.type===Yn&&y.format!==Bi&&y.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((G!==Jt||q!==Jt&&q!==kr)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Jt,q=q!==Jt&&q!==Kt&&y.mipmaps.length>0?kr:Jt),s.texParameteri(S,s.TEXTURE_WRAP_S,We[y.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,We[y.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,We[y.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,ht[G]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,ht[q]),y.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,Ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==Va&&y.minFilter!==xi||y.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(S,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function bt(S,y){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",D),O(y));let q=y.source,J=f.get(q);J===void 0&&(J={},f.set(q,J));let _e=oe(y);if(_e!==S.__cacheKey){J[_e]===void 0&&(J[_e]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),J[_e].usedTimes++;let be=J[S.__cacheKey];be!==void 0&&(J[S.__cacheKey].usedTimes--,be.usedTimes===0&&Z(y)),S.__cacheKey=_e,S.__webglTexture=J[_e].texture}return G}function ct(S,y,G){return Math.floor(Math.floor(S/G)/y)}function U(S,y,G,q){let _e=S.updateRanges;if(_e.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,G,q,y.data);else{_e.sort((ze,N)=>ze.start-N.start);let be=0;for(let ze=1;ze<_e.length;ze++){let N=_e[be],ne=_e[ze],de=N.start+N.count,ve=ct(ne.start,y.width,4),Ie=ct(N.start,y.width,4);ne.start<=de+1&&ve===Ie&&ct(ne.start+ne.count-1,y.width,4)===ve?N.count=Math.max(N.count,ne.start+ne.count-N.start):(++be,_e[be]=ne)}_e.length=be+1;let ie=t.getParameter(s.UNPACK_ROW_LENGTH),se=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let ze=0,N=_e.length;ze<N;ze++){let ne=_e[ze],de=Math.floor(ne.start/4),ve=Math.ceil(ne.count/4),Ie=de%y.width,Ne=Math.floor(de/y.width),Qe=ve,fe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(s.TEXTURE_2D,0,Ie,Ne,Qe,fe,G,q,y.data)}S.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ie),t.pixelStorei(s.UNPACK_SKIP_PIXELS,se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function ae(S,y,G){let q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=s.TEXTURE_3D);let J=bt(S,y),_e=y.source;t.bindTexture(q,S.__webglTexture,s.TEXTURE0+G);let be=n.get(_e);if(_e.version!==be.__version||J===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let fe=At.getPrimaries(At.workingColorSpace),nt=y.colorSpace===_i?null:At.getPrimaries(y.colorSpace),Ge=y.colorSpace===_i||fe===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let se=E(y.image,!1,i.maxTextureSize);se=Fe(y,se);let Ce=r.convert(y.format,y.colorSpace),ze=r.convert(y.type),N=T(y.internalFormat,Ce,ze,y.normalized,y.colorSpace,y.isVideoTexture);St(q,y);let ne,de=y.mipmaps,ve=y.isVideoTexture!==!0,Ie=be.__version===void 0||J===!0,Ne=_e.dataReady,Qe=M(y,se);if(y.isDepthTexture)N=g(y.format===Gi,y.type),Ie&&(ve?t.texStorage2D(s.TEXTURE_2D,1,N,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,N,se.width,se.height,0,Ce,ze,null));else if(y.isDataTexture)if(de.length>0){ve&&Ie&&t.texStorage2D(s.TEXTURE_2D,Qe,N,de[0].width,de[0].height);for(let fe=0,nt=de.length;fe<nt;fe++)ne=de[fe],ve?Ne&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ne.width,ne.height,Ce,ze,ne.data):t.texImage2D(s.TEXTURE_2D,fe,N,ne.width,ne.height,0,Ce,ze,ne.data);y.generateMipmaps=!1}else ve?(Ie&&t.texStorage2D(s.TEXTURE_2D,Qe,N,se.width,se.height),Ne&&U(y,se,Ce,ze)):t.texImage2D(s.TEXTURE_2D,0,N,se.width,se.height,0,Ce,ze,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ve&&Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,N,de[0].width,de[0].height,se.depth);for(let fe=0,nt=de.length;fe<nt;fe++)if(ne=de[fe],y.format!==ii)if(Ce!==null)if(ve){if(Ne)if(y.layerUpdates.size>0){let Ge=Wu(ne.width,ne.height,y.format,y.type);for(let Me of y.layerUpdates){let et=ne.data.subarray(Me*Ge/ne.data.BYTES_PER_ELEMENT,(Me+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Me,ne.width,ne.height,1,Ce,et)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,se.depth,Ce,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,N,ne.width,ne.height,se.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,se.depth,Ce,ze,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,N,ne.width,ne.height,se.depth,0,Ce,ze,ne.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ve&&Ie&&t.texStorage2D(s.TEXTURE_2D,Qe,N,de[0].width,de[0].height);for(let fe=0,nt=de.length;fe<nt;fe++)ne=de[fe],y.format!==ii?Ce!==null?ve?Ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,ne.width,ne.height,Ce,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,N,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ne&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ne.width,ne.height,Ce,ze,ne.data):t.texImage2D(s.TEXTURE_2D,fe,N,ne.width,ne.height,0,Ce,ze,ne.data)}else if(y.isDataArrayTexture)if(ve){if(Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,N,se.width,se.height,se.depth),Ne)if(y.layerUpdates.size>0){let fe=Wu(se.width,se.height,y.format,y.type);for(let nt of y.layerUpdates){let Ge=se.data.subarray(nt*fe/se.data.BYTES_PER_ELEMENT,(nt+1)*fe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,se.width,se.height,1,Ce,ze,Ge)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ce,ze,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,se.width,se.height,se.depth,0,Ce,ze,se.data);else if(y.isData3DTexture)ve?(Ie&&t.texStorage3D(s.TEXTURE_3D,Qe,N,se.width,se.height,se.depth),Ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ce,ze,se.data)):t.texImage3D(s.TEXTURE_3D,0,N,se.width,se.height,se.depth,0,Ce,ze,se.data);else if(y.isFramebufferTexture){if(Ie)if(ve)t.texStorage2D(s.TEXTURE_2D,Qe,N,se.width,se.height);else{let fe=se.width,nt=se.height;for(let Ge=0;Ge<Qe;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,N,fe,nt,0,Ce,ze,null),fe>>=1,nt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let fe=s.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==fe){fe.appendChild(se),h.add(y),fe.onpaint=et=>{let Ot=et.changedElements;for(let Rn of h)Ot.includes(Rn.image)&&(Rn.needsUpdate=!0)},fe.requestPaint();return}let nt;try{nt=fe.getElementImageDefaultSize(se)}catch(et){if(et.name!=="InvalidStateError")throw et;fe.requestPaint();return}let Ge=Math.ceil(nt.width),Me=Math.ceil(nt.height);if(Ge===0||Me===0)return;(Ie||S.__width!==Ge||S.__height!==Me)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ge,Me,0,s.RGBA,s.UNSIGNED_BYTE,null),S.__width=Ge,S.__height=Me),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,se,{width:Ge,height:Me}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(ve&&Ie){let fe=tt(de[0]);t.texStorage2D(s.TEXTURE_2D,Qe,N,fe.width,fe.height)}for(let fe=0,nt=de.length;fe<nt;fe++)ne=de[fe],ve?Ne&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ce,ze,ne):t.texImage2D(s.TEXTURE_2D,fe,N,Ce,ze,ne);y.generateMipmaps=!1}else if(ve){if(Ie){let fe=tt(se);t.texStorage2D(s.TEXTURE_2D,Qe,N,fe.width,fe.height)}Ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,ze,se)}else t.texImage2D(s.TEXTURE_2D,0,N,Ce,ze,se);R(y)&&y.mipmapsAutoUpdate===!0&&A(q),be.__version=_e.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function me(S,y,G){if(y.image.length!==6)return;let q=bt(S,y),J=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+G);let _e=n.get(J);if(J.version!==_e.__version||q===!0){t.activeTexture(s.TEXTURE0+G);let be=At.getPrimaries(At.workingColorSpace),ie=y.colorSpace===_i?null:At.getPrimaries(y.colorSpace),se=y.colorSpace===_i||be===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,ze=y.image[0]&&y.image[0].isDataTexture,N=[];for(let Me=0;Me<6;Me++)!Ce&&!ze?N[Me]=E(y.image[Me],!0,i.maxCubemapSize):N[Me]=ze?y.image[Me].image:y.image[Me],N[Me]=Fe(y,N[Me]);let ne=N[0],de=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),Ie=T(y.internalFormat,de,ve,y.normalized,y.colorSpace),Ne=y.isVideoTexture!==!0,Qe=_e.__version===void 0||q===!0,fe=J.dataReady,nt=M(y,ne);St(s.TEXTURE_CUBE_MAP,y);let Ge;if(y.isDepthTexture){if(Ie=g(y.format===Gi,y.type),Qe)if(Ne)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ie,ne.width,ne.height);else for(let Me=0;Me<6;Me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,ne.width,ne.height,0,de,ve,null)}else if(Ce){Ne&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Ie,ne.width,ne.height);for(let Me=0;Me<6;Me++){Ge=N[Me].mipmaps;for(let et=0;et<Ge.length;et++){let Ot=Ge[et];y.format!==ii?de!==null?Ne?fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,0,0,Ot.width,Ot.height,de,Ot.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,Ie,Ot.width,Ot.height,0,Ot.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,0,0,Ot.width,Ot.height,de,ve,Ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,Ie,Ot.width,Ot.height,0,de,ve,Ot.data)}}}else{if(Ge=y.mipmaps,Ne&&Qe){Ge.length>0&&nt++;let Me=tt(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Ie,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ze){Ne?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,N[Me].width,N[Me].height,de,ve,N[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,N[Me].width,N[Me].height,0,de,ve,N[Me].data);for(let et=0;et<Ge.length;et++){let Rn=Ge[et].image[Me].image;Ne?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,0,0,Rn.width,Rn.height,de,ve,Rn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,Ie,Rn.width,Rn.height,0,de,ve,Rn.data)}}else{Ne?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de,ve,N[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ie,de,ve,N[Me]);for(let et=0;et<Ge.length;et++){let Ot=Ge[et];Ne?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,0,0,de,ve,Ot.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,Ie,de,ve,Ot.image[Me])}}}R(y)&&y.mipmapsAutoUpdate===!0&&A(s.TEXTURE_CUBE_MAP),_e.__version=J.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function Se(S,y,G,q,J,_e){let be=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),se=T(G.internalFormat,be,ie,G.normalized,G.colorSpace),Ce=n.get(y),ze=n.get(G);if(ze.__renderTarget=y,!Ce.__hasExternalTextures){let N=Math.max(1,y.width>>_e),ne=Math.max(1,y.height>>_e);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,_e,se,N,ne,y.depth,0,be,ie,null):t.texImage2D(J,_e,se,N,ne,0,be,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,S),Te(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,J,ze.__webglTexture,0,Nt(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,J,ze.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(S,y,G){if(s.bindRenderbuffer(s.RENDERBUFFER,S),y.depthBuffer){let q=y.depthTexture,J=q&&q.isDepthTexture?q.type:null,_e=g(y.stencilBuffer,J),be=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(y),_e,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(y),_e,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,_e,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,S)}else{let q=y.textures;for(let J=0;J<q.length;J++){let _e=q[J],be=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),se=T(_e.internalFormat,be,ie,_e.normalized,_e.colorSpace);Te(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(y),se,y.width,y.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(y),se,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,se,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Je(S,y,G){let q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(y.depthTexture);J.__renderTarget=y;let _e=q?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),q?xe(y.depthTexture,0):Re(y.depthTexture,0);let be=J.__webglTexture,ie=Nt(y),se=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,Ce=y.depthTexture.format===Gi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Bi)Te(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,se,be,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,se,be,0);else if(y.depthTexture.format===Gi)Te(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,se,be,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(S){let y=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let q=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=q}if(S.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)Je(y.__webglFramebuffer[q],S,q);else S.texture.mipmaps.length>0?Je(y.__webglFramebuffer[0],S,0):Je(y.__webglFramebuffer,S,0);else if(G){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=s.createRenderbuffer(),De(y.__webglDepthbuffer[q],S,!1);else{let J=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,_e)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),De(y.__webglDepthbuffer,S,!1);else{let J=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(S,y,G){let q=n.get(S);y!==void 0&&Se(q.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&mt(S)}function vt(S){let y=S.texture,G=n.get(S),q=n.get(y);S.addEventListener("dispose",W),O(S);let J=S.textures,_e=S.isWebGLCubeRenderTarget===!0,be=J.length>1;if(be||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=y.version,a.memory.textures++),_e){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let se=0;se<y.mipmaps.length;se++)G.__webglFramebuffer[ie][se]=s.createFramebuffer()}else G.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<y.mipmaps.length;ie++)G.__webglFramebuffer[ie]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(be)for(let ie=0,se=J.length;ie<se;ie++){let Ce=n.get(J[ie]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(S.samples>0&&Te(S)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<J.length;ie++){let se=J[ie];G.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);let Ce=r.convert(se.format,se.colorSpace),ze=r.convert(se.type),N=T(se.internalFormat,Ce,ze,se.normalized,se.colorSpace,S.isXRRenderTarget===!0),ne=Nt(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,N,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),De(G.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),St(s.TEXTURE_CUBE_MAP,y);for(let ie=0;ie<6;ie++)if(y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Se(G.__webglFramebuffer[ie][se],S,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Se(G.__webglFramebuffer[ie],S,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);R(y)?A(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ie=0,se=J.length;ie<se;ie++){let Ce=J[ie],ze=n.get(Ce),N=s.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(N=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,ze.__webglTexture),St(N,Ce),Se(G.__webglFramebuffer,S,Ce,s.COLOR_ATTACHMENT0+ie,N,0),R(Ce)&&A(N)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ie=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),St(ie,y),y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Se(G.__webglFramebuffer[se],S,y,s.COLOR_ATTACHMENT0,ie,se);else Se(G.__webglFramebuffer,S,y,s.COLOR_ATTACHMENT0,ie,0);R(y)?A(ie):y.mipmaps.length>0&&s.texParameteri(ie,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&mt(S)}function B(S){let y=S.textures;for(let G=0,q=y.length;G<q;G++){let J=y[G];if(R(J)&&J.mipmapsAutoUpdate===!0){let _e=C(S),be=n.get(J).__webglTexture;t.bindTexture(_e,be),A(_e),t.unbindTexture()}}}let kt=[];function Rt(S){if(S.samples>0){if(Te(S)===!1){let y=S.textures,G=S.width,q=S.height,J=s.COLOR_BUFFER_BIT,_e=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(S),ie=y.length>1;if(ie)for(let Ce=0;Ce<y.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ce=0;Ce<y.length;Ce++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[Ce]);let ze=n.get(y[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,G,q,0,0,G,q,J,s.NEAREST),l===!0&&(kt.length=0,kt.push(s.COLOR_ATTACHMENT0+Ce),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&kt.push(_e),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Ce=0;Ce<y.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,be.__webglColorRenderbuffer[Ce]);let ze=n.get(y[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let y=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Nt(S){return Math.min(i.maxSamples,S.samples)}function Te(S){let y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Gt(S){let y=a.render.frame;u.get(S)!==y&&(u.set(S,y),S.update())}function Fe(S,y){let G=S.colorSpace,q=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||G!==xn&&G!==_i&&(At.getTransfer(G)===zt?(q!==ii||J!==ni)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",G)),y}function tt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=re,this.getTextureUnits=we,this.setTextureUnits=Ee,this.setTexture2D=Re,this.setTexture2DArray=ge,this.setTexture3D=Le,this.setTextureCube=xe,this.rebindTextures=wt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Te,this.dispose=j}function Dv(s,e){function t(n,i=_i){let r,a=At.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===vl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return s.BYTE;if(n===Eu)return s.SHORT;if(n===Hr)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===Iu)return s.ALPHA;if(n===Pu)return s.RGB;if(n===ii)return s.RGBA;if(n===Bi)return s.DEPTH_COMPONENT;if(n===Gi)return s.DEPTH_STENCIL;if(n===Ml)return s.RED;if(n===Sl)return s.RED_INTEGER;if(n===Wi)return s.RG;if(n===bl)return s.RG_INTEGER;if(n===wl)return s.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===El||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Ya||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Zl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Ql||n===Ka||n===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _n(new Ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends zi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,b=typeof XRWebGLBinding<"u",p=new eh,m={},E=t.getContextAttributes(),R=null,A=null,C=[],T=[],g=new at,M=null,O=null,_=new hn;_.viewport=new yt;let D=new hn;D.viewport=new yt;let W=[_,D],F=new pl,X=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Re=C[oe];return Re===void 0&&(Re=new Tr,C[oe]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(oe){let Re=C[oe];return Re===void 0&&(Re=new Tr,C[oe]=Re),Re.getGripSpace()},this.getHand=function(oe){let Re=C[oe];return Re===void 0&&(Re=new Tr,C[oe]=Re),Re.getHandSpace()};function ce(oe){let Re=T.indexOf(oe.inputSource);if(Re===-1)return;let ge=C[Re];ge!==void 0&&(ge.update(oe.inputSource,oe.frame,c||a),ge.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Z(){i.removeEventListener("select",ce),i.removeEventListener("selectstart",ce),i.removeEventListener("selectend",ce),i.removeEventListener("squeeze",ce),i.removeEventListener("squeezestart",ce),i.removeEventListener("squeezeend",ce),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",ue);for(let oe=0;oe<C.length;oe++){let Re=T[oe];Re!==null&&(T[oe]=null,C[oe].disconnect(Re))}X=null,j=null,p.reset();for(let oe in m)delete m[oe];if(e.setRenderTarget(R),f=null,d=null,h=null,i=null,A=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),O!==null){let oe=O.camera;oe.fov=O.fov,oe.zoom=O.zoom,oe.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",ce),i.addEventListener("selectstart",ce),i.addEventListener("selectend",ce),i.addEventListener("squeeze",ce),i.addEventListener("squeezestart",ce),i.addEventListener("squeezeend",ce),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",ue),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Le=null,xe=null;E.depth&&(xe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=E.stencil?Gi:Bi,Le=E.stencil?js:Ri);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(We),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new En(d.textureWidth,d.textureHeight,{format:ii,type:ni,depthTexture:new cs(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new En(f.framebufferWidth,f.framebufferHeight,{format:ii,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ue(oe){for(let Re=0;Re<oe.removed.length;Re++){let ge=oe.removed[Re],Le=T.indexOf(ge);Le>=0&&(T[Le]=null,C[Le].disconnect(ge))}for(let Re=0;Re<oe.added.length;Re++){let ge=oe.added[Re],Le=T.indexOf(ge);if(Le===-1){for(let We=0;We<C.length;We++)if(We>=T.length){T.push(ge),Le=We;break}else if(T[We]===null){T[We]=ge,Le=We;break}if(Le===-1)break}let xe=C[Le];xe&&xe.connect(ge)}}function ee(oe,Re){Re===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Re.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let Re=oe.near,ge=oe.far;p.texture!==null&&(p.depthNear>0&&(Re=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),F.near=D.near=_.near=Re,F.far=D.far=_.far=ge,(X!==F.near||j!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,j=F.far),F.layers.mask=oe.layers.mask|6,_.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Le=oe.parent,xe=F.cameras;ee(F,Le);for(let We=0;We<xe.length;We++)ee(xe[We],Le);F.projectionMatrix.copy(_.projectionMatrix),F.projectionMatrixInverse.copy(_.projectionMatrixInverse),O===null&&oe.isPerspectiveCamera&&(O={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,F,Le)};function re(oe,Re,ge){ge===null?oe.matrix.copy(Re.matrixWorld):(oe.matrix.copy(ge.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Re.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Re.projectionMatrix),oe.projectionMatrixInverse.copy(Re.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Xs*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(oe){return m[oe]};let we=null;function Ee(oe,Re){if(u=Re.getViewerPose(c||a),x=Re,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Le=!1;ge.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let Ze=0;Ze<ge.length;Ze++){let St=ge[Ze],bt=null;if(f!==null)bt=f.getViewport(St);else{let U=h.getViewSubImage(d,St);bt=U.viewport,Ze===0&&(e.setRenderTargetTextures(A,U.colorTexture,U.depthStencilTexture),e.setRenderTarget(A))}let ct=W[Ze];ct===void 0&&(ct=new hn,ct.layers.enable(Ze),ct.viewport=new yt,W[Ze]=ct),ct.matrix.fromArray(St.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(St.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(bt.x,bt.y,bt.width,bt.height),Ze===0&&(F.matrix.copy(ct.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(ct)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Ze=h.getDepthInformation(ge[0]);Ze&&Ze.isValid&&Ze.texture&&p.init(Ze,i.renderState)}if(xe&&xe.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let Ze=0;Ze<ge.length;Ze++){let St=ge[Ze].camera;if(St){let bt=m[St];bt||(bt=new Aa,m[St]=bt);let ct=h.getCameraImage(St);bt.sourceTexture=ct}}}}for(let ge=0;ge<C.length;ge++){let Le=T[ge],xe=C[ge];Le!==null&&xe!==void 0&&xe.update(Le,Re,c||a)}we&&we(oe,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),x=null}let lt=new Xf;lt.setAnimationLoop(Ee),this.setAnimationLoop=function(oe){we=oe},this.dispose=function(){}}},Fv=new ft,tp=new dt;tp.set(-1,0,0,0,1,0,0,0,1);function Ov(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Hu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,E,R,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,A)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,E,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),R=E.envMap,A=E.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(tp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bv(s,e,t,n){let i={},r={};function a(E,R){let A=R.program;n.uniformBlockBinding(E,A,i[E.id])}function o(E,R){let A=i[E.id];A===void 0&&(x(E),A=l(E),i[E.id]=A,E.addEventListener("dispose",p));let C=R.program;n.updateUBOMapping(E,C);let T=e.render.frame;r[E.id]!==T&&(c(E),r[E.id]=T)}function l(E){let R=s.createBuffer(),A=E.__size,C=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,A,C),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function c(E){let R=i[E.id],A=E.uniforms,C=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let T=0,g=A.length;T<g;T++){let M=A[T];if(Array.isArray(M))for(let O=0,_=M.length;O<_;O++)u(M[O],T,O,C);else u(M,T,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,R,A,C){if(d(E,R,A,C)===!0){let T=E.__offset,g=E.value;if(Array.isArray(g)){let M=0;for(let O=0;O<g.length;O++){let _=g[O],D=b(_,!0);h(_,E.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,E.__data)}}function h(E,R,A){typeof E=="number"||typeof E=="boolean"?R[A]=E:E.isMatrix3?(R[A]=E.elements[0],R[A+1]=E.elements[1],R[A+2]=E.elements[2],R[A+3]=0,R[A+4]=E.elements[3],R[A+5]=E.elements[4],R[A+6]=E.elements[5],R[A+7]=0,R[A+8]=E.elements[6],R[A+9]=E.elements[7],R[A+10]=E.elements[8],R[A+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-A),A):E.toArray(R,A)}function d(E,R,A,C){let T=E.value,g=R+"_"+A;if(Array.isArray(T)){C[g]===void 0&&(C[g]=[]);let M=C[g],O=!1;for(let _=0;_<T.length;_++)f(T[_],M,_)===!0&&(O=!0);return O}return f(T,C,g)}function f(E,R,A){if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:ArrayBuffer.isView(E)?R[A]=E.slice():R[A]=E.clone(),!0;{let C=R[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(C.equals(E)===!1)return C.copy(E),!0}}return!1}function x(E){let R=E.uniforms,A=0,C=16;for(let g=0,M=R.length;g<M;g++){let O=Array.isArray(R[g])?R[g]:[R[g]];for(let _=0,D=O.length;_<D;_++){let W=O[_],F=Array.isArray(W.value)?W.value:[W.value],X=Array.isArray(R[g])||Array.isArray(W.value),j=A;for(let Z=0,ue=F.length;Z<ue;Z++){let ee=F[Z],re=b(ee,X),we=A%C,Ee=we%re.boundary,lt=we+Ee;A+=Ee,lt!==0&&C-lt<re.storage&&(A+=C-lt),Z===0&&(j=A),A+=re.storage}let ce=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ce((A-j)/Float32Array.BYTES_PER_ELEMENT),W.__offset=j}}let T=A%C;return T>0&&(A+=C-T),E.__size=A,E.__cache={},this}function b(E,R){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):je("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(E){let R=E.target;R.removeEventListener("dispose",p),s.deleteBuffer(i[R.id]),delete i[R.id],delete r[R.id]}function m(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:a,update:o,dispose:m}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function kv(){return qi===null&&(qi=new As(zv,16,16,Wi,Kn),qi.name="DFG_LUT",qi.minFilter=Kt,qi.magFilter=Kt,qi.wrapS=kn,qi.wrapT=kn,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var lc=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=f,p=new Set([wl,bl,Sl]),m=new Set([ni,Ri,Hr,js,vl,yl]),E=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,g=[],M=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,D=!1,W=null,F=null,X=null,j=null;this._outputColorSpace=un;let ce=0,Z=0,ue=null,ee=-1,re=null,we=new yt,Ee=new yt,lt=null,oe=new st(0),Re=0,ge=t.width,Le=t.height,xe=1,We=null,ht=null,Ze=new yt(0,0,ge,Le),St=new yt(0,0,ge,Le),bt=!1,ct=new Es,U=new tl,ae=!1,me=!1,Se=new ft,De=new V,Je=new yt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function vt(){return ue===null?xe:1}let B=n;function kt(w,z){return t.getContext(w,z)}let Rt,Nt,Te,Gt,Fe,tt,S,y,G,q,J,_e,be,ie,se,Ce,ze,N,ne,de,ve,Ie,Ne;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){let z="webgl2";if(B=kt(z,w),B===null)throw kt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),rt("WebGLRenderer: "+w.message),w}function Qe(){Rt=new Jx(B),Rt.init(),ve=new Dv(B,Rt),Nt=new kx(B,Rt,e,ve),Te=new Pv(B,Rt),Nt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),F=B.createFramebuffer(),X=B.createFramebuffer(),j=B.createFramebuffer(),Gt=new e_(B),Fe=new xv,tt=new Lv(B,Rt,Te,Fe,Nt,ve,Gt),S=new Zx(_),y=new Qm(B),Ie=new Bx(B,y),G=new jx(B,y,Gt,Ie),q=new n_(B,G,y,Ie,Gt),N=new t_(B,Nt,tt),se=new Hx(Fe),J=new gv(_,S,Rt,Nt,Ie,se),_e=new Ov(_,Fe),be=new vv,ie=new Tv(Rt),ze=new Ox(_,S,Te,q,x,l),Ce=new Iv(_,q,Nt),Ne=new Bv(B,Gt,Nt,Te),ne=new zx(B,Rt,Gt),de=new Qx(B,Rt,Gt),Gt.programs=J.programs,_.capabilities=Nt,_.extensions=Rt,_.properties=Fe,_.renderLists=be,_.shadowMap=Ce,_.state=Te,_.info=Gt}b!==ni&&(O=new s_(b,t.width,t.height,o,i,r));let fe=new th(_,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(w){w===void 0||w===xe||(xe=w,this.setSize(ge,Le,!1))},this.getSize=function(w){return w.set(ge,Le)},this.setSize=function(w,z,Q=!0){if(fe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=w,Le=z,t.width=Math.floor(w*xe),t.height=Math.floor(z*xe),Q===!0&&(t.style.width=w+"px",t.style.height=z+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(ge*xe,Le*xe).floor()},this.setDrawingBufferSize=function(w,z,Q){ge=w,Le=z,xe=Q,t.width=Math.floor(w*Q),t.height=Math.floor(z*Q),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(b===ni){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(we)},this.getViewport=function(w){return w.copy(Ze)},this.setViewport=function(w,z,Q,K){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,z,Q,K),Te.viewport(we.copy(Ze).multiplyScalar(vt()).round())},this.getScissor=function(w){return w.copy(St)},this.setScissor=function(w,z,Q,K){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,z,Q,K),Te.scissor(Ee.copy(St).multiplyScalar(vt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(w){Te.setScissorTest(bt=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,Q=!0){let K=0;if(w){let $=!1;if(ue!==null){let Pe=ue.texture.format;$=p.has(Pe)}if($){let Pe=ue.texture.type,ke=m.has(Pe),I=ze.getClearColor(),H=ze.getClearAlpha(),te=I.r,ye=I.g,Ve=I.b;ke?(E[0]=te,E[1]=ye,E[2]=Ve,E[3]=H,B.clearBufferuiv(B.COLOR,0,E)):(R[0]=te,R[1]=ye,R[2]=Ve,R[3]=H,B.clearBufferiv(B.COLOR,0,R))}else K|=B.COLOR_BUFFER_BIT}z&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),W=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),O!==null&&O.dispose(),ze.dispose(),be.dispose(),ie.dispose(),tt.dispose(),Fe.dispose(),S.dispose(),q.dispose(),G.dispose(),Ie.dispose(),Ne.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",vs),fe.removeEventListener("sessionend",Ii),fn.stop()};function nt(w){w.preventDefault(),ma("WebGLRenderer: Context Lost."),D=!0}function Ge(){ma("WebGLRenderer: Context Restored."),D=!1;let w=Gt.autoReset,z=Ce.enabled,Q=Ce.autoUpdate,K=Ce.needsUpdate,$=Ce.type;Qe(),Gt.autoReset=w,Ce.enabled=z,Ce.autoUpdate=Q,Ce.needsUpdate=K,Ce.type=$}function Me(w){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let z=w.target;z.removeEventListener("dispose",et),Ot(z)}function Ot(w){Rn(w),Fe.remove(w)}function Rn(w){let z=Fe.get(w).programs;z!==void 0&&(z.forEach(function(Q){J.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,Q,K,$,Pe){z===null&&(z=mt);let ke=$.isMesh&&$.matrixWorld.determinantAffine()<0,I=pn(w,z,Q,K,$);Te.setMaterial(K,ke);let H=Q.index,te=1;if(K.wireframe===!0){if(H=G.getWireframeAttribute(Q),H===void 0)return;te=2}let ye=Q.drawRange,Ve=Q.attributes.position,He=ye.start*te,ot=(ye.start+ye.count)*te;Pe!==null&&(He=Math.max(He,Pe.start*te),ot=Math.min(ot,(Pe.start+Pe.count)*te)),H!==null?(He=Math.max(He,0),ot=Math.min(ot,H.count)):Ve!=null&&(He=Math.max(He,0),ot=Math.min(ot,Ve.count));let Tt=ot-He;if(Tt<0||Tt===1/0)return;Ie.setup($,K,I,Q,H);let Ct,Ut=ne;if(H!==null&&(Ct=y.get(H),Ut=de,Ut.setIndex(Ct)),$.isMesh)K.wireframe===!0?(Te.setLineWidth(K.wireframeLinewidth*vt()),Ut.setMode(B.LINES)):Ut.setMode(B.TRIANGLES);else if($.isLine){let an=K.linewidth;an===void 0&&(an=1),Te.setLineWidth(an*vt()),$.isLineSegments?Ut.setMode(B.LINES):$.isLineLoop?Ut.setMode(B.LINE_LOOP):Ut.setMode(B.LINE_STRIP)}else $.isPoints?Ut.setMode(B.POINTS):$.isSprite&&Ut.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let an=$._multiDrawStarts,Ye=$._multiDrawCounts,$t=$._multiDrawCount,Dt=H?y.get(H).bytesPerElement:1,Li=Fe.get(K).currentProgram.getUniforms();for(let mn=0;mn<$t;mn++)Li.setValue(B,"_gl_DrawID",mn),Ut.render(an[mn]/Dt,Ye[mn])}else if($.isInstancedMesh)Ut.renderInstances(He,Tt,$.count);else if(Q.isInstancedBufferGeometry){let an=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ye=Math.min(Q.instanceCount,an);Ut.renderInstances(He,Tt,Ye)}else Ut.render(He,Tt)};function _s(w,z,Q,K){W!==null&&w.isNodeMaterial&&W.setObject(K,w),ae===!0&&se.setState(w,Q,!1),w.transparent===!0&&w.side===qn&&w.forceSinglePass===!1?(w.side=Xn,w.needsUpdate=!0,yi(w,z,K),w.side=gi,w.needsUpdate=!0,yi(w,z,K),w.side=qn):yi(w,z,K)}this.compile=function(w,z,Q=null){Q===null&&(Q=w),W!==null&&W.renderStart(w,z,Q),T=ie.get(Q),T.init(z),M.push(T),Q.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),w!==Q&&w.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),me=this.localClippingEnabled,ae=se.init(this.clippingPlanes,me),ae===!0&&se.setGlobalState(this.clippingPlanes,z),W!==null&&Ce.render(T.state.shadowsArray,Q,z);let K=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){let I=Pe[ke];_s(I,Q,z,$),K.add(I)}else _s(Pe,Q,z,$),K.add(Pe)}),T=M.pop(),W!==null&&W.renderEnd(),K},this.compileAsync=function(w,z,Q=null){let K=this.compile(w,z,Q);return new Promise($=>{function Pe(){if(K.forEach(function(ke){let H=Fe.get(ke).currentProgram;(H===void 0||H.isReady())&&K.delete(ke)}),K.size===0){$(w);return}setTimeout(Pe,10)}Rt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let bn=null;function Ht(w){bn&&bn(w)}function vs(){fn.stop()}function Ii(){fn.start()}let fn=new Xf;fn.setAnimationLoop(Ht),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(w){bn=w,fe.setAnimationLoop(w),w===null?fn.stop():fn.start()},fe.addEventListener("sessionstart",vs),fe.addEventListener("sessionend",Ii),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;W!==null&&W.renderStart(w,z);let Q=fe.enabled===!0&&fe.isPresenting===!0,K=O!==null&&(ue===null||Q)&&O.begin(_,ue);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,ue),T=ie.get(w,M.length),T.init(z),T.state.textureUnits=tt.getTextureUnits(),M.push(T),Se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?U.setFromArrayCamera(z):ct.setFromProjectionMatrix(Se,pi,z.reversedDepth),me=this.localClippingEnabled,ae=se.init(this.clippingPlanes,me),C=be.get(w,g.length),C.init(),g.push(C),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let ke=_.xr.getDepthSensingMesh();ke!==null&&$n(ke,z,-1/0,_.sortObjects)}$n(w,z,0,_.sortObjects),C.finish(),W!==null&&W.updateLights(T.state.lightsArray),_.sortObjects===!0&&C.sort(We,ht),wt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,wt&&ze.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),ae===!0&&se.beginShadows();let $=T.state.shadowsArray;if(Ce.render($,w,z),ae===!0&&se.endShadows(),(K&&O.hasRenderPass())===!1){let ke=C.opaque,I=C.transmissive;if(T.setupLights(),z.isArrayCamera){let H=z.cameras;if(I.length>0)for(let te=0,ye=H.length;te<ye;te++){let Ve=H[te];hi(ke,I,w,Ve)}wt&&ze.render(w);for(let te=0,ye=H.length;te<ye;te++){let Ve=H[te];si(C,w,Ve,Ve.viewport)}}else I.length>0&&hi(ke,I,w,z),wt&&ze.render(w),si(C,w,z)}ue!==null&&Z===0&&(tt.updateMultisampleRenderTarget(ue),tt.updateRenderTargetMipmap(ue)),K&&O.end(_),w.isScene===!0&&w.onAfterRender(_,w,z),Ie.resetDefaultState(),ee=-1,re=null,M.pop(),M.length>0?(T=M[M.length-1],tt.setTextureUnits(T.state.textureUnits),ae===!0&&se.setGlobalState(_.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,W!==null&&W.renderEnd()};function $n(w,z,Q,K){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let ke=z.isArrayCamera?U:ct;if(!w.frustumCulled||w.intersectsFrustum(ke)){K&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);let I=q.update(w),H=w.material;H.visible&&C.push(w,I,H,Q,Je.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let ke=z.isArrayCamera?U:ct;if(!w.frustumCulled||w.intersectsFrustum(ke)){let I=q.update(w),H=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(I.boundingSphere===null&&I.computeBoundingSphere(),Je.copy(I.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(H)){let te=I.groups;for(let ye=0,Ve=te.length;ye<Ve;ye++){let He=te[ye],ot=H[He.materialIndex];ot&&ot.visible&&C.push(w,I,ot,Q,Je.z,He,z)}}else H.visible&&C.push(w,I,H,Q,Je.z,null,z)}}}let Pe=w.children;for(let ke=0,I=Pe.length;ke<I;ke++)$n(Pe[ke],z,Q,K)}function si(w,z,Q,K){let{opaque:$,transmissive:Pe,transparent:ke}=w;T.setupLightsView(Q),ae===!0&&se.setGlobalState(_.clippingPlanes,Q),K&&Te.viewport(we.copy(K)),$.length>0&&$i($,z,Q),Pe.length>0&&$i(Pe,z,Q),ke.length>0&&$i(ke,z,Q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function hi(w,z,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let He=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new En(1,1,{generateMipmaps:!0,type:He?Kn:ni,minFilter:xi,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Pe=T.state.transmissionRenderTarget[K.id],ke=K.viewport||we;Pe.setSize(ke.z*_.transmissionResolutionScale,ke.w*_.transmissionResolutionScale);let I=_.getRenderTarget(),H=_.getActiveCubeFace(),te=_.getActiveMipmapLevel();_.setRenderTarget(Pe),_.getClearColor(oe),Re=_.getClearAlpha(),Re<1&&_.setClearColor(16777215,.5),_.clear(),wt&&ze.render(Q);let ye=_.toneMapping;_.toneMapping=Vi;let Ve=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),ae===!0&&se.setGlobalState(_.clippingPlanes,K),$i(w,Q,K),tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ot=0,Tt=z.length;ot<Tt;ot++){let Ct=z[ot],{object:Ut,geometry:an,material:Ye,group:$t}=Ct;if(Ye.side===qn&&Ut.layers.test(K.layers)){let Dt=Ye.side;Ye.side=Xn,Ye.needsUpdate=!0,Zi(Ut,Q,K,an,Ye,$t),Ye.side=Dt,Ye.needsUpdate=!0,He=!0}}He===!0&&(tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe))}_.setRenderTarget(I,H,te),_.setClearColor(oe,Re),Ve!==void 0&&(K.viewport=Ve),_.toneMapping=ye}function $i(w,z,Q){let K=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Pe=w.length;$<Pe;$++){let ke=w[$],{object:I,geometry:H,group:te}=ke,ye=ke.material;ye.allowOverride===!0&&K!==null&&(ye=K),I.layers.test(Q.layers)&&Zi(I,z,Q,H,ye,te)}}function Zi(w,z,Q,K,$,Pe){W!==null&&$.isNodeMaterial&&W.setObject(w,$),w.onBeforeRender(_,z,Q,K,$,Pe),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(_,z,Q,K,w,Pe),$.transparent===!0&&$.side===qn&&$.forceSinglePass===!1?($.side=Xn,$.needsUpdate=!0,_.renderBufferDirect(Q,z,K,$,w,Pe),$.side=gi,$.needsUpdate=!0,_.renderBufferDirect(Q,z,K,$,w,Pe),$.side=qn):_.renderBufferDirect(Q,z,K,$,w,Pe),w.onAfterRender(_,z,Q,K,$,Pe)}function Pi(w){let z=0;for(let Q of w)Q.texture!==null&&z++;return z}function yi(w,z,Q){z.isScene!==!0&&(z=mt);let K=Fe.get(w),$=T.state.lights,Pe=T.state.shadowsArray,ke=$.state.version,I=J.getParameters(w,$.state,Pe,z,Q,T.state.lightProbeGridArray),H=J.getProgramCacheKey(I),te=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;let ye=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=S.get(w.envMap||K.environment,ye),K.envMapRotation=K.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,te===void 0&&(w.addEventListener("dispose",et),te=new Map,K.programs=te,K.programVariants=new Map);let Ve=te.get(H);if(Ve!==void 0){if(K.currentProgram===Ve&&K.lightsStateVersion===ke)return Ns(w,I),Ve}else I.uniforms=J.getUniforms(w),W!==null&&w.isNodeMaterial&&W.build(w,Q,I),w.onBeforeCompile(I,_),Ve=J.acquireProgram(I,H),te.set(H,Ve),K.uniforms=I.uniforms;let He=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=se.uniform),Ns(w,I),K.needsLights=Us(w),K.lightsStateVersion=ke,K.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.sunLights.value=$.state.sun,He.sunLightShadows.value=$.state.sunShadow,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.sunShadowMatrix.value=$.state.sunShadowMatrix,He.sunShadowCascade.value=$.state.sunShadowCascade,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=Pi(T.state.lightProbeGridArray),K.currentProgram=Ve,K.uniformsList=null,Ve}function Ds(w,z,Q,K,$){let Pe=Fe.get(w),ke=Pe.currentProgram.id+","+K+","+$,I=Pe.programVariants.get(ke);return I===void 0?(I=yi(w,z,Q),Pe.programVariants.set(ke,I)):(Pe.currentProgram=I,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=$),I}function Mi(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Gr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Ns(w,z){let Q=Fe.get(w);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function pn(w,z,Q,K,$){z.isScene!==!0&&(z=mt),tt.resetTextureUnits();let Pe=z.fog,ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,I=ue===null?_.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:At.workingColorSpace,H=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,te=S.get(K.envMap||ke,H),ye=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ve=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!Q.morphAttributes.position,ot=!!Q.morphAttributes.normal,Tt=!!Q.morphAttributes.color,Ct=Vi;K.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let Ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,an=Ut!==void 0?Ut.length:0,Ye=Fe.get(K),$t=T.state.lights;if(ae===!0&&(me===!0||w!==re)){let Wt=w===re&&K.id===ee;se.setState(K,w,Wt)}let Dt=!1,Li=!1;K.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==$t.state.version||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==te||K.fog===!0&&Ye.fog!==Pe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==ye||Ye.vertexTangents!==Ve||Ye.morphTargets!==He||Ye.morphNormals!==ot||Ye.morphColors!==Tt||Ye.morphTargetsCount!==an||Ye.numLightProbeGrids!==Pi(T.state.lightProbeGridArray)?Dt=!0:(Ye.outputColorSpace!==I||Ye.toneMapping!==Ct)&&(Li=!0):(Dt=!0,Ye.__version=K.version);let mn=Ye.currentProgram;(Dt===!0||Li===!0)&&(mn=Li===!0?Ds(K,z,$,I,Ct):yi(K,z,$),W&&K.isNodeMaterial&&W.onUpdateProgram(K,mn,Ye));let Cn=!1,jt=!1,ri=!1,gt=mn.getUniforms(),on=Ye.uniforms;if(Te.useProgram(mn.program)&&(Cn=!0,jt=!0,ri=!0),K.id!==ee&&(ee=K.id,jt=!0),Cn||re!==w){Te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",w.projectionMatrix),gt.setValue(B,"viewMatrix",w.matrixWorldInverse);let tn=gt.map.cameraPosition;tn!==void 0&&tn.setValue(B,De.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&gt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,jt=!0,ri=!0)}if(Ye.needsLights&&($t.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",$t.state.sunShadowMap,tt),$t.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",$t.state.directionalShadowMap,tt),$t.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",$t.state.spotShadowMap,tt),$t.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",$t.state.pointShadowMap,tt)),$.isSkinnedMesh){gt.setOptional(B,$,"bindMatrix"),gt.setOptional(B,$,"bindMatrixInverse");let Wt=$.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),gt.setValue(B,"boneTexture",Wt.boneTexture,tt))}$.isBatchedMesh&&(gt.setOptional(B,$,"batchingTexture"),gt.setValue(B,"batchingTexture",$._matricesTexture,tt),gt.setOptional(B,$,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",$._indirectTexture,tt),gt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",$._colorsTexture,tt));let Zn=Q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&N.update($,Q,mn),(jt||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,gt.setValue(B,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(on.envMapIntensity.value=z.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=kv()),jt){if(gt.setValue(B,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&Ji(on,ri),Pe&&K.fog===!0&&_e.refreshFogUniforms(on,Pe),_e.refreshMaterialUniforms(on,K,xe,Le,T.state.transmissionRenderTarget[w.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Wt=A,tn=0;for(let Dn of T.state.lightProbeGridArray)Dn.texture!==null&&(Wt.textures[tn]=Dn.texture,Wt.min[tn]=Dn.boundingBox.min,Wt.max[tn]=Dn.boundingBox.max,Wt.resolution[tn]=Dn.resolution,Wt.intensity[tn]=Dn.intensity,tn++);for(let Dn in Wt)Wt[Dn].length=tn;on.probesSH.value=Wt.textures,on.probesMin.value=Wt.min,on.probesMax.value=Wt.max,on.probesResolution.value=Wt.resolution,on.probesIntensity.value=Wt.intensity}Gr.upload(B,Mi(Ye),on,tt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gr.upload(B,Mi(Ye),on,tt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&gt.setValue(B,"center",$.center),gt.setValue(B,"modelViewMatrix",$.modelViewMatrix),gt.setValue(B,"normalMatrix",$.normalMatrix),gt.setValue(B,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let Wt=K.uniformsGroups;for(let tn=0,Dn=Wt.length;tn<Dn;tn++){let Zr=Wt[tn];Ne.update(Zr,mn),Ne.bind(Zr,mn)}}return mn}function Ji(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Us(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(w,z,Q){let K=Fe.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=z,Fe.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let Q=Fe.get(w);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,Q=0){ue=w,ce=z,Z=Q;let K=null,$=!1,Pe=!1;if(w){let I=Fe.get(w);if(I.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(B.FRAMEBUFFER,I.__webglFramebuffer),we.copy(w.viewport),Ee.copy(w.scissor),lt=w.scissorTest,Te.viewport(we),Te.scissor(Ee),Te.setScissorTest(lt),ee=-1;return}else if(I.__webglFramebuffer===void 0)tt.setupRenderTarget(w);else if(I.__hasExternalTextures)tt.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ye=w.depthTexture;if(I.__boundDepthTexture!==ye){if(ye!==null&&Fe.has(ye)&&(w.width!==ye.image.width||w.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(w)}}let H=w.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(Pe=!0);let te=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(te[z])?K=te[z][Q]:K=te[z],$=!0):w.samples>0&&tt.useMultisampledRTT(w)===!1?K=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[Q]:K=te,we.copy(w.viewport),Ee.copy(w.scissor),lt=w.scissorTest}else we.copy(Ze).multiplyScalar(xe).round(),Ee.copy(St).multiplyScalar(xe).round(),lt=bt;if(Q!==0&&(K=F),Te.bindFramebuffer(B.FRAMEBUFFER,K)&&Te.drawBuffers(w,K),Te.viewport(we),Te.scissor(Ee),Te.setScissorTest(lt),$){let I=Fe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,I.__webglTexture,Q)}else if(Pe){let I=z;for(let H=0;H<w.textures.length;H++){let te=Fe.get(w.textures[H]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+H,te.__webglTexture,Q,I)}}else if(w!==null&&Q!==0){let I=Fe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,I.__webglTexture,Q)}ee=-1};function Ln(w){let z=Fe.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=Nt.textureFormatReadable(w.format),z.__typeReadable=Nt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,Q,K,$,Pe,ke,I=0){if(!(w&&w.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(H=H[ke]),Array.isArray(H)&&(H=H[0]),H){let te=Te.getBoundFramebuffer(B.READ_FRAMEBUFFER);Te.bindFramebuffer(B.READ_FRAMEBUFFER,H);try{let ye=w.textures[I],Ve=ye.format,He=ye.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+I);let ot=Ln(ye);if(ot.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-K&&Q>=0&&Q<=w.height-$&&B.readPixels(z,Q,K,$,ve.convert(Ve),ve.convert(He),Pe)}finally{Te.bindFramebuffer(B.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(w,z,Q,K,$,Pe,ke,I=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(H=H[ke]),Array.isArray(H)&&(H=H[0]),H)if(z>=0&&z<=w.width-K&&Q>=0&&Q<=w.height-$){let te=Te.getBoundFramebuffer(B.READ_FRAMEBUFFER);Te.bindFramebuffer(B.READ_FRAMEBUFFER,H);let ye=w.textures[I],Ve=ye.format,He=ye.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+I);let ot=Ln(ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.bufferData(B.PIXEL_PACK_BUFFER,Pe.byteLength,B.STREAM_READ),B.readPixels(z,Q,K,$,ve.convert(Ve),ve.convert(He),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(B.READ_FRAMEBUFFER,te);let Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _f(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Pe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Tt),B.deleteSync(Ct),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,Q=0){let K=Math.pow(2,-Q),$=Math.floor(w.image.width*K),Pe=Math.floor(w.image.height*K),ke=z!==null?z.x:0,I=z!==null?z.y:0;tt.setTexture2D(w,0),Te.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,ke,I,$,Pe),Te.unbindTexture()},this.copyTextureToTexture=function(w,z,Q=null,K=null,$=0,Pe=0){let ke,I,H,te,ye,Ve,He,ot,Tt,Ct=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(Q!==null)ke=Q.max.x-Q.min.x,I=Q.max.y-Q.min.y,H=Q.isBox3?Q.max.z-Q.min.z:1,te=Q.min.x,ye=Q.min.y,Ve=Q.isBox3?Q.min.z:0;else{let gt=Math.pow(2,-$);ke=Math.floor(w.width*gt),I=Math.floor(w.height*gt),w.isDataArrayTexture?H=Ct.depth:w.isData3DTexture?H=Math.floor(Ct.depth*gt):H=1,te=0,ye=0,Ve=0}K!==null?(He=K.x,ot=K.y,Tt=K.z):(He=0,ot=0,Tt=0);let Ut=ve.convert(z.format),an=ve.convert(z.type),Ye;z.isData3DTexture?(tt.setTexture3D(z,0),Ye=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(tt.setTexture2DArray(z,0),Ye=B.TEXTURE_2D_ARRAY):(tt.setTexture2D(z,0),Ye=B.TEXTURE_2D),Te.activeTexture(B.TEXTURE0),Te.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),Te.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Te.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let $t=Te.getParameter(B.UNPACK_ROW_LENGTH),Dt=Te.getParameter(B.UNPACK_IMAGE_HEIGHT),Li=Te.getParameter(B.UNPACK_SKIP_PIXELS),mn=Te.getParameter(B.UNPACK_SKIP_ROWS),Cn=Te.getParameter(B.UNPACK_SKIP_IMAGES);Te.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,te),Te.pixelStorei(B.UNPACK_SKIP_ROWS,ye),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);let jt=w.isDataArrayTexture||w.isData3DTexture,ri=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let gt=Fe.get(w),on=Fe.get(z),Zn=Fe.get(gt.__renderTarget),Wt=Fe.get(on.__renderTarget);Te.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let tn=0;tn<H;tn++)jt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,$,Ve+tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(z).__webglTexture,Pe,Tt+tn)),B.blitFramebuffer(te,ye,te+ke,ye+I,He,ot,He+ke,ot+I,B.DEPTH_BUFFER_BIT,B.NEAREST);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Fe.has(w)){let gt=Fe.get(w),on=Fe.get(z);Te.bindFramebuffer(B.READ_FRAMEBUFFER,X),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,j);for(let Zn=0;Zn<H;Zn++)jt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,$,Ve+Zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,$),ri?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,Pe,Tt+Zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,Pe),$!==0?B.blitFramebuffer(te,ye,te+ke,ye+I,He,ot,He+ke,ot+I,B.COLOR_BUFFER_BIT,B.NEAREST):ri?B.copyTexSubImage3D(Ye,Pe,He,ot,Tt+Zn,te,ye,ke,I):B.copyTexSubImage2D(Ye,Pe,He,ot,te,ye,ke,I);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ri?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ye,Pe,He,ot,Tt,ke,I,H,Ut,an,Ct.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ye,Pe,He,ot,Tt,Ct.width,Ct.height,H,Ut,Ct.data):B.texSubImage3D(Ye,Pe,He,ot,Tt,ke,I,H,Ut,an,Ct):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Pe,He,ot,ke,I,Ut,an,Ct.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Pe,He,ot,Ct.width,Ct.height,Ut,Ct.data):B.texSubImage2D(B.TEXTURE_2D,Pe,He,ot,ke,I,Ut,an,Ct);Te.pixelStorei(B.UNPACK_ROW_LENGTH,$t),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,Li),Te.pixelStorei(B.UNPACK_SKIP_ROWS,mn),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Cn),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Ye),Te.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&tt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?tt.setTextureCube(w,0):w.isData3DTexture?tt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?tt.setTexture2DArray(w,0):tt.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){ce=0,Z=0,ue=null,Te.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Hv=new Float64Array(1),Rb=new Int32Array(Hv.buffer);function nh(s,e){if(e===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Vr||e===$a){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Vr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function ip(s){let e=new Map,t=new Map,n=s.clone();return sp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function sp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)sp(s.children[n],e.children[n],t)}var hc=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ch(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new dc(t,Et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dc(t,Et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);a=gs.resolveURL(c,this.path)}else a=gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Nr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cp){try{a[Et.KHR_BINARY_GLTF]=new wh(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ph(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Et.KHR_MATERIALS_UNLIT:a[h]=new oh;break;case Et.KHR_DRACO_MESH_COMPRESSION:a[h]=new Th(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:a[h]=new Ah;break;case Et.KHR_MESH_QUANTIZATION:a[h]=new Eh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Vv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function rn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ah=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new st(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Na(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Da(u),c.distance=h;break;case"spot":c=new La(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},oh=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(e,t,n){let i=[];e.color=new st(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(i)}},lh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new at(r,r)}return Promise.all(i)}},uh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},hh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},fh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,un)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ph=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},mh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(r[0],r[1],r[2],xn),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(r[0],r[1],r[2],xn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,un)),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Mh=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Sh=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},bh=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let b=new ft,p=new V,m=new Hn,E=new V(1,1,1),R=new ya(x.geometry,x.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,C),l.SCALE&&E.fromBufferAttribute(l.SCALE,C),R.setMatrixAt(C,b.compose(p,m,E));let A=null;for(let C in l)if(C==="_COLOR_0"){let T=l[C];R.instanceColor=new ls(T.array,T.itemSize,T.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(A===null){let g=R.geometry;A=new Gn,A.name=g.name;for(let M in g.attributes)A.setAttribute(M,g.attributes[M]);for(let M in g.morphAttributes)A.morphAttributes[M]=g.morphAttributes[M];g.index!==null&&A.setIndex(g.index),A.morphTargetsRelative=g.morphTargetsRelative;for(let M of g.groups)A.addGroup(M.start,M.count,M.materialIndex);g.boundingBox!==null&&(A.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(A.boundingSphere=g.boundingSphere.clone()),A.drawRange.start=g.drawRange.start,A.drawRange.count=g.drawRange.count,A.userData=Object.assign({},g.userData),R.geometry=A}let T=l[C];A.setAttribute(C,new ls(T.array,T.itemSize,T.normalized))}dn.prototype.copy.call(R,x),this.parser.assignFinalMaterial(R),f.push(R)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},cp="glTF",eo=12,rp={JSON:1313821514,BIN:5130562},wh=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-eo,r=new DataView(e,eo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===rp.JSON){let c=new Uint8Array(e,eo+a,o);this.content=n.decode(c)}else if(l===rp.BIN){let c=eo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Th=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Ch[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ch[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Yr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let x in f.attributes){let b=f.attributes[x],p=l[x];p!==void 0&&(b.normalized=p)}h(f)},o,c,xn,d)})})}},Ah=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Eh=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},fc=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,x=e*c,b=x-c,p=-2*f+3*d,m=f-d,E=1-p,R=m-d+h;for(let A=0;A!==o;A++){let C=a[b+A+o],T=a[b+A+l]*u,g=a[x+A+o],M=a[x+A]*u;r[A]=E*C+R*T+p*g+m*M}return r}},Gv=new Hn,Rh=class extends fc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Gv.fromArray(r).normalize().toArray(r),r}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ap={9728:Jt,9729:Kt,9984:kr,9985:xl,9986:Va,9987:xi},op={33071:kn,33648:vr,10497:Oi},ih={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wv={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new us({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),s.DefaultMaterial}function er(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Yv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Kv(s){let e,t=s.extensions&&s.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rh(t.attributes):e=s.indices+":"+rh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+rh(s.targets[n]);return e}function rh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ih(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $v(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Zv=new ft,Ph=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return er(r,o,i),Ki(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(gs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ih[i.type],o=Yr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Pn(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ih[i.type],c=Yr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,b,p;if(f&&f!==h){let m=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,R=t.cache.get(E);R||(b=new c(o,m*f,i.count*f/u),R=new Rr(b,f/u),t.cache.add(E,R)),p=new Cr(R,l,d%f/u,x)}else o===null?b=new c(i.count*l):b=new c(o,d,i.count*l),p=new Pn(b,l,x);if(i.sparse!==void 0){let m=ih.SCALAR,E=Yr[i.sparse.indices.componentType],R=i.sparse.indices.byteOffset||0,A=i.sparse.values.byteOffset||0,C=new E(a[1],R,i.sparse.count*m),T=new c(a[2],A,i.sparse.count*l);o!==null&&(p=new Pn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let g=0,M=C.length;g<M;g++){let O=C[g];if(p.setX(O,T[g*l]),l>=2&&p.setY(O,T[g*l+1]),l>=3&&p.setZ(O,T[g*l+2]),l>=4&&p.setW(O,T[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=x}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=ap[d.magFilter]||Kt,u.minFilter=ap[d.minFilter]||xi,u.wrapS=op[d.wrapS]||Oi,u.wrapT=op[d.wrapT]||Oi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Jt&&u.minFilter!==Kt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,x){t.parse(d,f,x)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,x){let b=f;t.isImageBitmapLoader===!0&&(b=function(p){let m=new ln(p);m.needsUpdate=!0,f(m)}),t.load(gs.resolveURL(d,r.path),b,void 0,x)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Ki(d,a),d.userData.mimeType=a.mimeType||$v(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Lr,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Pr,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return us}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){let h=i[Et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],xn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,un)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=qn);let u=r.alphaMode||sh.OPAQUE;if(u===sh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===sh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Qn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qn){let h=r.emissiveFactor;o.emissive=new st().setRGB(h[0],h[1],h[2],xn)}return r.emissiveTexture!==void 0&&a!==Qn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,un)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&er(i,h,r),h})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Kv(c),h=i[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=lp(new Gn,c,t),c.mode===vi.TRIANGLE_STRIP?d=d.then(f=>nh(f,$a)):c.mode===vi.TRIANGLE_FAN&&(d=d.then(f=>nh(f,Vr))),i[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Xv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let b=u[f],p=a[f],m,E=c[f];if(p.mode===vi.TRIANGLES||p.mode===vi.TRIANGLE_STRIP||p.mode===vi.TRIANGLE_FAN||p.mode===void 0){let R=r.isSkinnedMesh===!0,A=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");R&&A===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=R&&A?new _a(b,E):new _n(b,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===vi.LINES)m=new Ma(b,E);else if(p.mode===vi.LINE_STRIP)m=new Ys(b,E);else if(p.mode===vi.LINE_LOOP)m=new Sa(b,E);else if(p.mode===vi.POINTS)m=new ba(b,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Yv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ki(m,r),p.extensions&&er(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&er(i,h[0],r),h[0];let d=new ui;r.extensions&&er(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(ic.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new ft;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new va(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],x=i.samplers[f.sampler],b=f.target,p=b.node,m=i.parameters!==void 0?i.parameters[x.input]:x.input,E=i.parameters!==void 0?i.parameters[x.output]:x.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",E)),c.push(x),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],b=h[3],p=h[4],m=[];for(let R=0,A=d.length;R<A;R++){let C=d[R],T=f[R],g=x[R],M=b[R],O=p[R];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let _=n._createAnimationTracks(C,T,g,M,O);if(_)for(let D=0;D<_.length;D++)m.push(_[D])}let E=new Ca(r,void 0,m);return Ki(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zv)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new V().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ir:c.length>1?u=new ui:c.length===1?u=c[0]:u=new dn,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ki(u,r),r.extensions&&er(n,u,r),r.matrix!==void 0){let h=new ft;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ui;n.name&&(r.name=i.createUniqueName(n.name)),Ki(r,n),n.extensions&&er(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(ip(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof jn||d instanceof ln)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Is[r.path]===Is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Is[r.path]){case Is.weights:u=ds;break;case Is.rotation:u=fs;break;case Is.translation:case Is.scale:u=Rs;break;default:n.itemSize===1?u=ds:u=Rs;break}let h=i.interpolation!==void 0?Wv[i.interpolation]:Ws,d=this._getArrayFromAccessor(n);for(let f=0,x=l.length;f<x;f++){let b=new u(l[f]+"."+Is[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ih(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof fs?Rh:fc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Jv(s,e,t){let n=e.attributes,i=new Vn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),o.normalized){let u=Ih(Yr[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new V,l=new V;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let b=Ih(Yr[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Jn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function lp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Ch[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return At.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Ki(s,e),Jv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?qv(s,e.targets,t):s})}var up=Math.PI*2,Ci=(s,e,t)=>Math.min(t,Math.max(e,s)),pc=class{constructor(e,t,n,i){this.cam=e,this.el=t,this.wake=n,this.calm=i,this.enabled=!1,this.min=3,this.max=40,this.box=null,this.p=new Map,this.off=[],this.c={az:0,po:.5,r:20,x:0,y:0,z:0},this.g={...this.c},this.v={az:0,po:0,x:0,z:0},this.t=0,this.pan=!1,this.live=!1;let r=(a,o,l)=>{t.addEventListener(a,o,l),this.off.push(()=>t.removeEventListener(a,o,l))};r("pointerdown",a=>this.down(a)),r("pointermove",a=>this.move(a));for(let a of["pointerup","pointercancel","lostpointercapture"])r(a,o=>this.up(o));r("wheel",a=>this.wheel(a),{passive:!1})}set(e,t,n){let i=t.clone().normalize();Object.assign(this.g,{az:Math.atan2(i.x,i.z),po:Math.acos(Ci(i.y,-1,1)),r:n,x:e.x,y:e.y,z:e.z}),Object.assign(this.c,this.g),this.stop(),this.place()}stop(){this.v.az=this.v.po=this.v.x=this.v.z=0}get held(){return this.p.size>0}place(){let{az:e,po:t,r:n,x:i,y:r,z:a}=this.c,o=Math.sin(t);this.cam.position.set(i+n*o*Math.sin(e),r+n*Math.cos(t),a+n*o*Math.cos(e)),this.cam.lookAt(i,r,a),this.cam.updateMatrixWorld()}down(e){if(!(!this.enabled||this.p.size>1)){try{this.el.setPointerCapture(e.pointerId)}catch{}this.p.set(e.pointerId,[e.clientX,e.clientY]),this.stop(),Object.assign(this.g,this.c),this.pan=e.pointerType==="mouse"&&(e.button!==0||e.shiftKey||e.ctrlKey||e.metaKey),this.t=e.timeStamp,this.wake()}}move(e){let t=this.p.get(e.pointerId);if(!t||!this.enabled)return;let n=this.el.clientHeight||1,i=e.clientX-t[0],r=e.clientY-t[1],a=Math.max(1,e.timeStamp-this.t)/1e3;if(this.p.size===1)this.pan?this.shift(i,r,n,a):this.spin(-up*i/n,-up*r/n,a),t[0]=e.clientX,t[1]=e.clientY;else{let o=[...this.p.entries()].find(([d])=>d!==e.pointerId)[1],l=Math.hypot(t[0]-o[0],t[1]-o[1]),c=Math.atan2(t[1]-o[1],t[0]-o[0]);t[0]=e.clientX,t[1]=e.clientY;let u=Math.hypot(t[0]-o[0],t[1]-o[1]),h=Math.atan2(t[1]-o[1],t[0]-o[0]);l>8&&u>8&&(this.zoom(l/u),this.g.az+=Math.atan2(Math.sin(h-c),Math.cos(h-c))),this.shift(i/2,r/2,n,a),this.v.az=0}this.t=e.timeStamp,this.wake()}spin(e,t,n){let i=this.g,r=i.po;i.az+=e,i.po=Ci(i.po+t,.02,1.35);let a=1-Math.exp(-n*30),o=this.v;o.az+=(Ci(e/n,-9,9)-o.az)*a,o.po+=(Ci((i.po-r)/n,-9,9)-o.po)*a}shift(e,t,n,i){let r=this.g,a=2*r.r*Math.tan(this.cam.fov*Math.PI/360)/n,o=Math.sin(r.az),l=Math.cos(r.az),c=-e*a,u=-t*a/Math.max(.45,Math.cos(r.po)),h=c*l+u*o,d=-c*o+u*l;r.x+=h,r.z+=d,this.keep();let f=1-Math.exp(-i*30),x=this.v;x.x+=(Ci(h/i,-14,14)-x.x)*f,x.z+=(Ci(d/i,-14,14)-x.z)*f}keep(){let e=this.box,t=this.g;e&&(t.x=Ci(t.x,e[0],e[1]),t.z=Ci(t.z,e[2],e[3]))}zoom(e){this.g.r=Ci(this.g.r*e,this.min,this.max)}up(e){if(this.p.delete(e.pointerId)){if(this.p.size){this.stop();return}(e.timeStamp-this.t>70||this.calm())&&this.stop(),this.wake()}}wheel(e){if(!this.enabled)return;e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1;this.zoom(Math.exp(Ci(e.deltaY*t,-160,160)*(e.ctrlKey?.009:.0014))),this.wake()}update(e){let t=this.g,n=this.c,i=this.v,r=!1;if(!this.p.size&&(i.az||i.po||i.x||i.z)){let u=Math.exp(-e*4.2),h=(1-u)/4.2;t.az+=i.az*h,t.po=Ci(t.po+i.po*h,.02,1.35),t.x+=i.x*h,t.z+=i.z*h,this.keep();for(let d in i)i[d]*=u;Math.abs(i.az)+Math.abs(i.po)<.012&&Math.abs(i.x)+Math.abs(i.z)<.02&&this.stop(),r=!0}let a=this.calm(),o=a?1:1-Math.exp(-e*26),l=a?1:1-Math.exp(-e*(this.p.size?26:13)),c=Math.abs(t.az-n.az)+Math.abs(t.po-n.po)+(Math.abs(t.r-n.r)+Math.abs(t.x-n.x)+Math.abs(t.z-n.z))/Math.max(4,n.r);if(c>2e-4){for(let u in n)n[u]+=(t[u]-n[u])*(u==="r"?l:o);r=!0}else c>0&&(Object.assign(n,t),r=!0);return r&&this.place(),r}dispose(){this.off.forEach(e=>e()),this.p.clear()}};var to=28,en={uK:{value:new V(1,0,1)},uRes:{value:new at(1,1)},uVig:{value:.12},uWB:{value:new V(1,1,1)},uAmb:{value:new V},uExt:{value:1},uLite:{value:0},uPass:{value:0},tPlanar:{value:null},uPlanarM:{value:new ft},uPlanar:{value:new yt(0,1,1,1)}},Ps={bicubic:!0,glossTaps:!0,planar:!1},hp=`
uniform vec3 uK; uniform vec2 uRes; uniform float uVig; uniform vec3 uWB; uniform float uPass; uniform vec3 uAmb; uniform float uExt; uniform float uLite;
varying vec3 vWP;
float hash12( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
// ruido triangular de +-1/255 en pantalla: rompe las bandas de 8 bits en las paredes lisas
vec3 ditherOut( vec3 c ) { if ( uPass > 0.5 ) return c; vec2 p = gl_FragCoord.xy; float n = hash12( p ) + hash12( p + 47.7 ) - 1.0; return c + n / 255.0; }
float lum( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec4 finish( vec4 c ) {
  if ( uPass > 0.5 ) return vec4( min( c.rgb, vec3( 64.0 ) ), c.a ); // alfa = cobertura
  vec2 p = gl_FragCoord.xy / uRes - 0.5; return vec4( c.rgb * uWB * ( 1.0 - uVig * dot( p, p ) * 2.0 ), c.a );
}`,jv=`
uniform samplerCube tEnvDay; uniform samplerCube tEnvOn; uniform vec3 uPPos; uniform vec3 uPMin; uniform vec3 uPMax; uniform vec4 uEdges[ ${to} ]; uniform int uEdgeN; uniform vec2 uAvg;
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
    for ( int i = 0; i < ${to}; i ++ ) { if ( i >= uEdgeN ) break;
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
}`,Qv=`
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
}`,ey=`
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
}`,ty=`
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
#endif`,ny=`varying vec3 vWP;
#ifdef HAS_LM
#ifndef USE_UV1
attribute vec2 uv1;
#endif
varying vec2 vLm;
#endif
`,iy=`vWP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#ifdef HAS_LM
vLm = uv1;
#endif
`;function dp(s,e){let t=s.isMeshStandardMaterial?s.clone():new us({map:s.map||null,color:s.color?s.color.clone():16777215,roughness:.9,metalness:0,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest,side:s.side,name:s.name});t.isMeshPhysicalMaterial&&(t.transmission=0,t.clearcoat=0,t.sheen=0,t.iridescence=0,t.anisotropy=0,t.dispersion=0,t.thickness=0),t.envMap=null,t.lightMap=null,t.aoMap=null,t.alphaTest>0&&!t.transparent&&(t.alphaToCoverage=!0);let n=e.glass&&t.roughness>.25;e.glass&&(t.transparent=!0,t.depthWrite=!1,t.side=qn,t.map=null,t.roughness=Math.min(t.roughness,.05),t.roughnessMap=null,t.metalness=0,t.metalnessMap=null,t.normalMap=null,t.blending=ml,t.blendSrc=Ba,t.blendDst=za,t.blendSrcAlpha=gl,t.blendDstAlpha=Ba);let i=()=>["HAS_LM","EMISSIVE_LAMP","GLASS","FROST"].filter((r,a)=>[e.lm,e.emissive,e.glass,n][a]).concat(e.lm&&Ps.bicubic?["LM_BICUBIC"]:[],Ps.glossTaps&&!e.glass?["GLOSS_TAPS"]:[],Ps.planar&&e.lm?["PLANAR"]:[]);return t.customProgramCacheKey=()=>"casa:"+i().join(",")+":"+e.envLod,t.onBeforeCompile=r=>{let a=i();Object.assign(r.uniforms,en,e.room,e.lm||{});let o=a.map(c=>`#define ${c}
`).join("")+`#define ENV_LOD ${e.envLod.toFixed(1)}
`;r.vertexShader=o+r.vertexShader.replace("#include <common>",`#include <common>
`+ny).replace("#include <project_vertex>",`#include <project_vertex>
`+iy);let l=o+r.fragmentShader.replace("#include <common>",`#include <common>
`+hp).replace("void main() {",jv+(e.lm?Qv:"")+(a.includes("PLANAR")?ey:"")+`
void main() {`).replace("#include <lights_fragment_begin>",ty).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","");e.glass?l=l.replace("#include <opaque_fragment>",`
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
#include <tonemapping_fragment>`),r.fragmentShader=l.replace("#include <dithering_fragment>",e.glass?"":"gl_FragColor.rgb = ditherOut( gl_FragColor.rgb );")},t}function fp(s,e){let n=s.isMeshStandardMaterial&&(s.emissiveMap||s.emissive.getHex()!==0),i=n?s.emissiveMap:s.map,r=n?s.emissive.clone().multiplyScalar(s.emissiveIntensity):s.color.clone();return new ei({name:"exterior",side:qn,defines:i?{USE_TEX:1}:{},uniforms:{...en,tex:{value:i},col:{value:r},gain:{value:e}},vertexShader:`varying vec3 vWP; varying vec2 vT;
void main() { vT = uv; vec4 w = modelMatrix * vec4( position, 1.0 ); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`#include <common>

${hp}
uniform sampler2D tex; uniform vec3 col; uniform float gain; varying vec2 vT;
void main() { vec3 c = col * ( gain * uK.x + vec3( 0.010, 0.013, 0.023 ) * max( 0.0, 1.0 - uK.x ) ) * uExt;
#ifdef USE_TEX
 c *= texture2D( tex, vT ).rgb;
#endif
 gl_FragColor = finish( vec4( c, 1.0 ) );
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb = ditherOut( gl_FragColor.rgb );
}`})}function pp(s){return new Qn({color:s.color?s.color.clone():3815220,map:s.map||null,side:s.side,toneMapped:!1,name:"cap"})}var mc=class{constructor(e){this.r=e,this.cam=new ms(-1,1,1,-1,0,1),this.scene=new qs,this.mesh=new _n(new Ks(2,2)),this.mesh.frustumCulled=!1,this.scene.add(this.mesh);let t="varying vec2 vT; void main() { vT = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }";this.lm=new ei({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},s:{value:new at},band:{value:1}},vertexShader:t,fragmentShader:`
      varying vec2 vT; uniform sampler2D t; uniform vec2 s; uniform float band;
      float h( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
      void main() {
        vec3 c = texture2D( t, vT ).rgb, a = c * 2.0, w = vec3( 2.0 );
        if ( band > 0.5 ) { float a0 = h( gl_FragCoord.xy ) * 6.2831853;
          for ( int i = 0; i < 20; i ++ ) { float r = 1.0 + 8.0 * sqrt( float( i ) / 20.0 ); float g = a0 + float( i ) * 2.3999632; vec3 v = texture2D( t, vT + vec2( cos( g ), sin( g ) ) * r / s ).rgb;
            vec3 k = 1.0 - smoothstep( vec3( 2.2 / 255.0 ), vec3( 4.2 / 255.0 ), abs( v - c ) ); k *= min( k.x, min( k.y, k.z ) ); a += v * k; w += k; } }
        vec3 o = pow( a / w, vec3( 1.1 ) ); // sqrt( v^2.2 )
        vec3 n = vec3( h( gl_FragCoord.xy + 17.0 ), h( gl_FragCoord.xy + 71.0 ), h( gl_FragCoord.xy + 113.0 ) ) - 0.5;
        gl_FragColor = vec4( o + n / 1023.0, 1.0 ); }`}),this.eq=new ei({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},k:{value:1}},vertexShader:t,fragmentShader:"varying vec2 vT; uniform sampler2D t; uniform float k; void main() { gl_FragColor = vec4( pow( texture2D( t, vec2( vT.x, 1.0 - vT.y ) ).rgb, vec3( 2.2 ) ) * k, 1.0 ); }"})}dispose(){this.lm.dispose(),this.eq.dispose(),this.mesh.geometry.dispose()}tex(e){let t=new ln(e);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=t.magFilter=Kt,t.colorSpace=_i,t.needsUpdate=!0,t}draw(e,t){let n=this.r.getRenderTarget();this.mesh.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam),this.r.setRenderTarget(n)}lightmap(e,t){let n=this.tex(e),i=e.width,r=e.height,a=new En(i,r,{depthBuffer:!1,generateMipmaps:!1,minFilter:Kt,magFilter:Kt,wrapS:kn,wrapT:kn,colorSpace:_i});return a.texture.type="UNSIGNED_INT_2_10_10_10_REV",a.texture.internalFormat="RGB10_A2",this.lm.uniforms.t.value=n,this.lm.uniforms.s.value.set(i,r),this.lm.uniforms.band.value=t?1:0,this.draw(this.lm,a),n.dispose(),e.close&&e.close(),a.texture}equirect(e,t){let n=this.tex(e),i=Math.min(1024,e.width||1024),r=new En(i,i/2,{type:Kn,depthBuffer:!1,minFilter:Kt,magFilter:Kt,colorSpace:xn,generateMipmaps:!1});return r.texture.mapping=Js,r.texture.wrapS=Oi,this.eq.uniforms.t.value=n,this.eq.uniforms.k.value=t,this.draw(this.eq,r),n.dispose(),r}};var gp=(s,e,t)=>{let[n,i]=t[0],[r,a]=t[1],o=r-n,l=a-i,c=o*o+l*l,u=c>0?Math.max(0,Math.min(1,((s-n)*o+(e-i)*l)/c)):0;return[n+o*u,i+l*u]},Mn=(s,e,t)=>{let n=gp(s,e,t);return Math.hypot(s-n[0],e-n[1])};function mp(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[a,o]=t[i],[l,c]=t[r];o>e!=c>e&&s<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}var Kr=s=>{let e=0;for(let t=0,n=s.length-1;t<s.length;n=t++)e+=s[n][0]*s[t][1]-s[t][0]*s[n][1];return e/2},sy=(s,e,t)=>{let[n,i]=t,r=(a,o,l)=>(o[0]-a[0])*(l[1]-a[1])-(o[1]-a[1])*(l[0]-a[0]);return r(s,e,n)*r(s,e,i)<0&&r(n,i,s)*r(n,i,e)<0},gc=class{constructor(e){this.rooms=(e.rooms||[]).map(a=>({...a,poly:Kr(a.poly)<0?a.poly.slice().reverse():a.poly})),this.doors=(e.doors||[]).filter(a=>a.seg_closed),this.walls=(e.colliders||[]).filter(a=>a&&a.length===2),this.walls.length||(this.walls=this.fromRooms());let t=1e9,n=1e9,i=-1e9,r=-1e9;for(let a of this.rooms)for(let[o,l]of a.poly)t=Math.min(t,o),n=Math.min(n,l),i=Math.max(i,o),r=Math.max(r,l);this.bounds=[t,n,i,r],this.c=.05,this.ox=t-.3,this.oy=n-.3,this.w=Math.ceil((i-t+.6)/this.c),this.h=Math.ceil((r-n+.6)/this.c),this.base=new Uint8Array(this.w*this.h);for(let a=0;a<this.h;a++)for(let o=0;o<this.w;o++){let[l,c]=this.xy(o,a);this.base[a*this.w+o]=this.allowed(l,c)?0:1}for(let a of this.walls)this.stamp(this.base,a,.18+.01);this.dyn=new Map,this.ghost=new Set,this.findGhosts(),this.prune((e.views||[]).map(a=>a.pos))}xy(e,t){return[this.ox+(e+.5)*this.c,this.oy+(t+.5)*this.c]}ij(e,t){return[Math.max(0,Math.min(this.w-1,Math.floor((e-this.ox)/this.c))),Math.max(0,Math.min(this.h-1,Math.floor((t-this.oy)/this.c)))]}fromRooms(){let e=[];for(let t of this.rooms)for(let n=0;n<t.poly.length;n++){let i=t.poly[n],r=t.poly[(n+1)%t.poly.length],a=Math.hypot(r[0]-i[0],r[1]-i[1]);if(a<.001)continue;let o=[(r[0]-i[0])/a,(r[1]-i[1])/a],l=[];for(let h of this.doors){let d=h.seg_closed.map(f=>[(f[0]-i[0])*o[0]+(f[1]-i[1])*o[1],Math.abs((f[0]-i[0])*-o[1]+(f[1]-i[1])*o[0])]);d[0][1]<.25&&d[1][1]<.25&&l.push([Math.min(d[0][0],d[1][0]),Math.max(d[0][0],d[1][0])])}l.sort((h,d)=>h[0]-d[0]);let c=0,u=(h,d)=>d-h>.01&&e.push([[i[0]+o[0]*h,i[1]+o[1]*h],[i[0]+o[0]*d,i[1]+o[1]*d]]);for(let[h,d]of l)u(c,Math.min(a,h)),c=Math.max(c,d);u(c,a)}return e}allowed(e,t){for(let n of this.rooms)if(mp(e,t,n.poly))return!0;for(let n of this.rooms)for(let i=0;i<n.poly.length;i++)if(Mn(e,t,[n.poly[i],n.poly[(i+1)%n.poly.length]])<.2)return!0;return!1}stamp(e,t,n){let[i,r]=this.ij(Math.min(t[0][0],t[1][0])-n,Math.min(t[0][1],t[1][1])-n),[a,o]=this.ij(Math.max(t[0][0],t[1][0])+n,Math.max(t[0][1],t[1][1])+n);for(let l=r;l<=o;l++)for(let c=i;c<=a;c++){let[u,h]=this.xy(c,l);Mn(u,h,t)<n&&(e[l*this.w+c]=1)}}setDoor(e,t){t?this.dyn.set(e,t):this.dyn.delete(e),this._g=null}grid(){if(!this._g){this._g=this.base.slice();for(let[e,t]of this.dyn)this.ghost.has(e)||this.stamp(this._g,t,.18+.01)}return this._g}flood(e,t){let n=new Uint8Array(e.length),i=[t];if(e[t])return n;n[t]=1;let r=this.w;for(;i.length;){let a=i.pop(),o=a%r;for(let l of[o>0?a-1:-1,o<r-1?a+1:-1,a-r,a+r])l>=0&&l<e.length&&!e[l]&&!n[l]&&(n[l]=1,i.push(l))}return n}findGhosts(){let e=this.rooms.slice().sort((l,c)=>Math.abs(Kr(c.poly))-Math.abs(Kr(l.poly)))[0];if(!e)return;let t=e.poly.reduce((l,c)=>[l[0]+c[0]/e.poly.length,l[1]+c[1]/e.poly.length],[0,0]),n=this.nearestFree(t[0],t[1],this.base,3);if(!n)return;this.seed=n;let i=this.ij(n[0],n[1]),r=i[1]*this.w+i[0],a=l=>{let c=this.base.slice(),u=new Uint8Array(c.length);for(let x of l)this.stamp(c,x,.18+.01),this.stamp(u,x,.18+.12);let h=this.flood(this.base,r),d=this.flood(c,r),f=0;for(let x=0;x<h.length;x++)h[x]&&!d[x]&&!u[x]&&f++;return f*this.c*this.c},o=[];for(let l of this.doors)l.seg_open&&(a([l.seg_open])>.05?this.ghost.add(l.id):o.push(l));if(o.length&&a(o.map(l=>l.seg_open))>.05)for(let l of o)this.ghost.add(l.id);this.openGhost=new Set(this.ghost),this.ghost.clear()}prune(e){let t=new Uint8Array(this.base.length),n=[this.seed,...e.map(i=>this.nearestFree(i[0],i[1],this.base,.4))].filter(Boolean);for(let i of n){let[r,a]=this.ij(i[0],i[1]),o=a*this.w+r;if(t[o]||this.base[o])continue;let l=this.flood(this.base,o);for(let c=0;c<l.length;c++)l[c]&&(t[c]=1)}if(n.length)for(let i=0;i<t.length;i++)t[i]||(this.base[i]=1);this._g=null}nearestFree(e,t,n=this.grid(),i=1.2){let[r,a]=this.ij(e,t),o=null,l=1e9,c=Math.ceil(i/this.c);for(let u=Math.max(0,a-c);u<=Math.min(this.h-1,a+c);u++)for(let h=Math.max(0,r-c);h<=Math.min(this.w-1,r+c);h++)if(!n[u*this.w+h]){let[d,f]=this.xy(h,u),x=Math.hypot(d-e,f-t);x<l&&(l=x,o=[d,f])}return o&&!n[a*this.w+r]?[e,t]:o&&l<=i?o:null}planGrid(e){let t=this.base.slice();for(let n of e)this.stamp(t,n,.18+.01);return t}segs(){return[...this.walls,...[...this.dyn].filter(([e])=>!this.ghost.has(e)).map(([,e])=>e)]}roomAt(e,t){for(let r of this.rooms)if(mp(e,t,r.poly))return r;let n=null,i=.3;for(let r of this.rooms)for(let a=0;a<r.poly.length;a++){let o=Mn(e,t,[r.poly[a],r.poly[(a+1)%r.poly.length]]);o<i&&(i=o,n=r)}return n}hits(e,t,n,i=.18){return Mn(e,t,n)<i}move(e,t,n,i){let r=Math.hypot(n,i);if(r<1e-7)return[e,t];let a=Math.max(1,Math.ceil(r/(.18*.45))),o=this.segs();n/=a,i/=a;for(let l=0;l<a;l++){let c=e+n,u=t+i;for(let d=0;d<5;d++){let f=0,x=null;for(let m of o){let E=gp(c,u,m),R=Math.hypot(c-E[0],u-E[1]);.18-R>f+1e-9&&(f=.18-R,x=[E,R])}if(!x)break;let[b,p]=x;if(p<1e-6){c=e,u=t;break}c+=(c-b[0])/p*f,u+=(u-b[1])/p*f}let h=!this.allowed(c,u);if(!h){for(let d of o)if(sy([e,t],[c,u],d)||Mn(c,u,d)<.18*.55&&Mn(c,u,d)<Mn(e,t,d)){h=!0;break}}if(h)return[e,t];e=c,t=u}return[e,t]}los(e,t,n=this.grid()){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(i/(this.c*.5));for(let a=1;a<r;a++){let[o,l]=this.ij(e[0]+(t[0]-e[0])*a/r,e[1]+(t[1]-e[1])*a/r);if(n[l*this.w+o])return!1}return!0}path(e,t,n=this.grid()){let i=this.w,r=n.length,a=this.nearestFree(t[0],t[1],n,.7),o=this.nearestFree(e[0],e[1],n,.5);if(!a||!o)return null;if(this.los(o,a,n))return[e,a];let[l,c]=this.ij(...o),[u,h]=this.ij(...a),d=c*i+l,f=h*i+u,x=new Float64Array(r).fill(1e9),b=new Int32Array(r).fill(-1),p=[[0,d]];x[d]=0;let m=T=>{p.push(T);let g=p.length-1;for(;g>0;){let M=g-1>>1;if(p[M][0]<=p[g][0])break;[p[M],p[g]]=[p[g],p[M]],g=M}},E=()=>{let T=p[0],g=p.pop();if(p.length){p[0]=g;let M=0;for(;;){let O=M,_=2*M+1,D=_+1;if(_<p.length&&p[_][0]<p[O][0]&&(O=_),D<p.length&&p[D][0]<p[O][0]&&(O=D),O===M)break;[p[O],p[M]]=[p[M],p[O]],M=O}}return T};for(;p.length;){let[T,g]=E();if(g===f)break;if(T>x[g])continue;let M=g%i;for(let O=-1;O<=1;O++)for(let _=-1;_<=1;_++){if(!_&&!O)continue;let D=M+_,W=g+_+O*i;if(D<0||D>=i||W<0||W>=r||n[W]||_&&O&&(n[g+_]||n[g+O*i]))continue;let F=T+(_&&O?1.4142:1);F<x[W]&&(x[W]=F,b[W]=g,m([F,W]))}}if(b[f]<0)return null;let R=[a];for(let T=f;T!==d;T=b[T])R.push(this.xy(T%i,Math.floor(T/i)));R.push(o),R.reverse();let A=[R[0]],C=0;for(;C<R.length-1;){let T=R.length-1;for(;T>C+1&&!this.los(R[C],R[T],n);)T--;A.push(R[T]),C=T}return A[0]=e,A}};var xp=.2,xc=(s,e,t)=>(e[0]-s[0])*(t[1]-s[1])-(e[1]-s[1])*(t[0]-s[0]),_p=(s,e,t)=>xc(s,e,t[0])*xc(s,e,t[1])<0&&xc(t[0],t[1],s)*xc(t[0],t[1],e)<0,vp=s=>{let[e,t]=s.seg_closed,[n,i]=s.seg_open,r=[t[0]-e[0],t[1]-e[1]],a=[i[0]-n[0],i[1]-n[1]];return Math.abs(r[0]*a[1]-r[1]*a[0])<.2*Math.hypot(...r)*Math.hypot(...a)||Math.hypot(...a)<.2};function ry(s,e,t){return _p(s,e,t)?0:Math.min(Mn(s[0],s[1],t),Mn(e[0],e[1],t),Mn(t[0][0],t[0][1],[s,e]),Mn(t[1][0],t[1][1],[s,e]))}function Ls(s,e,t,n=xp){let[i,r]=s.seg_closed;if(Mn(e,t,s.seg_closed)<n)return!0;if(vp(s))return!1;let a=Math.hypot(r[0]-i[0],r[1]-i[1]),o=s.seg_open[1],l=e-i[0],c=t-i[1];if(Math.hypot(l,c)>a+n)return!1;if(Mn(e,t,s.seg_open)<n)return!0;let h=Math.atan2(r[1]-i[1],r[0]-i[0]),d=Math.atan2(o[1]-i[1],o[0]-i[0]),f=p=>Math.atan2(Math.sin(p),Math.cos(p)),x=f(d-h),b=f(Math.atan2(c,l)-h);return x>=0?b>=0&&b<=x:b<=0&&b>=x}function no(s,e){let t=[],n=[];for(let i of e){let r=!1,a=1e9;for(let o=1;o<s.length;o++)_p(s[o-1],s[o],i.seg_closed)&&(r=!0),a=Math.min(a,ry(s[o-1],s[o],i.seg_open));r?t.push(i.id):a<xp-.02&&!vp(i)&&n.push(i.id)}return{open:t,shut:n}}var ay=[[16,0],[-4,21],[-15,21],[4,0],[-15,-21],[-4,-21]],_c=class{constructor(e){this.layer=e,this.g=it("svg",{class:"ar","aria-hidden":"true",focusable:"false"}),this.box=he("div",{class:"arb"}),e.append(this.g,this.box),this.items=[],this.key=""}set(e){let t=e.map(i=>i.key+"@"+i.ang.toFixed(2)).join("|");if(t===this.key)return;this.key=t;let n=this.box.contains(document.activeElement);this.g.replaceChildren(),this.box.replaceChildren(),this.items=e.map(i=>{let r=it("path",{class:"s"}),a=it("path",{class:"f"});this.g.append(r,a);let o=i.label?he("span",{class:"tag",text:i.label}):null,l=he("button",{type:"button",class:"arrow","aria-label":i.name,"data-go":i.key,tabindex:"0"},o);return l.addEventListener("click",c=>{c.detail===0&&i.go()}),l.addEventListener("focus",()=>{a.classList.add("on")}),l.addEventListener("blur",()=>{a.classList.remove("on")}),l.addEventListener("pointerenter",()=>a.classList.add("hot")),l.addEventListener("pointerleave",()=>a.classList.remove("hot")),this.box.append(l),{...i,b:l,p:a,sh:r,tag:o,w:0}});{let i=this.items.slice().sort((o,l)=>o.ang-l.ang),r=i.length;for(let o of i)o.dir=o.ang;let a=Math.min(1,6.2/Math.max(1,r));if(r>1)for(let o=0;o<40;o++)for(let l=0;l<r;l++){let c=i[l],u=i[(l+1)%r],h=u.dir-c.dir+(l===r-1?Math.PI*2:0);h<a&&(c.dir-=(a-h)/4,u.dir+=(a-h)/4)}}for(let i of this.items)i.tag&&(i.w=i.tag.offsetWidth,i.h=i.tag.offsetHeight);n&&this.items.length&&(this.refocus=!0)}show(e){this.layer.classList.toggle("hide",!e)}find(e){let t=e&&e.closest&&e.closest("[data-go]");return t?this.items.find(n=>n.b===t):null}draw(e,t,n,i,r,a,o=0){if(!this.items.length)return;let l=Math.min(i,r)<560,c=l?84:100,u=l?1:1.3,h=o?Math.max(i/2,o+c+96):i/2,d=.5,f=0;for(let R=0;R<2;R++){f=r-a-(l?22:30)-c*Math.sin(d)-8*u;let A=Math.atan((f/r*2-1)*Math.tan(n/2));d=_t(A-t,33*In,64*In)}let x=Math.sin(d),b=Math.cos(d),p=7*c,m=(R,A)=>{let C=1/(1+R*b/p);return[h+A*C,f-R*x*C]},E=[];for(let R of this.items){let A=R.dir-e,C=Math.cos(A),T=Math.sin(A),g=(D,W)=>m(C*(c+D)-T*W,T*(c+D)+C*W),O="M"+ay.map(([D,W])=>g(D*u,W*u)).map(D=>D[0].toFixed(1)+" "+D[1].toFixed(1)).join("L")+"Z";R.p.setAttribute("d",O),R.sh.setAttribute("d",O);let _=g(-1,0);R.b.style.transform=`translate(${(_[0]-28).toFixed(1)}px,${(_[1]-24).toFixed(1)}px)`,R.c=C,R.m=_,R.x=g(24*u,0),R.xs=T}for(let R of this.items.slice().sort((A,C)=>C.c-A.c))if(R.tag){let A=R.w||80,C=R.h||28,T=23*u,g=17*u,[M,O]=R.m,_=re=>_t(re,o+8,i-A-8),D=r-a-C-4,W=_(R.x[0]-A/2+_t(R.xs*1.6,-1,1)*(A/2+6)),F=Math.min(D,R.x[1]-C/2+(R.c>.35?-(C/2+4)*Math.min(1,R.c*1.3):R.c<-.35?(C/2+2)*-R.c:0)),X=(re,we)=>re<o+8||re+A>i-8||we>D||this.items.some(Ee=>re<Ee.m[0]+T&&re+A>Ee.m[0]-T&&we<Ee.m[1]+g&&we+C>Ee.m[1]-g)||E.some(Ee=>re<Ee.x+Ee.w+4&&re+A+4>Ee.x&&we<Ee.y+Ee.h+3&&we+C+3>Ee.y),j=R.xs<0?-1:1,ce=re=>[re>0?M+T+5:M-T-5-A,Math.min(D,O-C/2)],Z=[_(M-A/2+j*A/4),O-g-C-3],[ue,ee]=[[W,F],ce(j),Z,ce(-j),[Z[0],Z[1]-C-4]].find(re=>!X(...re))||[W,F];E.push({x:ue,y:ee,w:A,h:C}),R.tag.style.transform=`translate(${(ue-R.m[0]+28).toFixed(1)}px,${(ee-R.m[1]+24).toFixed(1)}px)`}if(this.refocus){this.refocus=!1;let R=this.items.slice().sort((A,C)=>C.c-A.c)[0];R&&R.b.focus({preventScroll:!0})}}};var vc={eco:{dpr:1.25,bicubic:!1,gloss:!1,planar:!1,aniso:2,max:7e5},movil:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:105e4},tableta:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:24e5},media:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:8,max:6e6},alta:{dpr:2,bicubic:!0,gloss:!0,planar:!0,aniso:16,max:9e6}},io=(s,e)=>{for(let t=s;t;t=t.parent)if(t.userData&&t.userData[e]!==void 0&&t.userData[e]!==null&&t.userData[e]!=="")return t.userData[e]},Mp=(s,e)=>{for(let t=s;t;t=t.parent)if(t.name&&e.test(t.name))return!0;return!1},Lh=s=>s!==void 0&&s!==0&&s!=="0"&&s!==!1,Sp=new V(0,1,0),bp=.09,oy=/Mac/.test(navigator.platform||navigator.userAgent)?1:-1;function wp(s){let{host:e,sc:t,graph:n,set:i,on:r}=s,a=new Set(t.closets||[]),o=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight),c=!1,u=!1,h=he("canvas",{class:"gl",tabindex:"0",role:"application","aria-label":"Vista en 3D. Usa las flechas del teclado para andar y girar, o el tabulador para elegir una de las flechas del suelo."}),d=he("canvas",{class:"fade","aria-hidden":"true"}),f=it("svg",{class:"over","aria-hidden":"true"}),x=he("div",{class:"labels","aria-hidden":"true"}),b=he("div",{class:"arrows"});e.append(h,d,f,x,b);let p=new _c(b),m,E,R,A,C,T,g,M=new gc(t),O=s.profile,_={x:0,y:0,eye:i.eye,yaw:0,pitch:0,yawT:0,pitchT:0,vx:0,vy:0,wheel:0,turn:0,zoom:1,zoomT:1},D={doll:!1,measure:!1,locked:!1},W={day:i.day,lamp:i.lamps?1:0,exp:1},F=new Map,X={},j=[],ce=[],Z=[],ue=[],ee=[],re=[],we=[],Ee=1,lt=1,oe=t.exposure??1,Re=new Set,ge=null,Le=null,xe=null,We=new Map(n.nodes.map(v=>[v.id,v])),ht=[],Ze=v=>{ht.includes(v)||ht.push(v)},St=v=>{let P=M.rooms.find(k=>k.id===v),L=Array.from({length:to},()=>new yt);return!P||P.poly.length>to?{e:L,n:0}:(P.poly.forEach((k,Y)=>{let le=P.poly[(Y+1)%P.poly.length];L[Y].set(k[0],-k[1],le[0],-le[1])}),{e:L,n:P.poly.length})},bt=(v,P)=>{let L=!M.rooms.some(Ue=>Ue.id===v)&&P.pos?M.roomAt(P.pos[0],-P.pos[2]):null,k=L?L.id:v,{e:Y,n:le}=St(k),Ae=M.rooms.find(Ue=>Ue.id===k),qe=P.min||[-30,0,-30],Ke=P.max||[30,2.6,30];return{uPPos:{value:new V(...P.pos||[(qe[0]+Ke[0])/2,1.4,(qe[2]+Ke[2])/2])},uPMin:{value:new V(...qe)},uPMax:{value:new V(Ke[0],Ae&&Ae.h?Math.max(Ae.h,.5):Ke[1],Ke[2])},uEdges:{value:Y},uEdgeN:{value:le}}},ct=v=>{let P={};for(let L of["tEnvDay","tEnvOn","uPPos","uPMin","uPMax","uEdges","uEdgeN","uAvg"])P[L]=v[L];return P},U=()=>{if(c)throw Object.assign(new Error("cerrado"),{closed:!0})},ae=async v=>{if(O!=="eco"||Math.max(v.width,v.height)<=512||v.width>v.height*4)return v;try{let P=await createImageBitmap(v,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:v.width>>1,resizeHeight:v.height>>1,resizeQuality:"high"});return v.close&&v.close(),P}catch{return v}};async function me(v){let P=(pe,$e)=>{U(),r.progress&&r.progress(pe,$e)},L=vc[O];try{m=new lc({canvas:h,antialias:O!=="eco",alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{throw Object.assign(new Error("webgl"),{webgl:!0})}m.toneMapping=ka,m.outputColorSpace=un,m.info.autoReset=!1,m.debug.checkShaderErrors=!!globalThis.__casaDebug,h.addEventListener("webglcontextlost",pe=>{pe.preventDefault(),!c&&(u=!1,cancelAnimationFrame(Me),Me=0,r.lost&&r.lost())}),E=new qs,R=new hn(i.fov,o/l,.04,150),R.rotation.order="YXZ",A=new hn(32,o/l,.5,120),T=new mc(m),_e(),P(0,"Descargando");let k=await v.get("geo");U();let Y=await Se(k);U();let le=new As(new Uint8Array(4),1,1);le.needsUpdate=!0,ce.push(le);let Ae={};for(let[pe,$e]of Object.entries(t.lightmaps||{})){let ut={tLmDay:{value:le},tLmLamp:{value:le},uLm:{value:new yt(0,0,1,1)}},Ft=!1;for(let Lt of["day","lamp"]){let Xt=`lm/${pe}/${Lt}`;if(!$e[Lt]||!v.has(Xt)){Ze(Xt);continue}let Vt=await ae(await uo(await v.get(Xt),v.mime(Xt)));U();let qt=Vt.width,Tn=Vt.height,Nn=T.lightmap(Vt,t.deband!==!1&&qt>1);ce.push(Nn),ut[Lt==="day"?"tLmDay":"tLmLamp"].value=Nn,(Lt==="day"||!Ft)&&(ut.uLm.value.z=qt,ut.uLm.value.w=Tn),Lt==="day"?(ut.uLm.value.x=$e[Lt].scale??1,Ft=!0):ut.uLm.value.y=$e[Lt].scale??1,await oo()}Ae[pe]=ut}let qe=new Wr(m),Ke=5,Ue=document.createElement("canvas");Ue.width=32,Ue.height=16;let Xe=Ue.getContext("2d",{willReadFrequently:!0}),pt=[],Oe=(pe,$e,ut)=>{Xe.drawImage(pe,0,0,32,16);let Ft=Xe.getImageData(0,0,32,16).data,Lt=0,Xt=0,Vt=[];for(let qt=0;qt<16;qt++){let Tn=Math.cos(((qt+.5)/16-.5)*Math.PI);for(let Nn=0;Nn<32;Nn++){let Si=(qt*32+Nn)*4,jr=$e*(.2126*(Ft[Si]/255)**2.2+.7152*(Ft[Si+1]/255)**2.2+.0722*(Ft[Si+2]/255)**2.2);Vt.push(jr),Lt+=Tn*Math.min(1.5,jr),Xt+=Tn}}if(ut){Vt.sort((Tn,Nn)=>Nn-Tn);let qt=(Vt[0]+Vt[1]+Vt[2]+Vt[3]+Vt[4])/5;qt>2.5*Lt/Xt&&pt.push(qt)}return Lt/Xt},xt=async(pe,$e,ut)=>{let Ft=`pr/${pe}/${$e}`;if(!ut||!v.has(Ft))return null;let Lt=await uo(await v.get(Ft),v.mime(Ft));U();let Xt=Oe(Lt,ut.scale??1,$e==="day"),Vt=T.equirect(Lt,ut.scale??1);Lt.close&&Lt.close();let qt=qe.fromEquirectangular(Vt.texture);return Vt.dispose(),ce.push(qt),Ke=qt.texture.mipmaps.length-1,await oo(),{tex:qt.texture,mean:Xt}};for(let[pe,$e]of Object.entries(t.probes||{})){let ut=await xt(pe,"day",$e.day),Ft=await xt(pe,"on",$e.on);if(!ut&&!Ft)continue;let Lt=ut||Ft,Xt=Ft||ut;X[pe]={...bt(pe,$e),tEnvDay:{value:Lt.tex},tEnvOn:{value:Xt.tex},uAvg:{value:new at(Lt.mean,Math.max(0,Xt.mean-Lt.mean))},pos:$e.pos}}if(qe.dispose(),!Object.keys(X).length)throw new Error("sin sondas");let Pt=(pe,$e)=>{if(X[pe])return X[pe];let ut=null,Ft=1e9;for(let[Lt,Xt]of Object.entries(X)){let Vt=Xt.pos||[0,0,0],qt=$e?Math.hypot(Vt[0]-$e.x,Vt[2]-$e.z):0;qt<Ft&&(Ft=qt,ut=Lt)}return X[pe||"?"]={...X[ut],alias:!0}};{let pe=M.rooms.filter($e=>X[$e.id]).sort(($e,ut)=>Math.abs(Kr(ut.poly))-Math.abs(Kr($e.poly)))[0];lt=Math.max(.02,pe?X[pe.id].uAvg.value.x:co(Object.values(X).map($e=>$e.uAvg.value.x)))}let Bt=Y.scene;Bt.updateMatrixWorld(!0);let Zt=new Map,wn=new Vn,Qt=new V,di=(pe,$e)=>{if(!Zt.has(pe)){let ut=$e();Zt.set(pe,ut),j.push(ut)}return Zt.get(pe)};t.white_balance&&en.uWB.value.fromArray(t.white_balance),t.vignette!==void 0&&(en.uVig.value=t.vignette),Bt.traverse(pe=>{if(pe.userData.door)try{De(pe,typeof pe.userData.door=="string"?JSON.parse(pe.userData.door):pe.userData.door)}catch{Ze("puerta "+pe.name)}if(!pe.isMesh)return;let $e=Array.isArray(pe.material)?pe.material[0]:pe.material,ut=Mp(pe,/^ceil/i);wn.setFromObject(pe),wn.getCenter(Qt);let Ft=io(pe,"room");if(!Ft){let Tn=M.roomAt(Qt.x,-Qt.z);Ft=Tn&&Tn.id}let Lt=io(pe,"lm");if(Lt&&(!Ae[Lt]||!pe.geometry.attributes.uv1)&&(Lt=null),Mp(pe,/^cap/i)){pe.material=di("cap:"+$e.uuid,()=>pp($e)),re.push(pe),pe.visible=!1;return}if(Lh(io(pe,"exterior"))){pe.material=di("ext:"+$e.uuid,()=>fp($e,t.exteriorGain??1)),we.push(pe);return}let Xt=Lh(io(pe,"glass")),Vt=Lh(io(pe,"emissive")),qt=Pt(Ft,Qt);pe.material=di([$e.uuid,Lt,Ft,Xt,Vt].join("|"),()=>dp($e,{room:ct(qt),lm:Lt?Ae[Lt]:null,glass:Xt,emissive:Vt,envLod:Ke})),Xt&&(pe.renderOrder=5),ut&&ee.push(pe),Xt||ue.push(pe),pe.userData._ceil=ut});{let pe=new V,$e=new V,ut=new V;for(let Ft of[...ue]){let Lt=Ft.geometry.attributes.position,Xt=Ft.geometry.index,Vt=Xt?Xt.count:Lt.count,qt=0;for(let Tn=0;Tn<Vt&&qt<bp;Tn+=3){let Nn=Si=>Xt?Xt.getX(Tn+Si):Tn+Si;pe.fromBufferAttribute(Lt,Nn(0)),$e.fromBufferAttribute(Lt,Nn(1)).sub(pe),ut.fromBufferAttribute(Lt,Nn(2)).sub(pe),qt+=$e.cross(ut).length()/2}qt<bp&&Z.push(Ft)}}E.add(Bt),E.traverse(pe=>{pe.updateMatrix(),pe.matrixAutoUpdate=!1}),E.updateMatrixWorld(!0);for(let pe of F.values()){let $e=M.doors.find(ut=>ut.id===pe.id);pe.seg=$e,pe.name=$e&&$e.name||pe.id,pe.t=pe.target=pe.at==="closed"?0:1,Rt(pe)}Ye();{let pe=new Set;for(let $e of j)$e.metalnessMap&&($e.metalness>0?pe.add($e.metalnessMap.source):$e.metalnessMap=null);for(let $e of j)for(let ut of[$e.roughnessMap,$e.normalMap])ut&&ut.format===ii&&!pe.has(ut.source)&&(ut===$e.normalMap||ut!==$e.map)&&(ut.format=Wi)}let Qi=new Map,Os=pe=>{!pe||pe.userData.im===void 0||(Qi.has(pe.userData.im)||Qi.set(pe.userData.im,new Set),Qi.get(pe.userData.im).add(pe))};for(let pe of j){for(let $e of["map","roughnessMap","metalnessMap","normalMap","bumpMap","alphaMap","emissiveMap"])Os(pe[$e]);pe.uniforms&&pe.uniforms.tex&&Os(pe.uniforms.tex.value)}let Tc=m.capabilities.getMaxAnisotropy(),nr=[],ro=[...Qi.keys()].sort((pe,$e)=>pe-$e),Jr=0;for(let pe of ro){let $e=`tx/${pe}`;if(!v.has($e)){Ze($e);continue}let ut=await ae(await uo(await v.get($e),v.mime($e)));U();for(let Vt of we){let qt=Vt.material.uniforms,Tn=qt.tex.value;if(!Tn||Tn.userData.im!==pe)continue;let Nn=qt.col.value;Xe.drawImage(ut,0,0,32,16);let Si=Xe.getImageData(0,0,32,16).data,jr=0;for(let Qr=0;Qr<Si.length;Qr+=4)jr+=.2126*Nn.r*(Si[Qr]/255)**2.2+.7152*Nn.g*(Si[Qr+1]/255)**2.2+.0722*Nn.b*(Si[Qr+2]/255)**2.2;nr.push(qt.gain.value*jr/512)}let Ft=[...Qi.get(pe)];Ft[0].source.data=ut,Ft[0].source.needsUpdate=!0;for(let Vt of Ft)Vt.anisotropy=Math.min(L.aniso,Tc),Vt.needsUpdate=!0,m.initTexture(Vt),ce.push(Vt);let Lt=ut.width,Xt=ut.height;ut.close&&ut.close(),Ft[0].source.data={width:Lt,height:Xt,close(){}},P(.55+.3*++Jr/ro.length,"Preparando el 3D"),await(Jr%3?oo():lo())}{let pe=nr.filter(ut=>ut>.001),$e=pt.length?co(pt):2;Ee=t.exteriorReflect??_t($e/(pe.length?co(pe):.45),1,20)}_.eye=i.eye,Pe(s.start||n.start),W.exp=nt(),P(.88,"Preparando el 3D"),await lo(),se();try{await Promise.race([m.compileAsync(E,R),new Promise(pe=>setTimeout(pe,25e3))])}catch{}return U(),P(.97),Ge(),await lo(),U(),u=!0,se(),Ge(),Fs(),Ce(),P(1),Ht(),Wh}function Se(v){let P=new hc;return P.register(L=>(L.loadImageSource=function(k){let Y=this.sourceCache;return Y[k]!==void 0?Y[k].then(le=>le.clone()):Y[k]=Promise.resolve().then(()=>{let le=new ln;return le.userData.im=k,le})},{name:"imagenes_aparte"})),new Promise((L,k)=>P.parse(v.buffer,"",L,k))}function De(v,P){let L=P.id||v.name;v.updateMatrix(),F.set(L,{id:L,node:v,type:P.type==="slide"?"slide":"hinge",at:P.at==="closed"?"closed":"open",dOpen:+P.open||0,dClosed:+P.closed||0,q0:v.quaternion.clone(),p0:v.position.clone(),t:1,target:1}),v.traverse(k=>{k.userData.doorId=L})}let Je=new Hn,mt=new V,wt=v=>v*v*(3-2*v);function vt(v){let P=wt(v.t),L=v.at==="open"?v.dClosed*(1-P):v.dOpen*P,k=v.node;v.type==="slide"?k.position.copy(v.p0).add(mt.set(L,0,0).applyQuaternion(v.q0)):k.quaternion.copy(v.q0).multiply(Je.setFromAxisAngle(Sp,L)),k.updateMatrix(),k.updateMatrixWorld(!0)}let B=v=>v.seg?v.t===0?v.seg.seg_closed:v.t===1?v.seg.seg_open:null:null;function kt(v,P){let[L,k]=v.seg.seg_closed,Y=v.seg.seg_open[1],le=wt(P);if(v.type==="slide")return[L,[k[0]+(Y[0]-k[0])*le,k[1]+(Y[1]-k[1])*le]];let Ae=Math.atan2(k[1]-L[1],k[0]-L[0]),qe=Ae+ea(Math.atan2(Y[1]-L[1],Y[0]-L[0])-Ae)*le,Ke=Math.hypot(k[0]-L[0],k[1]-L[1]);return[L,[L[0]+Math.cos(qe)*Ke,L[1]+Math.sin(qe)*Ke]]}function Rt(v){vt(v);let P=B(v);v.wait=!1,P?M.hits(_.x,_.y,P,.18+.01)?(M.setDoor(v.id,null),v.wait=!0):M.setDoor(v.id,P):M.setDoor(v.id,null),r.doors&&r.doors()}function Nt(v,P){let L=P?1:0;v.target!==L&&(v.target=L,M.setDoor(v.id,null),P||Re.delete(v.id),bi()&&(v.t=L,Rt(v)),Ht())}let Te=(v,P)=>{v.t=v.target=P?1:0,Rt(v)};function Gt(v){let P=!1;for(let L of F.values())if(L.t!==L.target){let k=v/(L.type==="slide"?.8:.65),Y=L.t<L.target?Math.min(L.target,L.t+k):Math.max(L.target,L.t-k);if(L.seg&&!D.doll){let le=kt(L,L.t),Ae=kt(L,Y),qe=Mn(_.x,_.y,le),Ke=Mn(_.x,_.y,Ae);if(Ke<.2&&Ke<qe){L.held=(L.held||0)+v,P=!0,L.held>.5&&!ge&&(L.held=0,tt([L]));continue}}L.held=0,L.t=Y,Y===L.target?Rt(L):vt(L),P=!0}else L.wait&&B(L)&&!M.hits(_.x,_.y,B(L),.18+.02)&&(M.setDoor(L.id,B(L)),L.wait=!1);if(!ge&&!Le&&Re.size)for(let L of[...Re]){let k=F.get(L),Y=xe&&We.get(xe);k&&!(Y&&(Y.doors||[]).includes(L))&&!Ls(k.seg,_.x,_.y,.22)&&Nt(k,!1)}return P}function Fe(v){let P=M.grid(),L=null,k=1e9,[Y,le]=M.ij(_.x,_.y),Ae=Math.ceil(1.6/M.c);for(let qe=Math.max(0,le-Ae);qe<=Math.min(M.h-1,le+Ae);qe++)for(let Ke=Math.max(0,Y-Ae);Ke<=Math.min(M.w-1,Y+Ae);Ke++){if(P[qe*M.w+Ke])continue;let[Ue,Xe]=M.xy(Ke,qe),pt=Math.hypot(Ue-_.x,Xe-_.y);pt>=k||v.some(Oe=>Ls(Oe.seg,Ue,Xe,.25))||M.los([_.x,_.y],[Ue,Xe],M.base)&&(k=pt,L=[Ue,Xe])}return L}function tt(v){let P=Fe(v);return P?(xe=null,Ds([{k:"go",pts:[[_.x,_.y],P]}],!0),!0):!1}function S(v,P){let L=F.get(v);if(!L)return!1;let k=P===void 0?L.target<.5:!!P;if(L.seg&&Ls(L.seg,_.x,_.y,.1)&&!D.doll){let Y=Fe([L]);if(Y)return xe=null,Ds([{k:"go",pts:[[_.x,_.y],Y]},{k:"door",open:k?[v]:[],shut:k?[]:[v],keep:!0}],!0),k}return Nt(L,k),k}let y=null,G=new hn,q={move:1,cur:1,adaptive:!0,n:0,sum:0,hi:0,base:16.7,hold:0,good:0,back:4e3,probe:null,up:0,low:0,other:1},J=()=>{let v=vc[O];return Math.min(window.devicePixelRatio||1,v.dpr,Math.sqrt(v.max/(o*l)))};function _e(){let v=vc[O];Ps.bicubic=v.bicubic&&t.lm_filter!=="bilinear",Ps.glossTaps=v.gloss,Ps.planar=v.planar,en.tPlanar.value=null,en.uPlanar.value.x=0,q.move=q.cur=1,!v.planar&&y&&(y.dispose(),y=null)}function be(v){if(!(!vc[v]||v===O)){O=v,_e();for(let P of j)P.needsUpdate=!0;ie(1,!0),Ht()}}function ie(v,P){!P&&Math.abs(v-q.cur)<.01||(q.cur=v,m.setPixelRatio(J()*v),m.setSize(o,l,!1))}function se(){let v=o/l;o=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight),m&&(ie(q.cur,!0),A.aspect=o/l,A.updateProjectionMatrix(),f.setAttribute("viewBox",`0 0 ${o} ${l}`),D.doll&&I(Math.abs(Math.log(o/l/v))>.2),Ht())}async function Ce(){let v=[],P=0;for(let L=0;L<14;L++)await new Promise(k=>{let Y=!1,le=Ae=>{Y||(Y=!0,P&&Ae&&v.push(Ae-P),P=Ae||0,k())};requestAnimationFrame(le),setTimeout(()=>le(0),120)});v.sort((L,k)=>L-k),v.length>5&&(q.base=_t(v[Math.floor(v.length*.3)],8,34))}function ze(v){if(!q.adaptive||v>250||(q.n++,q.sum+=v,q.hi=Math.max(q.hi,v),q.n<20))return;let P=(q.sum-q.hi)/(q.n-1);q.n=q.sum=q.hi=0;let L=performance.now(),k=Math.max(q.base,1e3/60);if(q.probe&&q.probe.n<3&&P>q.probe.avg*.93&&++q.probe.n>=3){q.move=q.probe.from,q.base=Math.min(P,50),q.probe=null,q.hold=L+2e4;return}P>k*1.2?(q.probe||(q.probe={from:q.move,avg:P,n:0}),q.move=_t(q.move*_t(Math.sqrt(k*1.05/P),.72,.93),.45,1),L-q.up<5e3&&(q.back=Math.min(q.back*2,6e4)),q.hold=L+q.back,q.good=0,q.move<.6&&!D.doll&&O==="alta"&&s.canDrop&&++q.low>=3&&be("media")):(q.probe=null,P<k*1.08&&q.move<1&&L>q.hold&&++q.good>=3&&(q.move=Math.min(1,q.move*1.08),q.up=L,q.good=0))}let N=new st,ne=new ci,de=new yt,ve=new yt,Ie=new at;function Ne(v){m.getDrawingBufferSize(Ie);let P=Math.max(16,Math.round(Ie.x*.5)),L=Math.max(16,Math.round(Ie.y*.5));y?(y.width!==P||y.height!==L)&&y.setSize(P,L):y=new En(P,L,{type:Kn,generateMipmaps:!0,minFilter:xi,magFilter:Kt,colorSpace:xn}),v.updateMatrixWorld();let k=v.matrixWorld.elements;G.position.set(k[12],-k[13],k[14]),G.up.set(k[4],-k[5],k[6]),mt.set(k[12]-k[8],-(k[13]-k[9]),k[14]-k[10]),G.lookAt(mt),G.updateMatrixWorld(),G.projectionMatrix.copy(v.projectionMatrix),en.uPlanarM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(G.projectionMatrix).multiply(G.matrixWorldInverse),ne.setFromNormalAndCoplanarPoint(Sp,mt.set(0,.006,0)).applyMatrix4(G.matrixWorldInverse),de.set(ne.normal.x,ne.normal.y,ne.normal.z,ne.constant);let Y=G.projectionMatrix.elements;ve.set((Math.sign(de.x)+Y[8])/Y[0],(Math.sign(de.y)+Y[9])/Y[5],-1,(1+Y[10])/Y[14]),de.multiplyScalar(2/de.dot(ve)),Y[2]=de.x,Y[6]=de.y,Y[10]=de.z+1,Y[14]=de.w,G.projectionMatrixInverse.copy(G.projectionMatrix).invert();let le=m.getRenderTarget();en.uPass.value=1,en.uPlanar.value.x=0,en.tPlanar.value=null,an.visible=!1,m.setRenderTarget(y),m.setClearColor(0,0),m.clear(),m.render(E,G),m.setRenderTarget(le),an.visible=!0,en.uPass.value=0,en.tPlanar.value=y.texture,en.uPlanar.value.set(1,L,Math.tan(v.fov*In/2),Math.max(0,Math.floor(Math.log2(Math.max(P,L)))-2))}let Qe=()=>{let v=o/l,P=Math.tan(i.fov*In/2)*(v<1.25?Math.pow(1.25/v,.36):1)/_.zoom;return _t(2*Math.atan(P)/In,18,104)};function fe(){return D.doll?A:(R.position.set(_.x,_.eye,-_.y),R.rotation.set(_.pitch,-_.yaw,0,"YXZ"),R.fov=Qe(),R.aspect=o/l,R.updateProjectionMatrix(),R.updateMatrixWorld(),R)}function nt(){if(!i.auto||D.doll)return 1;let v=M.roomAt(_.x,_.y),P=v&&X[v.id],L=P?P.uAvg.value:{x:lt,y:0},k=Math.max(.001,L.x*W.day+L.y*W.lamp);return M.rooms.some(Y=>Y.exposure>0)?(v&&v.exposure>0?v.exposure:1)*(t.lightAdaptation!==!1?_t(Math.pow(Math.max(.001,L.x)/k,.4),.7,1.8):1):_t(Math.pow(lt/k,.55),.55,2.6)}function Ge(v){let P=fe();m.info.reset(),m.toneMappingExposure=oe*Math.pow(2,i.exp)*W.exp,en.uK.value.set(W.day,W.lamp,1);{let le=.03*_t(1-W.day-W.lamp,0,1);en.uAmb.value.set(le*.8,le*.95,le*1.35)}let L=1/(oe*Math.pow(W.exp,.8));m.getDrawingBufferSize(en.uRes.value),Ps.planar&&!D.doll&&P.rotation.x<P.fov*In/2?(en.uExt.value=Ee,Ne(P)):en.uPlanar.value.x=0,en.uExt.value=L,D.doll?m.setClearColor(15001830,1):m.setClearColor(N.setHex(10465988).multiplyScalar(_t(W.day,0,1.2)),1);let Y=en.uVig.value;(D.doll||v)&&(en.uVig.value=0),en.uLite.value=D.doll&&!v?1:0,m.render(E,P),en.uVig.value=Y}let Me=0,et=0,Ot=!0,Rn=0,_s=0,bn=!1;function Ht(){Ot=!0,!Me&&u&&!c&&!bn&&(et=0,Me=requestAnimationFrame(Ii))}function vs(){!Me&&u&&!c&&!bn&&(et=0,Me=requestAnimationFrame(Ii))}function Ii(v){if(Me=0,!u||c||bn)return;let P=et?Math.min(.1,(v-et)/1e3):1/60,L=si(P);L?(et&&ze(v-et),ie(q.move),Rn=v):q.cur<1&&v-Rn>(D.doll?700:160)&&!(D.doll&&C.held)&&(ie(1),Ot=!0),(L||Ot)&&(Ot=!1,Ge(),Fs(),_s++),et=v,L||q.cur<1||Ot?Me=requestAnimationFrame(Ii):(et=0,r.still&&r.still())}let fn=new Set,$n=(...v)=>v.some(P=>fn.has(P));function si(v){let P=Qt=>1-Math.exp(-v*Qt),L=Gt(v),k=(Qt,di,Qi)=>{let Os=di-W[Qt];Math.abs(Os)>.0015?(W[Qt]+=Os*P(Qi),L=!0):W[Qt]=di};if(k("day",i.day,9),k("lamp",i.lamps?1:0,9),k("exp",nt(),3.75),_.eye!==i.eye){let Qt=i.eye-_.eye;Math.abs(Qt)<.001?_.eye=i.eye:(_.eye+=Qt*P(12),L=!0)}if(D.doll)return C.update(v)&&(L=!0),L;Math.abs(_.zoomT-_.zoom)>.002?(_.zoom+=(_.zoomT-_.zoom)*P(14),L=!0):_.zoom=_.zoomT;let Y=($n("ArrowRight","KeyE")?1:0)-($n("ArrowLeft","KeyQ")?1:0);_.turn+=(Y*1.5-_.turn)*P(10),Math.abs(_.turn)>.004?(Zi(_.turn*v),L=!0):_.turn=0;let le=s.sensors&&s.sensors.target(v),Ae=D.locked?1:P(28);if(le){_.yawT=_.yaw+ea(le.yaw-_.yaw),_.pitchT=le.pitch;let Qt=Math.abs(_.yawT-_.yaw)+Math.abs(_.pitchT-_.pitch);Ae=P(15+260*Qt),le.settling&&(L=!0),Qt<35e-5&&(Ae=0)}let qe=_.yawT-_.yaw,Ke=_.pitchT-_.pitch;Ae&&Math.abs(qe)+Math.abs(Ke)>1e-4&&(_.yaw+=qe*Ae,_.pitch+=Ke*Ae,L=!0);let Ue=($n("KeyW","ArrowUp")?1:0)-($n("KeyS","ArrowDown")?1:0),Xe=($n("KeyD")?1:0)-($n("KeyA")?1:0),pt=Math.hypot(Ue,Xe);pt&&yi&&(ge||Le)?Ue=Xe=0:pt&&(Pi(),Ue/=pt,Xe/=pt);let Oe=$n("ShiftLeft","ShiftRight")?2.8:1.4,xt=Math.sin(_.yaw),Pt=Math.cos(_.yaw),Bt=P(Ue||Xe?9:11);_.vx+=((xt*Ue+Pt*Xe)*Oe-_.vx)*Bt,_.vy+=((Pt*Ue-xt*Xe)*Oe-_.vy)*Bt;let Zt=_.vx*v,wn=_.vy*v;if(Math.hypot(_.vx,_.vy)<.008&&(_.vx=_.vy=0,Zt=wn=0),Math.abs(_.wheel)>.002){let Qt=_.wheel*P(11);_.wheel-=Qt,Zt+=xt*Qt,wn+=Pt*Qt}else _.wheel=0;if(Zt||wn){if(L=!0,xe=null,hi(Zt,wn),ge)return L;$i(_.x+Zt*6,_.y+wn*6)&&(Zt=wn=0);let[Qt,di]=M.move(_.x,_.y,Zt,wn);Math.hypot(Qt-_.x,di-_.y)<Math.hypot(Zt,wn)*.02&&(_.wheel*=.3),_.x=Qt,_.y=di}return(ge||Le)&&(L=!0,Mi(v)),L}function hi(v,P){let L=Math.hypot(v,P);if(L<1e-5)return;let k=le=>[_.x+v/L*le,_.y+P/L*le],Y=[_.x,_.y];for(let le of F.values())if(!(!le.seg||le.t!==le.target)){if(le.t===0)!a.has(le.id)&&no([Y,k(.55)],[le.seg]).open.length&&S(le.id,!0);else if(a.has(le.id)&&!no([Y,k(.9)],[le.seg]).open.length&&no([Y,k(.9)],[le.seg]).shut.length){let Ae=le.seg.seg_open[0][0]+le.seg.seg_open[1][0]-2*_.x,qe=le.seg.seg_open[0][1]+le.seg.seg_open[1][1]-2*_.y;Ae*v+qe*P>0&&(!Ls(le.seg,_.x,_.y,.1)||Mn(_.x,_.y,le.seg.seg_open)<.3)&&S(le.id,!1)}}}let $i=(v,P)=>{for(let L of F.values())if(L.seg&&L.target===0&&L.t>0&&Ls(L.seg,v,P,.16)&&!Ls(L.seg,_.x,_.y,.02))return!0;return!1};function Zi(v){s.sensors&&s.sensors.on?s.sensors.drag(v):_.yawT+=v}function Pi(){(ge||Le)&&(ge=null,Le=null)}let yi=!1;function Ds(v,P=!1){if(yi=P,_.wheel=_.vx=_.vy=0,Le=null,ge=v.slice(),Ct.visible=!1,bi())for(;ge;)Mi(9);Ht()}function Mi(v){if(Le){Le.t+=v;let L=_t(Le.t/Le.T,0,1),Y=L*L*L*(L*(6*L-15)+10)*Le.L,le=Le.pts,Ae=0;for(;Ae<le.length-2&&Y>Le.d[Ae];)Y-=Le.d[Ae++];let qe=Le.d[Ae]?Math.min(1,Y/Le.d[Ae]):1;if(_.x=le[Ae][0]+(le[Ae+1][0]-le[Ae][0])*qe,_.y=le[Ae][1]+(le[Ae+1][1]-le[Ae][1])*qe,L<1)return;Le=null}let P=ge&&ge[0];if(!P){ge=null;return}if(P.k==="go"){ge.shift();let L=Ns(P.pts),k=L.slice(1).map((le,Ae)=>Math.hypot(le[0]-L[Ae][0],le[1]-L[Ae][1])),Y=k.reduce((le,Ae)=>le+Ae,0);if(Y<.01)return Mi(0);Le={pts:L,d:k,L:Y,t:0,T:_t(.45+Y/2.1,.6,4.2)},bi()&&(Le.T=.01);return}if(P.k==="door"){let L=!0;for(let[k,Y]of[[P.open,1],[P.shut,0]])for(let le of k){let Ae=F.get(le);Ae&&(Ae.target!==Y&&(Y&&a.has(le)&&!P.keep&&Re.add(le),Nt(Ae,!!Y)),(Ae.type==="slide"&&Y?Ae.t<.85:Ae.t!==Y)&&(L=!1))}P.t=(P.t||0)+v,(L||P.t>3)&&(ge.shift(),v||Mi(0));return}if(P.k==="face"){ge.shift(),s.sensors&&s.sensors.on||(_.yawT=_.yaw+ea(P.yaw-_.yaw),_.pitchT=P.pitch??-.1);return}P.k==="end"&&(ge.shift(),P.fn()),ge&&!ge.length&&(ge=null)}function Ns(v){if(v.length<3)return v;let P=[v[0]];for(let L=1;L<v.length-1;L++){let k=v[L-1],Y=v[L],le=v[L+1],Ae=Math.hypot(k[0]-Y[0],k[1]-Y[1]),qe=Math.hypot(le[0]-Y[0],le[1]-Y[1]),Ke=Math.min(.22,Ae*.45,qe*.45);if(Ke<.03){P.push(Y);continue}let Ue=[Y[0]+(k[0]-Y[0])/Ae*Ke,Y[1]+(k[1]-Y[1])/Ae*Ke],Xe=[Y[0]+(le[0]-Y[0])/qe*Ke,Y[1]+(le[1]-Y[1])/qe*Ke];for(let pt=0;pt<=5;pt++){let Oe=pt/5;P.push([(1-Oe)**2*Ue[0]+2*Oe*(1-Oe)*Y[0]+Oe*Oe*Xe[0],(1-Oe)**2*Ue[1]+2*Oe*(1-Oe)*Y[1]+Oe*Oe*Xe[1]])}}return P.push(v[v.length-1]),P}let pn=()=>{if(xe){let v=We.get(xe);if(Math.hypot(v.x-_.x,v.y-_.y)<.14)return v}for(let v of We.values())if(Math.hypot(v.x-_.x,v.y-_.y)<.14)return v;return null},Ji=()=>[...F.values()].filter(v=>v.seg&&v.target===1&&!a.has(v.id)&&!M.openGhost.has(v.id)).map(v=>v.seg.seg_open);function Us(v,P={}){let{open:L,shut:k}=no(v,M.doors),Y=[...new Set([...L,...P.open||[]])],le=k.filter(Ke=>!Y.includes(Ke)&&F.get(Ke)&&F.get(Ke).target===1),Ae=[...Y.filter(Ke=>F.get(Ke)&&F.get(Ke).t<1),...le].map(Ke=>F.get(Ke)),qe=[];if(Ae.some(Ke=>Ls(Ke.seg,_.x,_.y,.1))){let Ke=Fe(Ae);if(Ke){qe.push({k:"go",pts:[[_.x,_.y],Ke]});let Ue=M.planGrid([...Ji(),...Y.map(Xe=>F.get(Xe)).filter(Xe=>Xe&&Xe.seg).map(Xe=>Xe.seg.seg_open)]);v=M.path(Ke,v[v.length-1],Ue)||[Ke,...v]}}return(Y.length||le.length)&&qe.push({k:"door",open:Y,shut:le}),qe.push({k:"go",pts:v}),P.face!==void 0&&qe.push({k:"face",yaw:P.face,pitch:P.pitch}),qe.push({k:"end",fn:()=>{xe=P.node||null,r.arrive&&r.arrive(xe)}}),_.zoomT=1,Ds(qe),!0}function Ln(v,P,L=[]){let k=M.planGrid([...Ji(),...L.map(Y=>F.get(Y)).filter(Y=>Y&&Y.seg).map(Y=>Y.seg.seg_open)]);return M.path([_.x,_.y],[v,P],k)}function w(v){let P=We.get(v);if(!P)return!1;let L=pn(),k=null,Y=L&&n.edges.find(le=>le.a===L.id&&le.b===v||le.b===L.id&&le.a===v);if(L&&L.id===v)return!0;if(Y){let le=Y.a===L.id?Y.via:Y.via.slice().reverse();k=[[_.x,_.y],...le,[P.x,P.y]]}else k=Ln(P.x,P.y,P.doors);return k?Us(k,{node:v,open:P.doors,face:P.doors?P.yaw:void 0,pitch:P.doors?-.12:void 0}):(r.hint&&r.hint("Desde aquí no se puede llegar a ese punto.",2400),!1)}function z(v,P){let L=Ln(v,P);return L?Us(L):(r.hint&&r.hint("Desde aquí no se puede llegar a ese punto.",2400),!1)}function Q(){let v=[],P=pn(),L=M.planGrid(Ji()),k=M.roomAt(_.x,_.y),Y=[_.x,_.y],le=Ue=>Math.atan2(Ue[0]-_.x,Ue[1]-_.y),Ae=Ue=>t.rooms.find(Xe=>Xe.id===Ue),qe=(Ue,Xe,pt)=>{let Oe=Ae(Ue.room),xt=!k||Oe.id!==k.id,Pt=Ue.label||(xt?Oe.short||Oe.name:"");v.push({key:Ue.id,ang:le(Xe),label:Pt,name:`Ir a ${Pt||Oe.name}${Ue.doors?" ("+Oe.name.toLowerCase()+")":""}${Pt?"":", más adelante"}`,w:pt,go:()=>w(Ue.id)})},Ke=Ue=>{let Xe=M.doors.filter(pt=>Ue.doors.includes(pt.id));return[0,1].map(pt=>Xe.reduce((Oe,xt)=>Oe+(xt.seg_closed[0][pt]+xt.seg_closed[1][pt])/2,0)/Xe.length)};if(P)for(let Ue of n.edges){if(Ue.a!==P.id&&Ue.b!==P.id)continue;let Xe=We.get(Ue.a===P.id?Ue.b:Ue.a),pt=Ue.a===P.id?Ue.via:Ue.via.slice().reverse();qe(Xe,Xe.doors?Ke(Xe):Ue.mid||pt.find(Oe=>Math.hypot(Oe[0]-_.x,Oe[1]-_.y)>.35)||[Xe.x,Xe.y],0)}else{let Ue=(Oe,xt)=>M.los(Oe,xt,L),Xe=n.nodes.filter(Oe=>!Oe.doors&&k&&Oe.room===k.id&&Ue(Y,[Oe.x,Oe.y])).map(Oe=>({n:Oe,d:Math.hypot(Oe.x-_.x,Oe.y-_.y)}));for(let{n:Oe,d:xt}of Xe)xt>.45&&qe(Oe,[Oe.x,Oe.y],xt);for(let{n:Oe,d:xt}of Xe)for(let Pt of n.edges){if(Pt.a!==Oe.id&&Pt.b!==Oe.id)continue;let Bt=We.get(Pt.a===Oe.id?Pt.b:Pt.a),Zt=Pt.a===Oe.id?Pt.via:Pt.via.slice().reverse();if(Bt.room===Oe.room&&!Bt.doors)continue;let wn=Bt.doors?Ke(Bt):Pt.mid?Pt.mid:Zt.length?Zt[Math.min(1,Zt.length-1)]:[Bt.x,Bt.y];qe(Bt,wn,xt+.2)}v.sort((Oe,xt)=>Oe.w-xt.w);let pt=[];for(let Oe of v)pt.some(xt=>xt.key===Oe.key||Math.abs(ea(xt.ang-Oe.ang))<(Oe.label&&!xt.label?.35:.6))||pt.push(Oe);if(v.length=0,v.push(...pt.slice(0,6)),!v.length){let Oe=null;for(let Pt of n.nodes)if(!Pt.doors){let Bt=Math.hypot(Pt.x-_.x,Pt.y-_.y);(!Oe||Bt<Oe.d)&&(Oe={n:Pt,d:Bt})}let xt=Oe&&M.path(Y,[Oe.n.x,Oe.n.y],L);xt&&xt.length>1&&qe(Oe.n,xt[1],0)}}return v.sort((Ue,Xe)=>Ue.ang-Xe.ang)}function K(v){if(bi()||!u||bn){v(),Ht();return}let P=d;P.width=h.width,P.height=h.height,Ge(),P.getContext("2d").drawImage(h,0,0),P.style.transition="none",P.style.opacity=1,v(),Ht(),requestAnimationFrame(()=>requestAnimationFrame(()=>{P.style.transition="opacity .32s ease",P.style.opacity=0,setTimeout(()=>{P.style.opacity==="0"&&(P.width=P.height=1)},420)}))}function $(v,P,L,k){let Y=Number.isFinite(v)&&Number.isFinite(P),le=()=>{let qe=null,Ke=1e9;for(let Ue of We.values()){let Xe=Ue.doors?1e8:Math.hypot(Ue.x-(Y?v:0),Ue.y-(Y?P:0));Xe<Ke&&(Ke=Xe,qe=Ue)}return[qe.x,qe.y]},Ae=Y&&M.nearestFree(v,P,M.base,.6)||le();ge=Le=null,_.wheel=_.vx=_.vy=_.turn=0,_.zoom=_.zoomT=1,_.x=Ae[0],_.y=Ae[1],L!==void 0&&(_.yaw=_.yawT=L,s.sensors&&s.sensors.on||(_.pitch=_.pitchT=_t(k??0,-1.45,1.45)),s.sensors&&(s.sensors.anchor=!0)),xe=null,W.exp=nt();for(let qe of F.values())qe.t===qe.target&&Rt(qe)}function Pe(v){if(typeof v=="string"){let P=We.get(v);$(P.x,P.y,P.yaw,P.doors?-.12:-.05),xe=P.id;for(let L of P.doors||[])Re.add(L),Te(F.get(L),!0)}else $(v.x,v.y,v.yaw,v.pitch)}function ke(v,P){let L=n.nodes.find(Y=>Y.room===v);if(!L)return!1;let k=()=>{D.doll&&H(!1,!0),Pe(L.id)};return P||u?K(k):k(),!0}function I(v){let[P,L,k,Y]=M.bounds,le=Math.min(l*.45,s.inset()+8),Ae=Math.min(l*.25,78),qe=new V(-.2,.86,.5).normalize(),Ke=new V((P+k)/2,.6,-(L+Y)/2);if(!v)return;let Ue=[];for(let xt of M.rooms)for(let[Pt,Bt]of xt.poly)for(let Zt of[-.6,2.7])Ue.push(new V(Pt,Zt,-Bt));let Xe=new V,pt=14,Oe=Ke.clone();for(let xt=0;xt<14;xt++){A.position.copy(Oe).addScaledVector(qe,pt),A.lookAt(Oe),A.updateMatrixWorld();let Pt=1e9,Bt=-1e9,Zt=1e9,wn=-1e9;for(let ro of Ue){Xe.copy(ro).project(A);let Jr=(Xe.x*.5+.5)*o,pe=(.5-Xe.y*.5)*l;Pt=Math.min(Pt,Jr),Bt=Math.max(Bt,Jr),Zt=Math.min(Zt,pe),wn=Math.max(wn,pe)}let Qt=Math.max((Bt-Pt)/Math.max(80,o-36),(wn-Zt)/Math.max(80,l-Ae-le-16));pt*=1+(Qt-1)*.9;let di=2*pt*Math.tan(16*In)/l,Qi=((Pt+Bt)/2-o/2)*di,Os=((Zt+wn)/2-(Ae+l-le)/2)*di,Tc=new V().setFromMatrixColumn(A.matrixWorld,0),nr=new V().setFromMatrixColumn(A.matrixWorld,1);Oe.addScaledVector(Tc,Qi*.9),nr.y=0,nr.normalize(),Oe.addScaledVector(nr,-Os*1.05)}C.min=3,C.max=pt*1.6,C.set(Oe,qe,pt)}function H(v,P){if(v===D.doll)return;let L=()=>{D.doll=v;{let k=q.move;q.move=q.other,q.other=k,q.n=q.sum=q.hi=q.good=0,q.probe=null}for(let k of Z)k.visible=!v;Pi(),Oh();for(let k of ee)k.visible=!v;for(let k of re)k.visible=v;for(let k of we)k.visible=!v;Ct.visible=!1,C.enabled=v,fn.clear(),v&&I(!0),W.exp=nt(),He(v),r.doll&&r.doll(v)};P?L():K(L)}let te=v=>v.areaPlan??v.area;function ye(v){let P=v[0],L=-1,k=v.map(Ue=>Ue[0]),Y=v.map(Ue=>Ue[1]),le=Math.min(...k),Ae=Math.max(...k),qe=Math.min(...Y),Ke=Math.max(...Y);for(let Ue=1;Ue<16;Ue++)for(let Xe=1;Xe<16;Xe++){let pt=le+(Ae-le)*Ue/16,Oe=qe+(Ke-qe)*Xe/16,xt=M.rooms.find(Bt=>Bt.poly===v);if(xt&&M.roomAt(pt,Oe)!==xt)continue;let Pt=1e9;for(let Bt=0,Zt=v.length-1;Bt<v.length;Zt=Bt++)Pt=Math.min(Pt,Mn(pt,Oe,[v[Bt],v[Zt]]));Pt>L&&(L=Pt,P=[pt,Oe])}return P}let Ve=[];function He(v){if(Ve.forEach(P=>P.remove()),Ve=[],!!v)for(let P of M.rooms.slice().sort((L,k)=>k.area-L.area)){if((P.area||0)<3)continue;let L=ye(P.poly),k=he("div",{class:"rl"},[he("b",{text:P.short||P.name}),he("span",{text:cn(te(P))+" m²"})]);k.p=[L[0],.9,-L[1]],x.append(k),Ve.push(k)}}let ot=new Fa,Tt=new at,Ct,Ut,an;function Ye(){an=new ui;let v=(P,L,k)=>{let Y=new _n(new Ea(P,L,48).rotateX(-Math.PI/2),new Qn({color:16777215,transparent:!0,opacity:k,toneMapped:!1,depthWrite:!1}));return Y.renderOrder=9,Y.visible=!1,Y.matrixAutoUpdate=!1,an.add(Y),Y};Ct=v(.14,.17,.9),Ut=v(.001,.05,.9),E.add(an),C=new pc(A,h,Ht,bi);{let[P,L,k,Y]=M.bounds;C.box=[P,k,-Y,-L]}h.style.touchAction="none"}function $t(v){for(let P of[Ct,Ut])P.visible=!!v,v&&(P.position.set(v.x,v.y+.005,v.z),P.updateMatrix(),P.updateMatrixWorld(!0))}function Dt(v,P){let L=D.doll?A:R;D.doll||fe(),Tt.set(v/o*2-1,-(P/l)*2+1),ot.setFromCamera(Tt,L);let k=ot.intersectObjects(D.doll?ue.filter(Y=>!Y.userData._ceil):ue,!1);for(let Y of k){let le=Y.object.material;if(le.transparent&&!Y.object.userData.doorId&&le.opacity<.5)continue;let Ae=Y.face.normal.clone().transformDirection(Y.object.matrixWorld);if(Ae.dot(ot.ray.direction)>0){if(le.side===gi)continue;Ae.negate()}return{p:Y.point,n:Ae,o:Y.object,d:Y.distance,face:Y.face}}return null}let Li=v=>v&&v.n.y>.85&&v.p.y<.12;function mn(v,P){let L=Dt(v,P);if(D.measure)return Cp(L,v,P);if(!L)return null;if(D.doll){let k=M.roomAt(L.p.x,-L.p.z);return k?(r.enter&&r.enter(k.id),"enter"):null}if(L.o.userData.doorId&&L.d<6){let k=L.o.userData.doorId,Y=S(k);return Re.delete(k),r.hint&&r.hint(`${F.get(k).name}: ${Y?"puerta abierta":"puerta cerrada"}`,1500),"door"}if(Li(L)){let k=z(L.p.x,-L.p.z);return k&&!bi()&&$t(L.p),k?"floor":null}return null}let Cn=new Map,jt=null,ri=0,gt=null,on=0,Zn=4;function Wt(v,P){let L=fe().fov*In/l*1.15;Zi(-v*L),s.sensors&&s.sensors.on||(_.pitchT=_t(_.pitchT+P*L,-1.45,1.45)),Ht()}let tn=v=>{let P=e.getBoundingClientRect();return[v.clientX-P.left,v.clientY-P.top]},Dn={pointerdown(v){if(!u)return;let P=p.find(v.target);if(!(v.target!==h&&!P)){if(D.doll){jt={x:v.clientX,y:v.clientY,t:performance.now(),moved:!1,b:v.button},Cn.set(v.pointerId,tn(v));return}if(P||h.focus({preventScroll:!0}),Cn.set(v.pointerId,tn(v)),Cn.size===1?jt={x:v.clientX,y:v.clientY,t:performance.now(),moved:!1,b:v.button,arrow:P}:(jt&&(jt.moved=!0),ri=0),!D.locked)try{e.setPointerCapture(v.pointerId)}catch{}P&&P.p.classList.add("hot")}},pointermove(v){if(!u)return;if(D.locked){if(!v.movementX&&!v.movementY)return;Zi(v.movementX*.0021),_.pitchT=_t(_.pitchT-v.movementY*.0021,-1.45,1.45),Ht(),D.measure&&Fh(o/2,l/2);return}let P=Cn.get(v.pointerId),L=tn(v);if(!P){v.pointerType==="mouse"&&v.target===h&&Fh(...L);return}if(Cn.set(v.pointerId,L),jt&&!jt.moved&&Math.hypot(v.clientX-jt.x,v.clientY-jt.y)>(v.pointerType==="touch"?9:4)&&(jt.moved=!0,jt.arrow&&jt.arrow.p.classList.remove("hot"),Le||$t(null),e.classList.add("drag")),!D.doll){if(Cn.size===1)jt&&jt.moved&&Wt(L[0]-P[0],L[1]-P[1]);else if(Cn.size===2){let[k,Y]=[...Cn.values()],le=Math.hypot(k[0]-Y[0],k[1]-Y[1]);ri&&(_.zoomT=_t(_.zoomT*le/ri,.75,2.6),_.zoom=_.zoomT,Ht()),ri=le}}},up(v){let P=Cn.delete(v.pointerId);if(Cn.size<2&&(ri=0),Cn.size)return;e.classList.remove("drag");let L=jt;if(jt=null,!!L&&(L.arrow&&L.arrow.p.classList.remove("hot"),!(!P||L.moved||v.type!=="pointerup"||L.b!==0||performance.now()-L.t>700))){if(L.arrow){L.arrow.go();return}D.locked?mn(o/2,l/2):mn(...tn(v))}},wheel(v){if(!u||D.doll){v.target===h&&v.preventDefault();return}v.preventDefault();let P=v.deltaMode===1?16:v.deltaMode===2?l:1;if(v.ctrlKey){_.zoomT=_t(_.zoomT*Math.exp(-v.deltaY*P*.008),.75,2.6),Ht();return}Pi(),$t(null),_.wheel=_t(_.wheel+_t(v.deltaY*P,-120,120)*.0038*oy,-2.2,2.2),Math.abs(v.deltaX)>Math.abs(v.deltaY)&&Zi(_t(v.deltaX*P,-80,80)*.0016),Ht()}},Zr=[],Bn=(v,P,L,k)=>{v.addEventListener(P,L,k),Zr.push(()=>v.removeEventListener(P,L,k))};Bn(e,"pointerdown",Dn.pointerdown),Bn(e,"pointermove",Dn.pointermove),Bn(e,"pointerup",Dn.up),Bn(e,"pointercancel",Dn.up),Bn(e,"wheel",Dn.wheel,{passive:!1}),Bn(e,"contextmenu",v=>v.preventDefault()),Bn(e,"pointerleave",()=>{Ct&&Ct.visible&&!Le&&($t(null),Ht())});let bc=0;Bn(e,"gesturestart",v=>{v.preventDefault(),bc=_.zoomT}),Bn(e,"gesturechange",v=>{v.preventDefault(),bc&&!D.doll&&!Cn.size&&(_.zoomT=_t(bc*v.scale,.75,2.6),Ht())}),Bn(e,"gestureend",v=>v.preventDefault());function Ep(v,P){Tt.set(v/o*2-1,-(P/l)*2+1),ot.setFromCamera(Tt,A);let{origin:L,direction:k}=ot.ray,Y=k.y<-.001?-L.y/k.y:-1;return Y>0?M.roomAt(L.x+k.x*Y,-(L.z+k.z*Y)):null}function Fh(v,P){let L=performance.now();if(gt){gt.x=v,gt.y=P;return}gt={x:v,y:P},setTimeout(()=>{let k=gt;if(gt=null,on=performance.now(),jt||!u||c||bn||Le||ge)return;if(D.doll&&!D.measure){h.classList.toggle("door",!!Ep(k.x,k.y));return}let Y=Dt(k.x,k.y);if(Zn=performance.now()-on,h.classList.toggle("door",!!(Y&&!D.measure&&(D.doll||Y.o.userData.doorId))),D.measure){nn.b=Bh(Y,k.x,k.y),Fs();return}let le=Ct.visible,Ae=!D.doll&&!D.locked&&Li(Y);$t(Ae?Y.p:null),(Ae||le)&&Ht()},_t(on+Math.max(33,Zn*5)-L,0,400))}function Oh(){document.pointerLockElement&&document.exitPointerLock()}function Rp(){if(h.requestPointerLock)try{let v=h.requestPointerLock();v&&v.catch&&v.catch(()=>{})}catch{}}Bn(document,"pointerlockchange",()=>{D.locked=document.pointerLockElement===h,e.classList.toggle("locked",D.locked),$t(null),D.locked&&r.hint&&r.hint("Mueve el ratón para mirar. Pulsa Esc para soltarlo.",3e3),Ht()});let nn={items:[],a:null,b:null};function Bh(v,P,L){if(!v)return null;let k=D.doll?A:R,Y=v.o.geometry.attributes.position,le=null,Ae=14;for(let qe of[v.face.a,v.face.b,v.face.c]){let Ke=new V().fromBufferAttribute(Y,qe).applyMatrix4(v.o.matrixWorld),Ue=Ke.clone().project(k),Xe=Math.hypot((Ue.x*.5+.5)*o-P,(.5-Ue.y*.5)*l-L);Xe<Ae&&(Ae=Xe,le=Ke)}return{p:le||v.p.clone(),n:v.n.clone()}}function Cp(v,P,L){let k=Bh(v,P,L);return k?(nn.a?(nn.items.push([nn.a,k]),nn.a=nn.b=null,r.hint&&r.hint("Marca otros dos puntos para medir de nuevo.",0)):(nn.a=k,nn.b=null,r.hint&&r.hint("Ahora marca el segundo punto.",0)),Fs(),"measure"):null}let Ip=(v,P)=>{let L=P.p.clone().sub(v.p),k={total:L.length(),h:Math.hypot(L.x,L.z),v:Math.abs(L.y),gap:null};if(Math.abs(v.n.dot(P.n))>.995){let Y=Math.abs(L.dot(v.n));Y>.02&&Math.abs(Y-k.total)>.004&&(k.gap=Y)}return k};function Pp(v){D.measure=v,e.classList.toggle("measure",v),nn.a=nn.b=null,v?($t(null),r.hint&&r.hint("Marca el primer punto sobre cualquier superficie.",0)):(nn.items=[],r.hint&&r.hint("")),Ht()}let Di=new V,ji=new V;function zh(v,P,L){Di.copy(v).applyMatrix4(L.matrixWorldInverse),ji.copy(P).applyMatrix4(L.matrixWorldInverse);let k=-.05;return Di.z>k&&ji.z>k?null:(Di.z>k?Di.lerp(ji,(Di.z-k)/(Di.z-ji.z)):ji.z>k&&ji.lerp(Di,(ji.z-k)/(ji.z-Di.z)),[Di,ji].map(Y=>(Y.applyMatrix4(L.projectionMatrix),[(Y.x*.5+.5)*o,(.5-Y.y*.5)*l])))}function Lp(v){f.replaceChildren(),x.querySelectorAll(".ml").forEach(k=>k.remove());let P=[...nn.items];nn.a&&nn.b&&P.push([nn.a,nn.b]);let L=k=>f.append(it("circle",{cx:k[0].toFixed(1),cy:k[1].toFixed(1),r:5,class:"md"}));for(let[k,Y]of P){let le=zh(k.p,Y.p,v);if(!le)continue;let[Ae,qe]=le,Ke=`M${Ae[0].toFixed(1)} ${Ae[1].toFixed(1)}L${qe[0].toFixed(1)} ${qe[1].toFixed(1)}`;f.append(it("path",{d:Ke,class:"m0"}),it("path",{d:Ke,class:"m1"})),L(Ae),L(qe);let Ue=Ip(k,Y),Xe=he("div",{class:"ml"},[he("b",{text:cn(Ue.total)+" m"}),Ue.gap!==null?he("span",{text:`entre superficies ${cn(Ue.gap)} m`}):Ue.h>.02&&Ue.v>.02?he("span",{text:`horizontal ${cn(Ue.h)}, vertical ${cn(Ue.v)}`}):null]);Xe.style.transform=`translate(${_t((Ae[0]+qe[0])/2,80,o-80).toFixed(1)}px,${_t((Ae[1]+qe[1])/2,80,l-40).toFixed(1)}px) translate(-50%,-50%)`,x.append(Xe)}if(nn.a&&D.measure){let k=zh(nn.a.p,nn.a.p,v);k&&L(k[0])}}let wc,kh=!1;function Fs(){let v=D.doll?A:R;if((D.measure||kh)&&(Lp(v),kh=D.measure),D.doll){let Y=[];for(let le of Ve){let Ae=Di.set(...le.p).project(A),qe=(Ae.x*.5+.5)*o,Ke=(.5-Ae.y*.5)*l;le.w=le.w||le.offsetWidth;let Ue=Oe=>Y.some(xt=>Math.abs(xt.x-qe)<(xt.w+le.w)/2&&Math.abs(xt.y-Ke)<(xt.h+Oe)/2),Xe=Math.min(o,l)>=430&&!Ue(48),pt=Xe||!Ue(28);le.full!==Xe&&(le.full=Xe,le.classList.toggle("nm",!Xe)),le.ok!==pt&&(le.ok=pt,le.style.visibility=pt?"":"hidden"),pt&&Y.push({x:qe,y:Ke,w:le.w,h:Xe?48:28}),pt&&(le.style.transform=`translate3d(${qe.toFixed(1)}px,${Ke.toFixed(1)}px,0) translate(-50%,-50%)`)}}let P=!D.doll&&!D.measure&&!ge&&!Le;p.show(P),P&&(Math.hypot(_.vx,_.vy)<.05&&Math.abs(_.wheel)<.02&&![...F.values()].some(Y=>Y.t!==Y.target)&&p.set(Q()),p.draw(_.yaw,_.pitch,R.fov*In,o,l,s.inset(),s.insetLeft()),Ct.visible&&!gt&&Ut.visible&&Hh&&($t(null),Ot=!0)),Hh=!!Le;let L=M.roomAt(_.x,_.y),k=L?L.id:wc;k!==wc&&(wc=k,r.room&&r.room(k)),r.moved&&r.moved(_)}let Hh=!1;function Dp(){let v=o,P=l,L=Math.max(1,1920/Math.max(o,l)),k=Math.round(o*L),Y=Math.round(l*L);$t(null),o=k,l=Y,m.setPixelRatio(1),m.setSize(k,Y,!1),A.aspect=k/Y,A.updateProjectionMatrix(),Ge(!0);let le=document.createElement("canvas");return le.width=k,le.height=Y,le.getContext("2d").drawImage(h,0,0),o=v,l=P,se(),le}let Np=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);Bn(window,"keydown",v=>{if(!u||bn||D.doll||v.metaKey||v.ctrlKey||v.altKey||!Np.has(v.code))return;let P=v.target;P.matches&&P.matches("input,select,textarea,[role=tab],[role=radio]")||(v.code.startsWith("Arrow")&&v.preventDefault(),fn.add(v.code),D.measure||$t(null),Ht())}),Bn(window,"keyup",v=>fn.delete(v.code)),Bn(window,"blur",()=>fn.clear()),Bn(document,"visibilitychange",()=>{fn.clear(),et=0,document.hidden||Ht()});let Vh=new ResizeObserver(()=>{bn||(se(),u&&!c&&(Ge(),Fs()))});Vh.observe(e);function Up(){if(!c){c=!0,u=!1,cancelAnimationFrame(Me),Me=0,Vh.disconnect(),Zr.forEach(v=>v()),Oh(),C&&C.dispose(),E&&E.traverse(v=>{v.geometry&&v.geometry.dispose()});for(let v of j)v.dispose();for(let v of ce)v.dispose&&v.dispose();if(y&&y.dispose(),en.tPlanar.value=null,T&&T.dispose(),m){m.dispose();try{m.forceContextLoss()}catch{}}h.width=h.height=1;for(let v of[h,d,f,x,b])v.remove();ue=ee=re=we=[]}}let Gh=()=>{for(;ge;)Mi(9);for(let v of F.values())v.t!==v.target&&(v.t=v.target,Rt(v));W.day=i.day,W.lamp=i.lamps?1:0,W.exp=nt(),_.eye=i.eye,_.zoom=_.zoomT,s.sensors&&s.sensors.on||(_.yaw=_.yawT,_.pitch=_.pitchT)},Wh={load:me,dispose:Up,resize:se,wake:Ht,nudge:vs,setDoll:H,setMeasure:Pp,setProfile:be,capture:Dp,enter:ke,goNode:w,goPoint:z,lock:Rp,exits:Q,nav:M,get ready(){return u},pose:()=>({x:_.x,y:_.y,yaw:_.yaw,pitch:_.pitch}),turnTo(v){Pe(v),Ht()},get profile(){return O},focus:()=>h.focus({preventScroll:!0}),canvas:h,pause(v){bn!==v&&(bn=v,fn.clear(),v?(cancelAnimationFrame(Me),Me=0):(se(),Ht()))},clearMeasures(){nn.items=[],nn.a=nn.b=null,Fs()},get measuring(){return D.measure},get marks(){return nn.items.length+(nn.a?1:0)},doorState:()=>[...F.values()].filter(v=>v.seg).map(v=>({id:v.id,open:v.target===1})),test:{keys:fn,settle:Gh,render(){Gh(),Ge(),Fs()},tapAt:mn,castAt:Dt,toggleDoor:S,doors:F,nodes:We,graph:n,P:_,leaf:kt,mode:D,nav:M,state:()=>({x:_.x,y:_.y,eye:_.eye,yaw:_.yaw,pitch:_.pitch,room:(M.roomAt(_.x,_.y)||{}).id,node:(pn()||{}).id,moving:!!(ge||Le),running:!!Me,frames:_s,profile:O,fov:R&&R.fov,buffer:[h.width,h.height],scale:q.cur,doll:C&&{...C.c},tiny:Z.length,info:m&&{tex:m.info.memory.textures,geo:m.info.memory.geometries,calls:m.info.render.calls}}),adaptive(v){q.adaptive=v,v||(q.move=1)},step:si,log:ht,jump:$,lose(){m.forceContextLoss()}}};return Wh}var $r=Math.PI/180,Dh=s=>Math.atan2(Math.sin(s),Math.cos(s)),ly=()=>{let s=globalThis.screen&&screen.orientation;return((s&&typeof s.angle=="number"?s.angle:typeof window.orientation=="number"?window.orientation:0)%360+360)%360};function cy(s,e,t,n=0){let i=s*$r,r=e*$r,a=t*$r,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),h=Math.cos(a),d=Math.sin(a),f=-(o*d+l*u*h),x=-(l*d-o*u*h),b=-(c*h),p=Math.asin(Math.max(-1,Math.min(1,b))),m=Math.min(1,Math.max(0,(Math.abs(p)/$r-65)/20)),E=m*m*(3-2*m),R=f,A=x;if(E>0){let C=Math.sin(n*$r),T=Math.cos(n*$r),g=C*(o*h-l*u*d)-T*l*c,M=C*(l*h+o*u*d)+T*o*c,O=Math.hypot(f,x);R=f*(1-E)+(f*O-b*g)*E,A=x*(1-E)+(x*O-b*M)*E}return{yaw:Math.atan2(R,A),pitch:p}}var Ap=()=>"DeviceOrientationEvent"in window&&(navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches),yc=class{constructor({pose:e,wake:t,onChange:n}){Object.assign(this,{pose:e,wake:t,onChange:n}),this.on=!1,this.anchor=!0,this.yawOff=0,this.pitchOff=0,this.raw=null,this.seen=0,this.lock=null,this.h=i=>this.event(i),Tp().addEventListener("visibilitychange",()=>{this.on&&(document.hidden?this.mute():this.listen())}),Tp().addEventListener("pointerup",()=>{this.on&&!this.lock&&this.awake()})}async start(){if(this.on)return"ok";if(!("DeviceOrientationEvent"in window))return"none";let e=window.DeviceOrientationEvent.requestPermission;if(typeof e=="function"){let n;try{n=await e.call(window.DeviceOrientationEvent)}catch{n="denied"}if(n==="prompt")return"prompt";if(n!=="granted")return"denied"}this.on=!0,this.seen=0,this.raw=null,this.listen(),this.onChange("start");let t=await new Promise(n=>{let i=performance.now(),r=()=>{this.on?this.seen?n(!0):performance.now()-i>1800?n(!1):setTimeout(r,60):n(!1)};r()});return this.on?t?(this.awake(),"ok"):(this.stop(),"none"):"off"}listen(){this.anchor=!0,this.kind=null,addEventListener("deviceorientation",this.h),addEventListener("deviceorientationabsolute",this.h),this.seen&&this.awake()}mute(){removeEventListener("deviceorientation",this.h),removeEventListener("deviceorientationabsolute",this.h),this.lock&&(this.lock.release().catch(()=>{}),this.lock=null)}stop(){this.on&&(this.on=!1,this.mute(),this.onChange("stop"))}async awake(){try{navigator.wakeLock&&!this.lock&&!document.hidden&&(this.lock=await navigator.wakeLock.request("screen"),this.lock.addEventListener("release",()=>{this.lock=null}),this.on||this.lock.release())}catch{this.lock=null}}event(e){if(e.alpha===null||e.alpha===void 0||e.beta===null||e.gamma===null)return;let t=e.type==="deviceorientation"?"rel":"abs";if(t==="abs"&&this.kind==="rel")return;t!==this.kind&&(this.kind=t,this.anchor=!0);let n=cy(e.alpha,e.beta,e.gamma,ly());if(this.raw=n,this.seen++,this.anchor){let i=this.pose();this.yawOff=Dh(i.yaw-n.yaw),this.pitchOff=i.pitch-n.pitch,this.anchor=!1}this.wake()}drag(e){this.yawOff=Dh(this.yawOff+e)}target(e){return!this.on||this.anchor||!this.raw?null:(this.pitchOff*=Math.exp(-e*2.6),Math.abs(this.pitchOff)<8e-4&&(this.pitchOff=0),{yaw:Dh(this.raw.yaw+this.yawOff),pitch:Math.max(-1.45,Math.min(1.45,this.raw.pitch+this.pitchOff)),settling:this.pitchOff!==0})}},Tp=()=>document;var uy={share:"M12 15V3.5M7.5 7.5L12 3l4.5 4.5M5 12v8h14v-8",more:"M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0",down:"M6 9.5l6 6 6-6",close:"M6 6l12 12M18 6L6 18",phone:"M8.5 3.5h7a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM3.5 8.5c-1.2 2.3-1.2 4.7 0 7M20.5 8.5c1.2 2.3 1.2 4.7 0 7M11 18h2",plus:"M12 5v14M5 12h14",minus:"M5 12h14",fit:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",ruler:"M3.5 16.5l13-13 4 4-13 13zM7 13l2 2M10 10l2 2M13 7l2 2"},Mc=s=>it("svg",{viewBox:"0 0 24 24",class:"i","aria-hidden":"true",focusable:"false"},[it("path",{d:uy[s]})]),Sn={get(s,e){try{return JSON.parse(localStorage.getItem(s))??e}catch{return e}},set(s,e){try{e===null?localStorage.removeItem(s):localStorage.setItem(s,JSON.stringify(e))}catch{}}},Sc=navigator.userAgent,tr=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches,so=/iPhone|iPod|iPad/.test(Sc)||/Macintosh/.test(Sc)&&navigator.maxTouchPoints>1,Nh=so&&!/iPhone|iPod/.test(Sc),Uh=tr&&Math.min(screen.width,screen.height)<700;function hy(){let s=navigator.hardwareConcurrency||4,e=navigator.deviceMemory||0;return Uh?"lite":Nh?Math.max(screen.width,screen.height)>=1180&&s>=8?"media":"lite":tr&&!(/Windows|CrOS/.test(Sc)&&matchMedia("(any-pointer: fine)").matches)?e>=8?"media":"lite":e&&e<4?"lite":"alta"}async function iw({root:s,key:e,cfg:t,at:n,remembered:i,forget:r}){let a=document,o=await Ac(e,n(t.index.file),"indice",t.index.size),l=JSON.parse(new TextDecoder().decode(await Ec(o))),{plan:c,scene:u,graph:h,sets:d}=l,f={day:1,exp:0,fov:68,eye:1.5,auto:!0,lamps:!0,quality:"auto",dims:!Uh,furn:!0,...u.defaults||{},...Sn.get("visor3d",{})};delete f.qual;let x=()=>Sn.set("visor3d",{day:f.day,fov:f.fov,eye:f.eye,lamps:f.lamps,quality:f.quality,dims:f.dims,furn:f.furn}),b=I=>u.rooms.find(H=>H.id===I)||c.rooms.find(H=>H.id===I),p=(I,H,te,ye,Ve)=>he("button",{type:"button",class:I,"aria-label":Ve?void 0:H,title:Ve?void 0:H,onclick:ye},[te&&Mc(te),Ve&&he("span",{text:Ve})]),m=he("section",{class:"stage planv","aria-label":"Plano"}),E=he("div",{class:"vh"}),R=he("div",{class:"curtain"}),A=he("section",{class:"stage walkv","aria-label":"Recorrido en 3D"},[E,R]),C=he("b"),T=he("span"),g=he("button",{type:"button",class:"where","aria-haspopup":"dialog",onclick:()=>me(Se.rooms,g)},[he("span",{class:"wt"},[C,T]),Mc("down")]),M=p("ic","Compartir","share",()=>{Se.share.reset(),me(Se.share,M)}),O=p("ic","Ajustes","more",()=>{B(),me(Se.more,O)}),_=he("header",{class:"top"},[g,he("div",{class:"tr"},[M,O])]),D=he("p",{class:"hint",role:"status","aria-live":"polite",hidden:!0}),W=he("p",{class:"sr","aria-live":"polite"}),F=(I,H)=>{let te=he("button",{type:"button",class:"chip","aria-pressed":String(!!f[H]),onclick:()=>{f[H]=!f[H],te.setAttribute("aria-pressed",String(f[H])),Fe.toggle(H,f[H]),x()}},[he("i"),he("span",{text:I})]);return te},X=he("div",{class:"scale","aria-hidden":"true"},[he("i"),he("span")]),j=he("div",{class:"card",hidden:!0,role:"group","aria-label":"Habitación elegida"}),ce=he("div",{class:"pb"},[F("Medidas","dims"),F("Muebles","furn"),X]),Z=he("p",{class:"note",text:c.note}),ue=Nh?"iPad":"móvil",ee="Mirar moviendo el "+ue,re=he("button",{type:"button",class:"sens","aria-pressed":"false",hidden:!0,onclick:()=>Pe()},[Mc("phone"),he("span",{text:ee})]),we=p("sens","","close",()=>{S.setMeasure(!1),pn()},"Dejar de medir");we.hidden=!0;let Ee=he("div",{class:"ctx"},[Z,ce,j,re,we]),lt=(I,H,te)=>he("button",{type:"button",role:"tab",class:"tab",id:"t-"+I,"aria-selected":"false","data-m":I,onclick:()=>Ln(I)},[he("i"),he("span",{text:H}),te&&he("span",{class:"lg",text:te})]),oe=[lt("plan","Plano"),lt("walk","Recorrer"," en 3D"),lt("doll","Maqueta")],Re=he("div",{class:"modes",role:"tablist","aria-label":"Modo de ver la casa"},oe);Re.addEventListener("keydown",I=>{let H=I.key==="ArrowRight"?1:I.key==="ArrowLeft"?-1:0;if(!H)return;I.preventDefault();let te=(oe.indexOf(a.activeElement)+H+3)%3;oe[te].focus(),Ln(oe[te].dataset.m)});let ge=he("footer",{class:"dock"},[Ee,Re]),Le=he("div",{class:"mini",hidden:!0}),xe=he("div",{class:"zoom"},[p("ic","Acercar","plus",()=>Fe.zoom(1.4)),p("ic","Alejar","minus",()=>Fe.zoom(1/1.4)),p("ic","Ver todo el plano","fit",()=>Fe.home(300))]);s.append(m,A,_,xe,Le,D,W,ge);let We=0,ht=(I,H=2400)=>{clearTimeout(We),D.textContent=I||"",D.hidden=!I,I&&H&&(We=setTimeout(()=>{D.hidden=!0},H))},Ze=()=>innerWidth>innerHeight&&innerHeight<500,St=()=>{if(Ze())return 10;let I=ge.getBoundingClientRect(),H=s.getBoundingClientRect();return Math.max(0,H.bottom-I.top)},bt=null,ct=null,U=he("div",{class:"scrim",hidden:!0,onclick:()=>me(null)});s.append(U);let ae=(I,H)=>{let te=he("section",{class:"sheet",id:"s-"+I,role:"dialog","aria-labelledby":"h-"+I,tabindex:"-1",hidden:!0},[he("div",{class:"sh"},[he("h2",{id:"h-"+I,text:H}),p("ic","Cerrar","close",()=>me(null))]),he("div",{class:"sb"})]);return s.append(te),te};function me(I,H){bt&&(bt.hidden=!0),bt===I&&(I=null);let te=bt;bt=I,U.hidden=!I,I?(ct=H||ct,I.hidden=!1,I.focus({preventScroll:!0})):te&&(ct&&ct.isConnected&&ct.offsetParent&&ct.focus({preventScroll:!0}),ct=null)}s.addEventListener("gesturestart",I=>I.preventDefault()),s.addEventListener("keydown",I=>{if(bt&&I.key==="Tab"){let H=[...bt.querySelectorAll("button,input,select,a[href]")].filter(ye=>ye.offsetParent);if(!H.length)return;let te=H.indexOf(a.activeElement);(I.shiftKey?te<=0:te===H.length-1)&&(I.preventDefault(),H[I.shiftKey?H.length-1:0].focus())}});let Se={rooms:ae("rooms","Habitaciones"),more:ae("more","Ajustes"),share:ae("share","Compartir"),sens:ae("sens",ee),help:ae("help","Cómo se usa")},De=I=>he("button",{type:"button",class:"row",onclick:()=>{me(null),J==="plan"?(Fe.select(I.id),Fe.center(I.id)):w(I.id)}},[he("span",{text:I.name}),he("span",{class:"m2",text:cn(I.area)+" m²"})]);Se.rooms.lastChild.append(he("div",{class:"rows"},c.rooms.filter(I=>!I.closet).sort((I,H)=>H.area-I.area).map(De)),he("div",{class:"rows sm"},c.rooms.filter(I=>I.closet).map(De)),he("p",{class:"total"},[he("span",{text:"Superficie útil total"}),he("b",{text:cn(c.total)+" m²"})]),he("p",{class:"fine",text:c.note}));{let I=he("input",{type:"checkbox"}),H=he("p",{class:"fine",role:"status"}),te=typeof navigator.share=="function",ye=()=>{let Tt=new URL(n("./"));return I.checked&&(Tt.hash=z()),Tt.href},Ve=he("input",{type:"text",readonly:!0,class:"link","aria-label":"Enlace",hidden:!0}),He=async()=>{try{await navigator.clipboard.writeText(ye()),H.textContent="Enlace copiado. Manda la contraseña aparte."}catch{Ve.hidden=!1,Ve.value=ye(),Ve.focus(),Ve.select();let Ct=!1;try{Ct=a.execCommand("copy")}catch{}H.textContent=Ct?"Enlace copiado. Manda la contraseña aparte.":"Copia el enlace del recuadro. Manda la contraseña aparte."}},ot=async()=>{H.textContent="";try{await navigator.share({title:"Vivienda en 3D",url:ye()}),H.textContent="Recuerda mandar la contraseña aparte."}catch(Tt){Tt&&Tt.name!=="AbortError"&&He()}};Se.share.lastChild.append(he("p",{text:"Quien abra el enlace necesitará la contraseña. No va incluida: mándala aparte, por ejemplo en una llamada."}),he("label",{class:"check"},[I,he("span",{text:"Abrir justo en lo que estoy viendo"})]),he("div",{class:"acts"},[te&&he("button",{type:"button",class:"pri",onclick:ot,text:"Compartir enlace"}),he("button",{type:"button",class:te?"sec":"pri",onclick:He,text:"Copiar enlace"})]),Ve,H),Se.share.reset=()=>{H.textContent="",Ve.hidden=!0}}let Je=(I,H,te,ye,Ve,He)=>{let ot=he("output",{text:He(f[H])}),Tt=he("input",{type:"range",min:te,max:ye,step:Ve});return Tt.value=f[H],Tt.addEventListener("input",()=>{f[H]=+Tt.value,ot.textContent=He(f[H]),x(),S&&S.wake()}),he("label",{class:"rng"},[he("span",{text:I}),ot,Tt])},mt=(I,H,te)=>{let ye=he("input",{type:"checkbox",role:"switch"});return ye.checked=H,ye.addEventListener("change",()=>te(ye.checked)),he("label",{class:"sw"},[he("span",{text:I}),ye,he("i")])},wt=()=>a.fullscreenElement||a.webkitFullscreenElement,vt=a.documentElement.requestFullscreen||a.documentElement.webkitRequestFullscreen;function B(){let I=Se.more.lastChild,H=J!=="plan",te=J==="walk",ye=he("select",{},[["auto","Automática"],["lite","Ligera, para móviles"],["media","Equilibrada"],["alta","Alta, con reflejos en el suelo"]].map(([Ve,He])=>he("option",{value:Ve,text:He})));ye.value=f.quality,ye.addEventListener("change",()=>Mi(ye.value)),I.replaceChildren(...[H&&mt("Lámparas encendidas",f.lamps,Ve=>{f.lamps=Ve,x(),S&&S.wake()}),H&&Je("Luz de día","day",0,1.5,.01,Ve=>Ve<.005?"de noche":Math.round(Ve*100)+" %"),te&&Je("Altura de los ojos","eye",1,1.9,.01,Ve=>cn(Ve)+" m"),te&&Je("Campo de visión","fov",45,90,1,Ve=>Math.round(Ve)+"°"),H&&he("div",{class:"acts"},[he("button",{type:"button",class:"sec",onclick:()=>{me(null),S&&S.ready&&S.setMeasure(!0),pn()}},[Mc("ruler"),he("span",{text:"Medir"})]),he("button",{type:"button",class:"sec",onclick:Rt,text:"Guardar imagen"})]),he("label",{class:"sel"},[he("span",{text:"Calidad del 3D"}),ye]),he("div",{class:"rows"},[he("button",{type:"button",class:"row",onclick:()=>Te(),text:"Cómo se usa"}),vt&&!(so&&!Nh)&&he("button",{type:"button",class:"row",onclick:kt,text:wt()?"Salir de pantalla completa":"Pantalla completa"}),te&&!tr&&he("button",{type:"button",class:"row",onclick:()=>{me(null),S&&S.lock()},text:"Mirar con el ratón sin pulsar"}),he("button",{type:"button",class:"row",onclick:async()=>{await r(),Pi()},text:i?"Olvidar la contraseña en este dispositivo":"Cerrar y volver a pedir la contraseña"})]),he("p",{class:"fine",text:c.note})].filter(Boolean))}function kt(){me(null);try{let I=wt()?(a.exitFullscreen||a.webkitExitFullscreen).call(a):vt.call(a.documentElement);I&&I.catch&&I.catch(()=>ht("Este navegador no deja usar la pantalla completa."))}catch{ht("Este navegador no deja usar la pantalla completa.")}}function Rt(){me(null),!(!S||!S.ready)&&S.capture().toBlob(I=>{let H=URL.createObjectURL(I);he("a",{href:H,download:"vivienda.png"}).click(),setTimeout(()=>URL.revokeObjectURL(H),2e4),ht("Imagen lista.")},"image/png")}let Nt=tr?[["Mirar","Arrastra con un dedo"],[`Mover el ${ue}`,`Toca «${ee}» y gira sobre ti`],["Avanzar","Toca una flecha o cualquier punto del suelo"],["Acercar la vista","Pellizca con dos dedos"],["Puertas","Toca una para abrirla o cerrarla"],["Maqueta","Gírala con un dedo y toca una habitación para entrar"]]:[["Mirar","Arrastra con el ratón"],["Avanzar","Haz clic en una flecha o en el suelo"],["Andar","Teclas W A S D, flechas del teclado o la rueda"],["Puertas","Haz clic en una para abrirla o cerrarla"],["Maqueta","Gírala arrastrando y haz clic en una habitación para entrar"],["Atajos","1, 2 y 3 cambian de modo, L enciende las lámparas y M mide"]];Se.help.lastChild.append(he("dl",{class:"help"},Nt.flatMap(([I,H])=>[he("dt",{text:I}),he("dd",{text:H})])),he("div",{class:"acts"},[he("button",{type:"button",class:"pri",onclick:()=>me(null),text:"Entendido"})]));function Te(){Sn.set("visor3dAyuda",1),me(Se.help)}let Fe=qh({host:m,plan:c,area:()=>{let I=innerWidth,H=innerHeight;if(Ze())return{top:10,bottom:10,left:Math.min(290,I*.36),right:74};let te=_.getBoundingClientRect(),ye=ge.getBoundingClientRect();return{top:te.bottom+4,bottom:Math.max(0,H-ye.top)+6,left:I>900?76:10,right:I>900?76:10}},onSelect:I=>tt(I),onView:I=>{let H=[.5,1,2,5].find(te=>te*I>=38)||5;X.firstChild.style.width=(H*I).toFixed(1)+"px",X.lastChild.textContent=cn(H,H<1?1:0)+" m"}});Fe.toggle("dims",f.dims),Fe.toggle("furn",f.furn);function tt(I){if(j.hidden=!I,ce.hidden=Z.hidden=!!I,!I)return;let H=b(I),te=c.rooms.find(ye=>ye.id===I);j.replaceChildren(he("div",{class:"ct"},[he("b",{text:te.name}),he("span",{text:`${cn(te.area)} m², techo a ${cn(te.h||H.h)} m`})]),he("button",{type:"button",class:"pri",onclick:()=>w(I),text:"Entrar"}),p("ic","Quitar la selección","close",()=>Fe.select(null))),W.textContent=`${te.name}, ${cn(te.area)} metros cuadrados`}let S=null,y=null,G=null,q=null,J="plan",_e=null,be=null,ie=null,se=0,Ce=0,ze=null,N="visor3dUso",ne=new yc({pose:()=>S?S.pose():{yaw:0,pitch:0},wake:()=>S&&S.nudge(),onChange:()=>pn()}),de=()=>Sn.get(N,{}).drop?"lite":f.quality!=="auto"?f.quality:hy(),ve=()=>de()==="lite"?"lite":"full",Ie=()=>{let I=de();return I==="lite"?(Sn.get(N,{}).drop||0)>1?"eco":Uh?"movil":"tableta":I==="media"&&tr?"tableta":I},Ne=I=>{let H=Sn.get(N,{}).drop||0;return Math.min(I,H?H+1:de()==="lite"?2:1)},Qe=I=>{let H=Sn.get(N,{});Sn.set(N,{...H,st:I,t:Date.now()})},fe=()=>{let I=Sn.get(N,{});I.st&&(delete I.st,Sn.set(N,I))},nt=!1;{let I=Sn.get(N,{});if(I.st&&Date.now()-I.t<15*6e4){let H=Ne(3);Sn.set(N,{drop:H,t:Date.now()}),nt=!0,H>=3&&(ie="crash")}else I.drop&&Date.now()-I.t>7*864e5&&Sn.set(N,null)}addEventListener("pagehide",fe),a.addEventListener("visibilitychange",()=>{a.hidden?fe():S&&S.ready&&J!=="plan"&&Qe("run")});let Ge=he("i"),Me=he("p",{class:"ld",role:"status"}),et=he("div",{class:"acts"}),Ot=it("path",{d:"M132 128A128 128 0 0 0 4 0",pathLength:"100",class:"a1"}),Rn=it("path",{d:"M4 128H132",class:"lf"}),_s=he("div",{class:"br",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-label":"Carga del 3D"},[Ge]);R.append(he("div",{class:"cb"},[it("svg",{viewBox:"0 0 132 132",class:"dr","aria-hidden":"true"},[it("path",{d:"M132 128A128 128 0 0 0 4 0",class:"a0"}),Ot,it("path",{d:"M-40 128H4M132 128H176",class:"wl"}),Rn]),_s,Me,et]));let bn=0,Ht=0,vs="";function Ii(){let I=_t(bn*.72+Ht*.28,0,1);Ge.style.transform=`scaleX(${I})`,Ot.style.strokeDashoffset=100-I*100,Rn.style.transform=`rotate(${-90*I}deg)`,_s.setAttribute("aria-valuenow",Math.round(I*100)),oe[1].firstChild.style.transform=oe[2].firstChild.style.transform=`scaleX(${I})`,Me.textContent=bn<1?vs:"Preparando el 3D"}let fn=I=>cn(I/1e6,1),$n=(I="Ver el plano")=>he("button",{type:"button",class:"sec",onclick:()=>Ln("plan"),text:I});function si(I,H,te){Me.textContent=I,s.classList.add("stuck"),s.classList.remove("busy"),et.replaceChildren(...[te&&he("button",{type:"button",class:"pri",onclick:te,text:H}),$n()].filter(Boolean))}let hi=()=>$i().then(()=>{Ji(),pn()}).catch(()=>{});function $i(){if(S&&S.ready)return Promise.resolve(S);if(G)return G;if(ie)return Promise.reject(new Error(ie));s.classList.remove("stuck"),s.classList.add("busy"),et.replaceChildren($n("Ver el plano mientras tanto")),bn=Ht=0,Qe("load");let I=y=new ao({key:e,at:n,set:d[ve()],onProgress:(te,ye)=>{I===y&&(bn=_t(te/ye,0,1),vs=`Descargando: ${fn(_t(te,0,ye))} de ${fn(ye)} MB`,Ii())}});vs=`Descargando: 0,0 de ${fn(y.total)} MB`,Ii();let H=S=wp({host:E,sc:u,graph:h,set:f,profile:Ie(),canDrop:f.quality==="auto",sensors:ne,start:ze,inset:St,insetLeft:()=>Ze()?ge.getBoundingClientRect().right:0,on:{progress:te=>{Ht=te,Ii()},hint:ht,enter:te=>w(te,!0),room:te=>{if(be=te,J==="walk"){Ns(),_e&&_e.room(te);let ye=b(te);ye&&(W.textContent="Estás en: "+ye.name)}},moved:te=>{_e&&_e.pose(te,Math.min(1,Math.atan(Math.tan(f.fov*In/2)*Math.min(1.6,E.clientWidth/E.clientHeight))))},still:()=>{S&&S.ready&&(ze=S.pose()),J==="walk"&&K()},lost:()=>Ds()}});return G=H.load(I).then(te=>{if(H!==S)return null;if(G=null,y=null,s.classList.remove("busy"),s.classList.add("ready3d"),J==="plan"?fe():Qe("run"),q){let ye=q;q=null,ye()}else J==="plan"&&(te.pause(!0),ht(nt?"La última vez el 3D se quedó sin memoria, así que he abierto una versión más ligera.":"El recorrido en 3D ya está listo.",nt?5e3:2600),nt=!1);return pn(),te}).catch(te=>{if(H!==S||te&&te.closed)return null;G=null,fe(),I.stop(),S.ready!==void 0&&S.dispose(),S=null,y=null;let ye=()=>hi();if(te&&te.gone){if(Zi())return null;si("Falta una parte de la descarga. Puede que la página se esté actualizando.","Reintentar",ye)}else te&&te.damaged?si("Un archivo ha llegado dañado. Recarga la página; si sigue igual, avisa a quien te pasó el enlace.","Recargar la página",Pi):te&&te.net?si("Se ha cortado la descarga. Comprueba la conexión.","Reintentar",ye):te&&te.webgl?(ie="webgl",si("Este navegador no puede mostrar el 3D. Prueba con Safari o Chrome actualizados. El plano sí funciona.")):(console.warn(te),si("No se ha podido abrir el 3D.","Reintentar en versión ligera",()=>{Sn.set(N,{drop:Ne(2),t:Date.now()}),hi()}));throw J==="plan"&&ht("El 3D no se ha podido cargar. Toca «Recorrer» para reintentarlo.",5e3),te}),G.catch(()=>{}),G}function Zi(){let I="visor3dAct";try{let H=+sessionStorage.getItem(I)||0;if(Date.now()-H<10*6e4)return!1;sessionStorage.setItem(I,Date.now())}catch{return!1}return ht("La página se ha actualizado. La vuelvo a cargar.",0),fetch(n("./"),{cache:"reload"}).catch(()=>{}).then(()=>setTimeout(Pi,1400)),!0}let Pi=()=>{if(fe(),S){let I=S;S=null,I.dispose()}setTimeout(()=>location.reload(),60)};function yi(I){if(S){S.ready&&(ze=S.pose());let te=S;S=null,te.dispose()}y&&(y.stop(),y=null),G=null,ie=null,s.classList.remove("ready3d"),I&&ht(I,3500);let H=hi();return pn(),H}function Ds(){Date.now()-Ce>3e5&&(se=0),Ce=Date.now(),a.hidden||se++;let I=()=>{if(a.hidden){a.addEventListener("visibilitychange",I,{once:!0});return}if(se>1&&Sn.set(N,{drop:Ne(2),t:Date.now()}),se>3){S&&(S.dispose(),S=null),G=null,si("El navegador se ha quedado sin memoria. Cierra otras pestañas e inténtalo de nuevo.","Reintentar",()=>{se=1,hi()}),pn();return}yi(se>1?"He recuperado la vista en una versión más ligera.":"He recuperado la vista donde estabas.")};I()}function Mi(I){let H=ve();f.quality=I,x();let te=Sn.get(N,{});if(delete te.drop,Sn.set(N,te),se=0,!S){ie==="crash"&&(ie=null);return}H!==ve()||!S.ready?yi("Cambiando la calidad…"):S.setProfile(Ie())}function Ns(){let I=J==="walk"&&be&&(c.rooms.find(H=>H.id===be)||b(be));C.textContent=I?I.name:"Toda la casa",T.textContent=I?I.area?cn(I.area)+" m²":"":cn(c.total)+" m² útiles"}function pn(){let I=!!(S&&S.ready),H=I&&S.measuring,te=J==="plan";s.dataset.mode=J;for(let ye of oe){let Ve=ye.dataset.m===J;ye.setAttribute("aria-selected",String(Ve)),ye.tabIndex=Ve?0:-1}m.inert=!te,A.inert=te,R.hidden=te||I,E.inert=!I,Z.hidden=ce.hidden=!te||!!Fe.chosen,j.hidden=!te||!Fe.chosen,re.hidden=!(J==="walk"&&I&&tr&&Ap()&&!H),re.setAttribute("aria-pressed",String(ne.on)),re.lastChild.textContent=ne.on?"Mirar con el dedo":ee,we.hidden=!H,xe.hidden=!te,Le.hidden=J!=="walk"||!I,Ns(),I&&(Fe.pose(S.pose()),S.wake())}function Ji(){if(!(!S||!S.ready)){if(J==="plan"){ne.stop(),S.setMeasure(!1),S.pause(!0),fe();return}S.pause(!1),Qe("run"),J==="doll"&&ne.stop(),S.setDoll(J==="doll"),J==="doll"&&!Us&&(Us=!0,ht(tr?"Gira la maqueta con un dedo. Toca una habitación para entrar.":"Arrastra para girar. Haz clic en una habitación para entrar.",4200)),J==="walk"&&(_e||(_e=Yh(Le,c,(I,H)=>S&&S.ready&&S.goPoint(I,H)),_e.room(be),_e.pose(S.pose(),.6)),Sn.get("visor3dAyuda",0)||Te())}}let Us=!1;function Ln(I){if(I===J&&(I==="plan"||S&&S.ready)){I==="plan"&&Fe.home(300);return}J=I,q=null,me(null),ht(""),I!=="plan"&&!(S&&S.ready)&&(ie==="crash"?si("El 3D ha fallado varias veces en este aparato. Puedes probar otra vez con la versión más ligera.","Probar el 3D",()=>{ie=null,Sn.set(N,{drop:2,t:Date.now()}),hi()}):!ie&&!s.classList.contains("stuck")&&hi()),Ji(),pn(),K()}function w(I,H){let te=()=>{let ye=J==="doll"||!!H;J="walk",S.pause(!1),S.enter(I,ye),Ji(),pn(),K()};if(me(null),S&&S.ready){te();return}J!=="walk"&&(J="plan",Ln("walk")),ie||(q=te),pn()}let z=()=>{if(J==="plan")return"#v=p";if(J==="doll")return"#v=m";let I=S&&S.ready?S.pose():ze;if(!I)return"#v=r";let H=te=>Math.round(te);return`#v=r.${H(I.x*100)}.${H(I.y*100)}.${H((I.yaw/In%360+360)%360)}.${H(I.pitch/In)}`},Q=0,K=()=>{clearTimeout(Q),Q=setTimeout(()=>{try{history.replaceState(null,"",z())}catch{}},350)},$=()=>{let I=/[#&]v=([prm])(?:\.(-?\d+)\.(-?\d+)\.(-?\d+)\.(-?\d+))?/.exec(location.hash);return I?{m:{p:"plan",r:"walk",m:"doll"}[I[1]],at:I[2]!==void 0?{x:I[2]/100,y:I[3]/100,yaw:I[4]*In,pitch:_t(I[5]*In,-1.4,1.4)}:null}:null};addEventListener("hashchange",()=>{let I=$();I&&(I.at&&(ze=I.at,S&&S.ready&&S.turnTo(I.at)),I.m!==J&&Ln(I.m))});async function Pe(){if(ne.on){ne.stop();return}let I=ne.start();re.classList.add("wait");let H=await I;if(re.classList.remove("wait"),pn(),H==="ok"){ht(`Gira sobre ti y mueve el ${ue} para mirar. También puedes arrastrar.`,4200);return}if(H==="off")return;if(H==="prompt"){ht("Toca otra vez el botón y elige «Permitir».",5e3);return}let te=He=>he("li",{text:He}),ye=H==="denied",Ve=ye?so?["Cierra Safari del todo: desliza hacia arriba y quítalo de las apps abiertas.","Vuelve a abrir el enlace.","Toca el botón y elige «Permitir»."]:["Toca el icono que hay a la izquierda de la dirección.","En «Permisos», activa «Sensores de movimiento».","Vuelve a cargar la página."]:[so?"Abre el enlace en Safari, no dentro de otra aplicación.":"Abre el enlace en Chrome, no dentro de otra aplicación.",so?"Si sigue igual, cierra Safari del todo y ábrelo de nuevo.":"En los ajustes de Chrome, dentro de «Configuración de sitios», activa «Sensores de movimiento»."];Se.sens.lastChild.replaceChildren(he("p",{text:ye?"El navegador no ha dado permiso para usar los sensores de movimiento. Para activarlo:":"Este aparato no está enviando datos de movimiento. Prueba esto:"}),he("ol",{},Ve.map(te)),he("p",{text:"Mientras tanto puedes mirar arrastrando con el dedo."}),he("div",{class:"acts"},[he("button",{type:"button",class:"pri",onclick:()=>me(null),text:"Entendido"})])),me(Se.sens,re)}addEventListener("keydown",I=>{if(I.metaKey||I.ctrlKey||I.altKey||I.repeat)return;if(I.key==="Escape"){bt?me(null):S&&S.ready&&S.measuring?S.marks?(S.clearMeasures(),ht("Medidas borradas.",1500)):(S.setMeasure(!1),pn()):Fe.chosen&&Fe.select(null);return}if(bt||I.target.matches&&I.target.matches("input,select"))return;let H=I.key.toLowerCase();H==="1"?Ln("plan"):H==="2"?Ln("walk"):H==="3"?Ln("doll"):J==="plan"?H==="+"?Fe.zoom(1.4):H==="-"?Fe.zoom(1/1.4):H==="0"&&Fe.home(300):H==="l"?(f.lamps=!f.lamps,x(),S&&S.wake(),ht(f.lamps?"Lámparas encendidas":"Lámparas apagadas",1400)):H==="m"&&S&&S.ready&&(S.setMeasure(!S.measuring),pn())}),globalThis.__casaDebug&&(globalThis.__casa={get view(){return S},plan:Fe,sensors:ne,S:f,go:Ln,enter:w,get mode(){return J},ensure:$i,quality:de,profile:Ie,setQuality:Mi,core:l,sheets:Se,sheet:me});let ke=$();ke&&ke.at&&(ze=ke.at),pn(),requestAnimationFrame(()=>Fe.resize()),ke&&ke.m!=="plan"?Ln(ke.m):!ie&&!(navigator.connection&&navigator.connection.saveData)&&setTimeout(()=>{!S&&!G&&hi()},bi()?0:450)}export{hy as pickQuality,iw as start};
