var Vp=globalThis.crypto.subtle,Gp=new TextEncoder;var Wp=s=>Gp.encode("v1|"+s);async function Zh(s,e,t){return new Uint8Array(await Vp.decrypt({name:"AES-GCM",iv:t.subarray(0,12),additionalData:Wp(e),tagLength:128},s,t.subarray(12)))}var Xp=s=>new Promise(e=>setTimeout(e,s)),qp=()=>navigator.onLine===!1?new Promise(s=>{let e=()=>{removeEventListener("online",e),s()};addEventListener("online",e),setTimeout(e,15e3)}):null;async function Yp(s,e,t,n){let i=new AbortController,r=0,a=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};a();let o=0;try{let l=await fetch(s,{signal:i.signal,cache:n?"reload":"default",credentials:"same-origin"});if(!l.ok)throw Object.assign(new Error("HTTP "+l.status),{gone:l.status===404||l.status===410});let c=new Uint8Array(e),u=l.body&&l.body.getReader?l.body.getReader():null;if(u)for(;;){let{done:h,value:d}=await u.read();if(h)break;if(a(),o+d.length>e)throw u.cancel().catch(()=>{}),Object.assign(new Error("tamaño inesperado"),{damaged:!0});c.set(d,o),o+=d.length,t(d.length)}else{let h=new Uint8Array(await l.arrayBuffer());if(h.length!==e)throw Object.assign(new Error("tamaño inesperado"),{damaged:!0});c.set(h),o=e,t(e)}if(o!==e)throw new Error("descarga incompleta");return c}catch(l){throw t(-o),l}finally{clearTimeout(r)}}async function Rc(s,e,t,n,i=()=>{},r=5){for(let a=0;;a++)try{let o=await Yp(e,n,i,a>0);try{return await Zh(s,t,o)}catch{throw i(-n),Object.assign(new Error("trozo dañado"),{damaged:!0})}}catch(o){if(a+1>=r||o.gone&&a>=2||o.damaged&&a>=1){let l=new Error(o.damaged?"dañado":"red");throw l.net=!o.damaged,l.damaged=!!o.damaged,l.gone=!!o.gone,l.cause=o,l}await qp(),await Xp(Math.min(6e3,400*2**a)*(.8+Math.random()*.4))}}async function Cc(s){let e=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}var oo=class{constructor({key:e,at:t,set:n,onProgress:i}){Object.assign(this,{key:e,at:t,set:n,onProgress:i}),this.total=n.chunks.reduce((a,o)=>a+o.size,0),this.done=0,this.off=[];let r=0;for(let a of n.chunks)this.off.push(r),r+=a.size-28;this.assets=new Map(n.assets.map(a=>[a.name,a])),this.left=n.chunks.map(()=>0);for(let a of n.assets)for(let o of this.span(a))this.left[o]++;this.slot=n.chunks.map(()=>{let a={};return a.p=new Promise((o,l)=>{a.ok=o,a.ko=l}),a.p.catch(()=>{}),a}),this.next=0,this.stopped=!1,this.failed=null;for(let a=0;a<4;a++)this.run()}span(e){let t=[];for(let n=0;n<this.off.length;n++){let i=this.off[n],r=i+this.set.chunks[n].size-28;e.off<r&&e.off+e.len>i&&t.push(n)}return t}async run(){for(;!this.stopped&&this.next<this.slot.length;){let e=this.next++,t=this.set.chunks[e];try{let n=await Rc(this.key,this.at(t.file),"d|"+t.id,t.size,i=>{this.done+=i,this.onProgress&&this.onProgress(this.done,this.total)});this.slot[e].ok(n),this.slot[e].u=1}catch(n){this.stopped=!0,this.failed=n;for(let i of this.slot)i.ko(n)}}}stop(){this.stopped=!0}has(e){return this.assets.has(e)}mime(e){return this.assets.get(e).mime}async get(e){let t=this.assets.get(e);if(!t)return null;let n=new Uint8Array(t.len);for(let i of this.span(t)){let r=await this.slot[i].p,a=this.off[i],o=Math.max(t.off,a),l=Math.min(t.off+t.len,a+r.length);n.set(r.subarray(o-a,l-a),o-t.off),--this.left[i]===0&&(this.slot[i].p=null)}return t.gz&&(n=await Cc(n)),n}};var Rn=Math.PI/180,vt=(s,e,t)=>Math.max(e,Math.min(t,s)),Ay=Math.PI*2,cn=(s,e=2)=>s.toFixed(e).replace(".",",").replace("-","−"),wi=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Bs=s=>Math.atan2(Math.sin(s),Math.cos(s));var lo=()=>new Promise(s=>{let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),s()},e.port2.postMessage(0)}),co=()=>new Promise(s=>{let e=!1,t=()=>{e||(e=!0,s())};requestAnimationFrame(t),setTimeout(t,60)}),uo=s=>(s=s.slice().sort((e,t)=>e-t),s[s.length>>1]);async function ho(s,e){let t=new Blob([s],{type:e}),n={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{return await createImageBitmap(t,n)}catch{try{return await createImageBitmap(t)}catch{}}let i=URL.createObjectURL(t),r=new Image;try{await new Promise((a,o)=>{r.onload=a,r.onerror=()=>o(new Error("imagen ilegible")),r.src=i})}finally{URL.revokeObjectURL(i)}return r}var Kp="http://www.w3.org/2000/svg",nt=(s,e={},t=[])=>{let n=document.createElementNS(Kp,s);for(let i in e)e[i]!==void 0&&n.setAttribute(i,e[i]);for(let i of t)n.append(i);return n},ue=(s,e={},t=[])=>{let n=document.createElement(s);for(let i in e)i==="text"?n.textContent=e[i]:i.startsWith("on")?n.addEventListener(i.slice(2),e[i]):e[i]!==void 0&&e[i]!==!1&&n.setAttribute(i,e[i]===!0?"":e[i]);for(let i of[].concat(t))i&&n.append(i);return n};var rn=s=>+s.toFixed(3),fo=s=>`${rn(s[0])} ${rn(-s[1])}`,ii=(s,e=!0)=>"M"+s.map(fo).join("L")+(e?"Z":""),$p=(s,e,t,n,i,r)=>nt("rect",{x:rn(s),y:rn(-n),width:rn(t-s),height:rn(n-e),class:i,rx:r}),ia=(s,e,t)=>nt("path",{d:ii([s,e],!1),class:t}),Zp=(s,e,t,n)=>nt("circle",{cx:rn(s),cy:rn(-e),r:t,class:n}),Jp=(s,e,t,n,i)=>nt("ellipse",{cx:rn(s),cy:rn(-e),rx:t,ry:n,class:i});function jp(s){let e=[];e.push(nt("path",{d:s.walls.map(t=>t.map(n=>ii(n)).join("")).join(""),class:"wall","fill-rule":"evenodd"}));for(let t of s.windows){let n=(i,r)=>[i[0]+t.n[0]*r,i[1]+t.n[1]*r];e.push(nt("path",{d:ii([n(t.a,-.005),n(t.b,-.005),n(t.b,t.t+.005),n(t.a,t.t+.005)]),class:"win"}),ia(n(t.a,t.t/2),n(t.b,t.t/2),"pane"))}for(let t of s.doors){let n=Math.atan2(t.shut[1]-t.h[1],t.shut[0]-t.h[0]),i=Math.atan2(t.open[1]-t.h[1],t.open[0]-t.h[0]),r=Math.sin(i-n)<0;e.push(nt("path",{d:`M${fo(t.shut)}A${t.w} ${t.w} 0 0 ${r?1:0} ${fo(t.open)}`,class:"swing"}),ia(t.h,t.open,"leaf"))}return e}var Qp={r:(s,e,t,n,i,r)=>$p(s,e,t,n,i,r),c:Zp,e:Jp,l:(s,e,t,n,i)=>ia([s,e],[t,n],i)},em=s=>s.furn.map(([e,...t])=>Qp[e](...t));function Jh(s){let{host:e,plan:t}=s,n=nt("svg",{class:"plan",role:"group","aria-label":"Plano de la vivienda"}),i=nt("g",{class:"world"}),r=nt("g",{class:"top"});n.append(i,r),e.append(n);let a=(O,oe)=>{let me=nt("g",{class:O},oe);return i.append(me),me},o=new Map;a("floors",t.rooms.map(O=>{let oe=nt("path",{d:ii(O.poly),class:"room","data-room":O.id,role:"button",tabindex:O.closet?"-1":"0","aria-label":`${O.name}, ${cn(O.area)} metros cuadrados`});return o.set(O.id,{...O,e:oe}),oe})),t.closet3&&i.append(nt("path",{d:ii(t.closet3),class:"cl3"}));let l=a("furn",em(t));a("beams",t.beams.map(([O,oe])=>ia(O,oe,"beam"))),a("base",[...jp(t),...t.fronts.map(([O,oe])=>ia(O,oe,"front"))]);let c=nt("path",{class:"sel"});i.append(c);let u=O=>[(O.a[0]+O.b[0])/2,(O.a[1]+O.b[1])/2],h=O=>Math.hypot(O.b[0]-O.a[0],O.b[1]-O.a[1]),f=t.dims.filter((O,oe)=>!t.dims.some((me,ve)=>me!==O&&Math.abs(h(me)-h(O))<.006&&Math.hypot(u(me)[0]-u(O)[0],u(me)[1]-u(O)[1])<1.2&&(Math.abs(me.off)<Math.abs(O.off)||Math.abs(me.off)===Math.abs(O.off)&&ve<oe))).map(O=>{let oe=Math.hypot(O.b[0]-O.a[0],O.b[1]-O.a[1]),me=[(O.b[0]-O.a[0])/oe,(O.b[1]-O.a[1])/oe],ve=[-me[1],me[0]],De=[O.a[0]+ve[0]*O.off,O.a[1]+ve[1]*O.off],et=[O.b[0]+ve[0]*O.off,O.b[1]+ve[1]*O.off];return{...O,L:oe,u:me,n:ve,pa:De,pb:et,sg:Math.sign(O.off)||1,txt:O.label||cn(oe)}}),x=a("dims",f.map(O=>{let oe=ii([O.pa,O.pb],!1);if(O.off)for(let[me,ve]of[[O.pa,O.a],[O.pb,O.b]])oe+=ii([[ve[0]+O.n[0]*.03*O.sg,ve[1]+O.n[1]*.03*O.sg],[me[0]+O.n[0]*.08*O.sg,me[1]+O.n[1]*.08*O.sg]],!1);for(let me of[O.pa,O.pb]){let ve=[(O.u[0]+O.n[0])*.055,(O.u[1]+O.n[1])*.055];oe+=ii([[me[0]-ve[0],me[1]-ve[1]],[me[0]+ve[0],me[1]+ve[1]]],!1)}return O.l=nt("path",{d:oe,class:"dim"})})),S=nt("g",{class:"me"},[nt("path",{class:"cone"}),nt("circle",{r:.13})]);S.setAttribute("visibility","hidden"),i.append(S);let p=t.rooms.map(O=>{let oe=O.poly.map(et=>et[0]),me=nt("text",{class:"rn"}),ve=nt("text",{class:"ra"});ve.textContent=cn(O.area)+" m²";let De=nt("g",{class:"lab"+(O.closet?" cl":"")},[me,ve]);return r.append(De),{r:O,g:De,n:me,a:ve,wide:O.wide||(Math.max(...oe)-Math.min(...oe))*(O.closet?1:.92),at:O.label,long:O.closet&&O.short||O.name,short:O.tiny||O.short||O.name}}),g=t.closet3&&t.closet3Name?(()=>{let O=nt("text",{class:"rn"}),oe=nt("g",{class:"lab cl"},[O]);return O.textContent=t.closet3Name,r.append(oe),{g:oe,at:t.closet3.reduce((me,ve)=>[me[0]+ve[0]/4,me[1]+ve[1]/4],[0,0])}})():null;if(t.entry){let[O,oe]=t.entry;i.append(nt("path",{d:`M${fo([O,oe-.95])}V${rn(-(oe-.44))}`,class:"entry"}),nt("path",{d:ii([[O-.09,oe-.5],[O,oe-.34],[O+.09,oe-.5]]),class:"entryh"}))}let R=t.entry?nt("text",{class:"et"}):null;R&&(R.textContent=t.entryName||"",r.append(R));for(let O of f)O.t=nt("text",{class:"dt"}),O.t.textContent=O.txt,r.append(O.t);let T=f.slice().sort((O,oe)=>O.small-oe.small||(oe.off!==0)-(O.off!==0)||oe.L-O.L),E=1,C=1,M=40,m=0,A=0,z=40,I=!0,k=null,w=0,D=0,G=!1,Y=()=>Math.max(z*8,260),ie=(O,oe)=>O.length*oe*.49;function Z(){let O=s.area(),oe=I?.5:.1,[me,ve,De,et]=t.bounds,Tt=De-me+2*oe,It=et-ve+2*oe,yt=Math.max(60,E-O.left-O.right),B=Math.max(60,C-O.top-O.bottom),qt=Math.min(yt/Tt,B/It,110);return{k:qt,tx:O.left+yt/2-(me+De)/2*qt,ty:O.top+B/2+(ve+et)/2*qt}}function ce(){let[O,oe,me,ve]=t.bounds;M=vt(M,z*.7,Y());let De=E/2,et=C/2;m=vt(m,De-me*M,De-O*M),A=vt(A,et+oe*M,et+ve*M)}let ee=(O,oe)=>O.setAttribute("visibility",oe?"visible":"hidden"),se=(O,oe,me,ve=!0)=>{ee(O,ve),ve&&O.setAttribute("transform",`translate(${oe.toFixed(1)} ${me.toFixed(1)})`)};function Ee(){w=0,i.setAttribute("transform",`matrix(${M} 0 0 ${M} ${m} ${A})`);let O=De=>[m+De[0]*M,A-De[1]*M],oe=vt(9.5+M*.1,12.5,18);n.style.setProperty("--fs",oe.toFixed(1)+"px");let me=[],ve=De=>me.some(et=>Math.abs(et[0]-De[0])<et[2]+De[2]&&Math.abs(et[1]-De[1])<et[3]+De[3]);for(let De of p){let[et,Tt]=O(De.at),It=De.wide*M,yt=ie(De.long,De.r.closet?14:oe)<It-(De.r.closet?8:0)?De.long:!De.r.closet&&ie(De.short,oe)<It+4?De.short:"";De.n.textContent!==yt&&(De.n.textContent=yt);let B=De.r.closet;De.a.setAttribute("y",(oe*1.12).toFixed(1)),se(De.g,et,Tt+(B?oe*.33:-oe*.1),!!yt),De.a.setAttribute("visibility",B||!yt?"hidden":"inherit"),yt&&me.push(B?[et,Tt,ie(yt,13)/2,8]:[et,Tt+oe*.3,Math.max(ie(yt,oe),ie(De.a.textContent,oe))/2,oe*1.05])}if(g){let[De,et]=O(g.at);se(g.g,De,et+oe*.33,2.08*M>62)}if(R){let[De,et]=O([t.entry[0]-.16,t.entry[1]-.72]);se(R,De,et+4,M>24)}for(let De of T){let et=De.L*M,Tt=ie(De.txt,13),It=I&&et>Tt+(De.small?26:12)&&!(De.small&&M<62),yt=null,[B,qt]=O(De.pa),[Dt,Ot]=O(De.pb),ye=De.off>=0?1:-1;if(It){let ke=Math.abs(De.u[0]),at=Math.abs(De.u[1]);for(let y of[.5,.34,.66,.2,.8]){if(y!==.5&&Math.min(y,1-y)*et<Tt/2+4)continue;let v=[B+(Dt-B)*y+De.n[0]*ye*9,qt+(Ot-qt)*y-De.n[1]*ye*9,(Tt*ke+13*at)/2,(Tt*at+13*ke)/2];if(!ve(v)){yt=v;break}}It=!!yt}if(ee(De.l,It),ee(De.t,It),!It)continue;me.push(yt);let kt=Math.atan2(Ot-qt,Dt-B)*180/Math.PI;kt>90&&(kt-=180),kt<=-90&&(kt+=180),De.t.setAttribute("transform",`translate(${yt[0].toFixed(1)} ${yt[1].toFixed(1)}) rotate(${kt.toFixed(1)})`)}s.onView&&s.onView(M)}let be=()=>{w||(w=requestAnimationFrame(Ee))};function ht(O,oe=320){if(cancelAnimationFrame(D),wi()||!oe){({k:M,tx:m,ty:A}=O),ce(),be();return}let me={k:M,tx:m,ty:A},ve=performance.now(),De=(Tt,It,yt)=>(It-yt)/Tt,et=Tt=>{let It=1-(1-vt((Tt-ve)/oe,0,1))**3;M=me.k*(O.k/me.k)**It;let yt=(B,qt,Dt)=>B-(De(me.k,B,qt)+(De(O.k,B,Dt)-De(me.k,B,qt))*It)*M;m=yt(E/2,me.tx,O.tx),A=yt(C/2,me.ty,O.ty),be(),It<1&&(D=requestAnimationFrame(et))};D=requestAnimationFrame(et)}function ae(O){G=!1;let oe=Z();z=oe.k,ht(oe,O)}function Le(){E=Math.max(1,e.clientWidth),C=Math.max(1,e.clientHeight),n.setAttribute("viewBox",`0 0 ${E} ${C}`);let O=Z();z=O.k,G?ce():(cancelAnimationFrame(D),{k:M,tx:m,ty:A}=O),be()}function Be(O,oe=E/2,me=C/2){cancelAnimationFrame(D);let ve=vt(M*O,z*.7,Y());m=oe-(oe-m)*ve/M,A=me-(me-A)*ve/M,M=ve,G=!0,ce(),be()}function Ye(O,oe){k=O&&o.has(O)?O:null;for(let[me,ve]of o)ve.e.classList.toggle("on",me===k),ve.e.setAttribute("aria-pressed",me===k);c.setAttribute("d",k?ii(o.get(k).poly):""),oe||s.onSelect(k)}let fe=new Map,Ce=null,it=null,We=0,Mt=O=>{let oe=n.getBoundingClientRect();return[O.clientX-oe.left,O.clientY-oe.top]};n.addEventListener("pointerdown",O=>{cancelAnimationFrame(D),fe.set(O.pointerId,Mt(O)),fe.size===1?Ce={p:Mt(O),t:performance.now(),room:O.target.closest&&O.target.closest("[data-room]")}:Ce&&(Ce.moved=!0),it=null;try{n.setPointerCapture(O.pointerId)}catch{}}),n.addEventListener("pointermove",O=>{let oe=fe.get(O.pointerId);if(!oe)return;let me=Mt(O);if(fe.set(O.pointerId,me),Ce&&!Ce.moved&&Math.hypot(me[0]-Ce.p[0],me[1]-Ce.p[1])>(O.pointerType==="touch"?9:4)&&(Ce.moved=!0),!(!Ce||!Ce.moved))if(fe.size===1)m+=me[0]-oe[0],A+=me[1]-oe[1],G=!0,ce(),be();else{let[ve,De]=[...fe.values()],et=Math.hypot(ve[0]-De[0],ve[1]-De[1]),Tt=[(ve[0]+De[0])/2,(ve[1]+De[1])/2];it&&(m+=Tt[0]-it.m[0],A+=Tt[1]-it.m[1],Be(et/it.d,Tt[0],Tt[1])),it={d:et,m:Tt}}});let St=O=>{if(!fe.delete(O.pointerId)||(it=null,fe.size))return;let oe=Ce;if(Ce=null,!oe||oe.moved||O.type!=="pointerup"||performance.now()-oe.t>700)return;let me=performance.now();if(me-We<300){let ve=Mt(O);Be(1.8,ve[0],ve[1]),We=0;return}We=me,Ye(oe.room?oe.room.dataset.room:null)};n.addEventListener("pointerup",St),n.addEventListener("pointercancel",St),n.addEventListener("wheel",O=>{O.preventDefault();let oe=O.deltaMode===1?16:O.deltaMode===2?C:1,me=Mt(O);Be(Math.exp(-vt(O.deltaY*oe,-120,120)*(O.ctrlKey?.01:.0022)),me[0],me[1])},{passive:!1});for(let O of["gesturestart","gesturechange","gestureend"])n.addEventListener(O,oe=>oe.preventDefault());n.addEventListener("keydown",O=>{let oe=O.target.closest&&O.target.closest("[data-room]");oe&&(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),Ye(oe.dataset.room))}),new ResizeObserver(Le).observe(e),Le();let dt=(O,oe)=>`M0 0L${rn(-Math.sin(oe)*O)} ${rn(-Math.cos(oe)*O)}A${O} ${O} 0 0 1 ${rn(Math.sin(oe)*O)} ${rn(-Math.cos(oe)*O)}Z`;return{select:Ye,zoom:Be,home:ae,resize:Le,root:n,get chosen(){return k},get scale(){return M},get moved(){return G},rooms:o,toggle(O,oe){O==="dims"?(I=oe,ee(x,oe),G||ae(220),be()):ee(l,oe)},pose(O,oe=.45){ee(S,!!O),O&&(S.setAttribute("transform",`translate(${rn(O.x)} ${rn(-O.y)}) rotate(${(O.yaw*180/Math.PI).toFixed(1)})`),S.firstChild.setAttribute("d",dt(1.15,oe)))},center(O){let oe=o.get(O);if(!oe)return;let me=oe.poly.map(It=>It[0]),ve=oe.poly.map(It=>It[1]),De=s.area(),et=(Math.min(...me)+Math.max(...me))/2,Tt=(Math.min(...ve)+Math.max(...ve))/2;M<=z*1.05||(G=!0,ht({k:M,tx:(De.left+E-De.right)/2-et*M,ty:(De.top+C-De.bottom)/2+Tt*M}))}}}function jh(s,e,t){let[n,i,r,a]=e.bounds,o=.15,l=nt("svg",{viewBox:`${n-o} ${-a-o} ${r-n+2*o} ${a-i+2*o}`,class:"plan minis",role:"img","aria-label":"Plano pequeño: pulsa en un punto para ir allí"}),c=new Map;for(let h of e.rooms){let d=nt("path",{d:ii(h.poly),class:"room"});c.set(h.id,d),l.append(d)}l.append(nt("path",{d:e.walls.map(h=>h.map(d=>ii(d)).join("")).join(""),class:"wall","fill-rule":"evenodd"}));for(let h of e.windows){let d=(f,x)=>[f[0]+h.n[0]*x,f[1]+h.n[1]*x];l.append(nt("path",{d:ii([d(h.a,.02),d(h.b,.02),d(h.b,h.t),d(h.a,h.t)]),class:"win"}))}let u=nt("g",{class:"me"},[nt("path",{class:"cone"}),nt("circle",{r:.19})]);return l.append(u),s.append(l),l.addEventListener("click",h=>{let d=new DOMPoint(h.clientX,h.clientY).matrixTransform(l.getScreenCTM().inverse());t(d.x,-d.y)}),{root:l,pose(h,d){u.setAttribute("transform",`translate(${rn(h.x)} ${rn(-h.y)}) rotate(${(h.yaw*180/Math.PI).toFixed(1)})`);let f=1.7;u.firstChild.setAttribute("d",`M0 0L${rn(-Math.sin(d)*f)} ${rn(-Math.cos(d)*f)}A${f} ${f} 0 0 1 ${rn(Math.sin(d)*f)} ${rn(-Math.cos(d)*f)}Z`)},room(h){for(let[d,f]of c)f.classList.toggle("on",d===h)}}}var Wd=0,mu=1,Xd=2;var za=1,qd=2,kr=3,xi=0,Wn=1,Xn=2,Zs=0,Hr=1,gu=2,xu=3,_u=4,gl=5;var Js=100,Yd=101,Kd=102,$d=103,Zd=104,xl=200,ka=201,Jd=202,jd=203,vu=204,Ha=205,Qd=206,ef=207,tf=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,qo=0,Yo=1,Ko=2,yr=3,$o=4,Zo=5,Jo=6,jo=7,yu=0,cf=1,uf=2,Hi=0,Mu=1,Su=2,bu=3,wu=4,Tu=5,Au=6,Va=7,nu="attached",hf="detached",Eu=300,ps=301,Rs=302,js=303,Ga=304,Fi=1e3,zn=1001,Mr=1002,Qt=1003,Vr=1004;var Wa=1005;var Zt=1006,_l=1007;var _i=1008;var ei=1009,Ru=1010,Cu=1011,Gr=1012,vl=1013,Ci=1014,qn=1015,Yn=1016,yl=1017,Ml=1018,Qs=1020,Iu=35902,Pu=35899,Lu=1021,Du=1022,ti=1023,Oi=1026,Vi=1027,Sl=1028,bl=1029,Gi=1030,wl=1031;var Tl=1033,Xa=33776,qa=33777,Ya=33778,Ka=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,$a=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Kl=37820,$l=37821,Zl=36492,Jl=36494,jl=36495,Ql=36283,ec=36284,Za=36285,tc=36286;var Ws=2300,Xs=2301,Wo=2302,iu=2303,su=2400,ru=2401,au=2402,df=2500;var Nu=0,Ja=1,Wr=2,ff=3200;var nc=0,pf=1,vi="",un="srgb",_n="srgb-linear",ga="linear",Gt="srgb";var Xo=7680;var mf=519,gf=512,xf=513,_f=514,Uu=515,vf=516,yf=517,Fu=518,Ou=519,Bu=35044;var zu="300 es",mi=2e3,Sr=2001;function tm(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nm.Float16Array=Float16Array);function im(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mf(){let s=br("canvas");return s.style.display="block",s}var Qh={},wr=null;function xa(...s){let e="THREE."+s.shift();wr?wr("log",e,...s):console.log(e,...s)}function Sf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function tt(...s){s=Sf(s);let e="THREE."+s.shift();if(wr)wr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ct(...s){s=Sf(s);let e="THREE."+s.shift();if(wr)wr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function gi(...s){let e=s.join(" ");e in Qh||(Qh[e]=!0,tt(...s))}function bf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wf={[qo]:qo,[Ko]:Jo,[$o]:$o,[yr]:Zo,[Yo]:Yo,[Jo]:Ko,[jo]:jo,[Zo]:yr},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,pa=Math.PI/180,qs=180/Math.PI;function Wi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function ku(s,e){return(s%e+e)%e}function sm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rm(s,e,t){return s!==e?(t-s)/(e-s):0}function ma(s,e,t){return(1-t)*s+t*e}function am(s,e,t,n){return ma(s,e,1-Math.exp(-t*n))}function om(s,e=1){return e-Math.abs(ku(s,e*2)-e)}function lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function um(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hm(s,e){return s+Math.random()*(e-s)}function dm(s){return s*(.5-Math.random())}function fm(s){s!==void 0&&(ed=s);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(s){return s*pa}function mm(s){return s*qs}function gm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function xm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ja(s){return Math.pow(2,Math.floor(Math.log2(s)))}function _m(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*h,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*u,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*u,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Vu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var sc={DEG2RAD:pa,RAD2DEG:qs,generateUUID:Wi,clamp:Pt,euclideanModulo:ku,mapLinear:sm,inverseLerp:rm,lerp:ma,damp:am,pingpong:om,smoothstep:lm,smootherstep:cm,randInt:um,randFloat:hm,randFloatSpread:dm,seededRandom:fm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:xm,floorPowerOfTwo:ja,setQuaternionFromProperEuler:_m,normalize:Vu,denormalize:Hu},ut=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],S=r[a+3];if(h!==S||l!==d||c!==f||u!==x){let p=l*d+c*f+u*x+h*S;p<0&&(d=-d,f=-f,x=-x,S=-S,p=-p);let g=1-o;if(p<.9995){let R=Math.acos(p),T=Math.sin(R);g=Math.sin(g*R)/T,o=Math.sin(o*R)/T,l=l*g+d*o,c=c*g+f*o,u=u*g+x*o,h=h*g+S*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+x*o,h=h*g+S*o;let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-o*f,e[t+2]=c*x+u*f+o*d-l*h,e[t+3]=u*x-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new V,td=new kn,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],S=i[0],p=i[3],g=i[6],R=i[1],T=i[4],E=i[7],C=i[2],M=i[5],m=i[8];return r[0]=a*S+o*R+l*C,r[3]=a*p+o*T+l*M,r[6]=a*g+o*E+l*m,r[1]=c*S+u*R+h*C,r[4]=c*p+u*T+h*M,r[7]=c*g+u*E+h*m,r[2]=d*S+f*R+x*C,r[5]=d*p+f*T+x*M,r[8]=d*g+f*E+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,x=t*h+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=h*S,e[1]=(i*c-u*n)*S,e[2]=(o*n-i*a)*S,e[3]=d*S,e[4]=(u*t-i*l)*S,e[5]=(i*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new mt,nd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let s={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_n]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var Rt=vm();function is(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=br("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Lc(i[a].image)):r.push(Lc(i[a]))}else r=Lc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Mm=0,Dc=new V,ln=class s extends Bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=zn,i=zn,r=Zt,a=_i,o=ti,l=ei,c=s.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Wi(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Eu;ln.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],S=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,C=(g+1)/2,M=(u+d)/4,m=(h+S)/4,A=(x+p)/4;return T>E&&T>C?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=M/n,r=m/n):E>C?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=M/i,r=A/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=m/r,i=A/r),this.set(n,i,r,t),this}let R=Math.sqrt((p-x)*(p-x)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(p-x)/R,this.y=(h-S)/R,this.z=(d-u)/R,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,x,S,p)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,x,S,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=x,g[11]=S,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,x=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-S*c,t[9]=-o*l,t[2]=S-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,S=c*h;t[0]=d+S*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-x,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,S=c*h;t[0]=d-S*o,t[4]=-a*h,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*u,t[9]=S-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,x=o*u,S=o*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+S,t[1]=l*h,t[5]=S*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,S=o*c;t[0]=l*u,t[4]=S-d*h,t[8]=x*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-S*h}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+S,t[5]=a*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=o*u,t[10]=S*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,bm)}lookAt(e,t,n){let i=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),vs.crossVectors(n,si),vs.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),vs.crossVectors(n,si)),vs.normalize(),po.crossVectors(si,vs),i[0]=vs.x,i[4]=po.x,i[8]=si.x,i[1]=vs.y,i[5]=po.y,i[9]=si.y,i[2]=vs.z,i[6]=po.z,i[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],S=n[6],p=n[10],g=n[14],R=n[3],T=n[7],E=n[11],C=n[15],M=i[0],m=i[4],A=i[8],z=i[12],I=i[1],k=i[5],w=i[9],D=i[13],G=i[2],Y=i[6],ie=i[10],Z=i[14],ce=i[3],ee=i[7],se=i[11],Ee=i[15];return r[0]=a*M+o*I+l*G+c*ce,r[4]=a*m+o*k+l*Y+c*ee,r[8]=a*A+o*w+l*ie+c*se,r[12]=a*z+o*D+l*Z+c*Ee,r[1]=u*M+h*I+d*G+f*ce,r[5]=u*m+h*k+d*Y+f*ee,r[9]=u*A+h*w+d*ie+f*se,r[13]=u*z+h*D+d*Z+f*Ee,r[2]=x*M+S*I+p*G+g*ce,r[6]=x*m+S*k+p*Y+g*ee,r[10]=x*A+S*w+p*ie+g*se,r[14]=x*z+S*D+p*Z+g*Ee,r[3]=R*M+T*I+E*G+C*ce,r[7]=R*m+T*k+E*Y+C*ee,r[11]=R*A+T*w+E*ie+C*se,r[15]=R*z+T*D+E*Z+C*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],S=e[7],p=e[11],g=e[15],R=l*f-c*d,T=o*f-c*h,E=o*d-l*h,C=a*f-c*u,M=a*d-l*u,m=a*h-o*u;return t*(S*R-p*T+g*E)-n*(x*R-p*C+g*M)+i*(x*T-S*C+g*m)-r*(x*E-S*M+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],S=e[13],p=e[14],g=e[15],R=t*o-n*a,T=t*l-i*a,E=t*c-r*a,C=n*l-i*o,M=n*c-r*o,m=i*c-r*l,A=u*S-h*x,z=u*p-d*x,I=u*g-f*x,k=h*p-d*S,w=h*g-f*S,D=d*g-f*p,G=R*D-T*w+E*k+C*I-M*z+m*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/G;return e[0]=(o*D-l*w+c*k)*Y,e[1]=(i*w-n*D-r*k)*Y,e[2]=(S*m-p*M+g*C)*Y,e[3]=(d*M-h*m-f*C)*Y,e[4]=(l*I-a*D-c*z)*Y,e[5]=(t*D-i*I+r*z)*Y,e[6]=(p*E-x*m-g*T)*Y,e[7]=(u*m-d*E+f*T)*Y,e[8]=(a*w-o*I+c*A)*Y,e[9]=(n*I-t*w-r*A)*Y,e[10]=(x*M-S*E+g*R)*Y,e[11]=(h*E-u*M-f*R)*Y,e[12]=(o*z-a*k-l*A)*Y,e[13]=(t*k-n*z+i*A)*Y,e[14]=(S*T-x*C-p*R)*Y,e[15]=(u*C-h*T+d*R)*Y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,x=r*h,S=a*u,p=a*h,g=o*h,R=l*c,T=l*u,E=l*h,C=n.x,M=n.y,m=n.z;return i[0]=(1-(S+g))*C,i[1]=(f+E)*C,i[2]=(x-T)*C,i[3]=0,i[4]=(f-E)*M,i[5]=(1-(d+g))*M,i[6]=(p+R)*M,i[7]=0,i[8]=(x+T)*m,i[9]=(p-R)*m,i[10]=(1-(d+S))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(i[0],i[1],i[2]).length(),o=ar.set(i[4],i[5],i[6]).length(),l=ar.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,u=1/o,h=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===mi)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Sr)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===mi)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Sr)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new V,Ti=new xt,Sm=new V(0,0,0),bm=new V(1,1,1),vs=new V,po=new V,si=new V,sd=new xt,rd=new kn,ss=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0,ad=new V,or=new kn,Ji=new xt,mo=new V,sa=new V,Tm=new V,Am=new kn,od=new V(1,0,0),ld=new V(0,1,0),cd=new V(0,0,1),ud={type:"added"},Em={type:"removed"},lr={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Fc=!0,dn=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new ss,n=new kn,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new mt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(sa,mo,this.up):Ji.lookAt(mo,sa,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),or.setFromRotationMatrix(Ji),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),lr.child=e,this.dispatchEvent(lr),lr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=e}};dn.DEFAULT_UP=new V(0,1,0);var oi=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),g=this._getHandJoint(c,S);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Oc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Rt.workingColorSpace){if(e=ku(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oc(a,r,e+1/3),this.g=Oc(a,r,e),this.b=Oc(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Rt.workingToColorSpace(Dn.copy(this),e),Math.round(Pt(Dn.r*255,0,255))*65536+Math.round(Pt(Dn.g*255,0,255))*256+Math.round(Pt(Dn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,r=Dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=un){Rt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,i=Dn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(zs),Ai.s===0&&(Ai.h=zs.h),zs.s===0&&(zs.h=Ai.h);let n=ma(Ai.h,zs.h,t),i=ma(Ai.s,zs.s,t),r=ma(Ai.l,zs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new ot;ot.NAMES=Tf;var Ys=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new V,ji=new V,Bc=new V,Qi=new V,cr=new V,ur=new V,hd=new V,zc=new V,kc=new V,Hc=new V,Vc=new At,Gc=new At,Wc=new At,va=class s{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ei.subVectors(i,t),ji.subVectors(n,t),Bc.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ji),l=Ei.dot(Bc),c=ji.dot(ji),u=ji.dot(Bc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),ji.subVectors(e,t),Ei.cross(ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ei.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;cr.subVectors(i,n),ur.subVectors(r,n),zc.subVectors(e,n);let l=cr.dot(zc),c=ur.dot(zc);if(l<=0&&c<=0)return t.copy(n);kc.subVectors(e,i);let u=cr.dot(kc),h=ur.dot(kc);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(cr,a);Hc.subVectors(e,r);let f=cr.dot(Hc),x=ur.dot(Hc);if(x>=0&&f<=x)return t.copy(r);let S=f*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ur,o);let p=u*x-f*h;if(p<=0&&h-u>=0&&f-x>=0)return hd.subVectors(r,i),o=(h-u)/(h-u+(f-x)),t.copy(i).addScaledVector(hd,o);let g=1/(p+S+d);return a=S*g,o=d*g,t.copy(n).addScaledVector(cr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ra),xo.subVectors(this.max,ra),hr.subVectors(e.a,ra),dr.subVectors(e.b,ra),fr.subVectors(e.c,ra),!Xc(Cm,hr,dr,fr,xo)))return!1;ys.subVectors(dr,hr),Ms.subVectors(fr,dr),ks.subVectors(hr,fr);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-ks.z,ks.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,ks.z,0,-ks.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-ks.y,ks.x,0];return Xc(t,hr,dr,fr,xo)?(_o.crossVectors(ys,Ms),t=[_o.x,_o.y,_o.z],Xc(t,hr,dr,fr,xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new V,new V,new V,new V,new V,new V,new V,new V],Ri=new V,go=new Hn,hr=new V,dr=new V,fr=new V,ys=new V,Ms=new V,ks=new V,ra=new V,xo=new V,_o=new V,Hs=new V,Cm=[1,0,0,0,1,0,0,0,1];function Xc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Hs.fromArray(s,r);let o=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),u=n.dot(Hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var mn=new V,vo=new ut,Im=0,Cn=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.array)}};var Rr=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var An=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pm=new Hn,aa=new V,qc=new V,$n=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(qc)),this.expandByPoint(aa.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lm=0,pi=new xt,Yc=new dn,pr=new V,ri=new Hn,oa=new Hn,Di=new V,yo=new V,Mo=new V,Vn=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,ri.min),Mo.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(ri.min,oa.min),Mo.addVectors(ri.max,oa.max),ri.expandByPoint(yo),ri.expandByPoint(Mo)):(ri.expandByPoint(oa.min),ri.expandByPoint(oa.max))}ri.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Di.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),Di.add(pr)),i=Math.max(i,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new V,l[z]=new V;let u=new V,h=new V,d=new V,f=new ut,x=new ut,S=new ut,p=new V,g=new V;function R(z,I,k){c[z]=c[I]=c[k]=1,u.fromBufferAttribute(n,z),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,z),x.fromBufferAttribute(r,I),S.fromBufferAttribute(r,k),h.sub(u),d.sub(u),x.sub(f),S.sub(f);let w=1/(x.x*S.y-S.x*x.y);isFinite(w)&&(p.copy(h).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(w),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-S.x).multiplyScalar(w),o[z].add(p),o[I].add(p),o[k].add(p),l[z].add(g),l[I].add(g),l[k].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let z=0,I=T.length;z<I;++z){let k=T[z],w=k.start,D=k.count;for(let G=w,Y=Math.min(e.count,w+D);G<Y;G+=3)R(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let E=new V,C=new V,M=new V,m=new V;function A(z){M.fromBufferAttribute(i,z),m.copy(M);let I=o[z];E.copy(I),E.sub(M.multiplyScalar(M.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),C.crossVectors(m,I);let w=C.dot(l[z])<0?-1:1;a.setXYZW(z,E.x,E.y,E.z,w)}for(let z=0,I=n.count;z<I;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),S=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let g=0;g<u;g++)d[x++]=c[f++]}return new Cn(d,u,h)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Wi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Bn=new V,Pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.data.array)}},Kc=new V,Dm=new V,Nm=new mt,ai=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Kc.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nm.getNormalMatrix(e),i=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Um=0,Zn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Hr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=Ha,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new V,$c=new V,So=new V,bo=new V,ws=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$c.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),bo.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=bo.dot(this.direction),l=-bo.dot(So),c=bo.lengthSq(),u=Math.abs(1-a*a),h,d,f,x;if(u>0)if(h=a*l-o,d=a*o-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let S=1/u;h*=S,d*=S,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($c).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),i=ts.dot(ts)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,S=t.y-a.y,p=t.z-a.z,g=n.x-a.x,R=n.y-a.y,T=n.z-a.z,E=Math.abs(l),C=Math.abs(c),M=Math.abs(u),m,A,z,I,k,w,D,G,Y,ie,Z,ce;if(E>=C&&E>=M?(z=l,w=h,Y=x,ce=g,l>=0?(m=c,A=u,I=d,k=f,D=S,G=p,ie=R,Z=T):(m=u,A=c,I=f,k=d,D=p,G=S,ie=T,Z=R)):C>=M?(z=c,w=d,Y=S,ce=R,c>=0?(m=u,A=l,I=f,k=h,D=p,G=x,ie=T,Z=g):(m=l,A=u,I=h,k=f,D=x,G=p,ie=g,Z=T)):(z=u,w=f,Y=p,ce=T,u>=0?(m=l,A=c,I=h,k=d,D=x,G=S,ie=g,Z=R):(m=c,A=l,I=d,k=h,D=S,G=x,ie=R,Z=g)),z===0)return null;let ee=m/z,se=A/z,Ee=1/z,be=I-ee*w,ht=k-se*w,ae=D-ee*Y,Le=G-se*Y,Be=ie-ee*ce,Ye=Z-se*ce,fe=Be*Le-Ye*ae,Ce=be*Ye-ht*Be,it=ae*ht-Le*be;if(i){if(fe<0||Ce<0||it<0)return null}else if((fe<0||Ce<0||it<0)&&(fe>0||Ce>0||it>0))return null;let We=fe+Ce+it;if(We===0)return null;let Mt=Ee*(fe*w+Ce*Y+it*ce);return(We>0?Mt<0:Mt>0)?null:this.at(Mt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new xt,Vs=new ws,wo=new $n,pd=new V,To=new V,Ao=new V,Eo=new V,md=new V,gd=new V,xd=new V,Ro=new ut,Co=new ut,Io=new ut,Zc=new At,Po=new At,_d=new V,Lo=new V,vn=class extends dn{constructor(e=new Vn,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Po.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Zc.fromBufferAttribute(a[c],t),o?Po.addScaledVector(Zc,h):Po.addScaledVector(Zc.sub(n),h))}n.add(Po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(wo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(wo,pd)===null||Vs.origin.distanceToSquared(pd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let p=d[x],g=a[p.materialIndex],R=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=R,C=T;E<C;E+=3){let M=o.getX(E),m=o.getX(E+1),A=o.getX(E+2);i=Do(this,g,e,n,c,u,h,M,m,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=x,g=S;p<g;p+=3){let R=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);i=Do(this,a,e,n,c,u,h,R,T,E),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let p=d[x],g=a[p.materialIndex],R=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=R,C=T;E<C;E+=3){let M=E,m=E+1,A=E+2;i=Do(this,g,e,n,c,u,h,M,m,A),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=x,g=S;p<g;p+=3){let R=p,T=p+1,E=p+2;i=Do(this,a,e,n,c,u,h,R,T,E),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Fm(s,e,t,n,i,r,a,o){let l;if(e.side===Wn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===xi,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:s}}function Do(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,To),s.getVertexAttribute("position",l,Ao),s.getVertexAttribute("position",c,Eo);let u=Fm(s,e,t,n,To,Ao,Eo,_d);if(u){let h=new V;va.getBarycoord(_d,To,Ao,Eo,h),i&&(s.getVertexAttribute("uv",o,Ro),s.getVertexAttribute("uv",l,Co),s.getVertexAttribute("uv",c,Io),u.uv=new ut().addScaledVector(Ro,h.x).addScaledVector(Co,h.y).addScaledVector(Io,h.z)),r&&(s.getVertexAttribute("uv1",o,Ro),s.getVertexAttribute("uv1",l,Co),s.getVertexAttribute("uv1",c,Io),u.uv1=new ut().addScaledVector(Ro,h.x).addScaledVector(Co,h.y).addScaledVector(Io,h.z)),a&&(s.getVertexAttribute("normal",o,md),s.getVertexAttribute("normal",l,gd),s.getVertexAttribute("normal",c,xd),u.normal=new V().addScaledVector(md,h.x).addScaledVector(gd,h.y).addScaledVector(xd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};va.getNormal(To,Ao,Eo,d.normal),u.face=d,u.barycoord=h}return u}var la=new At,vd=new At,yd=new At,Md=new At,ca=new At,No=new V,Jc=new $n,Sd=new xt,jc=new ws,ya=class extends vn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new xt,this.bindMatrixInverse=new xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jc.copy(this.boundingSphere),Jc.applyMatrix4(i),e.ray.intersectsSphere(Jc)!==!1&&(Sd.copy(i).invert(),jc.copy(e.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ca.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ca),n.x=ca.x,n.y=ca.y,n.z=ca.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vd.fromBufferAttribute(i.attributes.skinIndex,e),yd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(la.copy(t),t.set(0,0,0,0)):(la.set(t.x,t.y,t.z,1),t.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yd.getComponent(r);if(a!==0){let o=vd.getComponent(r);Md.copy(la).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Md,a)}}return t.isVector4&&(t.w=la.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends ln{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Qt,u=Qt,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bd=new xt,Om=new xt,Ma=class s{constructor(e=[],t=[]){this.uuid=Wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new xt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new xt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Om;bd.multiplyMatrices(o,t[r]),bd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,ti,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(tt("Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new xt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},rs=class extends Cn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new xt,wd=new xt,Uo=[],Td=new Hn,Bm=new xt,ua=new vn,ha=new $n,Sa=class extends vn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Td.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),ha.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,mr),wd.multiplyMatrices(n,mr),ua.matrixWorld=wd,ua.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(i*this.count),i,this.count,Sl,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new $n,zm=new ut(.5,.5),Fo=new V,As=class{constructor(e=new ai,t=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],S=r[9],p=r[10],g=r[11],R=r[12],T=r[13],E=r[14],C=r[15];if(i[0].setComponents(c-a,f-u,g-x,C-R).normalize(),i[1].setComponents(c+a,f+u,g+x,C+R).normalize(),i[2].setComponents(c+o,f+h,g+S,C+T).normalize(),i[3].setComponents(c-o,f-h,g-S,C-T).normalize(),n)i[4].setComponents(l,d,p,E).normalize(),i[5].setComponents(c-l,f-d,g-p,C-E).normalize();else if(i[4].setComponents(c-l,f-d,g-p,C-E).normalize(),t===mi)i[5].setComponents(c+l,f+d,g+p,C+E).normalize();else if(t===Sr)i[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=zm.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fo.x=i.normal.x>0?e.max.x:e.min.x,Fo.y=i.normal.y>0?e.max.y:e.min.y,Fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new xt,nl=class s{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new As),n[i].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new As),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Dr=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new V,sl=new V,Ed=new xt,da=new ws,Oo=new $n,Qc=new V,Rd=new V,Ks=class extends dn{constructor(e=new Vn,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)il.fromBufferAttribute(t,i-1),sl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=il.distanceTo(sl);e.setAttribute("lineDistance",new An(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Ed.copy(i).invert(),da.copy(e.ray).applyMatrix4(Ed);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=f,p=x-1;S<p;S+=c){let g=u.getX(S),R=u.getX(S+1),T=Bo(this,e,da,l,g,R,S);T&&t.push(T)}if(this.isLineLoop){let S=u.getX(x-1),p=u.getX(f),g=Bo(this,e,da,l,S,p,x-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=f,p=x-1;S<p;S+=c){let g=Bo(this,e,da,l,S,S+1,S);g&&t.push(g)}if(this.isLineLoop){let S=Bo(this,e,da,l,x-1,f,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bo(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(il.fromBufferAttribute(o,i),sl.fromBufferAttribute(o,r),t.distanceSqToSegment(il,sl,Qc,Rd)>n)return;Qc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:Rd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Cd=new V,Id=new V,ba=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cd.fromBufferAttribute(t,i),Id.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cd.distanceTo(Id);e.setAttribute("lineDistance",new An(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new xt,ou=new ws,zo=new $n,ko=new V,Ta=class extends dn{constructor(e=new Vn,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Pd.copy(i).invert(),ou.copy(e.ray).applyMatrix4(Pd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,S=f;x<S;x++){let p=c.getX(x);ko.fromBufferAttribute(h,p),Ld(ko,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,S=f;x<S;x++)ko.fromBufferAttribute(h,x),Ld(ko,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ld(s,e,t,n,i,r,a){let o=ou.distanceSqToPoint(s);if(o<t){let l=new V;ou.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Aa=class extends ln{constructor(e=[],t=ps,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var as=class extends ln{constructor(e,t,n=Ci,i,r,a,o=Qt,l=Qt,c,u=Oi,h=1){if(u!==Oi&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends as{constructor(e,t=Ci,n=ps,i,r,a=Qt,o=Qt,l,c=Oi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ur=class s extends Vn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(h,2));function x(S,p,g,R,T,E,C,M,m,A,z){let I=E/m,k=C/A,w=E/2,D=C/2,G=M/2,Y=m+1,ie=A+1,Z=0,ce=0,ee=new V;for(let se=0;se<ie;se++){let Ee=se*k-D;for(let be=0;be<Y;be++){let ht=be*I-w;ee[S]=ht*R,ee[p]=Ee*T,ee[g]=G,c.push(ee.x,ee.y,ee.z),ee[S]=0,ee[p]=0,ee[g]=M>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(be/m),h.push(1-se/A),Z+=1}}for(let se=0;se<A;se++)for(let Ee=0;Ee<m;Ee++){let be=d+Ee+Y*se,ht=d+Ee+Y*(se+1),ae=d+(Ee+1)+Y*(se+1),Le=d+(Ee+1)+Y*se;l.push(be,ht,Le),l.push(ht,ae,Le),ce+=6}o.addGroup(f,ce,z),f+=ce,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $s=class s extends Vn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],x=[],S=[],p=[];for(let g=0;g<u;g++){let R=g*d-a;for(let T=0;T<c;T++){let E=T*h-r;x.push(E,-R,0),S.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<o;R++){let T=R+c*g,E=R+c*(g+1),C=R+1+c*(g+1),M=R+1+c*g;f.push(T,E,M),f.push(E,C,M)}this.setIndex(f),this.setAttribute("position",new An(x,3)),this.setAttribute("normal",new An(S,3)),this.setAttribute("uv",new An(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ca=class s extends Vn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/i,f=new V,x=new ut;for(let S=0;S<=i;S++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=d}for(let S=0;S<i;S++){let p=S*(n+1);for(let g=0;g<n;g++){let R=g+p,T=R,E=R+n+1,C=R+n+2,M=R+1;o.push(T,E,M),o.push(E,C,M)}}this.setIndex(o),this.setAttribute("position",new An(l,3)),this.setAttribute("normal",new An(c,3)),this.setAttribute("uv",new An(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function er(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Dd(i))i.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Dd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Nn(s){let e={};for(let t=0;t<s.length;t++){let n=er(s[t]);for(let i in n)e[i]=n[i]}return e}function Dd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function km(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Af={clone:er,merge:Nn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new At().fromArray(i.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},os=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gn=class extends os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var al=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Gm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Nd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Wm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=e,o=2*t-n;break;case au:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,l=2*n-t;break;case au:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),S=x*x,p=S*x,g=-d*p+2*d*S-d*x,R=(1+d)*p+(-1.5-2*d)*S+(-.5+d)*x+1,T=(-1-f)*p+(1.5+f)*S+.5*x,E=f*p-f*S;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+R*a[c+C]+T*a[l+C]+E*a[h+C];return r}},cl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ul=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends zi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(i-t),S=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let S=a[c+x],p=a[l+x],g=f*d+x*2,R=h[g],T=h[g+1],E=e*d+x*2,C=u[E],M=u[E+1],m=qm(n,t,R,C,i);r[x]=Ef(m,S,T,M,p)}return r}};function Ef(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Xm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function qm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Ef(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Xm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),fa(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;fa(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;fa(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&im(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let S=t[h+x];if(S!==t[d+x]||S!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ud(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Fd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Xs;var ls=class extends Qn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ws;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}};Ia.prototype.ValueTypeName="color";var cs=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}};cs.prototype.ValueTypeName="number";var dl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},us=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Qn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ws;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}};Es.prototype.ValueTypeName="vector";var Pa=class{constructor(e="",t=-1,n=[],i=df){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Km(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Gm(l);l=Nd(l,1,u),c=Nd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new cs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ym(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return Es;case"color":return Ia;case"quaternion":return us;case"bool":case"boolean":return ls;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Km(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ym(s.type);if(s.times===void 0){let n=[],i=[];Wm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),fa(s.settings)&&(t.settings={inTangents:bs(s.settings.inTangents,Float32Array),outTangents:bs(s.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Od(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Od(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Od(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new fl,ki=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},lu=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:i});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ns[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,S=0,p=new ReadableStream({start(g){R();function R(){h.read().then(({done:T,value:E})=>{if(T)g.close();else{S+=E.byteLength;let C=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:f});for(let M=0,m=u.length;M<m;M++){let A=u[M];A.onProgress&&A.onProgress(C)}g.enqueue(E),R()}},T=>{g.error(T)})}}});return new Response(p)}else throw new lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{Ui.add(`file:${e}`,c);let u=ns[e];delete ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gr=new WeakMap,pl=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=gr.get(a);h===void 0&&(h=[],gr.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=br("img");function l(){u(),t&&t(this);let h=gr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}gr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ui.remove(`image:${e}`);let d=gr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var La=class extends ki{constructor(e){super(e)}load(e,t,n,i){let r=new ln,a=new pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Or=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var eu=new xt,Bd=new V,zd=new V,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new V,Vo=new kn,Ni=new V,Da=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Vo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ho,Vo,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ss=new V,kd=new ut,Hd=new ut,hn=class extends Da{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Hd),t.subVectors(Hd,kd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cu=class extends Br{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Na=class extends Or{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uu=class extends Br{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ua=class extends Or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends Da{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Br{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tu=new WeakMap,Oa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{tu.has(a)===!0?(i&&i(tu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),tu.set(l,c),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=-90,_r=1,zr=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(xr,_r,e,t);i.layers=this.layers,this.add(i);let r=new hn(xr,_r,e,t);r.layers=this.layers,this.add(r);let a=new hn(xr,_r,e,t);a.layers=this.layers,this.add(a);let o=new hn(xr,_r,e,t);o.layers=this.layers,this.add(o);let l=new hn(xr,_r,e,t);l.layers=this.layers,this.add(l);let c=new hn(xr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ml=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wu="\\[\\]\\.:\\/",$m=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",Zm="[^"+Wu.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Xu),jm=/(WCOD+)?/.source.replace("WCOD",Zm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),tg=new RegExp("^"+Jm+jm+Qm+eg+"$"),ng=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],du=class{constructor(e,t,n){let i=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($m,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(t.objectIndex)||Go.includes(i)||Go.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=du;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iy=new Float32Array(1);var Vd=new xt,Ba=class{constructor(e,t,n=0,i=1/0){this.ray=new ws(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,n=[]){return fu(e,this,n,t),n.sort(Gd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)fu(e[i],this,n,t);return n.sort(Gd),n}};function Gd(s,e){return s.distance-e.distance}function fu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)fu(r[a],e,t,!0)}}var pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function qu(s,e,t,n){let i=ig(n);switch(t){case Lu:return s*e;case Sl:return s*e/i.components*i.byteLength;case bl:return s*e/i.components*i.byteLength;case Gi:return s*e*2/i.components*i.byteLength;case wl:return s*e*2/i.components*i.byteLength;case Du:return s*e*3/i.components*i.byteLength;case ti:return s*e*4/i.components*i.byteLength;case Tl:return s*e*4/i.components*i.byteLength;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:case $a:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Za:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(s){switch(s){case ei:case Ru:return{byteLength:1,components:1};case Gr:case Cu:case Yn:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Ci:case vl:case qn:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rg(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=s.HALF_FLOAT;else if(u instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let x=1;x<d.length;x++){let S=d[f],p=d[x];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,S=d.length;x<S;x++){let p=d[x];s.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ANISOTROPY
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:ug,alphatest_pars_fragment:hg,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:wg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Eg,color_vertex:Rg,common:Cg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Jg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:$g,lights_pars_begin:Zg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:e0,lights_phong_pars_fragment:t0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:h0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:x0,morphinstance_vertex:_0,morphcolor_vertex:v0,morphnormal_vertex:y0,morphtarget_pars_vertex:M0,morphtarget_vertex:S0,normal_fragment_begin:b0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:E0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:N0,premultiplied_alpha_fragment:U0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:K0,specularmap_fragment:$0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:ux,depth_vert:hx,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Ex,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Dx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx},to=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Aa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ur(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Zs});r.uniforms.tEquirect.value=t;let a=new vn(i,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=Zt),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zr(1,10,null),this._boxMesh=new vn(new Ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ps||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(s,e,t){return new to(s,{minFilter:_i,generateMipmaps:e,type:Yn,colorSpace:_n,depthBuffer:t})}function Yr(s,e,t){return new jn({name:s,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Wn,blending:Zs,depthTest:!1,depthWrite:!1})}function Cf(s){return Yr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var zx=256,Pf=256,kx=512,$u=class{constructor(e){this._cubeMapGenerator=new oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ja(6/r),16),zx),o=Math.min(2*a,Pf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lc(a,!1,!1),n.texture.minFilter=Zt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ps||e.mapping===Rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ja(i),Pf),kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hx(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},qi={basic:{uniforms:Nn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Nn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Nn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Nn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Nn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ot(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Nn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Nn([He.points,He.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Nn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Nn([He.common,He.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Nn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Nn([He.sprite,He.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Nn([He.common,He.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Nn([He.lights,He.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};qi.physical={uniforms:Nn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var rc={r:0,b:0,g:0},Vx=new xt,Jf=new mt;Jf.set(-1,0,0,0,1,0,0,0,1);function Gx(s,e,t,n,i,r){let a=new ot(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,x=null;function S(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ps||m===Rs||m===js||m===Ga)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=e.get(M)}return M}function p(C){let M=C.background,m=f.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(C,m));let A=C.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==A){let z=M.image;if(!(z&&(M.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;x===null&&(x=new $u(s)),m.renderTarget=x.fromTexture(M,A,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=A}return m.renderTarget.texture}function g(C){let M=!1,m=S(C);m===null?T(a,o):m&&m.isColor&&(T(m,1),M=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(C,M){let m=S(M);m&&m.isCubeTexture?(c===void 0&&(c=new vn(new Ur(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:er(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,z,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=Rt.getTransfer(m.colorSpace)!==Gt,(u!==m||h!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new vn(new $s(2,2),new jn({name:"BackgroundMaterial",uniforms:er(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(m.colorSpace)!==Gt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,M){C.getRGB(rc,Gu(s)),t.buffers.color.setClear(rc.r,rc.g,rc.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:g,addToRenderList:R,dispose:E}}function Wx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(k,w,D,G,Y){let ie=!1,Z=h(k,G,D,w);r!==Z&&(r=Z,c(r.object)),ie=f(k,G,D,Y),ie&&x(k,G,D,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,E(k,w,D,G),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function u(k){return s.deleteVertexArray(k)}function h(k,w,D,G){let Y=G.wireframe===!0,ie=n[w.id];ie===void 0&&(ie={},n[w.id]=ie);let Z=k.isInstancedMesh===!0?k.id:0,ce=ie[Z];ce===void 0&&(ce={},ie[Z]=ce);let ee=ce[D.id];ee===void 0&&(ee={},ce[D.id]=ee);let se=ee[Y];return se===void 0&&(se=d(l()),ee[Y]=se),se}function d(k){let w=[],D=[],G=[];for(let Y=0;Y<t;Y++)w[Y]=0,D[Y]=0,G[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:G,object:k,attributes:{},index:null}}function f(k,w,D,G){let Y=r.attributes,ie=w.attributes,Z=0,ce=D.getAttributes();for(let ee in ce)if(ce[ee].location>=0){let Ee=Y[ee],be=ie[ee];if(be===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(be=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(be=k.instanceColor)),Ee===void 0||Ee.attribute!==be||be&&Ee.data!==be.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function x(k,w,D,G){let Y={},ie=w.attributes,Z=0,ce=D.getAttributes();for(let ee in ce)if(ce[ee].location>=0){let Ee=ie[ee];Ee===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(Ee=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(Ee=k.instanceColor));let be={};be.attribute=Ee,Ee&&Ee.data&&(be.data=Ee.data),Y[ee]=be,Z++}r.attributes=Y,r.attributesNum=Z,r.index=G}function S(){let k=r.newAttributes;for(let w=0,D=k.length;w<D;w++)k[w]=0}function p(k){g(k,0)}function g(k,w){let D=r.newAttributes,G=r.enabledAttributes,Y=r.attributeDivisors;D[k]=1,G[k]===0&&(s.enableVertexAttribArray(k),G[k]=1),Y[k]!==w&&(s.vertexAttribDivisor(k,w),Y[k]=w)}function R(){let k=r.newAttributes,w=r.enabledAttributes;for(let D=0,G=w.length;D<G;D++)w[D]!==k[D]&&(s.disableVertexAttribArray(D),w[D]=0)}function T(k,w,D,G,Y,ie,Z){Z===!0?s.vertexAttribIPointer(k,w,D,Y,ie):s.vertexAttribPointer(k,w,D,G,Y,ie)}function E(k,w,D,G){S();let Y=G.attributes,ie=D.getAttributes(),Z=w.defaultAttributeValues;for(let ce in ie){let ee=ie[ce];if(ee.location>=0){let se=Y[ce];if(se===void 0&&(ce==="instanceMatrix"&&k.instanceMatrix&&(se=k.instanceMatrix),ce==="instanceColor"&&k.instanceColor&&(se=k.instanceColor)),se!==void 0){let Ee=se.normalized,be=se.itemSize,ht=e.get(se);if(ht===void 0)continue;let ae=ht.buffer,Le=ht.type,Be=ht.bytesPerElement,Ye=Le===s.INT||Le===s.UNSIGNED_INT||se.gpuType===vl;if(se.isInterleavedBufferAttribute){let fe=se.data,Ce=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,it=se.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let We=0;We<ee.locationSize;We++)g(ee.location+We,fe.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let We=0;We<ee.locationSize;We++)p(ee.location+We);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let We=0;We<ee.locationSize;We++)T(ee.location+We,be/ee.locationSize,Le,Ee,Ce*Be,(it+be/ee.locationSize*We)*Be,Ye)}else{if(se.isInstancedBufferAttribute){for(let fe=0;fe<ee.locationSize;fe++)g(ee.location+fe,se.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let fe=0;fe<ee.locationSize;fe++)p(ee.location+fe);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let fe=0;fe<ee.locationSize;fe++)T(ee.location+fe,be/ee.locationSize,Le,Ee,be*Be,be/ee.locationSize*fe*Be,Ye)}}else if(Z!==void 0){let Ee=Z[ce];if(Ee!==void 0)switch(Ee.length){case 2:s.vertexAttrib2fv(ee.location,Ee);break;case 3:s.vertexAttrib3fv(ee.location,Ee);break;case 4:s.vertexAttrib4fv(ee.location,Ee);break;default:s.vertexAttrib1fv(ee.location,Ee)}}}}R()}function C(){z();for(let k in n){let w=n[k];for(let D in w){let G=w[D];for(let Y in G){let ie=G[Y];for(let Z in ie)u(ie[Z].object),delete ie[Z];delete G[Y]}}delete n[k]}}function M(k){if(n[k.id]===void 0)return;let w=n[k.id];for(let D in w){let G=w[D];for(let Y in G){let ie=G[Y];for(let Z in ie)u(ie[Z].object),delete ie[Z];delete G[Y]}}delete n[k.id]}function m(k){for(let w in n){let D=n[w];for(let G in D){let Y=D[G];if(Y[k.id]===void 0)continue;let ie=Y[k.id];for(let Z in ie)u(ie[Z].object),delete ie[Z];delete Y[k.id]}}}function A(k){for(let w in n){let D=n[w],G=k.isInstancedMesh===!0?k.id:0,Y=D[G];if(Y!==void 0){for(let ie in Y){let Z=Y[ie];for(let ce in Z)u(Z[ce].object),delete Z[ce];delete Y[ie]}delete D[G],Object.keys(D).length===0&&delete n[w]}}}function z(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:p,disableUnusedAttributes:R}}function Xx(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==ti&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let A=m===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ei&&m!==qn&&!A&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),R=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:R,maxVaryings:T,maxFragmentUniforms:E,maxSamples:C,samples:M}}function Yx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ai,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,S=h.clipIntersection,p=h.clipShadows,g=s.get(h);if(!i||x===null||x.length===0||r&&!p)r?u(null):c();else{let R=r?0:n,T=R*4,E=g.clippingState||null;l.value=E,E=u(x,d,T,f);for(let C=0;C!==T;++C)E[C]=t[C];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,x){let S=h!==null?h.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let g=f+S*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,E=f;T!==S;++T,E+=4)a.copy(h[T]).applyMatrix4(R,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Lf=256,Kx=3,$x=20,jf=256,Qf=16,Zx=3,Jx=new V,jx=new ot,qr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(jx));let p=new zr(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,ja(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Rs?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lc(e,!1,!1),n=Math.log2(e)-Kx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=e_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Zx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Qx(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function e_(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function t_(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function n_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===js||f===Ga)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new to(x.height);return S.fromEquirectangularTexture(s,d),e.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===js||f===Ga,S=f===ps||f===Rs;if(x||S){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new qr(s)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let R=d.image;return x&&R&&R.height>0||S&&R&&l(R)?(n===null&&(n=new qr(s)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===js?d.mapping=ps:f===Ga&&(d.mapping=Rs),d}function l(d){let f=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function i_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&gi("WebGLRenderer: "+n+" extension not supported."),i}}}function s_(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,S){return i[S.id]!==void 0||(S.addEventListener("dispose",o),i[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(x){let S=x.attributes;for(let p in S)e.update(S[p],s.ARRAY_BUFFER)}function h(x){let S=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let R=S!==null?S.count:p.count-1,T=p.count>=65535?Cr:Rr,E=new T(Math.ceil(R/3)*6,1),C=E.array;if(S!==null){let m=S.array;g=S.version;for(let A=0,z=0;A<R;A+=3){let I=m[A+0],k=m[A+1],w=m[A+2];C[z++]=I,C[z++]=k,C[z++]=k,C[z++]=w,C[z++]=w,C[z++]=I}}else{g=p.version;for(let m=0,A=0;m<R;m+=3){let z=m+0,I=m+1,k=m+2;C[A++]=z,C[A++]=I,C[A++]=I,C[A++]=k,C[A++]=k,C[A++]=z}}E.version=g;let M=r.get(x);M&&e.remove(M),r.set(x,E)}function d(x){let S=r.get(x);if(S){let p=x.index;p!==null&&S.version<p.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in i){let S=i[x].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function r_(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let S=0;for(let p=0;p<f;p++)S+=d[p];t.update(S,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function a_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function o_(s,e,t){let n=new WeakMap,i=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let z=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),S===!0&&(T=3);let E=o.attributes.position.count*T,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*C*4*h),m=new _a(M,E,C,h);m.type=qn,m.needsUpdate=!0;let A=T*4;for(let I=0;I<h;I++){let k=p[I],w=g[I],D=R[I],G=E*C*4*I;for(let Y=0;Y<k.count;Y++){let ie=Y*A;f===!0&&(i.fromBufferAttribute(k,Y),M[G+ie+0]=i.x,M[G+ie+1]=i.y,M[G+ie+2]=i.z,M[G+ie+3]=0),x===!0&&(i.fromBufferAttribute(w,Y),M[G+ie+4]=i.x,M[G+ie+5]=i.y,M[G+ie+6]=i.z,M[G+ie+7]=0),S===!0&&(i.fromBufferAttribute(D,Y),M[G+ie+8]=i.x,M[G+ie+9]=i.y,M[G+ie+10]=i.z,M[G+ie+11]=D.itemSize===4?i.w:1)}}d={count:h,texture:m,size:new ut(E,C)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function l_(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var c_={[Mu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[Au]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function u_(s,e,t,n,i,r){let a=new En(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Vn;u.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new An([0,2,0,0,2,0],2));let h=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vn(u,h),f=new ds(-1,1,1,-1,0,1),x=null,S=null,p=!1,g,R=null,T=[],E=!1,C=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let A=0;A<T.length;A++){let z=T[A];z.setSize&&z.setSize(M,m)}},this.setEffects=function(M){T=M,E=T.length>0&&T[0].isRenderPass===!0;let m=a.width,A=a.height;T.length>0&&o===null&&(o=new En(m,A,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new En(m,A,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let z=i===!0&&T.some(I=>I.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new as(m,A),r===!0&&(c.format=Vi,c.type=Qs)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let I=0;I<T.length;I++){let k=T[I];k.setSize&&k.setSize(m,A),z&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,m){if(p||M.toneMapping===Hi&&T.length===0)return!1;if(R=m,m!==null){let A=m.width,z=m.height;(a.width!==A||a.height!==z)&&this.setSize(A,z)}return E===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=g,p=!0;let m=performance.now(),A=(m-C)/1e3;C=m;let z=a,I=o;for(let k=0;k<T.length;k++){let w=T[k];w.enabled!==!1&&(w.render(M,I,z,A),w.needsSwap!==!1&&(z=I,I=I===o?l:o))}if(x!==M.outputColorSpace||S!==M.toneMapping){x=M.outputColorSpace,S=M.toneMapping,h.defines={},Rt.getTransfer(x)===Gt&&(h.defines.SRGB_TRANSFER="");let k=c_[S];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=z.texture,M.setRenderTarget(R),M.render(d,f),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ep=new ln,tp=new as(1,1),np=new Ea(1),ip=new _a,sp=new tl,rp=new Aa,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function Kr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Df[i];if(r===void 0&&(r=new Float32Array(i),Df[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function yn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Mn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function uc(s,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function h_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function d_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2fv(this.addr,e),Mn(t,e)}}function f_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;s.uniform3fv(this.addr,e),Mn(t,e)}}function p_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4fv(this.addr,e),Mn(t,e)}}function m_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Of.set(n),s.uniformMatrix2fv(this.addr,!1,Of),Mn(t,n)}}function g_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Ff.set(n),s.uniformMatrix3fv(this.addr,!1,Ff),Mn(t,n)}}function x_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Uf.set(n),s.uniformMatrix4fv(this.addr,!1,Uf),Mn(t,n)}}function __(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function v_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2iv(this.addr,e),Mn(t,e)}}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;s.uniform3iv(this.addr,e),Mn(t,e)}}function M_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4iv(this.addr,e),Mn(t,e)}}function S_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2uiv(this.addr,e),Mn(t,e)}}function w_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;s.uniform3uiv(this.addr,e),Mn(t,e)}}function T_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4uiv(this.addr,e),Mn(t,e)}}function hc(s){return s.version===0&&(s.compareFunction=Ou,s.needsUpdate=!0),s}function A_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hc(tp):r=ep,t.setTexture2D(e||r,i)}function E_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sp,i)}function R_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hc(np):r=rp,t.setTextureCube(e||r,i)}function C_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ip,i)}function I_(s){switch(s){case 5126:return h_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function P_(s,e){s.uniform1fv(this.addr,e)}function L_(s,e){let t=Kr(e,this.size,2);s.uniform2fv(this.addr,t)}function D_(s,e){let t=Kr(e,this.size,3);s.uniform3fv(this.addr,t)}function N_(s,e){let t=Kr(e,this.size,4);s.uniform4fv(this.addr,t)}function U_(s,e){let t=Kr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function F_(s,e){let t=Kr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function O_(s,e){let t=Kr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function B_(s,e){s.uniform1iv(this.addr,e)}function z_(s,e){s.uniform2iv(this.addr,e)}function k_(s,e){s.uniform3iv(this.addr,e)}function H_(s,e){s.uniform4iv(this.addr,e)}function V_(s,e){s.uniform1uiv(this.addr,e)}function G_(s,e){s.uniform2uiv(this.addr,e)}function W_(s,e){s.uniform3uiv(this.addr,e)}function X_(s,e){s.uniform4uiv(this.addr,e)}function q_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=hc(tp):a=ep;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Y_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||sp,r[a])}function K_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=hc(np):a=rp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function $_(s,e,t){let n=this.cache,i=e.length,r=uc(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ip,r[a])}function Z_(s){switch(s){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return $_}}var Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z_(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Bf(s,e){s.seq.push(e),s.map[e.id]=e}function J_(s,e,t){let n=s.name,i=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bf(t,c===void 0?new Zu(o,s,e):new Ju(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new ju(o),Bf(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);J_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function zf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var j_=37297,Q_=0;function ev(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kf=new mt;function tv(s){Rt._getMatrix(kf,Rt.workingColorSpace,s);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(s)){case ga:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(s.getShaderSource(e),o)}else return r}function nv(s,e){let t=tv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[Mu]:"Linear",[Su]:"Reinhard",[bu]:"Cineon",[wu]:"ACESFilmic",[Au]:"AgX",[Va]:"Neutral",[Tu]:"Custom"};function sv(s,e){let t=iv[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new V;function rv(){Rt.getLuminanceCoefficients(ac);let s=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function ov(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function eo(s){return s!==""}function Vf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(s){return s.replace(cv,uv)}function uv(s,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qu(t)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(s){return s.replace(hv,dv)}function dv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var fv={[za]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function pv(s){return fv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[Rs]:"ENVMAP_MODE_REFRACTION"};function gv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[yu]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function _v(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":xv[s.combine]||"ENVMAP_BLENDING_NONE"}function vv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gv(t),h=_v(t),d=av(t),f=ov(r),x=i.createProgram(),S,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(eo).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(S=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?Et.tonemapping_pars_fragment:"",t.toneMapping!==Hi?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),a=Qu(a),a=Vf(a,t),a=Gf(a,t),o=Qu(o),o=Vf(o,t),o=Gf(o,t),a=Wf(a),o=Wf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=g+S+a,T=g+p+o,E=zf(i,i.VERTEX_SHADER,R),C=zf(i,i.FRAGMENT_SHADER,T);i.attachShader(x,E),i.attachShader(x,C),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function M(I){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(x)||"",w=i.getShaderInfoLog(E)||"",D=i.getShaderInfoLog(C)||"",G=k.trim(),Y=w.trim(),ie=D.trim(),Z=!0,ce=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,C);else{let ee=Hf(i,E,"vertex"),se=Hf(i,C,"fragment");ct("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+ee+`
`+se)}else G!==""?tt("WebGLProgram: Program Info Log:",G):(Y===""||ie==="")&&(ce=!1);ce&&(I.diagnostics={runnable:Z,programLog:G,vertexShader:{log:Y,prefix:S},fragmentShader:{log:ie,prefix:p}})}i.deleteShader(E),i.deleteShader(C),m=new Xr(i,x),A=lv(i,x)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(x,j_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var yv=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Mv(s){return s===Gi||s===$a||s===Za}function Sv(s,e,t,n,i,r){let a=new Ar,o=new eh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,A,z,I,k,w){let D=I.fog,G=k.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,ie=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Z=e.get(m.envMap||Y,ie),ce=d[m.type],ee=n.precision;m.precision!==null&&(ee=n.getMaxPrecision(m.precision),ee!==m.precision&&tt("WebGLProgram.getParameters:",m.precision,"not supported, using",ee,"instead."));let se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=se!==void 0?se.length:0,be=0;G.morphAttributes.position!==void 0&&(be=1),G.morphAttributes.normal!==void 0&&(be=2),G.morphAttributes.color!==void 0&&(be=3);let ht,ae,Le,Be;if(ce){let Pe=qi[ce];ht=Pe.vertexShader,ae=Pe.fragmentShader}else{ht=m.vertexShader,ae=m.fragmentShader;let Pe=o.getVertexShaderStage(m),st=o.getFragmentShaderStage(m);o.update(m,Pe,st),Le=Pe.id,Be=st.id}let Ye=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Ce=k.isInstancedMesh===!0,it=k.isBatchedMesh===!0,We=!!m.map,Mt=!!m.matcap,St=!!Z,dt=St&&Z.isPMREMTexture===!0,O=!!m.aoMap,oe=!!m.lightMap,me=!!m.bumpMap&&m.wireframe===!1,ve=!!m.normalMap,De=!!m.displacementMap,et=!!m.emissiveMap,Tt=!!m.metalnessMap,It=!!m.roughnessMap,yt=m.anisotropy>0,B=m.clearcoat>0,qt=m.diffuseRoughness>0,Dt=m.dispersion>0,Ot=m.retroreflectivity>0,ye=m.iridescence>0,kt=m.sheen>0,ke=m.transmission>0,at=yt&&!!m.anisotropyMap,y=B&&!!m.clearcoatMap,v=B&&!!m.clearcoatNormalMap,W=B&&!!m.clearcoatRoughnessMap,he=qt&&!!m.diffuseRoughnessMap,$=ye&&!!m.iridescenceMap,J=ye&&!!m.iridescenceThicknessMap,we=kt&&!!m.sheenColorMap,te=kt&&!!m.sheenRoughnessMap,re=!!m.specularMap,Se=!!m.specularColorMap,Fe=!!m.specularIntensityMap,N=ke&&!!m.transmissionMap,ne=ke&&!!m.thicknessMap,ge=!!m.gradientMap,_e=!!m.alphaMap,Me=m.alphaTest>0,Ie=!!m.alphaHash,Qe=!!m.extensions,pe=Hi;m.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(pe=s.toneMapping);let pt=dt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Xe={shaderID:ce,shaderType:m.type,shaderName:m.name,vertexShader:ht,fragmentShader:ae,defines:m.defines,customVertexShaderID:Le,customFragmentShaderID:Be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ee,batching:it,batchingColor:it&&k._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&k.instanceColor!==null,instancingMorph:Ce&&k.morphTexture!==null,outputColorSpace:Ye===null?s.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:We,matcap:Mt,envMap:St,envMapMode:St&&Z.mapping,envMapPMREM:dt,envMapMaxLod:dt?pt.length-1:null,envMapSize:dt?pt[0].width:null,aoMap:O,lightMap:oe,bumpMap:me,normalMap:ve,displacementMap:De,emissiveMap:et,normalMapObjectSpace:ve&&m.normalMapType===pf,normalMapTangentSpace:ve&&m.normalMapType===nc,packedNormalMap:ve&&m.normalMapType===nc&&Mv(m.normalMap.format),metalnessMap:Tt,roughnessMap:It,anisotropy:yt,anisotropyMap:at,clearcoat:B,clearcoatMap:y,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:qt,diffuseRoughnessMap:he,dispersion:Dt,retroreflection:Ot,iridescence:ye,iridescenceMap:$,iridescenceThicknessMap:J,sheen:kt,sheenColorMap:we,sheenRoughnessMap:te,specularMap:re,specularColorMap:Se,specularIntensityMap:Fe,transmission:ke,transmissionMap:N,thicknessMap:ne,gradientMap:ge,opaque:m.transparent===!1&&m.blending===Hr&&m.alphaToCoverage===!1,alphaMap:_e,alphaTest:Me,alphaHash:Ie,combine:m.combine,mapUv:We&&f(m.map.channel),aoMapUv:O&&f(m.aoMap.channel),lightMapUv:oe&&f(m.lightMap.channel),bumpMapUv:me&&f(m.bumpMap.channel),normalMapUv:ve&&f(m.normalMap.channel),displacementMapUv:De&&f(m.displacementMap.channel),emissiveMapUv:et&&f(m.emissiveMap.channel),metalnessMapUv:Tt&&f(m.metalnessMap.channel),roughnessMapUv:It&&f(m.roughnessMap.channel),anisotropyMapUv:at&&f(m.anisotropyMap.channel),clearcoatMapUv:y&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:J&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(m.sheenRoughnessMap.channel),specularMapUv:re&&f(m.specularMap.channel),specularColorMapUv:Se&&f(m.specularColorMap.channel),specularIntensityMapUv:Fe&&f(m.specularIntensityMap.channel),transmissionMapUv:N&&f(m.transmissionMap.channel),thicknessMapUv:ne&&f(m.thicknessMap.channel),alphaMapUv:_e&&f(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||yt),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(We||_e),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&ve===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:be,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:We&&m.map.isVideoTexture===!0&&Rt.getTransfer(m.map.colorSpace)===Gt,decodeVideoTextureEmissive:et&&m.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(m.emissiveMap.colorSpace)===Gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xn,flipSided:m.side===Wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&m.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function S(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let z in m.defines)A.push(z),A.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(p(A,m),g(A,m)),A.push(m.customProgramCacheKey),A.join()}function p(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function g(m,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function R(m){let A=d[m.type],z;if(A){let I=qi[A];z=Af.clone(I.uniforms)}else z=m.uniforms;return z}function T(m,A){let z=u.get(A);return z!==void 0?++z.usedTimes:(z=new vv(s,A,m,i),c.push(z),u.set(A,z)),z}function E(m){if(--m.usedTimes===0){let A=c.indexOf(m);c[A]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:R,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:M}}function bv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function wv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function qf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,S,p,g){let R=s[e];return R===void 0?(R={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:p,group:g},s[e]=R):(R.id=d.id,R.object=d,R.geometry=f,R.material=x,R.materialVariant=a(d),R.groupOrder=S,R.renderOrder=d.renderOrder,R.z=p,R.group=g),e++,R}function l(d,f,x,S,p,g,R){R.reversedDepth===!0&&(p=-p);let T=o(d,f,x,S,p,g);x.transmission>0?n.push(T):x.transparent===!0?i.push(T):t.push(T)}function c(d,f,x,S,p,g){let R=o(d,f,x,S,p,g);x.transmission>0?n.unshift(R):x.transparent===!0?i.unshift(R):t.unshift(R)}function u(d,f){t.length>1&&t.sort(d||wv),n.length>1&&n.sort(f||qf),i.length>1&&i.sort(f||qf)}function h(){for(let d=e,f=s.length;d<f;d++){let x=s[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function Tv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Yf,s.set(n,[a])):i>=r.length?(a=new Yf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Av(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ot};break;case"SpotLight":t={position:new V,direction:new V,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Ev(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Rv=0;function Cv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Iv(s){let e=new Av,t=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,r=new xt,a=new xt;function o(c){let u=0,h=0,d=0,f=0,x=0,S=0,p=0,g=0,R=0,T=0,E=0,C=0,M=0,m=0,A=0,z=0;c.sort(Cv);for(let k=0,w=c.length;k<w;k++){let D=c[k],G=D.color,Y=D.intensity,ie=D.distance,Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Gi?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*Y,h+=G.g*Y,d+=G.b*Y;else if(D.isSunLight){let ce=e.get(D);if(ce.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[x]=se,n.sunShadowMap[x]=Z;let Ee=ee.getViewportCount();for(let be=0;be<Ee;be++)n.sunShadowMatrix[S+be]=ee.getMatrix(be),n.sunShadowCascade[S+be]=ee._cascadeData[be];S+=Ee,x++}n.sun[f]=ce,f++}else if(D.isDirectionalLight){let ce=e.get(D);if(ce.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,n.directionalShadow[p]=se,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=D.shadow.matrix,C++}n.directional[p]=ce,p++}else if(D.isSpotLight){let ce=e.get(D);ce.position.setFromMatrixPosition(D.matrixWorld),ce.color.copy(G).multiplyScalar(Y),ce.distance=ie,ce.coneCos=Math.cos(D.angle),ce.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ce.decay=D.decay,n.spot[R]=ce;let ee=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,ee.updateMatrices(D),D.castShadow&&z++),n.spotLightMatrix[R]=ee.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,n.spotShadow[R]=se,n.spotShadowMap[R]=Z,m++}R++}else if(D.isRectAreaLight){let ce=e.get(D);ce.color.copy(G).multiplyScalar(Y),ce.halfWidth.set(D.width*.5,0,0),ce.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=ce,T++}else if(D.isPointLight){let ce=e.get(D);if(ce.color.copy(D.color).multiplyScalar(D.intensity),ce.distance=D.distance,ce.decay=D.decay,D.castShadow){let ee=D.shadow,se=t.get(D);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,se.shadowCameraNear=ee.camera.near,se.shadowCameraFar=ee.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=ce,g++}else if(D.isHemisphereLight){let ce=e.get(D);ce.skyColor.copy(D.color).multiplyScalar(Y),ce.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[E]=ce,E++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==R||I.rectAreaLength!==T||I.hemiLength!==E||I.numSunShadows!==x||I.numDirectionalShadows!==C||I.numPointShadows!==M||I.numSpotShadows!==m||I.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=R,n.rectArea.length=T,n.point.length=g,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=R,I.rectAreaLength=T,I.hemiLength=E,I.numSunShadows=x,I.numDirectionalShadows=C,I.numPointShadows=M,I.numSpotShadows=m,I.numSpotMaps=A,n.version=Rv++)}function l(c,u){let h=0,d=0,f=0,x=0,S=0,p=0,g=u.matrixWorldInverse;for(let R=0,T=c.length;R<T;R++){let E=c[R];if(E.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),d++}else if(E.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Kf(s){let e=new Iv(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Kf(s),e.set(i,[o])):r>=a.length?(o=new Kf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Nv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Uv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],$f=new xt,Qa=new V,Ku=new V;function Fv(s,e,t){let n=new As,i=new ut,r=new ut,a=new At,o=new al,l=new ol,c={},u=t.maxTextureSize,h={[xi]:Wn,[Wn]:xi,[Xn]:Xn},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Vn;x.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new vn(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let g=this.type;this.render=function(M,m,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===qd&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let z=s.getRenderTarget(),I=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),w=s.state;w.setBlending(Zs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let D=g!==this.type;D&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Y=>Y.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Y=M.length;G<Y;G++){let ie=M[G],Z=ie.shadow;if(Z===void 0){tt("WebGLShadowMap:",ie,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let ce=Z.getFrameExtents();i.multiply(ce),r.copy(Z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ce.x),i.x=r.x*ce.x,Z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ce.y),i.y=r.y*ce.y,Z.mapSize.y=r.y));let ee=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=ee,Z.map===null||D===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===kr){if(ie.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new En(i.x,i.y,{format:Gi,type:Yn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),Z.map.texture.name=ie.name+".shadowMap",Z.map.depthTexture=new as(i.x,i.y,qn),Z.map.depthTexture.name=ie.name+".shadowMapDepth",Z.map.depthTexture.format=Oi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Qt,Z.map.depthTexture.magFilter=Qt}else ie.isPointLight?(Z.map=new to(i.x),Z.map.depthTexture=new Ea(i.x,Ci)):(Z.map=new En(i.x,i.y),Z.map.depthTexture=new as(i.x,i.y,Ci)),Z.map.depthTexture.name=ie.name+".shadowMap",Z.map.depthTexture.format=Oi,this.type===za?(Z.map.depthTexture.compareFunction=ee?Fu:Uu,Z.map.depthTexture.minFilter=Zt,Z.map.depthTexture.magFilter=Zt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Qt,Z.map.depthTexture.magFilter=Qt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let se=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ie.isPointLight!==!0&&Z.updateMatrices(ie,A);let Ee=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:A.layers;for(let be=0;be<se;be++){let ht=Z.getCamera(be);if(ie.isPointLight){let ae=Z.camera,Le=Z.matrix,Be=ie.distance||ae.far;Be!==ae.far&&(ae.far=Be,ae.updateProjectionMatrix()),Qa.setFromMatrixPosition(ie.matrixWorld),ae.position.copy(Qa),Ku.copy(ae.position),Ku.add(Nv[be]),ae.up.copy(Uv[be]),ae.lookAt(Ku),ae.updateMatrixWorld(),Le.makeTranslation(-Qa.x,-Qa.y,-Qa.z),$f.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),Z._frustum.setFromProjectionMatrix($f,ae.coordinateSystem,ae.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,be),s.clear();else{be===0&&(s.setRenderTarget(Z.map),s.clear());let ae=Z.getViewport(be);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),w.viewport(a)}n=Z.getFrustum(be),E(m,A,ht,ie,Ee,this.type)}Z.isPointLightShadow!==!0&&this.type===kr&&R(Z,A),Z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(z,I,k)};function R(M,m){let A=e.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new En(i.x,i.y,{format:Gi,type:Yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(m,null,A,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(m,null,A,f,S,null)}function T(M,m,A,z){let I=null,k=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)I=k;else if(I=A.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let w=I.uuid,D=m.uuid,G=c[w];G===void 0&&(G={},c[w]=G);let Y=G[D];Y===void 0&&(Y=I.clone(),G[D]=Y,m.addEventListener("dispose",C)),I=Y}if(I.visible=m.visible,I.wireframe=m.wireframe,z===kr?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:h[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let w=s.properties.get(I);w.light=A}return I}function E(M,m,A,z,I,k){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===kr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let G=e.update(M),Y=M.material;if(Array.isArray(Y)){let ie=G.groups;for(let Z=0,ce=ie.length;Z<ce;Z++){let ee=ie[Z],se=Y[ee.materialIndex];if(se&&se.visible){let Ee=T(M,se,z,k);M.onBeforeShadow(s,M,m,A,G,Ee,ee),s.renderBufferDirect(A,null,G,Ee,M,ee),M.onAfterShadow(s,M,m,A,G,Ee,ee)}}}else if(Y.visible){let ie=T(M,Y,z,k);M.onBeforeShadow(s,M,m,A,G,ie,null),s.renderBufferDirect(A,null,G,ie,M,null),M.onAfterShadow(s,M,m,A,G,ie,null)}}let D=M.children;for(let G=0,Y=D.length;G<Y;G++)E(D[G],m,A,z,I,k)}function C(M){M.target.removeEventListener("dispose",C);for(let A in c){let z=c[A],I=M.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function Ov(s,e){function t(){let N=!1,ne=new At,ge=null,_e=new At(0,0,0,0);return{setMask:function(Me){ge!==Me&&!N&&(s.colorMask(Me,Me,Me,Me),ge=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Ie,Qe,pe,pt){pt===!0&&(Me*=pe,Ie*=pe,Qe*=pe),ne.set(Me,Ie,Qe,pe),_e.equals(ne)===!1&&(s.clearColor(Me,Ie,Qe,pe),_e.copy(ne))},reset:function(){N=!1,ge=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,ne=!1,ge=null,_e=null,Me=null;return{setReversed:function(Ie){if(ne!==Ie){let Qe=e.get("EXT_clip_control");Ie?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ne=Ie;let pe=Me;Me=null,this.setClear(pe)}},getReversed:function(){return ne},setTest:function(Ie){Ie?fe(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Ie){ge!==Ie&&!N&&(s.depthMask(Ie),ge=Ie)},setFunc:function(Ie){if(ne&&(Ie=wf[Ie]),_e!==Ie){switch(Ie){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case yr:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Zo:s.depthFunc(s.GEQUAL);break;case Jo:s.depthFunc(s.GREATER);break;case jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=Ie}},setLocked:function(Ie){N=Ie},setClear:function(Ie){Me!==Ie&&(Me=Ie,ne&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){N=!1,ge=null,_e=null,Me=null,ne=!1}}}function i(){let N=!1,ne=null,ge=null,_e=null,Me=null,Ie=null,Qe=null,pe=null,pt=null;return{setTest:function(Xe){N||(Xe?fe(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(Xe){ne!==Xe&&!N&&(s.stencilMask(Xe),ne=Xe)},setFunc:function(Xe,Pe,st){(ge!==Xe||_e!==Pe||Me!==st)&&(s.stencilFunc(Xe,Pe,st),ge=Xe,_e=Pe,Me=st)},setOp:function(Xe,Pe,st){(Ie!==Xe||Qe!==Pe||pe!==st)&&(s.stencilOp(Xe,Pe,st),Ie=Xe,Qe=Pe,pe=st)},setLocked:function(Xe){N=Xe},setClear:function(Xe){pt!==Xe&&(s.clearStencil(Xe),pt=Xe)},reset:function(){N=!1,ne=null,ge=null,_e=null,Me=null,Ie=null,Qe=null,pe=null,pt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],S=null,p=!1,g=null,R=null,T=null,E=null,C=null,M=null,m=null,A=new ot(0,0,0),z=0,I=!1,k=null,w=null,D=null,G=null,Y=null,ie=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ce=0,ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Z=ce>=1):ee.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Z=ce>=2);let se=null,Ee={},be=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),ae=new At().fromArray(be),Le=new At().fromArray(ht);function Be(N,ne,ge,_e){let Me=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(N,Ie),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<ge;Qe++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(ne+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return Ie}let Ye={};Ye[s.TEXTURE_2D]=Be(s.TEXTURE_2D,s.TEXTURE_2D,1),Ye[s.TEXTURE_CUBE_MAP]=Be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[s.TEXTURE_2D_ARRAY]=Be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ye[s.TEXTURE_3D]=Be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(s.DEPTH_TEST),a.setFunc(yr),ve(!1),De(mu),fe(s.CULL_FACE),oe(Zs);function fe(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Ce(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function it(N,ne){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ne&&d[s.READ_FRAMEBUFFER]===ne?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ne),d[s.DRAW_FRAMEBUFFER]=ne,d[s.READ_FRAMEBUFFER]=ne,!0):d[N]===ne?!1:(s.bindFramebuffer(N,ne),d[N]=ne,!0)}function We(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function Mt(N,ne){let ge=x,_e=!1;if(N){ge=f.get(ne),ge===void 0&&(ge=[],f.set(ne,ge));let Me=N.textures;if(ge.length!==Me.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,Qe=Me.length;Ie<Qe;Ie++)ge[Ie]=s.COLOR_ATTACHMENT0+Ie;ge.length=Me.length,_e=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,_e=!0);_e&&s.drawBuffers(ge)}function St(N){return S!==N?(s.useProgram(N),S=N,!0):!1}let dt={[Js]:s.FUNC_ADD,[Yd]:s.FUNC_SUBTRACT,[Kd]:s.FUNC_REVERSE_SUBTRACT};dt[$d]=s.MIN,dt[Zd]=s.MAX;let O={[xl]:s.ZERO,[ka]:s.ONE,[Jd]:s.SRC_COLOR,[vu]:s.SRC_ALPHA,[sf]:s.SRC_ALPHA_SATURATE,[tf]:s.DST_COLOR,[Qd]:s.DST_ALPHA,[jd]:s.ONE_MINUS_SRC_COLOR,[Ha]:s.ONE_MINUS_SRC_ALPHA,[nf]:s.ONE_MINUS_DST_COLOR,[ef]:s.ONE_MINUS_DST_ALPHA,[rf]:s.CONSTANT_COLOR,[af]:s.ONE_MINUS_CONSTANT_COLOR,[of]:s.CONSTANT_ALPHA,[lf]:s.ONE_MINUS_CONSTANT_ALPHA};function oe(N,ne,ge,_e,Me,Ie,Qe,pe,pt,Xe){if(N===Zs){p===!0&&(Ce(s.BLEND),p=!1);return}if(p===!1&&(fe(s.BLEND),p=!0),N!==gl){if(N!==g||Xe!==I){if((R!==Js||C!==Js)&&(s.blendEquation(s.FUNC_ADD),R=Js,C=Js),Xe)switch(N){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFunc(s.ONE,s.ONE);break;case xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ct("WebGLState: Invalid blending: ",N);break}else switch(N){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",N);break}T=null,E=null,M=null,m=null,A.set(0,0,0),z=0,g=N,I=Xe}return}Me=Me||ne,Ie=Ie||ge,Qe=Qe||_e,(ne!==R||Me!==C)&&(s.blendEquationSeparate(dt[ne],dt[Me]),R=ne,C=Me),(ge!==T||_e!==E||Ie!==M||Qe!==m)&&(s.blendFuncSeparate(O[ge],O[_e],O[Ie],O[Qe]),T=ge,E=_e,M=Ie,m=Qe),(pe.equals(A)===!1||pt!==z)&&(s.blendColor(pe.r,pe.g,pe.b,pt),A.copy(pe),z=pt),g=N,I=!1}function me(N,ne){N.side===Xn?Ce(s.CULL_FACE):fe(s.CULL_FACE);let ge=N.side===Wn;ne&&(ge=!ge),ve(ge),N.blending===Hr&&N.transparent===!1?oe(Zs):oe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(N){k!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),k=N)}function De(N){N!==Wd?(fe(s.CULL_FACE),N!==w&&(N===mu?s.cullFace(s.BACK):N===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),w=N}function et(N){N!==D&&(Z&&s.lineWidth(N),D=N)}function Tt(N,ne,ge){N?(fe(s.POLYGON_OFFSET_FILL),(G!==ne||Y!==ge)&&(G=ne,Y=ge,a.getReversed()&&(ne=-ne,ge=-ge),s.polygonOffset(ne,ge))):Ce(s.POLYGON_OFFSET_FILL)}function It(N){N?fe(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function yt(N){N===void 0&&(N=s.TEXTURE0+ie-1),se!==N&&(s.activeTexture(N),se=N)}function B(N,ne,ge){ge===void 0&&(se===null?ge=s.TEXTURE0+ie-1:ge=se);let _e=Ee[ge];_e===void 0&&(_e={type:void 0,texture:void 0},Ee[ge]=_e),(_e.type!==N||_e.texture!==ne)&&(se!==ge&&(s.activeTexture(ge),se=ge),s.bindTexture(N,ne||Ye[N]),_e.type=N,_e.texture=ne)}function qt(){let N=Ee[se];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Dt(){try{s.compressedTexImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function Ot(){try{s.compressedTexImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function ye(){try{s.texSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function kt(){try{s.texSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function ke(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function at(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function y(){try{s.texStorage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function v(){try{s.texStorage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function W(){try{s.texImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function he(){try{s.texImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function $(N){return h[N]!==void 0?h[N]:s.getParameter(N)}function J(N,ne){h[N]!==ne&&(s.pixelStorei(N,ne),h[N]=ne)}function we(N){ae.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),ae.copy(N))}function te(N){Le.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Le.copy(N))}function re(N,ne){let ge=c.get(ne);ge===void 0&&(ge=new WeakMap,c.set(ne,ge));let _e=ge.get(N);_e===void 0&&(_e=s.getUniformBlockIndex(ne,N.name),s.uniformBlockBinding(ne,_e,_e),ge.set(N,_e))}function Se(N,ne,ge){let Me=c.get(ne).get(N);l[Me]!==ge&&(s.bindBufferBase(s.UNIFORM_BUFFER,Me,ge),l[Me]=ge)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,Ee={},d={},l={},f=new WeakMap,x=[],S=null,p=!1,g=null,R=null,T=null,E=null,C=null,M=null,m=null,A=new ot(0,0,0),z=0,I=!1,k=null,w=null,D=null,G=null,Y=null,ae.set(0,0,s.canvas.width,s.canvas.height),Le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ce,bindFramebuffer:it,getBoundFramebuffer:We,drawBuffers:Mt,useProgram:St,setBlending:oe,setMaterial:me,setFlipSided:ve,setCullFace:De,setLineWidth:et,setPolygonOffset:Tt,setScissorTest:It,activeTexture:yt,bindTexture:B,unbindTexture:qt,compressedTexImage2D:Dt,compressedTexImage3D:Ot,texImage2D:W,texImage3D:he,pixelStorei:J,getParameter:$,updateUBOMapping:re,uniformBlockBinding:Se,texStorage2D:y,texStorage3D:v,texSubImage2D:ye,texSubImage3D:kt,compressedTexSubImage2D:ke,compressedTexSubImage3D:at,scissor:we,viewport:te,reset:Fe}}function Bv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,S=new FinalizationRegistry(y=>x.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return p?new OffscreenCanvas(y,v):br("canvas")}function R(y,v,W){let he=1,$=at(y);if(($.width>W||$.height>W)&&(he=W/Math.max($.width,$.height)),he<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let J=Math.floor(he*$.width),we=Math.floor(he*$.height);d===void 0&&(d=g(J,we));let te=v?g(J,we):d;return te.width=J,te.height=we,te.getContext("2d").drawImage(y,0,0,J,we),tt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+J+"x"+we+")."),te}else return"data"in y&&tt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function T(y){return y.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){s.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(y,v,W,he,$,J=!1){if(y!==null){if(s[y]!==void 0)return s[y];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let we;he&&(we=e.get("EXT_texture_norm16"),we||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=v;if(v===s.RED&&(W===s.FLOAT&&(te=s.R32F),W===s.HALF_FLOAT&&(te=s.R16F),W===s.UNSIGNED_BYTE&&(te=s.R8),W===s.UNSIGNED_SHORT&&we&&(te=we.R16_EXT),W===s.SHORT&&we&&(te=we.R16_SNORM_EXT)),v===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(te=s.R8UI),W===s.UNSIGNED_SHORT&&(te=s.R16UI),W===s.UNSIGNED_INT&&(te=s.R32UI),W===s.BYTE&&(te=s.R8I),W===s.SHORT&&(te=s.R16I),W===s.INT&&(te=s.R32I)),v===s.RG&&(W===s.FLOAT&&(te=s.RG32F),W===s.HALF_FLOAT&&(te=s.RG16F),W===s.UNSIGNED_BYTE&&(te=s.RG8),W===s.UNSIGNED_SHORT&&we&&(te=we.RG16_EXT),W===s.SHORT&&we&&(te=we.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(te=s.RG8UI),W===s.UNSIGNED_SHORT&&(te=s.RG16UI),W===s.UNSIGNED_INT&&(te=s.RG32UI),W===s.BYTE&&(te=s.RG8I),W===s.SHORT&&(te=s.RG16I),W===s.INT&&(te=s.RG32I)),v===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(te=s.RGB8UI),W===s.UNSIGNED_SHORT&&(te=s.RGB16UI),W===s.UNSIGNED_INT&&(te=s.RGB32UI),W===s.BYTE&&(te=s.RGB8I),W===s.SHORT&&(te=s.RGB16I),W===s.INT&&(te=s.RGB32I)),v===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),W===s.UNSIGNED_INT&&(te=s.RGBA32UI),W===s.BYTE&&(te=s.RGBA8I),W===s.SHORT&&(te=s.RGBA16I),W===s.INT&&(te=s.RGBA32I)),v===s.RGB&&(W===s.UNSIGNED_SHORT&&we&&(te=we.RGB16_EXT),W===s.SHORT&&we&&(te=we.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),v===s.RGBA){let re=J?ga:Rt.getTransfer($);W===s.FLOAT&&(te=s.RGBA32F),W===s.HALF_FLOAT&&(te=s.RGBA16F),W===s.UNSIGNED_BYTE&&(te=re===Gt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&we&&(te=we.RGBA16_EXT),W===s.SHORT&&we&&(te=we.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function m(y,v){let W;return y?v===null||v===Ci||v===Qs?W=s.DEPTH24_STENCIL8:v===qn?W=s.DEPTH32F_STENCIL8:v===Gr&&(W=s.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===Qs?W=s.DEPTH_COMPONENT24:v===qn?W=s.DEPTH_COMPONENT32F:v===Gr&&(W=s.DEPTH_COMPONENT16),W}function A(y,v){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==Qt&&y.minFilter!==Zt?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function z(y){let v=new WeakRef(y);n.get(y).__ref=v,x.add(v),S.register(y,v,v)}function I(y){let v=n.get(y).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function k(y){D(y.target)}function w(y){G(y.target)}function D(y){y.removeEventListener("dispose",k),I(y),ie(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&h.delete(y)}function G(y){y.removeEventListener("dispose",w),I(y),ce(y)}function Y(){for(let y of x){let v=y.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}x.clear(),h.clear()}function ie(y){let v=n.get(y);if(v.__webglInit===void 0)return;let W=y.source,he=f.get(W);if(he){let $=he[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&Z(y),Object.keys(he).length===0&&f.delete(W)}n.remove(y)}function Z(y){let v=n.get(y);s.deleteTexture(v.__webglTexture);let W=y.source,he=f.get(W);delete he[v.__cacheKey],a.memory.textures--}function ce(y){let v=n.get(y);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=y.depthTexture;if(W&&W.renderTarget===y&&D(W),y.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let J=0;J<v.__webglFramebuffer[$].length;J++)s.deleteFramebuffer(v.__webglFramebuffer[$][J]);else s.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)s.deleteFramebuffer(v.__webglFramebuffer[$]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let he=y.textures;for(let $=0,J=he.length;$<J;$++){let we=n.get(he[$]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(he[$])}n.remove(y)}let ee=0;function se(){ee=0}function Ee(){return ee}function be(y){ee=y}function ht(){let y=ee;return y>=i.maxTextures&&tt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+i.maxTextures),ee+=1,y}function ae(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.mipmapsAutoUpdate),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function Le(y,v){let W=n.get(y);if(y.isVideoTexture&&kt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&W.__version!==y.version){let he=y.image;if(he===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(W,y,v);return}}else y.isExternalTexture&&(W.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+v)}function Be(y,v){let W=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&W.__version!==y.version){oe(W,y,v);return}else y.isExternalTexture&&(W.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+v)}function Ye(y,v){let W=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&W.__version!==y.version){oe(W,y,v);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+v)}function fe(y,v){let W=n.get(y);if(y.version>0&&W.__version!==y.version){me(W,y,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+v)}let Ce={[Fi]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[Mr]:s.MIRRORED_REPEAT},it={[Qt]:s.NEAREST,[Vr]:s.NEAREST_MIPMAP_NEAREST,[Wa]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[_l]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},We={[gf]:s.NEVER,[Ou]:s.ALWAYS,[xf]:s.LESS,[Uu]:s.LEQUAL,[_f]:s.EQUAL,[Fu]:s.GEQUAL,[vf]:s.GREATER,[yf]:s.NOTEQUAL};function Mt(y,v){let W=v.magFilter,he=v.minFilter;if(v.type===qn&&v.format!==Oi&&v.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((W!==Qt||he!==Qt&&he!==Vr)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Qt,he=he!==Qt&&he!==Zt&&v.mipmaps.length>0?Vr:Qt),s.texParameteri(y,s.TEXTURE_WRAP_S,Ce[v.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,Ce[v.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,Ce[v.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,it[W]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,it[he]),v.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,We[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qt||v.minFilter!==Wa&&v.minFilter!==_i||v.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(y,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function St(y,v){let W=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",k),z(v));let he=v.source,$=f.get(he);$===void 0&&($={},f.set(he,$));let J=ae(v);if(J!==y.__cacheKey){$[J]===void 0&&($[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),$[J].usedTimes++;let we=$[y.__cacheKey];we!==void 0&&($[y.__cacheKey].usedTimes--,we.usedTimes===0&&Z(v)),y.__cacheKey=J,y.__webglTexture=$[J].texture}return W}function dt(y,v,W){return Math.floor(Math.floor(y/W)/v)}function O(y,v,W,he){let J=y.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,W,he,v.data);else{J.sort((Fe,N)=>Fe.start-N.start);let we=0;for(let Fe=1;Fe<J.length;Fe++){let N=J[we],ne=J[Fe],ge=N.start+N.count,_e=dt(ne.start,v.width,4),Me=dt(N.start,v.width,4);ne.start<=ge+1&&_e===Me&&dt(ne.start+ne.count-1,v.width,4)===_e?N.count=Math.max(N.count,ne.start+ne.count-N.start):(++we,J[we]=ne)}J.length=we+1;let te=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),Se=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Fe=0,N=J.length;Fe<N;Fe++){let ne=J[Fe],ge=Math.floor(ne.start/4),_e=Math.ceil(ne.count/4),Me=ge%v.width,Ie=Math.floor(ge/v.width),Qe=_e,pe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,Me,Ie,Qe,pe,W,he,v.data)}y.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,te),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se)}}function oe(y,v,W){let he=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(he=s.TEXTURE_3D);let $=St(y,v),J=v.source;t.bindTexture(he,y.__webglTexture,s.TEXTURE0+W);let we=n.get(J);if(J.version!==we.__version||$===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let pe=Rt.getPrimaries(Rt.workingColorSpace),pt=v.colorSpace===vi?null:Rt.getPrimaries(v.colorSpace),Xe=v.colorSpace===vi||pe===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let re=R(v.image,!1,i.maxTextureSize);re=ke(v,re);let Se=r.convert(v.format,v.colorSpace),Fe=r.convert(v.type),N=M(v.internalFormat,Se,Fe,v.normalized,v.colorSpace,v.isVideoTexture);Mt(he,v);let ne,ge=v.mipmaps,_e=v.isVideoTexture!==!0,Me=we.__version===void 0||$===!0,Ie=J.dataReady,Qe=A(v,re);if(v.isDepthTexture)N=m(v.format===Vi,v.type),Me&&(_e?t.texStorage2D(s.TEXTURE_2D,1,N,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,N,re.width,re.height,0,Se,Fe,null));else if(v.isDataTexture)if(ge.length>0){_e&&Me&&t.texStorage2D(s.TEXTURE_2D,Qe,N,ge[0].width,ge[0].height);for(let pe=0,pt=ge.length;pe<pt;pe++)ne=ge[pe],_e?Ie&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,ne.width,ne.height,Se,Fe,ne.data):t.texImage2D(s.TEXTURE_2D,pe,N,ne.width,ne.height,0,Se,Fe,ne.data);v.generateMipmaps=!1}else _e?(Me&&t.texStorage2D(s.TEXTURE_2D,Qe,N,re.width,re.height),Ie&&O(v,re,Se,Fe)):t.texImage2D(s.TEXTURE_2D,0,N,re.width,re.height,0,Se,Fe,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){_e&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,N,ge[0].width,ge[0].height,re.depth);for(let pe=0,pt=ge.length;pe<pt;pe++)if(ne=ge[pe],v.format!==ti)if(Se!==null)if(_e){if(Ie)if(v.layerUpdates.size>0){let Xe=qu(ne.width,ne.height,v.format,v.type);for(let Pe of v.layerUpdates){let st=ne.data.subarray(Pe*Xe/ne.data.BYTES_PER_ELEMENT,(Pe+1)*Xe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Pe,ne.width,ne.height,1,Se,st)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,re.depth,Se,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,N,ne.width,ne.height,re.depth,0,ne.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,re.depth,Se,Fe,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,N,ne.width,ne.height,re.depth,0,Se,Fe,ne.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{_e&&Me&&t.texStorage2D(s.TEXTURE_2D,Qe,N,ge[0].width,ge[0].height);for(let pe=0,pt=ge.length;pe<pt;pe++)ne=ge[pe],v.format!==ti?Se!==null?_e?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,ne.width,ne.height,Se,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,N,ne.width,ne.height,0,ne.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ie&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,ne.width,ne.height,Se,Fe,ne.data):t.texImage2D(s.TEXTURE_2D,pe,N,ne.width,ne.height,0,Se,Fe,ne.data)}else if(v.isDataArrayTexture)if(_e){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,N,re.width,re.height,re.depth),Ie)if(v.layerUpdates.size>0){let pe=qu(re.width,re.height,v.format,v.type);for(let pt of v.layerUpdates){let Xe=re.data.subarray(pt*pe/re.data.BYTES_PER_ELEMENT,(pt+1)*pe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pt,re.width,re.height,1,Se,Fe,Xe)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Fe,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,re.width,re.height,re.depth,0,Se,Fe,re.data);else if(v.isData3DTexture)_e?(Me&&t.texStorage3D(s.TEXTURE_3D,Qe,N,re.width,re.height,re.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Fe,re.data)):t.texImage3D(s.TEXTURE_3D,0,N,re.width,re.height,re.depth,0,Se,Fe,re.data);else if(v.isFramebufferTexture){if(Me)if(_e)t.texStorage2D(s.TEXTURE_2D,Qe,N,re.width,re.height);else{let pe=re.width,pt=re.height;for(let Xe=0;Xe<Qe;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,N,pe,pt,0,Se,Fe,null),pe>>=1,pt>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let pe=s.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==pe){pe.appendChild(re),h.add(v),pe.onpaint=st=>{let bt=st.changedElements;for(let Jt of h)bt.includes(Jt.image)&&(Jt.needsUpdate=!0)},pe.requestPaint();return}let pt;try{pt=pe.getElementImageDefaultSize(re)}catch(st){if(st.name!=="InvalidStateError")throw st;pe.requestPaint();return}let Xe=Math.ceil(pt.width),Pe=Math.ceil(pt.height);if(Xe===0||Pe===0)return;(Me||y.__width!==Xe||y.__height!==Pe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Xe,Pe,0,s.RGBA,s.UNSIGNED_BYTE,null),y.__width=Xe,y.__height=Pe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,re,{width:Xe,height:Pe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ge.length>0){if(_e&&Me){let pe=at(ge[0]);t.texStorage2D(s.TEXTURE_2D,Qe,N,pe.width,pe.height)}for(let pe=0,pt=ge.length;pe<pt;pe++)ne=ge[pe],_e?Ie&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Se,Fe,ne):t.texImage2D(s.TEXTURE_2D,pe,N,Se,Fe,ne);v.generateMipmaps=!1}else if(_e){if(Me){let pe=at(re);t.texStorage2D(s.TEXTURE_2D,Qe,N,pe.width,pe.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Fe,re)}else t.texImage2D(s.TEXTURE_2D,0,N,Se,Fe,re);T(v)&&v.mipmapsAutoUpdate===!0&&E(he),we.__version=J.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function me(y,v,W){if(v.image.length!==6)return;let he=St(y,v),$=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+W);let J=n.get($);if($.version!==J.__version||he===!0){t.activeTexture(s.TEXTURE0+W);let we=Rt.getPrimaries(Rt.workingColorSpace),te=v.colorSpace===vi?null:Rt.getPrimaries(v.colorSpace),re=v.colorSpace===vi||we===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Se=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,N=[];for(let Pe=0;Pe<6;Pe++)!Se&&!Fe?N[Pe]=R(v.image[Pe],!0,i.maxCubemapSize):N[Pe]=Fe?v.image[Pe].image:v.image[Pe],N[Pe]=ke(v,N[Pe]);let ne=N[0],ge=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),Me=M(v.internalFormat,ge,_e,v.normalized,v.colorSpace),Ie=v.isVideoTexture!==!0,Qe=J.__version===void 0||he===!0,pe=$.dataReady,pt=A(v,ne);Mt(s.TEXTURE_CUBE_MAP,v);let Xe;if(v.isDepthTexture){if(Me=m(v.format===Vi,v.type),Qe)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,ne.width,ne.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,ne.width,ne.height,0,ge,_e,null)}else if(Se){Ie&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Me,ne.width,ne.height);for(let Pe=0;Pe<6;Pe++){Xe=N[Pe].mipmaps;for(let st=0;st<Xe.length;st++){let bt=Xe[st];v.format!==ti?ge!==null?Ie?pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,bt.width,bt.height,ge,bt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Me,bt.width,bt.height,0,bt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,bt.width,bt.height,ge,_e,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Me,bt.width,bt.height,0,ge,_e,bt.data)}}}else{if(Xe=v.mipmaps,Ie&&Qe){Xe.length>0&&pt++;let Pe=at(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Me,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Fe){Ie?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,N[Pe].width,N[Pe].height,ge,_e,N[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,N[Pe].width,N[Pe].height,0,ge,_e,N[Pe].data);for(let st=0;st<Xe.length;st++){let Jt=Xe[st].image[Pe].image;Ie?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,Jt.width,Jt.height,ge,_e,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Me,Jt.width,Jt.height,0,ge,_e,Jt.data)}}else{Ie?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ge,_e,N[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,ge,_e,N[Pe]);for(let st=0;st<Xe.length;st++){let bt=Xe[st];Ie?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,ge,_e,bt.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Me,ge,_e,bt.image[Pe])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),J.__version=$.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ve(y,v,W,he,$,J){let we=r.convert(W.format,W.colorSpace),te=r.convert(W.type),re=M(W.internalFormat,we,te,W.normalized,W.colorSpace),Se=n.get(v),Fe=n.get(W);if(Fe.__renderTarget=v,!Se.__hasExternalTextures){let N=Math.max(1,v.width>>J),ne=Math.max(1,v.height>>J);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,J,re,N,ne,v.depth,0,we,te,null):t.texImage2D($,J,re,N,ne,0,we,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,y),ye(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,$,Fe.__webglTexture,0,Ot(v)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,$,Fe.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(y,v,W){if(s.bindRenderbuffer(s.RENDERBUFFER,y),v.depthBuffer){let he=v.depthTexture,$=he&&he.isDepthTexture?he.type:null,J=m(v.stencilBuffer,$),we=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot(v),J,v.width,v.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot(v),J,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,J,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,y)}else{let he=v.textures;for(let $=0;$<he.length;$++){let J=he[$],we=r.convert(J.format,J.colorSpace),te=r.convert(J.type),re=M(J.internalFormat,we,te,J.normalized,J.colorSpace);ye(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot(v),re,v.width,v.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot(v),re,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,re,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function et(y,v,W){let he=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(v.depthTexture);$.__renderTarget=v;let J=he?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||J.width!==v.width||J.height!==v.height)&&(J.width=v.width,J.height=v.height,v.depthTexture.needsUpdate=!0),he?fe(v.depthTexture,0):Le(v.depthTexture,0);let we=$.__webglTexture,te=Ot(v),re=he?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Se=v.depthTexture.format===Vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Oi)ye(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,re,we,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,Se,re,we,0);else if(v.depthTexture.format===Vi)ye(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,re,we,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,Se,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(y){let v=n.get(y),W=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let he=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),he){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,he.removeEventListener("dispose",$)};he.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=he}if(y.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)et(v.__webglFramebuffer[he],y,he);else y.texture.mipmaps.length>0?et(v.__webglFramebuffer[0],y,0):et(v.__webglFramebuffer,y,0);else if(W){v.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[he]),v.__webglDepthbuffer[he]===void 0)v.__webglDepthbuffer[he]=s.createRenderbuffer(),De(v.__webglDepthbuffer[he],y,!1);else{let $=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,J)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),De(v.__webglDepthbuffer,y,!1);else{let $=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,J)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function It(y,v,W){let he=n.get(y);v!==void 0&&ve(he.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Tt(y)}function yt(y){let v=y.texture,W=n.get(y),he=n.get(v);y.addEventListener("dispose",w),z(y);let $=y.textures,J=y.isWebGLCubeRenderTarget===!0,we=$.length>1;if(we||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=v.version,a.memory.textures++),J){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(v.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let re=0;re<v.mipmaps.length;re++)W.__webglFramebuffer[te][re]=s.createFramebuffer()}else W.__webglFramebuffer[te]=s.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<v.mipmaps.length;te++)W.__webglFramebuffer[te]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(we)for(let te=0,re=$.length;te<re;te++){let Se=n.get($[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture(),a.memory.textures++)}if(y.samples>0&&ye(y)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<$.length;te++){let re=$[te];W.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let Se=r.convert(re.format,re.colorSpace),Fe=r.convert(re.type),N=M(re.internalFormat,Se,Fe,re.normalized,re.colorSpace,y.isXRRenderTarget===!0),ne=Ot(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,N,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,W.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),De(W.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,v);for(let te=0;te<6;te++)if(v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)ve(W.__webglFramebuffer[te][re],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else ve(W.__webglFramebuffer[te],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(v)?E(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(we){for(let te=0,re=$.length;te<re;te++){let Se=$[te],Fe=n.get(Se),N=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(N=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,Fe.__webglTexture),Mt(N,Se),ve(W.__webglFramebuffer,y,Se,s.COLOR_ATTACHMENT0+te,N,0),T(Se)&&E(N)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(te=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,he.__webglTexture),Mt(te,v),v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)ve(W.__webglFramebuffer[re],y,v,s.COLOR_ATTACHMENT0,te,re);else ve(W.__webglFramebuffer,y,v,s.COLOR_ATTACHMENT0,te,0);T(v)?E(te):v.mipmaps.length>0&&s.texParameteri(te,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Tt(y)}function B(y){let v=y.textures;for(let W=0,he=v.length;W<he;W++){let $=v[W];if(T($)&&$.mipmapsAutoUpdate===!0){let J=C(y),we=n.get($).__webglTexture;t.bindTexture(J,we),E(J),t.unbindTexture()}}}let qt=[];function Dt(y){if(y.samples>0){if(ye(y)===!1){let v=y.textures,W=y.width,he=y.height,$=s.COLOR_BUFFER_BIT,J=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(y),te=v.length>1;if(te)for(let Se=0;Se<v.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<v.length;Se++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let Fe=n.get(v[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,W,he,0,0,W,he,$,s.NEAREST),l===!0&&(qt.length=0,qt.push(s.COLOR_ATTACHMENT0+Se),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&qt.push(J),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<v.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let Fe=n.get(v[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let v=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Ot(y){return Math.min(i.maxSamples,y.samples)}function ye(y){let v=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function kt(y){let v=a.render.frame;u.get(y)!==v&&(u.set(y,v),y.update())}function ke(y,v){let W=y.colorSpace,he=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||W!==_n&&W!==vi&&(Rt.getTransfer(W)===Gt?(he!==ti||$!==ei)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",W)),v}function at(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=se,this.getTextureUnits=Ee,this.setTextureUnits=be,this.setTexture2D=Le,this.setTexture2DArray=Be,this.setTexture3D=Ye,this.setTextureCube=fe,this.rebindTextures=It,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ye,this.dispose=Y}function zv(s,e){function t(n,i=vi){let r,a=Rt.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===vl)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===Lu)return s.ALPHA;if(n===Du)return s.RGB;if(n===ti)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Vi)return s.DEPTH_STENCIL;if(n===Sl)return s.RED;if(n===bl)return s.RED_INTEGER;if(n===Gi)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===Ka)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===$a||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$a)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===Za||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:kv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vn(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Bi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,S=typeof XRWebGLBinding<"u",p=new nh,g={},R=t.getContextAttributes(),T=null,E=null,C=[],M=[],m=new ut,A=null,z=null,I=new hn;I.viewport=new At;let k=new hn;k.viewport=new At;let w=[I,k],D=new ml,G=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Le=C[ae];return Le===void 0&&(Le=new Er,C[ae]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ae){let Le=C[ae];return Le===void 0&&(Le=new Er,C[ae]=Le),Le.getGripSpace()},this.getHand=function(ae){let Le=C[ae];return Le===void 0&&(Le=new Er,C[ae]=Le),Le.getHandSpace()};function ie(ae){let Le=M.indexOf(ae.inputSource);if(Le===-1)return;let Be=C[Le];Be!==void 0&&(Be.update(ae.inputSource,ae.frame,c||a),Be.dispatchEvent({type:ae.type,data:ae.inputSource}))}function Z(){i.removeEventListener("select",ie),i.removeEventListener("selectstart",ie),i.removeEventListener("selectend",ie),i.removeEventListener("squeeze",ie),i.removeEventListener("squeezestart",ie),i.removeEventListener("squeezeend",ie),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",ce);for(let ae=0;ae<C.length;ae++){let Le=M[ae];Le!==null&&(M[ae]=null,C[ae].disconnect(Le))}G=null,Y=null,p.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(T),f=null,d=null,h=null,i=null,E=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(m.width,m.height,!1),z!==null){let ae=z.camera;ae.fov=z.fov,ae.zoom=z.zoom,ae.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",ie),i.addEventListener("selectstart",ie),i.addEventListener("selectend",ie),i.addEventListener("squeeze",ie),i.addEventListener("squeezestart",ie),i.addEventListener("squeezeend",ie),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",ce),R.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ye=null,fe=null;R.depth&&(fe=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=R.stencil?Vi:Oi,Ye=R.stencil?Qs:Ci);let Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new En(d.textureWidth,d.textureHeight,{format:ti,type:ei,depthTexture:new as(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Be={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new En(f.framebufferWidth,f.framebufferHeight,{format:ti,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(ae){for(let Le=0;Le<ae.removed.length;Le++){let Be=ae.removed[Le],Ye=M.indexOf(Be);Ye>=0&&(M[Ye]=null,C[Ye].disconnect(Be))}for(let Le=0;Le<ae.added.length;Le++){let Be=ae.added[Le],Ye=M.indexOf(Be);if(Ye===-1){for(let Ce=0;Ce<C.length;Ce++)if(Ce>=M.length){M.push(Be),Ye=Ce;break}else if(M[Ce]===null){M[Ce]=Be,Ye=Ce;break}if(Ye===-1)break}let fe=C[Ye];fe&&fe.connect(Be)}}function ee(ae,Le){Le===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Le.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let Le=ae.near,Be=ae.far;p.texture!==null&&(p.depthNear>0&&(Le=p.depthNear),p.depthFar>0&&(Be=p.depthFar)),D.near=k.near=I.near=Le,D.far=k.far=I.far=Be,(G!==D.near||Y!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,Y=D.far),D.layers.mask=ae.layers.mask|6,I.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;let Ye=ae.parent,fe=D.cameras;ee(D,Ye);for(let Ce=0;Ce<fe.length;Ce++)ee(fe[Ce],Ye);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&ae.isPerspectiveCamera&&(z={camera:ae,fov:ae.fov,zoom:ae.zoom}),se(ae,D,Ye)};function se(ae,Le,Be){Be===null?ae.matrix.copy(Le.matrixWorld):(ae.matrix.copy(Be.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Le.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Le.projectionMatrix),ae.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=qs*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(ae){return g[ae]};let Ee=null;function be(ae,Le){if(u=Le.getViewerPose(c||a),x=Le,u!==null){let Be=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ye=!1;Be.length!==D.cameras.length&&(D.cameras.length=0,Ye=!0);for(let We=0;We<Be.length;We++){let Mt=Be[We],St=null;if(f!==null)St=f.getViewport(Mt);else{let O=h.getViewSubImage(d,Mt);St=O.viewport,We===0&&(e.setRenderTargetTextures(E,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(E))}let dt=w[We];dt===void 0&&(dt=new hn,dt.layers.enable(We),dt.viewport=new At,w[We]=dt),dt.matrix.fromArray(Mt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Mt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(St.x,St.y,St.width,St.height),We===0&&(D.matrix.copy(dt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ye===!0&&D.cameras.push(dt)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let We=h.getDepthInformation(Be[0]);We&&We.isValid&&We.texture&&p.init(We,i.renderState)}if(fe&&fe.includes("camera-access")&&S){e.state.unbindTexture(),h=n.getBinding();for(let We=0;We<Be.length;We++){let Mt=Be[We].camera;if(Mt){let St=g[Mt];St||(St=new Ra,g[Mt]=St);let dt=h.getCameraImage(Mt);St.sourceTexture=dt}}}}for(let Be=0;Be<C.length;Be++){let Ye=M[Be],fe=C[Be];Ye!==null&&fe!==void 0&&fe.update(Ye,Le,c||a)}Ee&&Ee(ae,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),x=null}let ht=new Zf;ht.setAnimationLoop(be),this.setAnimationLoop=function(ae){Ee=ae},this.dispose=function(){}}},Vv=new xt,ap=new mt;ap.set(-1,0,0,0,1,0,0,0,1);function Gv(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Gu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,R,T,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),S(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,R,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Wn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Wn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let R=e.get(g),T=R.envMap,E=R.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ap),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,R,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*R,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,R){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function S(p,g){let R=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wv(s,e,t,n){let i={},r={};function a(R,T){let E=T.program;n.uniformBlockBinding(R,E,i[R.id])}function o(R,T){let E=i[R.id];E===void 0&&(x(R),E=l(R),i[R.id]=E,R.addEventListener("dispose",p));let C=T.program;n.updateUBOMapping(R,C);let M=e.render.frame;r[R.id]!==M&&(c(R),r[R.id]=M)}function l(R){let T=s.createBuffer(),E=R.__size,C=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,C),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(R){let T=i[R.id],E=R.uniforms,C=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let M=0,m=E.length;M<m;M++){let A=E[M];if(Array.isArray(A))for(let z=0,I=A.length;z<I;z++)u(A[z],M,z,C);else u(A,M,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(R,T,E,C){if(d(R,T,E,C)===!0){let M=R.__offset,m=R.value;if(Array.isArray(m)){let A=0;for(let z=0;z<m.length;z++){let I=m[z],k=S(I,!0);h(I,R.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,R.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,R.__data)}}function h(R,T,E){typeof R=="number"||typeof R=="boolean"?T[E]=R:R.isMatrix3?(T[E]=R.elements[0],T[E+1]=R.elements[1],T[E+2]=R.elements[2],T[E+3]=0,T[E+4]=R.elements[3],T[E+5]=R.elements[4],T[E+6]=R.elements[5],T[E+7]=0,T[E+8]=R.elements[6],T[E+9]=R.elements[7],T[E+10]=R.elements[8],T[E+11]=0):ArrayBuffer.isView(R)?T.set(R.subarray(0,T.length-E),E):R.toArray(T,E)}function d(R,T,E,C){let M=R.value,m=T+"_"+E;if(Array.isArray(M)){C[m]===void 0&&(C[m]=[]);let A=C[m],z=!1;for(let I=0;I<M.length;I++)f(M[I],A,I)===!0&&(z=!0);return z}return f(M,C,m)}function f(R,T,E){if(T[E]===void 0)return typeof R=="number"||typeof R=="boolean"?T[E]=R:ArrayBuffer.isView(R)?T[E]=R.slice():T[E]=R.clone(),!0;{let C=T[E];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return T[E]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(C.equals(R)===!1)return C.copy(R),!0}}return!1}function x(R){let T=R.uniforms,E=0,C=16;for(let m=0,A=T.length;m<A;m++){let z=Array.isArray(T[m])?T[m]:[T[m]];for(let I=0,k=z.length;I<k;I++){let w=z[I],D=Array.isArray(w.value)?w.value:[w.value],G=Array.isArray(T[m])||Array.isArray(w.value),Y=E;for(let Z=0,ce=D.length;Z<ce;Z++){let ee=D[Z],se=S(ee,G),Ee=E%C,be=Ee%se.boundary,ht=Ee+be;E+=be,ht!==0&&C-ht<se.storage&&(E+=C-ht),Z===0&&(Y=E),E+=se.storage}let ie=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new ie((E-Y)/Float32Array.BYTES_PER_ELEMENT),w.__offset=Y}}let M=E%C;return M>0&&(E+=C-M),R.__size=E,R.__cache={},this}function S(R,T){let E={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(E.boundary=4,E.storage=4):R.isVector2?(E.boundary=8,E.storage=8):R.isVector3||R.isColor?(E.boundary=16,E.storage=12):R.isVector4?(E.boundary=16,E.storage=16):R.isMatrix3?(E.boundary=16,E.storage=48):R.isMatrix4?(E.boundary=16,E.storage=64):R.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(E.boundary=16,E.storage=R.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",R),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(R){let T=R.target;T.removeEventListener("dispose",p),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(let R in i)s.deleteBuffer(i[R]);i={},r={}}return{bind:a,update:o,dispose:g}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function qv(){return Xi===null&&(Xi=new Ts(Xv,16,16,Gi,Yn),Xi.name="DFG_LUT",Xi.minFilter=Zt,Xi.magFilter=Zt,Xi.wrapS=zn,Xi.wrapT=zn,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var cc=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=f,p=new Set([Tl,wl,bl]),g=new Set([ei,Ci,Gr,Qs,yl,Ml]),R=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,m=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,w=null,D=null,G=null,Y=null;this._outputColorSpace=un;let ie=0,Z=0,ce=null,ee=-1,se=null,Ee=new At,be=new At,ht=null,ae=new ot(0),Le=0,Be=t.width,Ye=t.height,fe=1,Ce=null,it=null,We=new At(0,0,Be,Ye),Mt=new At(0,0,Be,Ye),St=!1,dt=new As,O=new nl,oe=!1,me=!1,ve=new xt,De=new V,et=new At,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function yt(){return ce===null?fe:1}let B=n;function qt(b,F){return t.getContext(b,F)}let Dt,Ot,ye,kt,ke,at,y,v,W,he,$,J,we,te,re,Se,Fe,N,ne,ge,_e,Me,Ie;try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){let F="webgl2";if(B=qt(F,b),B===null)throw qt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(b){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),ct("WebGLRenderer: "+b.message),b}function Qe(){Dt=new i_(B),Dt.init(),_e=new zv(B,Dt),Ot=new qx(B,Dt,e,_e),ye=new Ov(B,Dt),Ot.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),D=B.createFramebuffer(),G=B.createFramebuffer(),Y=B.createFramebuffer(),kt=new a_(B),ke=new bv,at=new Bv(B,Dt,ye,ke,Ot,_e,kt),y=new n_(I),v=new rg(B),Me=new Wx(B,v),W=new s_(B,v,kt,Me),he=new l_(B,W,v,Me,kt),N=new o_(B,Ot,at),re=new Yx(ke),$=new Sv(I,y,Dt,Ot,Me,re),J=new Gv(I,ke),we=new Tv,te=new Pv(Dt),Fe=new Gx(I,y,ye,he,x,l),Se=new Fv(I,he,Ot),Ie=new Wv(B,kt,Ot,ye),ne=new Xx(B,Dt,kt),ge=new r_(B,Dt,kt),kt.programs=$.programs,I.capabilities=Ot,I.extensions=Dt,I.properties=ke,I.renderLists=we,I.shadowMap=Se,I.state=ye,I.info=kt}S!==ei&&(z=new u_(S,t.width,t.height,o,i,r));let pe=new ih(I,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=Dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(b){b===void 0||b===fe||(fe=b,this.setSize(Be,Ye,!1))},this.getSize=function(b){return b.set(Be,Ye)},this.setSize=function(b,F,Q=!0){if(pe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=b,Ye=F,t.width=Math.floor(b*fe),t.height=Math.floor(F*fe),Q===!0&&(t.style.width=b+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Be*fe,Ye*fe).floor()},this.setDrawingBufferSize=function(b,F,Q){Be=b,Ye=F,fe=Q,t.width=Math.floor(b*Q),t.height=Math.floor(F*Q),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(S===ei){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ee)},this.getViewport=function(b){return b.copy(We)},this.setViewport=function(b,F,Q,K){b.isVector4?We.set(b.x,b.y,b.z,b.w):We.set(b,F,Q,K),ye.viewport(Ee.copy(We).multiplyScalar(yt()).round())},this.getScissor=function(b){return b.copy(Mt)},this.setScissor=function(b,F,Q,K){b.isVector4?Mt.set(b.x,b.y,b.z,b.w):Mt.set(b,F,Q,K),ye.scissor(be.copy(Mt).multiplyScalar(yt()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(b){ye.setScissorTest(St=b)},this.setOpaqueSort=function(b){Ce=b},this.setTransparentSort=function(b){it=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Q=!0){let K=0;if(b){let X=!1;if(ce!==null){let Te=ce.texture.format;X=p.has(Te)}if(X){let Te=ce.texture.type,Ge=g.has(Te),Re=Fe.getClearColor(),Ue=Fe.getClearAlpha(),je=Re.r,rt=Re.g,gt=Re.b;Ge?(R[0]=je,R[1]=rt,R[2]=gt,R[3]=Ue,B.clearBufferuiv(B.COLOR,0,R)):(T[0]=je,T[1]=rt,T[2]=gt,T[3]=Ue,B.clearBufferiv(B.COLOR,0,T))}else K|=B.COLOR_BUFFER_BIT}F&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),w=b},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),z!==null&&z.dispose(),Fe.dispose(),we.dispose(),te.dispose(),at.dispose(),ke.dispose(),y.dispose(),he.dispose(),W.dispose(),Me.dispose(),Ie.dispose(),$.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Un),pe.removeEventListener("sessionend",Ht),ci.stop()};function pt(b){b.preventDefault(),xa("WebGLRenderer: Context Lost."),k=!0}function Xe(){xa("WebGLRenderer: Context Restored."),k=!1;let b=kt.autoReset,F=Se.enabled,Q=Se.autoUpdate,K=Se.needsUpdate,X=Se.type;Qe(),kt.autoReset=b,Se.enabled=F,Se.autoUpdate=Q,Se.needsUpdate=K,Se.type=X}function Pe(b){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let F=b.target;F.removeEventListener("dispose",st),bt(F)}function bt(b){Jt(b),ke.remove(b)}function Jt(b){let F=ke.get(b).programs;F!==void 0&&(F.forEach(function(Q){$.releaseProgram(Q)}),(b.isShaderMaterial||b.isNodeMaterial)&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Q,K,X,Te){F===null&&(F=Tt);let Ge=X.isMesh&&X.matrixWorld.determinantAffine()<0,Re=Si(b,F,Q,K,X);ye.setMaterial(K,Ge);let Ue=Q.index,je=1;if(K.wireframe===!0){if(Ue=W.getWireframeAttribute(Q),Ue===void 0)return;je=2}let rt=Q.drawRange,gt=Q.attributes.position,U=rt.start*je,j=(rt.start+rt.count)*je;Te!==null&&(U=Math.max(U,Te.start*je),j=Math.min(j,(Te.start+Te.count)*je)),Ue!==null?(U=Math.max(U,0),j=Math.min(j,Ue.count)):gt!=null&&(U=Math.max(U,0),j=Math.min(j,gt.count));let de=j-U;if(de<0||de===1/0)return;Me.setup(X,K,Re,Q,Ue);let Oe,Ze=ne;if(Ue!==null&&(Oe=v.get(Ue),Ze=ge,Ze.setIndex(Oe)),X.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*yt()),Ze.setMode(B.LINES)):Ze.setMode(B.TRIANGLES);else if(X.isLine){let Ft=K.linewidth;Ft===void 0&&(Ft=1),ye.setLineWidth(Ft*yt()),X.isLineSegments?Ze.setMode(B.LINES):X.isLineLoop?Ze.setMode(B.LINE_LOOP):Ze.setMode(B.LINE_STRIP)}else X.isPoints?Ze.setMode(B.POINTS):X.isSprite&&Ze.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ft=X._multiDrawStarts,Ve=X._multiDrawCounts,Bt=X._multiDrawCount,Nt=Ue?v.get(Ue).bytesPerElement:1,gn=ke.get(K).currentProgram.getUniforms();for(let fn=0;fn<Bt;fn++)gn.setValue(B,"_gl_DrawID",fn),Ze.render(Ft[fn]/Nt,Ve[fn])}else if(X.isInstancedMesh)Ze.renderInstances(U,de,X.count);else if(Q.isInstancedBufferGeometry){let Ft=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ve=Math.min(Q.instanceCount,Ft);Ze.renderInstances(U,de,Ve)}else Ze.render(U,de)};function li(b,F,Q,K){w!==null&&b.isNodeMaterial&&w.setObject(K,b),oe===!0&&re.setState(b,Q,!1),b.transparent===!0&&b.side===Xn&&b.forceSinglePass===!1?(b.side=Wn,b.needsUpdate=!0,bn(b,F,K),b.side=xi,b.needsUpdate=!0,bn(b,F,K),b.side=Xn):bn(b,F,K)}this.compile=function(b,F,Q=null){Q===null&&(Q=b),w!==null&&w.renderStart(b,F,Q),M=te.get(Q),M.init(F),A.push(M),Q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),b!==Q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),w!==null&&w.updateLights(M.state.lightsArray),me=this.localClippingEnabled,oe=re.init(this.clippingPlanes,me),oe===!0&&re.setGlobalState(this.clippingPlanes,F),w!==null&&Se.render(M.state.shadowsArray,Q,F);let K=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Te=X.material;if(Te)if(Array.isArray(Te))for(let Ge=0;Ge<Te.length;Ge++){let Re=Te[Ge];li(Re,Q,F,X),K.add(Re)}else li(Te,Q,F,X),K.add(Te)}),M=A.pop(),w!==null&&w.renderEnd(),K},this.compileAsync=function(b,F,Q=null){let K=this.compile(b,F,Q);return new Promise(X=>{function Te(){if(K.forEach(function(Ge){let Ue=ke.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(Ge)}),K.size===0){X(b);return}setTimeout(Te,10)}Dt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Pi=null;function ms(b){Pi&&Pi(b)}function Un(){ci.stop()}function Ht(){ci.start()}let ci=new Zf;ci.setAnimationLoop(ms),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(b){Pi=b,pe.setAnimationLoop(b),b===null?ci.stop():ci.start()},pe.addEventListener("sessionstart",Un),pe.addEventListener("sessionend",Ht),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;w!==null&&w.renderStart(b,F);let Q=pe.enabled===!0&&pe.isPresenting===!0,K=z!==null&&(ce===null||Q)&&z.begin(I,ce);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(F),F=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,F,ce),M=te.get(b,A.length),M.init(F),M.state.textureUnits=at.getTextureUnits(),A.push(M),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?O.setFromArrayCamera(F):dt.setFromProjectionMatrix(ve,mi,F.reversedDepth),me=this.localClippingEnabled,oe=re.init(this.clippingPlanes,me),C=we.get(b,m.length),C.init(),m.push(C),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ge=I.xr.getDepthSensingMesh();Ge!==null&&ui(Ge,F,-1/0,I.sortObjects)}ui(b,F,0,I.sortObjects),C.finish(),w!==null&&w.updateLights(M.state.lightsArray),I.sortObjects===!0&&C.sort(Ce,it),It=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,It&&Fe.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),oe===!0&&re.beginShadows();let X=M.state.shadowsArray;if(Se.render(X,b,F),oe===!0&&re.endShadows(),(K&&z.hasRenderPass())===!1){let Ge=C.opaque,Re=C.transmissive;if(M.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Re.length>0)for(let je=0,rt=Ue.length;je<rt;je++){let gt=Ue[je];Kn(Ge,Re,b,gt)}It&&Fe.render(b);for(let je=0,rt=Ue.length;je<rt;je++){let gt=Ue[je];Fn(C,b,gt,gt.viewport)}}else Re.length>0&&Kn(Ge,Re,b,F),It&&Fe.render(b),Fn(C,b,F)}ce!==null&&Z===0&&(at.updateMultisampleRenderTarget(ce),at.updateRenderTargetMipmap(ce)),K&&z.end(I),b.isScene===!0&&b.onAfterRender(I,b,F),Me.resetDefaultState(),ee=-1,se=null,A.pop(),A.length>0?(M=A[A.length-1],at.setTextureUnits(M.state.textureUnits),oe===!0&&re.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,w!==null&&w.renderEnd()};function ui(b,F,Q,K){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let Ge=F.isArrayCamera?O:dt;if(!b.frustumCulled||b.intersectsFrustum(Ge)){K&&et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);let Re=he.update(b),Ue=b.material;Ue.visible&&C.push(b,Re,Ue,Q,et.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Ge=F.isArrayCamera?O:dt;if(!b.frustumCulled||b.intersectsFrustum(Ge)){let Re=he.update(b),Ue=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),et.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),et.copy(Re.boundingSphere.center)),et.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(Ue)){let je=Re.groups;for(let rt=0,gt=je.length;rt<gt;rt++){let U=je[rt],j=Ue[U.materialIndex];j&&j.visible&&C.push(b,Re,j,Q,et.z,U,F)}}else Ue.visible&&C.push(b,Re,Ue,Q,et.z,null,F)}}}let Te=b.children;for(let Ge=0,Re=Te.length;Ge<Re;Ge++)ui(Te[Ge],F,Q,K)}function Fn(b,F,Q,K){let{opaque:X,transmissive:Te,transparent:Ge}=b;M.setupLightsView(Q),oe===!0&&re.setGlobalState(I.clippingPlanes,Q),K&&ye.viewport(Ee.copy(K)),X.length>0&&Mi(X,F,Q),Te.length>0&&Mi(Te,F,Q),Ge.length>0&&Mi(Ge,F,Q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Kn(b,F,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let U=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new En(1,1,{generateMipmaps:!0,type:U?Yn:ei,minFilter:_i,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Te=M.state.transmissionRenderTarget[K.id],Ge=K.viewport||Ee;Te.setSize(Ge.z*I.transmissionResolutionScale,Ge.w*I.transmissionResolutionScale);let Re=I.getRenderTarget(),Ue=I.getActiveCubeFace(),je=I.getActiveMipmapLevel();I.setRenderTarget(Te),I.getClearColor(ae),Le=I.getClearAlpha(),Le<1&&I.setClearColor(16777215,.5),I.clear(),It&&Fe.render(Q);let rt=I.toneMapping;I.toneMapping=Hi;let gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),oe===!0&&re.setGlobalState(I.clippingPlanes,K),Mi(b,Q,K),at.updateMultisampleRenderTarget(Te),at.updateRenderTargetMipmap(Te),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let U=!1;for(let j=0,de=F.length;j<de;j++){let Oe=F[j],{object:Ze,geometry:Ft,material:Ve,group:Bt}=Oe;if(Ve.side===Xn&&Ze.layers.test(K.layers)){let Nt=Ve.side;Ve.side=Wn,Ve.needsUpdate=!0,gs(Ze,Q,K,Ft,Ve,Bt),Ve.side=Nt,Ve.needsUpdate=!0,U=!0}}U===!0&&(at.updateMultisampleRenderTarget(Te),at.updateRenderTargetMipmap(Te))}I.setRenderTarget(Re,Ue,je),I.setClearColor(ae,Le),gt!==void 0&&(K.viewport=gt),I.toneMapping=rt}function Mi(b,F,Q){let K=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Te=b.length;X<Te;X++){let Ge=b[X],{object:Re,geometry:Ue,group:je}=Ge,rt=Ge.material;rt.allowOverride===!0&&K!==null&&(rt=K),Re.layers.test(Q.layers)&&gs(Re,F,Q,Ue,rt,je)}}function gs(b,F,Q,K,X,Te){w!==null&&X.isNodeMaterial&&w.setObject(b,X),b.onBeforeRender(I,F,Q,K,X,Te),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(I,F,Q,K,b,Te),X.transparent===!0&&X.side===Xn&&X.forceSinglePass===!1?(X.side=Wn,X.needsUpdate=!0,I.renderBufferDirect(Q,F,K,X,b,Te),X.side=xi,X.needsUpdate=!0,I.renderBufferDirect(Q,F,K,X,b,Te),X.side=Xn):I.renderBufferDirect(Q,F,K,X,b,Te),b.onAfterRender(I,F,Q,K,X,Te)}function Ls(b){let F=0;for(let Q of b)Q.texture!==null&&F++;return F}function bn(b,F,Q){F.isScene!==!0&&(F=Tt);let K=ke.get(b),X=M.state.lights,Te=M.state.shadowsArray,Ge=X.state.version,Re=$.getParameters(b,X.state,Te,F,Q,M.state.lightProbeGridArray),Ue=$.getProgramCacheKey(Re),je=K.programs;K.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,K.fog=F.fog;let rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;K.envMap=y.get(b.envMap||K.environment,rt),K.envMapRotation=K.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,je===void 0&&(b.addEventListener("dispose",st),je=new Map,K.programs=je,K.programVariants=new Map);let gt=je.get(Ue);if(gt!==void 0){if(K.currentProgram===gt&&K.lightsStateVersion===Ge)return _s(b,Re),gt}else Re.uniforms=$.getUniforms(b),w!==null&&b.isNodeMaterial&&w.build(b,Q,Re),b.onBeforeCompile(Re,I),gt=$.acquireProgram(Re,Ue),je.set(Ue,gt),K.uniforms=Re.uniforms;let U=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(U.clippingPlanes=re.uniform),_s(b,Re),K.needsLights=Ds(b),K.lightsStateVersion=Ge,K.needsLights&&(U.ambientLightColor.value=X.state.ambient,U.sunLights.value=X.state.sun,U.sunLightShadows.value=X.state.sunShadow,U.directionalLights.value=X.state.directional,U.directionalLightShadows.value=X.state.directionalShadow,U.spotLights.value=X.state.spot,U.spotLightShadows.value=X.state.spotShadow,U.rectAreaLights.value=X.state.rectArea,U.ltc_1.value=X.state.rectAreaLTC1,U.ltc_2.value=X.state.rectAreaLTC2,U.pointLights.value=X.state.point,U.pointLightShadows.value=X.state.pointShadow,U.hemisphereLights.value=X.state.hemi,U.sunShadowMatrix.value=X.state.sunShadowMatrix,U.sunShadowCascade.value=X.state.sunShadowCascade,U.directionalShadowMatrix.value=X.state.directionalShadowMatrix,U.spotLightMatrix.value=X.state.spotLightMatrix,U.spotLightMap.value=X.state.spotLightMap,U.pointShadowMatrix.value=X.state.pointShadowMatrix),K.numLightProbeGrids=Ls(M.state.lightProbeGridArray),K.currentProgram=gt,K.uniformsList=null,gt}function ni(b,F,Q,K,X){let Te=ke.get(b),Ge=Te.currentProgram.id+","+K+","+X,Re=Te.programVariants.get(Ge);return Re===void 0?(Re=bn(b,F,Q),Te.programVariants.set(Ge,Re)):(Te.currentProgram=Re,Te.uniformsList=null,Te.outputColorSpace=K,Te.toneMapping=X),Re}function xs(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Xr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function _s(b,F){let Q=ke.get(b);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Si(b,F,Q,K,X){F.isScene!==!0&&(F=Tt),at.resetTextureUnits();let Te=F.fog,Ge=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?F.environment:null,Re=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Rt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,je=y.get(K.envMap||Ge,Ue),rt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,gt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),U=!!Q.morphAttributes.position,j=!!Q.morphAttributes.normal,de=!!Q.morphAttributes.color,Oe=Hi;K.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Oe=I.toneMapping);let Ze=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ft=Ze!==void 0?Ze.length:0,Ve=ke.get(K),Bt=M.state.lights;if(oe===!0&&(me===!0||b!==se)){let Wt=b===se&&K.id===ee;re.setState(K,b,Wt)}let Nt=!1,gn=!1;K.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Bt.state.version||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==je||K.fog===!0&&Ve.fog!==Te||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==re.numPlanes||Ve.numIntersection!==re.numIntersection)||Ve.vertexAlphas!==rt||Ve.vertexTangents!==gt||Ve.morphTargets!==U||Ve.morphNormals!==j||Ve.morphColors!==de||Ve.morphTargetsCount!==Ft||Ve.numLightProbeGrids!==Ls(M.state.lightProbeGridArray)?Nt=!0:(Ve.outputColorSpace!==Re||Ve.toneMapping!==Oe)&&(gn=!0):(Nt=!0,Ve.__version=K.version);let fn=Ve.currentProgram;(Nt===!0||gn===!0)&&(fn=gn===!0?ni(K,F,X,Re,Oe):bn(K,F,X),w&&K.isNodeMaterial&&w.onUpdateProgram(K,fn,Ve));let Ns=!1,hi=!1,pn=!1,lt=fn.getUniforms(),nn=Ve.uniforms;if(ye.useProgram(fn.program)&&(Ns=!0,hi=!0,pn=!0),K.id!==ee&&(ee=K.id,hi=!0),Ns||se!==b){ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),lt.setValue(B,"projectionMatrix",b.projectionMatrix),lt.setValue(B,"viewMatrix",b.matrixWorldInverse);let on=lt.map.cameraPosition;on!==void 0&&on.setValue(B,De.setFromMatrixPosition(b.matrixWorld)),Ot.logarithmicDepthBuffer&&lt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&lt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),se!==b&&(se=b,hi=!0,pn=!0)}if(Ve.needsLights&&(Bt.state.sunShadowMap.length>0&&lt.setValue(B,"sunShadowMap",Bt.state.sunShadowMap,at),Bt.state.directionalShadowMap.length>0&&lt.setValue(B,"directionalShadowMap",Bt.state.directionalShadowMap,at),Bt.state.spotShadowMap.length>0&&lt.setValue(B,"spotShadowMap",Bt.state.spotShadowMap,at),Bt.state.pointShadowMap.length>0&&lt.setValue(B,"pointShadowMap",Bt.state.pointShadowMap,at)),X.isSkinnedMesh){lt.setOptional(B,X,"bindMatrix"),lt.setOptional(B,X,"bindMatrixInverse");let Wt=X.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),lt.setValue(B,"boneTexture",Wt.boneTexture,at))}X.isBatchedMesh&&(lt.setOptional(B,X,"batchingTexture"),lt.setValue(B,"batchingTexture",X._matricesTexture,at),lt.setOptional(B,X,"batchingIdTexture"),lt.setValue(B,"batchingIdTexture",X._indirectTexture,at),lt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(B,"batchingColorTexture",X._colorsTexture,at));let xn=Q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&N.update(X,Q,fn),(hi||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,lt.setValue(B,"receiveShadow",X.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=qv()),hi){if(lt.setValue(B,"toneMappingExposure",I.toneMappingExposure),Ve.needsLights&&ir(nn,pn),Te&&K.fog===!0&&J.refreshFogUniforms(nn,Te),J.refreshMaterialUniforms(nn,K,fe,Ye,M.state.transmissionRenderTarget[b.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Wt=E,on=0;for(let di of M.state.lightProbeGridArray)di.texture!==null&&(Wt.textures[on]=di.texture,Wt.min[on]=di.boundingBox.min,Wt.max[on]=di.boundingBox.max,Wt.resolution[on]=di.resolution,Wt.intensity[on]=di.intensity,on++);for(let di in Wt)Wt[di].length=on;nn.probesSH.value=Wt.textures,nn.probesMin.value=Wt.min,nn.probesMax.value=Wt.max,nn.probesResolution.value=Wt.resolution,nn.probesIntensity.value=Wt.intensity}Xr.upload(B,xs(Ve),nn,at)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Xr.upload(B,xs(Ve),nn,at),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&lt.setValue(B,"center",X.center),lt.setValue(B,"modelViewMatrix",X.modelViewMatrix),lt.setValue(B,"normalMatrix",X.normalMatrix),lt.setValue(B,"modelMatrix",X.matrixWorld),K.uniformsGroups!==void 0){let Wt=K.uniformsGroups;for(let on=0,di=Wt.length;on<di;on++){let Us=Wt[on];Ie.update(Us,fn),Ie.bind(Us,fn)}}return fn}function ir(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Ds(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(b,F,Q){let K=ke.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=F,ke.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Q=ke.get(b);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Q=0){ce=b,ie=F,Z=Q;let K=null,X=!1,Te=!1;if(b){let Re=ke.get(b);if(Re.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,Re.__webglFramebuffer),Ee.copy(b.viewport),be.copy(b.scissor),ht=b.scissorTest,ye.viewport(Ee),ye.scissor(be),ye.setScissorTest(ht),ee=-1;return}else if(Re.__webglFramebuffer===void 0)at.setupRenderTarget(b);else if(Re.__hasExternalTextures)at.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let rt=b.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&ke.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(b)}}let Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Te=!0);let je=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(je[F])?K=je[F][Q]:K=je[F],X=!0):b.samples>0&&at.useMultisampledRTT(b)===!1?K=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(je)?K=je[Q]:K=je,Ee.copy(b.viewport),be.copy(b.scissor),ht=b.scissorTest}else Ee.copy(We).multiplyScalar(fe).round(),be.copy(Mt).multiplyScalar(fe).round(),ht=St;if(Q!==0&&(K=D),ye.bindFramebuffer(B.FRAMEBUFFER,K)&&ye.drawBuffers(b,K),ye.viewport(Ee),ye.scissor(be),ye.setScissorTest(ht),X){let Re=ke.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Re.__webglTexture,Q)}else if(Te){let Re=F;for(let Ue=0;Ue<b.textures.length;Ue++){let je=ke.get(b.textures[Ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ue,je.__webglTexture,Q,Re)}}else if(b!==null&&Q!==0){let Re=ke.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Re.__webglTexture,Q)}ee=-1};function Ki(b){let F=ke.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=Ot.textureFormatReadable(b.format),F.__typeReadable=Ot.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,Q,K,X,Te,Ge,Re=0){if(!(b&&b.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let je=ye.getBoundFramebuffer(B.READ_FRAMEBUFFER);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Ue);try{let rt=b.textures[Re],gt=rt.format,U=rt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Re);let j=Ki(rt);if(j.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(j.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-K&&Q>=0&&Q<=b.height-X&&B.readPixels(F,Q,K,X,_e.convert(gt),_e.convert(U),Te)}finally{ye.bindFramebuffer(B.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(b,F,Q,K,X,Te,Ge,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(F>=0&&F<=b.width-K&&Q>=0&&Q<=b.height-X){let je=ye.getBoundFramebuffer(B.READ_FRAMEBUFFER);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Ue);let rt=b.textures[Re],gt=rt.format,U=rt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Re);let j=Ki(rt);if(j.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(j.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(F,Q,K,X,_e.convert(gt),_e.convert(U),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(B.READ_FRAMEBUFFER,je);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bf(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(de),B.deleteSync(Oe),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Q=0){let K=Math.pow(2,-Q),X=Math.floor(b.image.width*K),Te=Math.floor(b.image.height*K),Ge=F!==null?F.x:0,Re=F!==null?F.y:0;at.setTexture2D(b,0),ye.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ge,Re,X,Te),ye.unbindTexture()},this.copyTextureToTexture=function(b,F,Q=null,K=null,X=0,Te=0){let Ge,Re,Ue,je,rt,gt,U,j,de,Oe=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(Q!==null)Ge=Q.max.x-Q.min.x,Re=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,rt=Q.min.y,gt=Q.isBox3?Q.min.z:0;else{let lt=Math.pow(2,-X);Ge=Math.floor(b.width*lt),Re=Math.floor(b.height*lt),b.isDataArrayTexture?Ue=Oe.depth:b.isData3DTexture?Ue=Math.floor(Oe.depth*lt):Ue=1,je=0,rt=0,gt=0}K!==null?(U=K.x,j=K.y,de=K.z):(U=0,j=0,de=0);let Ze=_e.convert(F.format),Ft=_e.convert(F.type),Ve;F.isData3DTexture?(at.setTexture3D(F,0),Ve=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(at.setTexture2DArray(F,0),Ve=B.TEXTURE_2D_ARRAY):(at.setTexture2D(F,0),Ve=B.TEXTURE_2D),ye.activeTexture(B.TEXTURE0),ye.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ye.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ye.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Bt=ye.getParameter(B.UNPACK_ROW_LENGTH),Nt=ye.getParameter(B.UNPACK_IMAGE_HEIGHT),gn=ye.getParameter(B.UNPACK_SKIP_PIXELS),fn=ye.getParameter(B.UNPACK_SKIP_ROWS),Ns=ye.getParameter(B.UNPACK_SKIP_IMAGES);ye.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,je),ye.pixelStorei(B.UNPACK_SKIP_ROWS,rt),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);let hi=b.isDataArrayTexture||b.isData3DTexture,pn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let lt=ke.get(b),nn=ke.get(F),xn=ke.get(lt.__renderTarget),Wt=ke.get(nn.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,xn.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let on=0;on<Ue;on++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,X,gt+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,Te,de+on)),B.blitFramebuffer(je,rt,je+Ge,rt+Re,U,j,U+Ge,j+Re,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||ke.has(b)){let lt=ke.get(b),nn=ke.get(F);ye.bindFramebuffer(B.READ_FRAMEBUFFER,G),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let xn=0;xn<Ue;xn++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.__webglTexture,X,gt+xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,X),pn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,Te,de+xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,Te),X!==0?B.blitFramebuffer(je,rt,je+Ge,rt+Re,U,j,U+Ge,j+Re,B.COLOR_BUFFER_BIT,B.NEAREST):pn?B.copyTexSubImage3D(Ve,Te,U,j,de+xn,je,rt,Ge,Re):B.copyTexSubImage2D(Ve,Te,U,j,je,rt,Ge,Re);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else pn?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Ve,Te,U,j,de,Ge,Re,Ue,Ze,Ft,Oe.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ve,Te,U,j,de,Oe.width,Oe.height,Ue,Ze,Oe.data):B.texSubImage3D(Ve,Te,U,j,de,Ge,Re,Ue,Ze,Ft,Oe):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,U,j,Ge,Re,Ze,Ft,Oe.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,U,j,Oe.width,Oe.height,Ze,Oe.data):B.texSubImage2D(B.TEXTURE_2D,Te,U,j,Ge,Re,Ze,Ft,Oe);ye.pixelStorei(B.UNPACK_ROW_LENGTH,Bt),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,gn),ye.pixelStorei(B.UNPACK_SKIP_ROWS,fn),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,Ns),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ve),ye.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&at.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?at.setTextureCube(b,0):b.isData3DTexture?at.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?at.setTexture2DArray(b,0):at.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){ie=0,Z=0,ce=null,ye.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Yv=new Float64Array(1),zb=new Int32Array(Yv.buffer);function rh(s,e){if(e===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Wr||e===Ja){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Wr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function op(s){let e=new Map,t=new Map,n=s.clone();return lp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)lp(s.children[n],e.children[n],t)}var dc=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new fc(t,Ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fc(t,Ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ah(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);a=fs.resolveURL(c,this.path)}else a=fs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fp){try{a[Ct.KHR_BINARY_GLTF]=new Eh(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ct.KHR_MATERIALS_UNLIT:a[h]=new uh;break;case Ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new Rh(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:a[h]=new Ch;break;case Ct.KHR_MESH_QUANTIZATION:a[h]=new Ih;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Kv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function an(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ch=class{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ot(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],_n);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fa(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ua(u),c.distance=h;break;case"spot":c=new Na(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},uh=class{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Jn}extendParams(e,t,n){let i=[];e.color=new ot(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_n),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(i)}},hh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ut(r,r)}return Promise.all(i)}},fh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},ph=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,un)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},xh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(r[0],r[1],r[2],_n),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(r[0],r[1],r[2],_n),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,un)),Promise.all(i)}},Mh=class{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return an(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},wh=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Th=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},fc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Ah=class{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let x of h){let S=new xt,p=new V,g=new kn,R=new V(1,1,1),T=new Sa(x.geometry,x.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&R.fromBufferAttribute(l.SCALE,C),T.setMatrixAt(C,S.compose(p,g,R));let E=null;for(let C in l)if(C==="_COLOR_0"){let M=l[C];T.instanceColor=new rs(M.array,M.itemSize,M.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(E===null){let m=T.geometry;E=new Vn,E.name=m.name;for(let A in m.attributes)E.setAttribute(A,m.attributes[A]);for(let A in m.morphAttributes)E.morphAttributes[A]=m.morphAttributes[A];m.index!==null&&E.setIndex(m.index),E.morphTargetsRelative=m.morphTargetsRelative;for(let A of m.groups)E.addGroup(A.start,A.count,A.materialIndex);m.boundingBox!==null&&(E.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(E.boundingSphere=m.boundingSphere.clone()),E.drawRange.start=m.drawRange.start,E.drawRange.count=m.drawRange.count,E.userData=Object.assign({},m.userData),T.geometry=E}let M=l[C];E.setAttribute(C,new rs(M.array,M.itemSize,M.normalized))}dn.prototype.copy.call(T,x),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},fp="glTF",no=12,cp={JSON:1313821514,BIN:5130562},Eh=class{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,no),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-no,r=new DataView(e,no),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===cp.JSON){let c=new Uint8Array(e,no+a,o);this.content=n.decode(c)}else if(l===cp.BIN){let c=no+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Lh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Lh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=$r[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let x in f.attributes){let S=f.attributes[x],p=l[x];p!==void 0&&(S.normalized=p)}h(f)},o,c,_n,d)})})}},Ch=class{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ih=class{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}},pc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,x=e*c,S=x-c,p=-2*f+3*d,g=f-d,R=1-p,T=g-d+h;for(let E=0;E!==o;E++){let C=a[S+E+o],M=a[S+E+l]*u,m=a[x+E+o],A=a[x+E]*u;r[E]=R*C+T*M+p*m+g*A}return r}},$v=new kn,Ph=class extends pc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $v.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},up={9728:Qt,9729:Zt,9984:Vr,9985:_l,9986:Wa,9987:_i},hp={33071:zn,33648:Mr,10497:Fi},ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zv={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ws},oh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),s.DefaultMaterial}function tr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Qv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ey(s){let e,t=s.extensions&&s.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=s.indices+":"+lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lh(s.targets[n]);return e}function lh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ty(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ny=new xt,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Kv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new La(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Oa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return tr(r,o,i),Yi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(fs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ah[i.type],o=$r[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Cn(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ah[i.type],c=$r[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,S,p;if(f&&f!==h){let g=Math.floor(d/f),R="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,T=t.cache.get(R);T||(S=new c(o,g*f,i.count*f/u),T=new Ir(S,f/u),t.cache.add(R,T)),p=new Pr(T,l,d%f/u,x)}else o===null?S=new c(i.count*l):S=new c(o,d,i.count*l),p=new Cn(S,l,x);if(i.sparse!==void 0){let g=ah.SCALAR,R=$r[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,C=new R(a[1],T,i.sparse.count*g),M=new c(a[2],E,i.sparse.count*l);o!==null&&(p=new Cn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,A=C.length;m<A;m++){let z=C[m];if(p.setX(z,M[m*l]),l>=2&&p.setY(z,M[m*l+1]),l>=3&&p.setZ(z,M[m*l+2]),l>=4&&p.setW(z,M[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=x}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=up[d.magFilter]||Zt,u.minFilter=up[d.minFilter]||_i,u.wrapS=hp[d.wrapS]||Fi,u.wrapT=hp[d.wrapT]||Fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==Zt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,x){t.parse(d,f,x)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,x){let S=f;t.isImageBitmapLoader===!0&&(S=function(p){let g=new ln(p);g.needsUpdate=!0,f(g)}),t.load(fs.resolveURL(d,r.path),S,void 0,x)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Yi(d,a),d.userData.mimeType=a.mimeType||ty(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Nr,Zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Dr,Zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return os}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ct.KHR_MATERIALS_UNLIT]){let h=i[Ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ot(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],_n),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,un)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xn);let u=r.alphaMode||oh.OPAQUE;if(u===oh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===oh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Jn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ut(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Jn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Jn){let h=r.emissiveFactor;o.emissive=new ot().setRGB(h[0],h[1],h[2],_n)}return r.emissiveTexture!==void 0&&a!==Jn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,un)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&tr(i,h,r),h})}createUniqueName(e){let t=$t.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return dp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=ey(c),h=i[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=dp(new Vn,c,t),c.mode===yi.TRIANGLE_STRIP?d=d.then(f=>rh(f,Ja)):c.mode===yi.TRIANGLE_FAN&&(d=d.then(f=>rh(f,Wr))),i[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Jv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let S=u[f],p=a[f],g,R=c[f];if(p.mode===yi.TRIANGLES||p.mode===yi.TRIANGLE_STRIP||p.mode===yi.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,E=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");T&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&E?new ya(S,R):new vn(S,R),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===yi.LINES)g=new ba(S,R);else if(p.mode===yi.LINE_STRIP)g=new Ks(S,R);else if(p.mode===yi.LINE_LOOP)g=new wa(S,R);else if(p.mode===yi.POINTS)g=new Ta(S,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Qv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Yi(g,r),p.extensions&&tr(i,g,p),t.assignFinalMaterial(g),h.push(g)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&tr(i,h[0],r),h[0];let d=new oi;r.extensions&&tr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(sc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new xt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ma(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],x=i.samplers[f.sampler],S=f.target,p=S.node,g=i.parameters!==void 0?i.parameters[x.input]:x.input,R=i.parameters!==void 0?i.parameters[x.output]:x.output;S.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",R)),c.push(x),u.push(S))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],S=h[3],p=h[4],g=[];for(let T=0,E=d.length;T<E;T++){let C=d[T],M=f[T],m=x[T],A=S[T],z=p[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,M,m,A,z);if(I)for(let k=0;k<I.length;k++)g.push(I[k])}let R=new Pa(r,void 0,g);return Yi(R,i),R})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ny)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new V().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Lr:c.length>1?u=new oi:c.length===1?u=c[0]:u=new dn,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&tr(n,u,r),r.matrix!==void 0){let h=new xt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new oi;n.name&&(r.name=i.createUniqueName(n.name)),Yi(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(op(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof Zn||d instanceof ln)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Cs[r.path]===Cs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Cs[r.path]){case Cs.weights:u=cs;break;case Cs.rotation:u=us;break;case Cs.translation:case Cs.scale:u=Es;break;default:n.itemSize===1?u=cs:u=Es;break}let h=i.interpolation!==void 0?Zv[i.interpolation]:Xs,d=this._getArrayFromAccessor(n);for(let f=0,x=l.length;f<x;f++){let S=new u(l[f]+"."+Cs[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof us?Ph:pc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iy(s,e,t){let n=e.attributes,i=new Hn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),o.normalized){let u=Dh($r[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new V,l=new V;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let S=Dh($r[d.componentType]);l.multiplyScalar(S)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new $n;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function dp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Lh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Rt.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),Yi(s,e),iy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?jv(s,e.targets,t):s})}var pp=Math.PI*2,Ii=(s,e,t)=>Math.min(t,Math.max(e,s)),mc=class{constructor(e,t,n,i){this.cam=e,this.el=t,this.wake=n,this.calm=i,this.enabled=!1,this.min=3,this.max=40,this.box=null,this.p=new Map,this.off=[],this.c={az:0,po:.5,r:20,x:0,y:0,z:0},this.g={...this.c},this.v={az:0,po:0,x:0,z:0},this.t=0,this.pan=!1,this.live=!1;let r=(a,o,l)=>{t.addEventListener(a,o,l),this.off.push(()=>t.removeEventListener(a,o,l))};r("pointerdown",a=>this.down(a)),r("pointermove",a=>this.move(a));for(let a of["pointerup","pointercancel","lostpointercapture"])r(a,o=>this.up(o));r("wheel",a=>this.wheel(a),{passive:!1})}set(e,t,n){let i=t.clone().normalize();Object.assign(this.g,{az:Math.atan2(i.x,i.z),po:Math.acos(Ii(i.y,-1,1)),r:n,x:e.x,y:e.y,z:e.z}),Object.assign(this.c,this.g),this.stop(),this.place()}stop(){this.v.az=this.v.po=this.v.x=this.v.z=0}get held(){return this.p.size>0}place(){let{az:e,po:t,r:n,x:i,y:r,z:a}=this.c,o=Math.sin(t);this.cam.position.set(i+n*o*Math.sin(e),r+n*Math.cos(t),a+n*o*Math.cos(e)),this.cam.lookAt(i,r,a),this.cam.updateMatrixWorld()}down(e){if(!(!this.enabled||this.p.size>1)){try{this.el.setPointerCapture(e.pointerId)}catch{}this.p.set(e.pointerId,[e.clientX,e.clientY]),this.stop(),Object.assign(this.g,this.c),this.pan=e.pointerType==="mouse"&&(e.button!==0||e.shiftKey||e.ctrlKey||e.metaKey),this.t=e.timeStamp,this.wake()}}move(e){let t=this.p.get(e.pointerId);if(!t||!this.enabled)return;let n=this.el.clientHeight||1,i=e.clientX-t[0],r=e.clientY-t[1],a=Math.max(1,e.timeStamp-this.t)/1e3;if(this.p.size===1)this.pan?this.shift(i,r,n,a):this.spin(-pp*i/n,-pp*r/n,a),t[0]=e.clientX,t[1]=e.clientY;else{let o=[...this.p.entries()].find(([d])=>d!==e.pointerId)[1],l=Math.hypot(t[0]-o[0],t[1]-o[1]),c=Math.atan2(t[1]-o[1],t[0]-o[0]);t[0]=e.clientX,t[1]=e.clientY;let u=Math.hypot(t[0]-o[0],t[1]-o[1]),h=Math.atan2(t[1]-o[1],t[0]-o[0]);l>8&&u>8&&(this.zoom(l/u),this.g.az+=Math.atan2(Math.sin(h-c),Math.cos(h-c))),this.shift(i/2,r/2,n,a),this.v.az=0}this.t=e.timeStamp,this.wake()}spin(e,t,n){let i=this.g,r=i.po;i.az+=e,i.po=Ii(i.po+t,.02,1.35);let a=1-Math.exp(-n*30),o=this.v;o.az+=(Ii(e/n,-9,9)-o.az)*a,o.po+=(Ii((i.po-r)/n,-9,9)-o.po)*a}shift(e,t,n,i){let r=this.g,a=2*r.r*Math.tan(this.cam.fov*Math.PI/360)/n,o=Math.sin(r.az),l=Math.cos(r.az),c=-e*a,u=-t*a/Math.max(.45,Math.cos(r.po)),h=c*l+u*o,d=-c*o+u*l;r.x+=h,r.z+=d,this.keep();let f=1-Math.exp(-i*30),x=this.v;x.x+=(Ii(h/i,-14,14)-x.x)*f,x.z+=(Ii(d/i,-14,14)-x.z)*f}keep(){let e=this.box,t=this.g;e&&(t.x=Ii(t.x,e[0],e[1]),t.z=Ii(t.z,e[2],e[3]))}zoom(e){this.g.r=Ii(this.g.r*e,this.min,this.max)}up(e){if(this.p.delete(e.pointerId)){if(this.p.size){this.stop();return}(e.timeStamp-this.t>70||this.calm())&&this.stop(),this.wake()}}wheel(e){if(!this.enabled)return;e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?400:1;this.zoom(Math.exp(Ii(e.deltaY*t,-160,160)*(e.ctrlKey?.009:.0014))),this.wake()}update(e){let t=this.g,n=this.c,i=this.v,r=!1;if(!this.p.size&&(i.az||i.po||i.x||i.z)){let u=Math.exp(-e*4.2),h=(1-u)/4.2;t.az+=i.az*h,t.po=Ii(t.po+i.po*h,.02,1.35),t.x+=i.x*h,t.z+=i.z*h,this.keep();for(let d in i)i[d]*=u;Math.abs(i.az)+Math.abs(i.po)<.012&&Math.abs(i.x)+Math.abs(i.z)<.02&&this.stop(),r=!0}let a=this.calm(),o=a?1:1-Math.exp(-e*26),l=a?1:1-Math.exp(-e*(this.p.size?26:13)),c=Math.abs(t.az-n.az)+Math.abs(t.po-n.po)+(Math.abs(t.r-n.r)+Math.abs(t.x-n.x)+Math.abs(t.z-n.z))/Math.max(4,n.r);if(c>2e-4){for(let u in n)n[u]+=(t[u]-n[u])*(u==="r"?l:o);r=!0}else c>0&&(Object.assign(n,t),r=!0);return r&&this.place(),r}dispose(){this.off.forEach(e=>e()),this.p.clear()}};var io=28,tn={uK:{value:new V(1,0,1)},uRes:{value:new ut(1,1)},uVig:{value:.12},uWB:{value:new V(1,1,1)},uAmb:{value:new V},uExt:{value:1},uLite:{value:0},uPass:{value:0},tPlanar:{value:null},uPlanarM:{value:new xt},uPlanar:{value:new At(0,1,1,1)}},Is={bicubic:!0,glossTaps:!0,planar:!1},mp=`
uniform vec3 uK; uniform vec2 uRes; uniform float uVig; uniform vec3 uWB; uniform float uPass; uniform vec3 uAmb; uniform float uExt; uniform float uLite;
varying vec3 vWP;
float hash12( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
// ruido triangular de +-1/255 en pantalla: rompe las bandas de 8 bits en las paredes lisas
vec3 ditherOut( vec3 c ) { if ( uPass > 0.5 ) return c; vec2 p = gl_FragCoord.xy; float n = hash12( p ) + hash12( p + 47.7 ) - 1.0; return c + n / 255.0; }
float lum( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec4 finish( vec4 c ) {
  if ( uPass > 0.5 ) return vec4( min( c.rgb, vec3( 64.0 ) ), c.a ); // alfa = cobertura
  vec2 p = gl_FragCoord.xy / uRes - 0.5; return vec4( c.rgb * uWB * ( 1.0 - uVig * dot( p, p ) * 2.0 ), c.a );
}`,sy=`
uniform samplerCube tEnvDay; uniform samplerCube tEnvOn; uniform vec3 uPPos; uniform vec3 uPMin; uniform vec3 uPMax; uniform vec4 uEdges[ ${io} ]; uniform int uEdgeN; uniform vec2 uAvg;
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
    for ( int i = 0; i < ${io}; i ++ ) { if ( i >= uEdgeN ) break;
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
}`,ry=`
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
}`,ay=`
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
}`,oy=`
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
#endif`,ly=`varying vec3 vWP;
#ifdef HAS_LM
#ifndef USE_UV1
attribute vec2 uv1;
#endif
varying vec2 vLm;
#endif
`,cy=`vWP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#ifdef HAS_LM
vLm = uv1;
#endif
`;function gp(s,e){let t=s.isMeshStandardMaterial?s.clone():new os({map:s.map||null,color:s.color?s.color.clone():16777215,roughness:.9,metalness:0,transparent:s.transparent,opacity:s.opacity,alphaTest:s.alphaTest,side:s.side,name:s.name});t.isMeshPhysicalMaterial&&(t.transmission=0,t.clearcoat=0,t.sheen=0,t.iridescence=0,t.anisotropy=0,t.dispersion=0,t.thickness=0),t.envMap=null,t.lightMap=null,t.aoMap=null,t.alphaTest>0&&!t.transparent&&(t.alphaToCoverage=!0);let n=e.glass&&t.roughness>.25;e.glass&&(t.transparent=!0,t.depthWrite=!1,t.side=Xn,t.map=null,t.roughness=Math.min(t.roughness,.05),t.roughnessMap=null,t.metalness=0,t.metalnessMap=null,t.normalMap=null,t.blending=gl,t.blendSrc=ka,t.blendDst=Ha,t.blendSrcAlpha=xl,t.blendDstAlpha=ka);let i=()=>["HAS_LM","EMISSIVE_LAMP","GLASS","FROST"].filter((r,a)=>[e.lm,e.emissive,e.glass,n][a]).concat(e.lm&&Is.bicubic?["LM_BICUBIC"]:[],Is.glossTaps&&!e.glass?["GLOSS_TAPS"]:[],Is.planar&&e.lm?["PLANAR"]:[]);return t.customProgramCacheKey=()=>"casa:"+i().join(",")+":"+e.envLod,t.onBeforeCompile=r=>{let a=i();Object.assign(r.uniforms,tn,e.room,e.lm||{});let o=a.map(c=>`#define ${c}
`).join("")+`#define ENV_LOD ${e.envLod.toFixed(1)}
`;r.vertexShader=o+r.vertexShader.replace("#include <common>",`#include <common>
`+ly).replace("#include <project_vertex>",`#include <project_vertex>
`+cy);let l=o+r.fragmentShader.replace("#include <common>",`#include <common>
`+mp).replace("void main() {",sy+(e.lm?ry:"")+(a.includes("PLANAR")?ay:"")+`
void main() {`).replace("#include <lights_fragment_begin>",oy).replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","");e.glass?l=l.replace("#include <opaque_fragment>",`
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
#include <tonemapping_fragment>`),r.fragmentShader=l.replace("#include <dithering_fragment>",e.glass?"":"gl_FragColor.rgb = ditherOut( gl_FragColor.rgb );")},t}function xp(s,e){let n=s.isMeshStandardMaterial&&(s.emissiveMap||s.emissive.getHex()!==0),i=n?s.emissiveMap:s.map,r=n?s.emissive.clone().multiplyScalar(s.emissiveIntensity):s.color.clone();return new jn({name:"exterior",side:Xn,defines:i?{USE_TEX:1}:{},uniforms:{...tn,tex:{value:i},col:{value:r},gain:{value:e}},vertexShader:`varying vec3 vWP; varying vec2 vT;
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
}`})}function _p(s){return new Jn({color:s.color?s.color.clone():3815220,map:s.map||null,side:s.side,toneMapped:!1,name:"cap"})}var gc=class{constructor(e){this.r=e,this.cam=new ds(-1,1,1,-1,0,1),this.scene=new Ys,this.mesh=new vn(new $s(2,2)),this.mesh.frustumCulled=!1,this.scene.add(this.mesh);let t="varying vec2 vT; void main() { vT = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }";this.lm=new jn({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},s:{value:new ut},band:{value:1}},vertexShader:t,fragmentShader:`
      varying vec2 vT; uniform sampler2D t; uniform vec2 s; uniform float band;
      float h( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
      void main() {
        vec3 c = texture2D( t, vT ).rgb, a = c * 2.0, w = vec3( 2.0 );
        if ( band > 0.5 ) { float a0 = h( gl_FragCoord.xy ) * 6.2831853;
          for ( int i = 0; i < 20; i ++ ) { float r = 1.0 + 8.0 * sqrt( float( i ) / 20.0 ); float g = a0 + float( i ) * 2.3999632; vec3 v = texture2D( t, vT + vec2( cos( g ), sin( g ) ) * r / s ).rgb;
            vec3 k = 1.0 - smoothstep( vec3( 2.2 / 255.0 ), vec3( 4.2 / 255.0 ), abs( v - c ) ); k *= min( k.x, min( k.y, k.z ) ); a += v * k; w += k; } }
        vec3 o = pow( a / w, vec3( 1.1 ) ); // sqrt( v^2.2 )
        vec3 n = vec3( h( gl_FragCoord.xy + 17.0 ), h( gl_FragCoord.xy + 71.0 ), h( gl_FragCoord.xy + 113.0 ) ) - 0.5;
        gl_FragColor = vec4( o + n / 1023.0, 1.0 ); }`}),this.eq=new jn({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},k:{value:1}},vertexShader:t,fragmentShader:"varying vec2 vT; uniform sampler2D t; uniform float k; void main() { gl_FragColor = vec4( pow( texture2D( t, vec2( vT.x, 1.0 - vT.y ) ).rgb, vec3( 2.2 ) ) * k, 1.0 ); }"})}dispose(){this.lm.dispose(),this.eq.dispose(),this.mesh.geometry.dispose()}tex(e){let t=new ln(e);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=t.magFilter=Zt,t.colorSpace=vi,t.needsUpdate=!0,t}draw(e,t){let n=this.r.getRenderTarget();this.mesh.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam),this.r.setRenderTarget(n)}lightmap(e,t){let n=this.tex(e),i=e.width,r=e.height,a=new En(i,r,{depthBuffer:!1,generateMipmaps:!1,minFilter:Zt,magFilter:Zt,wrapS:zn,wrapT:zn,colorSpace:vi});return a.texture.type="UNSIGNED_INT_2_10_10_10_REV",a.texture.internalFormat="RGB10_A2",this.lm.uniforms.t.value=n,this.lm.uniforms.s.value.set(i,r),this.lm.uniforms.band.value=t?1:0,this.draw(this.lm,a),n.dispose(),e.close&&e.close(),a.texture}equirect(e,t){let n=this.tex(e),i=Math.min(1024,e.width||1024),r=new En(i,i/2,{type:Yn,depthBuffer:!1,minFilter:Zt,magFilter:Zt,colorSpace:_n,generateMipmaps:!1});return r.texture.mapping=js,r.texture.wrapS=Fi,this.eq.uniforms.t.value=n,this.eq.uniforms.k.value=t,this.draw(this.eq,r),n.dispose(),r}};var yp=(s,e,t)=>{let[n,i]=t[0],[r,a]=t[1],o=r-n,l=a-i,c=o*o+l*l,u=c>0?Math.max(0,Math.min(1,((s-n)*o+(e-i)*l)/c)):0;return[n+o*u,i+l*u]},Sn=(s,e,t)=>{let n=yp(s,e,t);return Math.hypot(s-n[0],e-n[1])};function vp(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let[a,o]=t[i],[l,c]=t[r];o>e!=c>e&&s<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}var Zr=s=>{let e=0;for(let t=0,n=s.length-1;t<s.length;n=t++)e+=s[n][0]*s[t][1]-s[t][0]*s[n][1];return e/2},uy=(s,e,t)=>{let[n,i]=t,r=(a,o,l)=>(o[0]-a[0])*(l[1]-a[1])-(o[1]-a[1])*(l[0]-a[0]);return r(s,e,n)*r(s,e,i)<0&&r(n,i,s)*r(n,i,e)<0},xc=class{constructor(e){this.rooms=(e.rooms||[]).map(a=>({...a,poly:Zr(a.poly)<0?a.poly.slice().reverse():a.poly})),this.doors=(e.doors||[]).filter(a=>a.seg_closed),this.walls=(e.colliders||[]).filter(a=>a&&a.length===2),this.walls.length||(this.walls=this.fromRooms());let t=1e9,n=1e9,i=-1e9,r=-1e9;for(let a of this.rooms)for(let[o,l]of a.poly)t=Math.min(t,o),n=Math.min(n,l),i=Math.max(i,o),r=Math.max(r,l);this.bounds=[t,n,i,r],this.c=.05,this.ox=t-.3,this.oy=n-.3,this.w=Math.ceil((i-t+.6)/this.c),this.h=Math.ceil((r-n+.6)/this.c),this.base=new Uint8Array(this.w*this.h);for(let a=0;a<this.h;a++)for(let o=0;o<this.w;o++){let[l,c]=this.xy(o,a);this.base[a*this.w+o]=this.allowed(l,c)?0:1}for(let a of this.walls)this.stamp(this.base,a,.18+.01);this.dyn=new Map,this.ghost=new Set,this.findGhosts(),this.prune((e.views||[]).map(a=>a.pos))}xy(e,t){return[this.ox+(e+.5)*this.c,this.oy+(t+.5)*this.c]}ij(e,t){return[Math.max(0,Math.min(this.w-1,Math.floor((e-this.ox)/this.c))),Math.max(0,Math.min(this.h-1,Math.floor((t-this.oy)/this.c)))]}fromRooms(){let e=[];for(let t of this.rooms)for(let n=0;n<t.poly.length;n++){let i=t.poly[n],r=t.poly[(n+1)%t.poly.length],a=Math.hypot(r[0]-i[0],r[1]-i[1]);if(a<.001)continue;let o=[(r[0]-i[0])/a,(r[1]-i[1])/a],l=[];for(let h of this.doors){let d=h.seg_closed.map(f=>[(f[0]-i[0])*o[0]+(f[1]-i[1])*o[1],Math.abs((f[0]-i[0])*-o[1]+(f[1]-i[1])*o[0])]);d[0][1]<.25&&d[1][1]<.25&&l.push([Math.min(d[0][0],d[1][0]),Math.max(d[0][0],d[1][0])])}l.sort((h,d)=>h[0]-d[0]);let c=0,u=(h,d)=>d-h>.01&&e.push([[i[0]+o[0]*h,i[1]+o[1]*h],[i[0]+o[0]*d,i[1]+o[1]*d]]);for(let[h,d]of l)u(c,Math.min(a,h)),c=Math.max(c,d);u(c,a)}return e}allowed(e,t){for(let n of this.rooms)if(vp(e,t,n.poly))return!0;for(let n of this.rooms)for(let i=0;i<n.poly.length;i++)if(Sn(e,t,[n.poly[i],n.poly[(i+1)%n.poly.length]])<.2)return!0;return!1}stamp(e,t,n){let[i,r]=this.ij(Math.min(t[0][0],t[1][0])-n,Math.min(t[0][1],t[1][1])-n),[a,o]=this.ij(Math.max(t[0][0],t[1][0])+n,Math.max(t[0][1],t[1][1])+n);for(let l=r;l<=o;l++)for(let c=i;c<=a;c++){let[u,h]=this.xy(c,l);Sn(u,h,t)<n&&(e[l*this.w+c]=1)}}setDoor(e,t){t?this.dyn.set(e,t):this.dyn.delete(e),this._g=null}grid(){if(!this._g){this._g=this.base.slice();for(let[e,t]of this.dyn)this.ghost.has(e)||this.stamp(this._g,t,.18+.01)}return this._g}flood(e,t){let n=new Uint8Array(e.length),i=[t];if(e[t])return n;n[t]=1;let r=this.w;for(;i.length;){let a=i.pop(),o=a%r;for(let l of[o>0?a-1:-1,o<r-1?a+1:-1,a-r,a+r])l>=0&&l<e.length&&!e[l]&&!n[l]&&(n[l]=1,i.push(l))}return n}findGhosts(){let e=this.rooms.slice().sort((l,c)=>Math.abs(Zr(c.poly))-Math.abs(Zr(l.poly)))[0];if(!e)return;let t=e.poly.reduce((l,c)=>[l[0]+c[0]/e.poly.length,l[1]+c[1]/e.poly.length],[0,0]),n=this.nearestFree(t[0],t[1],this.base,3);if(!n)return;this.seed=n;let i=this.ij(n[0],n[1]),r=i[1]*this.w+i[0],a=l=>{let c=this.base.slice(),u=new Uint8Array(c.length);for(let x of l)this.stamp(c,x,.18+.01),this.stamp(u,x,.18+.12);let h=this.flood(this.base,r),d=this.flood(c,r),f=0;for(let x=0;x<h.length;x++)h[x]&&!d[x]&&!u[x]&&f++;return f*this.c*this.c},o=[];for(let l of this.doors)l.seg_open&&(a([l.seg_open])>.05?this.ghost.add(l.id):o.push(l));if(o.length&&a(o.map(l=>l.seg_open))>.05)for(let l of o)this.ghost.add(l.id);this.openGhost=new Set(this.ghost),this.ghost.clear()}prune(e){let t=new Uint8Array(this.base.length),n=[this.seed,...e.map(i=>this.nearestFree(i[0],i[1],this.base,.4))].filter(Boolean);for(let i of n){let[r,a]=this.ij(i[0],i[1]),o=a*this.w+r;if(t[o]||this.base[o])continue;let l=this.flood(this.base,o);for(let c=0;c<l.length;c++)l[c]&&(t[c]=1)}if(n.length)for(let i=0;i<t.length;i++)t[i]||(this.base[i]=1);this._g=null}nearestFree(e,t,n=this.grid(),i=1.2){let[r,a]=this.ij(e,t),o=null,l=1e9,c=Math.ceil(i/this.c);for(let u=Math.max(0,a-c);u<=Math.min(this.h-1,a+c);u++)for(let h=Math.max(0,r-c);h<=Math.min(this.w-1,r+c);h++)if(!n[u*this.w+h]){let[d,f]=this.xy(h,u),x=Math.hypot(d-e,f-t);x<l&&(l=x,o=[d,f])}return o&&!n[a*this.w+r]?[e,t]:o&&l<=i?o:null}planGrid(e){let t=this.base.slice();for(let n of e)this.stamp(t,n,.18+.01);return t}segs(){return[...this.walls,...[...this.dyn].filter(([e])=>!this.ghost.has(e)).map(([,e])=>e)]}roomAt(e,t){for(let r of this.rooms)if(vp(e,t,r.poly))return r;let n=null,i=.3;for(let r of this.rooms)for(let a=0;a<r.poly.length;a++){let o=Sn(e,t,[r.poly[a],r.poly[(a+1)%r.poly.length]]);o<i&&(i=o,n=r)}return n}hits(e,t,n,i=.18){return Sn(e,t,n)<i}move(e,t,n,i){let r=Math.hypot(n,i);if(r<1e-7)return[e,t];let a=Math.max(1,Math.ceil(r/(.18*.45))),o=this.segs();n/=a,i/=a;for(let l=0;l<a;l++){let c=e+n,u=t+i;for(let d=0;d<5;d++){let f=0,x=null;for(let g of o){let R=yp(c,u,g),T=Math.hypot(c-R[0],u-R[1]);.18-T>f+1e-9&&(f=.18-T,x=[R,T])}if(!x)break;let[S,p]=x;if(p<1e-6){c=e,u=t;break}c+=(c-S[0])/p*f,u+=(u-S[1])/p*f}let h=!this.allowed(c,u);if(!h){for(let d of o)if(uy([e,t],[c,u],d)||Sn(c,u,d)<.18*.55&&Sn(c,u,d)<Sn(e,t,d)){h=!0;break}}if(h)return[e,t];e=c,t=u}return[e,t]}los(e,t,n=this.grid()){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(i/(this.c*.5));for(let a=1;a<r;a++){let[o,l]=this.ij(e[0]+(t[0]-e[0])*a/r,e[1]+(t[1]-e[1])*a/r);if(n[l*this.w+o])return!1}return!0}path(e,t,n=this.grid()){let i=this.w,r=n.length,a=this.nearestFree(t[0],t[1],n,.7),o=this.nearestFree(e[0],e[1],n,.5);if(!a||!o)return null;if(this.los(o,a,n))return[e,a];let[l,c]=this.ij(...o),[u,h]=this.ij(...a),d=c*i+l,f=h*i+u,x=new Float64Array(r).fill(1e9),S=new Int32Array(r).fill(-1),p=[[0,d]];x[d]=0;let g=M=>{p.push(M);let m=p.length-1;for(;m>0;){let A=m-1>>1;if(p[A][0]<=p[m][0])break;[p[A],p[m]]=[p[m],p[A]],m=A}},R=()=>{let M=p[0],m=p.pop();if(p.length){p[0]=m;let A=0;for(;;){let z=A,I=2*A+1,k=I+1;if(I<p.length&&p[I][0]<p[z][0]&&(z=I),k<p.length&&p[k][0]<p[z][0]&&(z=k),z===A)break;[p[z],p[A]]=[p[A],p[z]],A=z}}return M};for(;p.length;){let[M,m]=R();if(m===f)break;if(M>x[m])continue;let A=m%i;for(let z=-1;z<=1;z++)for(let I=-1;I<=1;I++){if(!I&&!z)continue;let k=A+I,w=m+I+z*i;if(k<0||k>=i||w<0||w>=r||n[w]||I&&z&&(n[m+I]||n[m+z*i]))continue;let D=M+(I&&z?1.4142:1);D<x[w]&&(x[w]=D,S[w]=m,g([D,w]))}}if(S[f]<0)return null;let T=[a];for(let M=f;M!==d;M=S[M])T.push(this.xy(M%i,Math.floor(M/i)));T.push(o),T.reverse();let E=[T[0]],C=0;for(;C<T.length-1;){let M=T.length-1;for(;M>C+1&&!this.los(T[C],T[M],n);)M--;E.push(T[M]),C=M}return E[0]=e,E}};var Mp=.2,_c=(s,e,t)=>(e[0]-s[0])*(t[1]-s[1])-(e[1]-s[1])*(t[0]-s[0]),Sp=(s,e,t)=>_c(s,e,t[0])*_c(s,e,t[1])<0&&_c(t[0],t[1],s)*_c(t[0],t[1],e)<0,bp=s=>{let[e,t]=s.seg_closed,[n,i]=s.seg_open,r=[t[0]-e[0],t[1]-e[1]],a=[i[0]-n[0],i[1]-n[1]];return Math.abs(r[0]*a[1]-r[1]*a[0])<.2*Math.hypot(...r)*Math.hypot(...a)||Math.hypot(...a)<.2};function hy(s,e,t){return Sp(s,e,t)?0:Math.min(Sn(s[0],s[1],t),Sn(e[0],e[1],t),Sn(t[0][0],t[0][1],[s,e]),Sn(t[1][0],t[1][1],[s,e]))}function Ps(s,e,t,n=Mp){let[i,r]=s.seg_closed;if(Sn(e,t,s.seg_closed)<n)return!0;if(bp(s))return!1;let a=Math.hypot(r[0]-i[0],r[1]-i[1]),o=s.seg_open[1],l=e-i[0],c=t-i[1];if(Math.hypot(l,c)>a+n)return!1;if(Sn(e,t,s.seg_open)<n)return!0;let h=Math.atan2(r[1]-i[1],r[0]-i[0]),d=Math.atan2(o[1]-i[1],o[0]-i[0]),f=p=>Math.atan2(Math.sin(p),Math.cos(p)),x=f(d-h),S=f(Math.atan2(c,l)-h);return x>=0?S>=0&&S<=x:S<=0&&S>=x}function so(s,e){let t=[],n=[];for(let i of e){let r=!1,a=1e9;for(let o=1;o<s.length;o++)Sp(s[o-1],s[o],i.seg_closed)&&(r=!0),a=Math.min(a,hy(s[o-1],s[o],i.seg_open));r?t.push(i.id):a<Mp-.02&&!bp(i)&&n.push(i.id)}return{open:t,shut:n}}var dy=[[16,0],[-4,21],[-15,21],[4,0],[-15,-21],[-4,-21]],vc=class{constructor(e){this.layer=e,this.g=nt("svg",{class:"ar","aria-hidden":"true",focusable:"false"}),this.box=ue("div",{class:"arb"}),e.append(this.g,this.box),this.items=[],this.key=""}set(e){let t=e.map(i=>i.key+"@"+i.ang.toFixed(2)).join("|");if(t===this.key)return;this.key=t;let n=this.box.contains(document.activeElement);this.g.replaceChildren(),this.box.replaceChildren(),this.items=e.map(i=>{let r=nt("path",{class:"s"}),a=nt("path",{class:"f"});this.g.append(r,a);let o=i.label?ue("span",{class:"tag",text:i.label}):null,l=ue("button",{type:"button",class:"arrow","aria-label":i.name,"data-go":i.key,tabindex:"0"},o);return l.addEventListener("click",c=>{c.detail===0&&i.go()}),l.addEventListener("focus",()=>{a.classList.add("on")}),l.addEventListener("blur",()=>{a.classList.remove("on")}),l.addEventListener("pointerenter",()=>a.classList.add("hot")),l.addEventListener("pointerleave",()=>a.classList.remove("hot")),this.box.append(l),{...i,b:l,p:a,sh:r,tag:o,w:0}});{let i=this.items.slice().sort((o,l)=>o.ang-l.ang),r=i.length;for(let o of i)o.dir=o.ang;let a=Math.min(1,6.2/Math.max(1,r));if(r>1)for(let o=0;o<40;o++)for(let l=0;l<r;l++){let c=i[l],u=i[(l+1)%r],h=u.dir-c.dir+(l===r-1?Math.PI*2:0);h<a&&(c.dir-=(a-h)/4,u.dir+=(a-h)/4)}}for(let i of this.items)i.tag&&(i.w=i.tag.offsetWidth,i.h=i.tag.offsetHeight);n&&this.items.length&&(this.refocus=!0)}show(e){this.layer.classList.toggle("hide",!e)}find(e){let t=e&&e.closest&&e.closest("[data-go]");return t?this.items.find(n=>n.b===t):null}draw(e,t,n,i,r,a,o=0){if(!this.items.length){this.rects=[];return}let l=Math.min(i,r)<560,c=l?84:100,u=l?1:1.3,h=o?Math.max(i/2,o+c+96):i/2,d=.5,f=0;for(let T=0;T<2;T++){f=r-a-(l?22:30)-c*Math.sin(d)-8*u;let E=Math.atan((f/r*2-1)*Math.tan(n/2));d=vt(E-t,33*Rn,64*Rn)}let x=Math.sin(d),S=Math.cos(d),p=7*c,g=(T,E)=>{let C=1/(1+T*S/p);return[h+E*C,f-T*x*C]},R=[];for(let T of this.items){let E=T.dir-e,C=Math.cos(E),M=Math.sin(E),m=(k,w)=>g(C*(c+k)-M*w,M*(c+k)+C*w),z="M"+dy.map(([k,w])=>m(k*u,w*u)).map(k=>k[0].toFixed(1)+" "+k[1].toFixed(1)).join("L")+"Z";T.p.setAttribute("d",z),T.sh.setAttribute("d",z);let I=m(-1,0);T.b.style.transform=`translate(${(I[0]-28).toFixed(1)}px,${(I[1]-24).toFixed(1)}px)`,T.c=C,T.m=I,T.x=m(24*u,0),T.xs=M}for(let T of this.items.slice().sort((E,C)=>C.c-E.c))if(T.tag){let E=T.w||80,C=T.h||28,M=23*u,m=17*u,[A,z]=T.m,I=se=>vt(se,o+8,i-E-8),k=r-a-C-4,w=I(T.x[0]-E/2+vt(T.xs*1.6,-1,1)*(E/2+6)),D=Math.min(k,T.x[1]-C/2+(T.c>.35?-(C/2+4)*Math.min(1,T.c*1.3):T.c<-.35?(C/2+2)*-T.c:0)),G=(se,Ee)=>se<o+8||se+E>i-8||Ee>k||this.items.some(be=>se<be.m[0]+M&&se+E>be.m[0]-M&&Ee<be.m[1]+m&&Ee+C>be.m[1]-m)||R.some(be=>se<be.x+be.w+4&&se+E+4>be.x&&Ee<be.y+be.h+3&&Ee+C+3>be.y),Y=T.xs<0?-1:1,ie=se=>[se>0?A+M+5:A-M-5-E,Math.min(k,z-C/2)],Z=[I(A-E/2+Y*E/4),z-m-C-3],[ce,ee]=[[w,D],ie(Y),Z,ie(-Y),[Z[0],Z[1]-C-4]].find(se=>!G(...se))||[w,D];R.push({x:ce,y:ee,w:E,h:C}),T.tag.style.transform=`translate(${(ce-T.m[0]+28).toFixed(1)}px,${(ee-T.m[1]+24).toFixed(1)}px)`}if(this.rects=R.concat(this.items.map(T=>({x:T.m[0]-24*u,y:T.m[1]-18*u,w:48*u,h:36*u}))),this.refocus){this.refocus=!1;let T=this.items.slice().sort((E,C)=>C.c-E.c)[0];T&&T.b.focus({preventScroll:!0})}}};var fy=1.8,py=2.05,my=.4,gy=.52,Uh=(s,e,t,n)=>s*n-e*t,xy=(s,e,[t,n])=>{let i=e[0]-s[0],r=e[1]-s[1],a=n[0]-t[0],o=n[1]-t[1],l=Uh(i,r,a,o);if(Math.abs(l)<1e-9)return!1;let c=Uh(t[0]-s[0],t[1]-s[1],a,o)/l,u=Uh(t[0]-s[0],t[1]-s[1],i,r)/l;return c>.01&&c<.99&&u>-.01&&u<1.01},yc=class{constructor(e,t,n,i){this.list=t||[],this.lit=n,this.go=i,this.at=null,this.want=null,this.shown=!1,this.px=null,this.hold=3e3,this.v=new V,this.icon=nt("svg",{viewBox:"0 0 20 21",width:20,height:21,"aria-hidden":"true"},[nt("path",{class:"b",d:"M10 1.8a5.7 5.7 0 0 0-3.4 10.3c.6.5.9 1.1.9 1.9h5c0-.8.3-1.4.9-1.9A5.7 5.7 0 0 0 10 1.8Z"}),nt("path",{d:"M7.7 16.6h4.6M8.7 19h2.6"})]),this.text=ue("span"),this.b=ue("button",{type:"button",class:"sw"},[this.icon,this.text]),this.b.addEventListener("click",()=>this.toggle());for(let r of["pointerenter","focus"])this.b.addEventListener(r,a=>{a.pointerType!=="touch"&&clearTimeout(this.h)});for(let r of["pointerleave","blur"])this.b.addEventListener(r,()=>{this.shown&&this.count()});e.append(this.b),this.label()}label(){let e=!!this.lit();e!==this.on&&(this.on=e,this.text.textContent=e?"Apagar luces":"Encender luces",this.b.setAttribute("aria-label",e?"Apagar las luces de toda la casa":"Encender las luces de toda la casa"),this.b.classList.toggle("lit",e))}count(){clearTimeout(this.h),this.h=setTimeout(()=>this.show(!1),this.hold)}toggle(){this.go(),this.label(),this.at&&(this.show(!0),this.count())}hit(e,t,n=30){return!!this.at&&this.px&&Math.hypot(e-this.px[0],t-this.px[1])<Math.max(n,this.px[2])}pick(e,t){let n=null,i=1e9;for(let o of this.list){let l=o===this.at,c=o.pos[0]-e.x,u=o.pos[1]-e.y,h=Math.hypot(c,u);if(h>(l?py:fy)||-(c*o.n[0]+u*o.n[1])<.12)continue;let d=Math.abs(Bs(Math.atan2(c,u)-e.yaw));if(d>(l?gy:my))continue;let f=h+d*2;f<i&&(i=f,n=o)}if(!n)return null;let r=[e.x,e.y],a=[n.pos[0]+n.n[0]*.08,n.pos[1]+n.n[1]*.08];return t().some(o=>xy(r,a,o))?null:n}update(e,t,n,i,r,a,o,l=[]){this.label();let c=a?this.pick(e,o):null,u=0,h=0;if(c){let d=this.v.set(c.pos[0]+c.n[0]*.01,c.pos[2],-c.pos[1]),f=d.distanceTo(t.position);d.project(t),u=(d.x*.5+.5)*n,h=(.5-d.y*.5)*i;let x=.046/f*i/(2*Math.tan(t.fov*Math.PI/360));if(d.z>1||u<8||u>n-8||h<70||h>i-r-8)c=null;else{this.px=[u,h,x];let S=this.w||(this.w=this.b.offsetWidth||140),p=vt(u-S/2,10,n-S-10),g=Math.min(h-x-52,i-r-52);for(let R=0;R<9;R++){let T=l.find(E=>p<E.x+E.w+4&&p+S+4>E.x&&g<E.y+E.h&&g+44>E.y);if(!T)break;g=T.y-48}this.b.style.transform=`translate3d(${p.toFixed(1)}px,${Math.max(76,g).toFixed(1)}px,0)`}}if(this.at=c,c!==this.want){if(this.want=c,clearTimeout(this.t),!c){this.show(!1);return}this.t=setTimeout(()=>{this.want===c&&this.show(!0)},this.shown?0:170)}}show(e){e!==this.shown&&(this.shown=e,e?this.count():clearTimeout(this.h),this.b.classList.toggle("on",e),!e&&document.activeElement===this.b&&this.b.blur())}dispose(){clearTimeout(this.t),clearTimeout(this.h),this.b.remove()}};var Mc={eco:{dpr:1.25,bicubic:!1,gloss:!1,planar:!1,aniso:2,max:7e5},plus:{dpr:3,bicubic:!0,gloss:!0,planar:!1,aniso:8,max:24e5},altam:{dpr:3,bicubic:!0,gloss:!0,planar:!0,aniso:16,max:24e5},medial:{dpr:2.5,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:16e5},movil:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:105e4},tableta:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:4,max:24e5},media:{dpr:2,bicubic:!0,gloss:!0,planar:!1,aniso:8,max:6e6},alta:{dpr:2,bicubic:!0,gloss:!0,planar:!0,aniso:16,max:9e6}},ro=(s,e)=>{for(let t=s;t;t=t.parent)if(t.userData&&t.userData[e]!==void 0&&t.userData[e]!==null&&t.userData[e]!=="")return t.userData[e]},Tp=(s,e)=>{for(let t=s;t;t=t.parent)if(t.name&&e.test(t.name))return!0;return!1},Fh=s=>s!==void 0&&s!==0&&s!=="0"&&s!==!1,Ap=new V(0,1,0),Ep={alta:"media",altam:"plus",plus:"movil",medial:"movil"},Rp=.09,_y=/Mac/.test(navigator.platform||navigator.userAgent)?1:-1;function Cp(s){let{host:e,sc:t,graph:n,set:i,on:r}=s,a=new Set(t.closets||[]),o=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight),c=!1,u=!1,h=ue("canvas",{class:"gl",tabindex:"0",role:"application","aria-label":"Vista en 3D. Usa las flechas del teclado para andar y girar, o el tabulador para elegir una de las flechas del suelo."}),d=ue("canvas",{class:"fade","aria-hidden":"true"}),f=nt("svg",{class:"over","aria-hidden":"true"}),x=ue("div",{class:"labels","aria-hidden":"true"}),S=ue("div",{class:"arrows"});e.append(h,d,f,x,S);let p=new vc(S),g=new yc(e,t.switches,()=>i.lamps,()=>{r.lamps&&r.lamps(),Ht()}),R=()=>{let _=I.walls.slice();for(let P of Y.values())P.seg&&_.push(Ot(P,P.t));return _},T,E,C,M,m,A,z,I=new xc(t),k=s.profile,w={x:0,y:0,eye:i.eye,yaw:0,pitch:0,yawT:0,pitchT:0,vx:0,vy:0,wheel:0,turn:0,zoom:1,zoomT:1},D={doll:!1,measure:!1,locked:!1},G={day:i.day,lamp:i.lamps?1:0,exp:1},Y=new Map,ie={},Z=[],ce=[],ee=[],se=[],Ee=[],be=[],ht=[],ae=1,Le=1,Be=t.exposure??1,Ye=new Set,fe=null,Ce=null,it=null,We=new Map(n.nodes.map(_=>[_.id,_])),Mt=[],St=_=>{Mt.includes(_)||Mt.push(_)},dt=_=>{let P=I.rooms.find(H=>H.id===_),L=Array.from({length:io},()=>new At);return!P||P.poly.length>io?{e:L,n:0}:(P.poly.forEach((H,q)=>{let le=P.poly[(q+1)%P.poly.length];L[q].set(H[0],-H[1],le[0],-le[1])}),{e:L,n:P.poly.length})},O=(_,P)=>{let L=!I.rooms.some(Ne=>Ne.id===_)&&P.pos?I.roomAt(P.pos[0],-P.pos[2]):null,H=L?L.id:_,{e:q,n:le}=dt(H),Ae=I.rooms.find(Ne=>Ne.id===H),Ke=P.min||[-30,0,-30],$e=P.max||[30,2.6,30];return{uPPos:{value:new V(...P.pos||[(Ke[0]+$e[0])/2,1.4,(Ke[2]+$e[2])/2])},uPMin:{value:new V(...Ke)},uPMax:{value:new V($e[0],Ae&&Ae.h?Math.max(Ae.h,.5):$e[1],$e[2])},uEdges:{value:q},uEdgeN:{value:le}}},oe=_=>{let P={};for(let L of["tEnvDay","tEnvOn","uPPos","uPMin","uPMax","uEdges","uEdgeN","uAvg"])P[L]=_[L];return P},me=()=>{if(c)throw Object.assign(new Error("cerrado"),{closed:!0})},ve=async _=>{if(k!=="eco"||Math.max(_.width,_.height)<=512||_.width>_.height*4)return _;try{let P=await createImageBitmap(_,{premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:_.width>>1,resizeHeight:_.height>>1,resizeQuality:"high"});return _.close&&_.close(),P}catch{return _}};async function De(_){let P=(xe,Je)=>{me(),r.progress&&r.progress(xe,Je)},L=Mc[k];try{T=new cc({canvas:h,antialias:k!=="eco",alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{throw Object.assign(new Error("webgl"),{webgl:!0})}T.toneMapping=Va,T.outputColorSpace=un,T.info.autoReset=!1,T.debug.checkShaderErrors=!!globalThis.__casaDebug,h.addEventListener("webglcontextlost",xe=>{xe.preventDefault(),!c&&(u=!1,cancelAnimationFrame(bt),bt=0,r.lost&&r.lost())}),E=new Ys,C=new hn(i.fov,o/l,.04,150),C.rotation.order="YXZ",M=new hn(32,o/l,.5,120),A=new gc(T),te(),P(0,"Descargando");let H=await _.get("geo");me();let q=await et(H);me();let le=new Ts(new Uint8Array(4),1,1);le.needsUpdate=!0,ce.push(le);let Ae={};for(let[xe,Je]of Object.entries(t.lightmaps||{})){let ft={tLmDay:{value:le},tLmLamp:{value:le},uLm:{value:new At(0,0,1,1)}},zt=!1;for(let Ut of["day","lamp"]){let Yt=`lm/${xe}/${Ut}`;if(!Je[Ut]||!_.has(Yt)){St(Yt);continue}let Xt=await ve(await ho(await _.get(Yt),_.mime(Yt)));me();let Kt=Xt.width,Tn=Xt.height,Pn=A.lightmap(Xt,t.deband!==!1&&Kt>1);ce.push(Pn),ft[Ut==="day"?"tLmDay":"tLmLamp"].value=Pn,(Ut==="day"||!zt)&&(ft.uLm.value.z=Kt,ft.uLm.value.w=Tn),Ut==="day"?(ft.uLm.value.x=Je[Ut].scale??1,zt=!0):ft.uLm.value.y=Je[Ut].scale??1,await lo()}Ae[xe]=ft}let Ke=new qr(T),$e=5,Ne=document.createElement("canvas");Ne.width=32,Ne.height=16;let qe=Ne.getContext("2d",{willReadFrequently:!0}),_t=[],ze=(xe,Je,ft)=>{qe.drawImage(xe,0,0,32,16);let zt=qe.getImageData(0,0,32,16).data,Ut=0,Yt=0,Xt=[];for(let Kt=0;Kt<16;Kt++){let Tn=Math.cos(((Kt+.5)/16-.5)*Math.PI);for(let Pn=0;Pn<32;Pn++){let bi=(Kt*32+Pn)*4,ta=Je*(.2126*(zt[bi]/255)**2.2+.7152*(zt[bi+1]/255)**2.2+.0722*(zt[bi+2]/255)**2.2);Xt.push(ta),Ut+=Tn*Math.min(1.5,ta),Yt+=Tn}}if(ft){Xt.sort((Tn,Pn)=>Pn-Tn);let Kt=(Xt[0]+Xt[1]+Xt[2]+Xt[3]+Xt[4])/5;Kt>2.5*Ut/Yt&&_t.push(Kt)}return Ut/Yt},wt=async(xe,Je,ft)=>{let zt=`pr/${xe}/${Je}`;if(!ft||!_.has(zt))return null;let Ut=await ho(await _.get(zt),_.mime(zt));me();let Yt=ze(Ut,ft.scale??1,Je==="day"),Xt=A.equirect(Ut,ft.scale??1);Ut.close&&Ut.close();let Kt=Ke.fromEquirectangular(Xt.texture);return Xt.dispose(),ce.push(Kt),$e=Kt.texture.mipmaps.length-1,await lo(),{tex:Kt.texture,mean:Yt}};for(let[xe,Je]of Object.entries(t.probes||{})){let ft=await wt(xe,"day",Je.day),zt=await wt(xe,"on",Je.on);if(!ft&&!zt)continue;let Ut=ft||zt,Yt=zt||ft;ie[xe]={...O(xe,Je),tEnvDay:{value:Ut.tex},tEnvOn:{value:Yt.tex},uAvg:{value:new ut(Ut.mean,Math.max(0,Yt.mean-Ut.mean))},pos:Je.pos}}if(Ke.dispose(),!Object.keys(ie).length)throw new Error("sin sondas");let Lt=(xe,Je)=>{if(ie[xe])return ie[xe];let ft=null,zt=1e9;for(let[Ut,Yt]of Object.entries(ie)){let Xt=Yt.pos||[0,0,0],Kt=Je?Math.hypot(Xt[0]-Je.x,Xt[2]-Je.z):0;Kt<zt&&(zt=Kt,ft=Ut)}return ie[xe||"?"]={...ie[ft],alias:!0}};{let xe=I.rooms.filter(Je=>ie[Je.id]).sort((Je,ft)=>Math.abs(Zr(ft.poly))-Math.abs(Zr(Je.poly)))[0];Le=Math.max(.02,xe?ie[xe.id].uAvg.value.x:uo(Object.values(ie).map(Je=>Je.uAvg.value.x)))}let Vt=q.scene;Vt.updateMatrixWorld(!0);let jt=new Map,wn=new Hn,en=new V,fi=(xe,Je)=>{if(!jt.has(xe)){let ft=Je();jt.set(xe,ft),Z.push(ft)}return jt.get(xe)};t.white_balance&&tn.uWB.value.fromArray(t.white_balance),t.vignette!==void 0&&(tn.uVig.value=t.vignette),Vt.traverse(xe=>{if(xe.userData.door)try{Tt(xe,typeof xe.userData.door=="string"?JSON.parse(xe.userData.door):xe.userData.door)}catch{St("puerta "+xe.name)}if(!xe.isMesh)return;let Je=Array.isArray(xe.material)?xe.material[0]:xe.material,ft=Tp(xe,/^ceil/i);wn.setFromObject(xe),wn.getCenter(en);let zt=ro(xe,"room");if(!zt){let Tn=I.roomAt(en.x,-en.z);zt=Tn&&Tn.id}let Ut=ro(xe,"lm");if(Ut&&(!Ae[Ut]||!xe.geometry.attributes.uv1)&&(Ut=null),Tp(xe,/^cap/i)){xe.material=fi("cap:"+Je.uuid,()=>_p(Je)),be.push(xe),xe.visible=!1;return}if(Fh(ro(xe,"exterior"))){xe.material=fi("ext:"+Je.uuid,()=>xp(Je,t.exteriorGain??1)),ht.push(xe);return}let Yt=Fh(ro(xe,"glass")),Xt=Fh(ro(xe,"emissive")),Kt=Lt(zt,en);xe.material=fi([Je.uuid,Ut,zt,Yt,Xt].join("|"),()=>gp(Je,{room:oe(Kt),lm:Ut?Ae[Ut]:null,glass:Yt,emissive:Xt,envLod:$e})),Yt&&(xe.renderOrder=5),ft&&Ee.push(xe),Yt||se.push(xe),xe.userData._ceil=ft});{let xe=new V,Je=new V,ft=new V;for(let zt of[...se]){let Ut=zt.geometry.attributes.position,Yt=zt.geometry.index,Xt=Yt?Yt.count:Ut.count,Kt=0;for(let Tn=0;Tn<Xt&&Kt<Rp;Tn+=3){let Pn=bi=>Yt?Yt.getX(Tn+bi):Tn+bi;xe.fromBufferAttribute(Ut,Pn(0)),Je.fromBufferAttribute(Ut,Pn(1)).sub(xe),ft.fromBufferAttribute(Ut,Pn(2)).sub(xe),Kt+=Je.cross(ft).length()/2}Kt<Rp&&ee.push(zt)}}E.add(Vt),E.traverse(xe=>{xe.updateMatrix(),xe.matrixAutoUpdate=!1}),E.updateMatrixWorld(!0);for(let xe of Y.values()){let Je=I.doors.find(ft=>ft.id===xe.id);xe.seg=Je,xe.name=Je&&Je.name||xe.id,xe.t=xe.target=xe.at==="closed"?0:1,ye(xe)}Nt();{let xe=new Set;for(let Je of Z)Je.metalnessMap&&(Je.metalness>0?xe.add(Je.metalnessMap.source):Je.metalnessMap=null);for(let Je of Z)for(let ft of[Je.roughnessMap,Je.normalMap])ft&&ft.format===ti&&!xe.has(ft.source)&&(ft===Je.normalMap||ft!==Je.map)&&(ft.format=Gi)}let Zi=new Map,Os=xe=>{!xe||xe.userData.im===void 0||(Zi.has(xe.userData.im)||Zi.set(xe.userData.im,new Set),Zi.get(xe.userData.im).add(xe))};for(let xe of Z){for(let Je of["map","roughnessMap","metalnessMap","normalMap","bumpMap","alphaMap","emissiveMap"])Os(xe[Je]);xe.uniforms&&xe.uniforms.tex&&Os(xe.uniforms.tex.value)}let Ec=T.capabilities.getMaxAnisotropy(),sr=[],ao=[...Zi.keys()].sort((xe,Je)=>xe-Je),ea=0;for(let xe of ao){let Je=`tx/${xe}`;if(!_.has(Je)){St(Je);continue}let ft=await ve(await ho(await _.get(Je),_.mime(Je)));me();for(let Xt of ht){let Kt=Xt.material.uniforms,Tn=Kt.tex.value;if(!Tn||Tn.userData.im!==xe)continue;let Pn=Kt.col.value;qe.drawImage(ft,0,0,32,16);let bi=qe.getImageData(0,0,32,16).data,ta=0;for(let na=0;na<bi.length;na+=4)ta+=.2126*Pn.r*(bi[na]/255)**2.2+.7152*Pn.g*(bi[na+1]/255)**2.2+.0722*Pn.b*(bi[na+2]/255)**2.2;sr.push(Kt.gain.value*ta/512)}let zt=[...Zi.get(xe)];zt[0].source.data=ft,zt[0].source.needsUpdate=!0;for(let Xt of zt)Xt.anisotropy=Math.min(L.aniso,Ec),Xt.needsUpdate=!0,T.initTexture(Xt),ce.push(Xt);let Ut=ft.width,Yt=ft.height;ft.close&&ft.close(),zt[0].source.data={width:Ut,height:Yt,close(){}},P(.55+.3*++ea/ao.length,"Preparando el 3D"),await(ea%3?lo():co())}{let xe=sr.filter(ft=>ft>.001),Je=_t.length?uo(_t):2;ae=t.exteriorReflect??vt(Je/(xe.length?uo(xe):.45),1,20)}w.eye=i.eye,Re(s.start||n.start),G.exp=Pe(),P(.88,"Preparando el 3D"),await co(),Fe();try{await Promise.race([T.compileAsync(E,C),new Promise(xe=>setTimeout(xe,25e3))])}catch{}return me(),P(.97),st(),await co(),me(),u=!0,Fe(),st(),Fs(),N(),P(1),Ht(),$h}function et(_){let P=new dc;return P.register(L=>(L.loadImageSource=function(H){let q=this.sourceCache;return q[H]!==void 0?q[H].then(le=>le.clone()):q[H]=Promise.resolve().then(()=>{let le=new ln;return le.userData.im=H,le})},{name:"imagenes_aparte"})),new Promise((L,H)=>P.parse(_.buffer,"",L,H))}function Tt(_,P){let L=P.id||_.name;_.updateMatrix(),Y.set(L,{id:L,node:_,type:P.type==="slide"?"slide":"hinge",at:P.at==="closed"?"closed":"open",dOpen:+P.open||0,dClosed:+P.closed||0,q0:_.quaternion.clone(),p0:_.position.clone(),t:1,target:1}),_.traverse(H=>{H.userData.doorId=L})}let It=new kn,yt=new V,B=_=>_*_*(3-2*_);function qt(_){let P=B(_.t),L=_.at==="open"?_.dClosed*(1-P):_.dOpen*P,H=_.node;_.type==="slide"?H.position.copy(_.p0).add(yt.set(L,0,0).applyQuaternion(_.q0)):H.quaternion.copy(_.q0).multiply(It.setFromAxisAngle(Ap,L)),H.updateMatrix(),H.updateMatrixWorld(!0)}let Dt=_=>_.seg?_.t===0?_.seg.seg_closed:_.t===1?_.seg.seg_open:null:null;function Ot(_,P){let[L,H]=_.seg.seg_closed,q=_.seg.seg_open[1],le=B(P);if(_.type==="slide")return[L,[H[0]+(q[0]-H[0])*le,H[1]+(q[1]-H[1])*le]];let Ae=Math.atan2(H[1]-L[1],H[0]-L[0]),Ke=Ae+Bs(Math.atan2(q[1]-L[1],q[0]-L[0])-Ae)*le,$e=Math.hypot(H[0]-L[0],H[1]-L[1]);return[L,[L[0]+Math.cos(Ke)*$e,L[1]+Math.sin(Ke)*$e]]}function ye(_){qt(_);let P=Dt(_);_.wait=!1,P?I.hits(w.x,w.y,P,.18+.01)?(I.setDoor(_.id,null),_.wait=!0):I.setDoor(_.id,P):I.setDoor(_.id,null),r.doors&&r.doors()}function kt(_,P){let L=P?1:0;_.target!==L&&(_.target=L,I.setDoor(_.id,null),P||Ye.delete(_.id),wi()&&(_.t=L,ye(_)),Ht())}let ke=(_,P)=>{_.t=_.target=P?1:0,ye(_)};function at(_){let P=!1;for(let L of Y.values())if(L.t!==L.target){let H=_/(L.type==="slide"?.8:.65),q=L.t<L.target?Math.min(L.target,L.t+H):Math.max(L.target,L.t-H);if(L.seg&&!D.doll){let le=Ot(L,L.t),Ae=Ot(L,q),Ke=Sn(w.x,w.y,le),$e=Sn(w.x,w.y,Ae);if($e<.2&&$e<Ke){L.held=(L.held||0)+_,P=!0,L.held>.5&&!fe&&(L.held=0,v([L]));continue}}L.held=0,L.t=q,q===L.target?ye(L):qt(L),P=!0}else L.wait&&Dt(L)&&!I.hits(w.x,w.y,Dt(L),.18+.02)&&(I.setDoor(L.id,Dt(L)),L.wait=!1);if(!fe&&!Ce&&Ye.size)for(let L of[...Ye]){let H=Y.get(L),q=it&&We.get(it);H&&!(q&&(q.doors||[]).includes(L))&&!Ps(H.seg,w.x,w.y,.22)&&kt(H,!1)}return P}function y(_){let P=I.grid(),L=null,H=1e9,[q,le]=I.ij(w.x,w.y),Ae=Math.ceil(1.6/I.c);for(let Ke=Math.max(0,le-Ae);Ke<=Math.min(I.h-1,le+Ae);Ke++)for(let $e=Math.max(0,q-Ae);$e<=Math.min(I.w-1,q+Ae);$e++){if(P[Ke*I.w+$e])continue;let[Ne,qe]=I.xy($e,Ke),_t=Math.hypot(Ne-w.x,qe-w.y);_t>=H||_.some(ze=>Ps(ze.seg,Ne,qe,.25))||I.los([w.x,w.y],[Ne,qe],I.base)&&(H=_t,L=[Ne,qe])}return L}function v(_){let P=y(_);return P?(it=null,_s([{k:"go",pts:[[w.x,w.y],P]}],!0),!0):!1}function W(_,P){let L=Y.get(_);if(!L)return!1;let H=P===void 0?L.target<.5:!!P;if(L.seg&&Ps(L.seg,w.x,w.y,.1)&&!D.doll){let q=y([L]);if(q)return it=null,_s([{k:"go",pts:[[w.x,w.y],q]},{k:"door",open:H?[_]:[],shut:H?[]:[_],keep:!0}],!0),H}return kt(L,H),H}let he=null,$=new hn,J={move:1,cur:1,adaptive:!0,n:0,sum:0,hi:0,base:16.7,hold:0,good:0,back:4e3,probe:null,up:0,low:0,other:1},we=()=>{let _=Mc[k];return Math.min(window.devicePixelRatio||1,_.dpr,Math.sqrt(_.max/(o*l)))};function te(){let _=Mc[k];Is.bicubic=_.bicubic&&t.lm_filter!=="bilinear",Is.glossTaps=_.gloss,Is.planar=_.planar,tn.tPlanar.value=null,tn.uPlanar.value.x=0,J.move=J.cur=1,!_.planar&&he&&(he.dispose(),he=null)}function re(_){if(!(!Mc[_]||_===k)){k=_,te();for(let P of Z)P.needsUpdate=!0;Se(1,!0),Ht()}}function Se(_,P){!P&&Math.abs(_-J.cur)<.01||(J.cur=_,T.setPixelRatio(we()*_),T.setSize(o,l,!1))}function Fe(){let _=o/l;o=Math.max(1,e.clientWidth),l=Math.max(1,e.clientHeight),T&&(Se(J.cur,!0),M.aspect=o/l,M.updateProjectionMatrix(),f.setAttribute("viewBox",`0 0 ${o} ${l}`),D.doll&&je(Math.abs(Math.log(o/l/_))>.2),Ht())}async function N(){let _=[],P=0;for(let L=0;L<14;L++)await new Promise(H=>{let q=!1,le=Ae=>{q||(q=!0,P&&Ae&&_.push(Ae-P),P=Ae||0,H())};requestAnimationFrame(le),setTimeout(()=>le(0),120)});_.sort((L,H)=>L-H),_.length>5&&(J.base=vt(_[Math.floor(_.length*.3)],8,34))}function ne(_){if(!J.adaptive||_>250||(J.n++,J.sum+=_,J.hi=Math.max(J.hi,_),J.n<20))return;let P=(J.sum-J.hi)/(J.n-1);J.n=J.sum=J.hi=0;let L=performance.now(),H=Math.max(J.base,1e3/60);if(J.probe&&J.probe.n<3&&P>J.probe.avg*.93&&++J.probe.n>=3){J.move=J.probe.from,J.base=Math.min(P,50),J.probe=null,J.hold=L+2e4;return}P>H*1.2?(J.probe||(J.probe={from:J.move,avg:P,n:0}),J.move=vt(J.move*vt(Math.sqrt(H*1.05/P),.72,.93),.45,1),L-J.up<5e3&&(J.back=Math.min(J.back*2,6e4)),J.hold=L+J.back,J.good=0,J.move<.6&&!D.doll&&Ep[k]&&s.canDrop&&++J.low>=3&&(J.low=0,re(Ep[k]))):(J.probe=null,P<H*1.08&&J.move<1&&L>J.hold&&++J.good>=3&&(J.move=Math.min(1,J.move*1.08),J.up=L,J.good=0))}let ge=new ot,_e=new ai,Me=new At,Ie=new At,Qe=new ut;function pe(_){T.getDrawingBufferSize(Qe);let P=Math.max(16,Math.round(Qe.x*.5)),L=Math.max(16,Math.round(Qe.y*.5));he?(he.width!==P||he.height!==L)&&he.setSize(P,L):he=new En(P,L,{type:Yn,generateMipmaps:!0,minFilter:_i,magFilter:Zt,colorSpace:_n}),_.updateMatrixWorld();let H=_.matrixWorld.elements;$.position.set(H[12],-H[13],H[14]),$.up.set(H[4],-H[5],H[6]),yt.set(H[12]-H[8],-(H[13]-H[9]),H[14]-H[10]),$.lookAt(yt),$.updateMatrixWorld(),$.projectionMatrix.copy(_.projectionMatrix),tn.uPlanarM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply($.projectionMatrix).multiply($.matrixWorldInverse),_e.setFromNormalAndCoplanarPoint(Ap,yt.set(0,.006,0)).applyMatrix4($.matrixWorldInverse),Me.set(_e.normal.x,_e.normal.y,_e.normal.z,_e.constant);let q=$.projectionMatrix.elements;Ie.set((Math.sign(Me.x)+q[8])/q[0],(Math.sign(Me.y)+q[9])/q[5],-1,(1+q[10])/q[14]),Me.multiplyScalar(2/Me.dot(Ie)),q[2]=Me.x,q[6]=Me.y,q[10]=Me.z+1,q[14]=Me.w,$.projectionMatrixInverse.copy($.projectionMatrix).invert();let le=T.getRenderTarget();tn.uPass.value=1,tn.uPlanar.value.x=0,tn.tPlanar.value=null,Bt.visible=!1,T.setRenderTarget(he),T.setClearColor(0,0),T.clear(),T.render(E,$),T.setRenderTarget(le),Bt.visible=!0,tn.uPass.value=0,tn.tPlanar.value=he.texture,tn.uPlanar.value.set(1,L,Math.tan(_.fov*Rn/2),Math.max(0,Math.floor(Math.log2(Math.max(P,L)))-2))}let pt=()=>{let _=o/l,P=Math.tan(i.fov*Rn/2)*(_<1.25?Math.pow(1.25/_,.36):1)/w.zoom;return vt(2*Math.atan(P)/Rn,18,104)};function Xe(){return D.doll?M:(C.position.set(w.x,w.eye,-w.y),C.rotation.set(w.pitch,-w.yaw,0,"YXZ"),C.fov=pt(),C.aspect=o/l,C.updateProjectionMatrix(),C.updateMatrixWorld(),C)}function Pe(){if(!i.auto||D.doll)return 1;let _=I.roomAt(w.x,w.y),P=_&&ie[_.id],L=P?P.uAvg.value:{x:Le,y:0},H=Math.max(.001,L.x*G.day+L.y*G.lamp);return I.rooms.some(q=>q.exposure>0)?(_&&_.exposure>0?_.exposure:1)*(t.lightAdaptation!==!1?vt(Math.pow(Math.max(.001,L.x)/H,.4),.7,1.8):1):vt(Math.pow(Le/H,.55),.55,2.6)}function st(_){let P=Xe();T.info.reset(),T.toneMappingExposure=Be*Math.pow(2,i.exp)*G.exp,tn.uK.value.set(G.day,G.lamp,1);{let le=.03*vt(1-G.day-G.lamp,0,1);tn.uAmb.value.set(le*.8,le*.95,le*1.35)}let L=1/(Be*Math.pow(G.exp,.8));T.getDrawingBufferSize(tn.uRes.value),Is.planar&&!D.doll&&P.rotation.x<P.fov*Rn/2?(tn.uExt.value=ae,pe(P)):tn.uPlanar.value.x=0,tn.uExt.value=L,D.doll?T.setClearColor(15001830,1):T.setClearColor(ge.setHex(10465988).multiplyScalar(vt(G.day,0,1.2)),1);let q=tn.uVig.value;(D.doll||_)&&(tn.uVig.value=0),tn.uLite.value=D.doll&&!_?1:0,T.render(E,P),tn.uVig.value=q}let bt=0,Jt=0,li=!0,Pi=0,ms=0,Un=!1;function Ht(){li=!0,!bt&&u&&!c&&!Un&&(Jt=0,bt=requestAnimationFrame(ui))}function ci(){!bt&&u&&!c&&!Un&&(Jt=0,bt=requestAnimationFrame(ui))}function ui(_){if(bt=0,!u||c||Un)return;let P=Jt?Math.min(.1,(_-Jt)/1e3):1/60,L=Mi(P);L?(Jt&&ne(_-Jt),Se(J.move),Pi=_):J.cur<1&&_-Pi>(D.doll?700:160)&&!(D.doll&&m.held)&&(Se(1),li=!0),(L||li)&&(li=!1,st(),Fs(),ms++),Jt=_,L||J.cur<1||li?bt=requestAnimationFrame(ui):(Jt=0,r.still&&r.still())}let Fn=new Set,Kn=(..._)=>_.some(P=>Fn.has(P));function Mi(_){let P=en=>1-Math.exp(-_*en),L=at(_),H=(en,fi,Zi)=>{let Os=fi-G[en];Math.abs(Os)>.0015?(G[en]+=Os*P(Zi),L=!0):G[en]=fi};if(H("day",i.day,9),H("lamp",i.lamps?1:0,9),H("exp",Pe(),3.75),w.eye!==i.eye){let en=i.eye-w.eye;Math.abs(en)<.001?w.eye=i.eye:(w.eye+=en*P(12),L=!0)}if(D.doll)return m.update(_)&&(L=!0),L;Math.abs(w.zoomT-w.zoom)>.002?(w.zoom+=(w.zoomT-w.zoom)*P(14),L=!0):w.zoom=w.zoomT;let q=(Kn("ArrowRight","KeyE")?1:0)-(Kn("ArrowLeft","KeyQ")?1:0);w.turn+=(q*1.5-w.turn)*P(10),Math.abs(w.turn)>.004?(bn(w.turn*_),L=!0):w.turn=0;let le=s.sensors&&s.sensors.target(_),Ae=D.locked?1:P(28);if(le){w.yawT=w.yaw+Bs(le.yaw-w.yaw),w.pitchT=le.pitch;let en=Math.abs(w.yawT-w.yaw)+Math.abs(w.pitchT-w.pitch);Ae=P(15+260*en),le.settling&&(L=!0),en<35e-5&&(Ae=0)}let Ke=w.yawT-w.yaw,$e=w.pitchT-w.pitch;Ae&&Math.abs(Ke)+Math.abs($e)>1e-4&&(w.yaw+=Ke*Ae,w.pitch+=$e*Ae,L=!0);let Ne=(Kn("KeyW","ArrowUp")?1:0)-(Kn("KeyS","ArrowDown")?1:0),qe=(Kn("KeyD")?1:0)-(Kn("KeyA")?1:0),_t=Math.hypot(Ne,qe);_t&&xs&&(fe||Ce)?Ne=qe=0:_t&&(ni(),Ne/=_t,qe/=_t);let ze=Kn("ShiftLeft","ShiftRight")?2.8:1.4,wt=Math.sin(w.yaw),Lt=Math.cos(w.yaw),Vt=P(Ne||qe?9:11);w.vx+=((wt*Ne+Lt*qe)*ze-w.vx)*Vt,w.vy+=((Lt*Ne-wt*qe)*ze-w.vy)*Vt;let jt=w.vx*_,wn=w.vy*_;if(Math.hypot(w.vx,w.vy)<.008&&(w.vx=w.vy=0,jt=wn=0),Math.abs(w.wheel)>.002){let en=w.wheel*P(11);w.wheel-=en,jt+=wt*en,wn+=Lt*en}else w.wheel=0;if(jt||wn){if(L=!0,it=null,gs(jt,wn),fe)return L;Ls(w.x+jt*6,w.y+wn*6)&&(jt=wn=0);let[en,fi]=I.move(w.x,w.y,jt,wn);Math.hypot(en-w.x,fi-w.y)<Math.hypot(jt,wn)*.02&&(w.wheel*=.3),w.x=en,w.y=fi}return(fe||Ce)&&(L=!0,Si(_)),L}function gs(_,P){let L=Math.hypot(_,P);if(L<1e-5)return;let H=le=>[w.x+_/L*le,w.y+P/L*le],q=[w.x,w.y];for(let le of Y.values())if(!(!le.seg||le.t!==le.target)){if(le.t===0)!a.has(le.id)&&so([q,H(.55)],[le.seg]).open.length&&W(le.id,!0);else if(a.has(le.id)&&!so([q,H(.9)],[le.seg]).open.length&&so([q,H(.9)],[le.seg]).shut.length){let Ae=le.seg.seg_open[0][0]+le.seg.seg_open[1][0]-2*w.x,Ke=le.seg.seg_open[0][1]+le.seg.seg_open[1][1]-2*w.y;Ae*_+Ke*P>0&&(!Ps(le.seg,w.x,w.y,.1)||Sn(w.x,w.y,le.seg.seg_open)<.3)&&W(le.id,!1)}}}let Ls=(_,P)=>{for(let L of Y.values())if(L.seg&&L.target===0&&L.t>0&&Ps(L.seg,_,P,.16)&&!Ps(L.seg,w.x,w.y,.02))return!0;return!1};function bn(_){s.sensors&&s.sensors.on?s.sensors.drag(_):w.yawT+=_}function ni(){(fe||Ce)&&(fe=null,Ce=null)}let xs=!1;function _s(_,P=!1){if(xs=P,w.wheel=w.vx=w.vy=0,Ce=null,fe=_.slice(),Ft.visible=!1,wi())for(;fe;)Si(9);Ht()}function Si(_){if(Ce){Ce.t+=_;let L=vt(Ce.t/Ce.T,0,1),q=L*L*L*(L*(6*L-15)+10)*Ce.L,le=Ce.pts,Ae=0;for(;Ae<le.length-2&&q>Ce.d[Ae];)q-=Ce.d[Ae++];let Ke=Ce.d[Ae]?Math.min(1,q/Ce.d[Ae]):1;if(w.x=le[Ae][0]+(le[Ae+1][0]-le[Ae][0])*Ke,w.y=le[Ae][1]+(le[Ae+1][1]-le[Ae][1])*Ke,L<1)return;Ce=null}let P=fe&&fe[0];if(!P){fe=null;return}if(P.k==="go"){fe.shift();let L=ir(P.pts),H=L.slice(1).map((le,Ae)=>Math.hypot(le[0]-L[Ae][0],le[1]-L[Ae][1])),q=H.reduce((le,Ae)=>le+Ae,0);if(q<.01)return Si(0);Ce={pts:L,d:H,L:q,t:0,T:vt(.45+q/2.1,.6,4.2)},wi()&&(Ce.T=.01);return}if(P.k==="door"){let L=!0;for(let[H,q]of[[P.open,1],[P.shut,0]])for(let le of H){let Ae=Y.get(le);Ae&&(Ae.target!==q&&(q&&a.has(le)&&!P.keep&&Ye.add(le),kt(Ae,!!q)),(Ae.type==="slide"&&q?Ae.t<.85:Ae.t!==q)&&(L=!1))}P.t=(P.t||0)+_,(L||P.t>3)&&(fe.shift(),_||Si(0));return}if(P.k==="face"){fe.shift(),s.sensors&&s.sensors.on||(w.yawT=w.yaw+Bs(P.yaw-w.yaw),w.pitchT=P.pitch??-.1);return}P.k==="end"&&(fe.shift(),P.fn()),fe&&!fe.length&&(fe=null)}function ir(_){if(_.length<3)return _;let P=[_[0]];for(let L=1;L<_.length-1;L++){let H=_[L-1],q=_[L],le=_[L+1],Ae=Math.hypot(H[0]-q[0],H[1]-q[1]),Ke=Math.hypot(le[0]-q[0],le[1]-q[1]),$e=Math.min(.22,Ae*.45,Ke*.45);if($e<.03){P.push(q);continue}let Ne=[q[0]+(H[0]-q[0])/Ae*$e,q[1]+(H[1]-q[1])/Ae*$e],qe=[q[0]+(le[0]-q[0])/Ke*$e,q[1]+(le[1]-q[1])/Ke*$e];for(let _t=0;_t<=5;_t++){let ze=_t/5;P.push([(1-ze)**2*Ne[0]+2*ze*(1-ze)*q[0]+ze*ze*qe[0],(1-ze)**2*Ne[1]+2*ze*(1-ze)*q[1]+ze*ze*qe[1]])}}return P.push(_[_.length-1]),P}let Ds=()=>{if(it){let _=We.get(it);if(Math.hypot(_.x-w.x,_.y-w.y)<.14)return _}for(let _ of We.values())if(Math.hypot(_.x-w.x,_.y-w.y)<.14)return _;return null},Ki=()=>[...Y.values()].filter(_=>_.seg&&_.target===1&&!a.has(_.id)&&!I.openGhost.has(_.id)).map(_=>_.seg.seg_open);function b(_,P={}){let{open:L,shut:H}=so(_,I.doors),q=[...new Set([...L,...P.open||[]])],le=H.filter($e=>!q.includes($e)&&Y.get($e)&&Y.get($e).target===1),Ae=[...q.filter($e=>Y.get($e)&&Y.get($e).t<1),...le].map($e=>Y.get($e)),Ke=[];if(Ae.some($e=>Ps($e.seg,w.x,w.y,.1))){let $e=y(Ae);if($e){Ke.push({k:"go",pts:[[w.x,w.y],$e]});let Ne=I.planGrid([...Ki(),...q.map(qe=>Y.get(qe)).filter(qe=>qe&&qe.seg).map(qe=>qe.seg.seg_open)]);_=I.path($e,_[_.length-1],Ne)||[$e,..._]}}return(q.length||le.length)&&Ke.push({k:"door",open:q,shut:le}),Ke.push({k:"go",pts:_}),P.face!==void 0&&Ke.push({k:"face",yaw:P.face,pitch:P.pitch}),Ke.push({k:"end",fn:()=>{it=P.node||null,r.arrive&&r.arrive(it)}}),w.zoomT=1,_s(Ke),!0}function F(_,P,L=[]){let H=I.planGrid([...Ki(),...L.map(q=>Y.get(q)).filter(q=>q&&q.seg).map(q=>q.seg.seg_open)]);return I.path([w.x,w.y],[_,P],H)}function Q(_){let P=We.get(_);if(!P)return!1;let L=Ds(),H=null,q=L&&n.edges.find(le=>le.a===L.id&&le.b===_||le.b===L.id&&le.a===_);if(L&&L.id===_)return!0;if(q){let le=q.a===L.id?q.via:q.via.slice().reverse();H=[[w.x,w.y],...le,[P.x,P.y]]}else H=F(P.x,P.y,P.doors);return H?b(H,{node:_,open:P.doors,face:P.doors?P.yaw:void 0,pitch:P.doors?-.12:void 0}):(r.hint&&r.hint("Desde aquí no se puede llegar a ese punto.",2400),!1)}function K(_,P){let L=F(_,P);return L?b(L):(r.hint&&r.hint("Desde aquí no se puede llegar a ese punto.",2400),!1)}function X(){let _=[],P=Ds(),L=I.planGrid(Ki()),H=I.roomAt(w.x,w.y),q=[w.x,w.y],le=Ne=>Math.atan2(Ne[0]-w.x,Ne[1]-w.y),Ae=Ne=>t.rooms.find(qe=>qe.id===Ne),Ke=(Ne,qe,_t)=>{let ze=Ae(Ne.room),wt=!H||ze.id!==H.id,Lt=Ne.label||(wt?ze.short||ze.name:"");_.push({key:Ne.id,ang:le(qe),label:Lt,name:`Ir a ${Lt||ze.name}${Ne.doors?" ("+ze.name.toLowerCase()+")":""}${Lt?"":", más adelante"}`,w:_t,go:()=>Q(Ne.id)})},$e=Ne=>{let qe=I.doors.filter(_t=>Ne.doors.includes(_t.id));return[0,1].map(_t=>qe.reduce((ze,wt)=>ze+(wt.seg_closed[0][_t]+wt.seg_closed[1][_t])/2,0)/qe.length)};if(P)for(let Ne of n.edges){if(Ne.a!==P.id&&Ne.b!==P.id)continue;let qe=We.get(Ne.a===P.id?Ne.b:Ne.a),_t=Ne.a===P.id?Ne.via:Ne.via.slice().reverse();Ke(qe,qe.doors?$e(qe):Ne.mid||_t.find(ze=>Math.hypot(ze[0]-w.x,ze[1]-w.y)>.35)||[qe.x,qe.y],0)}else{let Ne=(ze,wt)=>I.los(ze,wt,L),qe=n.nodes.filter(ze=>!ze.doors&&H&&ze.room===H.id&&Ne(q,[ze.x,ze.y])).map(ze=>({n:ze,d:Math.hypot(ze.x-w.x,ze.y-w.y)}));for(let{n:ze,d:wt}of qe)wt>.45&&Ke(ze,[ze.x,ze.y],wt);for(let{n:ze,d:wt}of qe)for(let Lt of n.edges){if(Lt.a!==ze.id&&Lt.b!==ze.id)continue;let Vt=We.get(Lt.a===ze.id?Lt.b:Lt.a),jt=Lt.a===ze.id?Lt.via:Lt.via.slice().reverse();if(Vt.room===ze.room&&!Vt.doors)continue;let wn=Vt.doors?$e(Vt):Lt.mid?Lt.mid:jt.length?jt[Math.min(1,jt.length-1)]:[Vt.x,Vt.y];Ke(Vt,wn,wt+.2)}_.sort((ze,wt)=>ze.w-wt.w);let _t=[];for(let ze of _)_t.some(wt=>wt.key===ze.key||Math.abs(Bs(wt.ang-ze.ang))<(ze.label&&!wt.label?.35:.6))||_t.push(ze);if(_.length=0,_.push(..._t.slice(0,6)),!_.length){let ze=null;for(let Lt of n.nodes)if(!Lt.doors){let Vt=Math.hypot(Lt.x-w.x,Lt.y-w.y);(!ze||Vt<ze.d)&&(ze={n:Lt,d:Vt})}let wt=ze&&I.path(q,[ze.n.x,ze.n.y],L);wt&&wt.length>1&&Ke(ze.n,wt[1],0)}}return _.sort((Ne,qe)=>Ne.ang-qe.ang)}function Te(_){if(wi()||!u||Un){_(),Ht();return}let P=d;P.width=h.width,P.height=h.height,st(),P.getContext("2d").drawImage(h,0,0),P.style.transition="none",P.style.opacity=1,_(),Ht(),requestAnimationFrame(()=>requestAnimationFrame(()=>{P.style.transition="opacity .32s ease",P.style.opacity=0,setTimeout(()=>{P.style.opacity==="0"&&(P.width=P.height=1)},420)}))}function Ge(_,P,L,H){let q=Number.isFinite(_)&&Number.isFinite(P),le=()=>{let Ke=null,$e=1e9;for(let Ne of We.values()){let qe=Ne.doors?1e8:Math.hypot(Ne.x-(q?_:0),Ne.y-(q?P:0));qe<$e&&($e=qe,Ke=Ne)}return[Ke.x,Ke.y]},Ae=q&&I.nearestFree(_,P,I.base,.6)||le();fe=Ce=null,w.wheel=w.vx=w.vy=w.turn=0,w.zoom=w.zoomT=1,w.x=Ae[0],w.y=Ae[1],L!==void 0&&(w.yaw=w.yawT=L,s.sensors&&s.sensors.on||(w.pitch=w.pitchT=vt(H??0,-1.45,1.45)),s.sensors&&(s.sensors.anchor=!0)),it=null,G.exp=Pe();for(let Ke of Y.values())Ke.t===Ke.target&&ye(Ke)}function Re(_){if(typeof _=="string"){let P=We.get(_);Ge(P.x,P.y,P.yaw,P.doors?-.12:-.05),it=P.id;for(let L of P.doors||[])Ye.add(L),ke(Y.get(L),!0)}else Ge(_.x,_.y,_.yaw,_.pitch)}function Ue(_,P){let L=n.nodes.find(q=>q.room===_);if(!L)return!1;let H=()=>{D.doll&&rt(!1,!0),Re(L.id)};return P||u?Te(H):H(),!0}function je(_){let[P,L,H,q]=I.bounds,le=Math.min(l*.45,s.inset()+8),Ae=Math.min(l*.25,78),Ke=new V(-.2,.86,.5).normalize(),$e=new V((P+H)/2,.6,-(L+q)/2);if(!_)return;let Ne=[];for(let wt of I.rooms)for(let[Lt,Vt]of wt.poly)for(let jt of[-.6,2.7])Ne.push(new V(Lt,jt,-Vt));let qe=new V,_t=14,ze=$e.clone();for(let wt=0;wt<14;wt++){M.position.copy(ze).addScaledVector(Ke,_t),M.lookAt(ze),M.updateMatrixWorld();let Lt=1e9,Vt=-1e9,jt=1e9,wn=-1e9;for(let ao of Ne){qe.copy(ao).project(M);let ea=(qe.x*.5+.5)*o,xe=(.5-qe.y*.5)*l;Lt=Math.min(Lt,ea),Vt=Math.max(Vt,ea),jt=Math.min(jt,xe),wn=Math.max(wn,xe)}let en=Math.max((Vt-Lt)/Math.max(80,o-36),(wn-jt)/Math.max(80,l-Ae-le-16));_t*=1+(en-1)*.9;let fi=2*_t*Math.tan(16*Rn)/l,Zi=((Lt+Vt)/2-o/2)*fi,Os=((jt+wn)/2-(Ae+l-le)/2)*fi,Ec=new V().setFromMatrixColumn(M.matrixWorld,0),sr=new V().setFromMatrixColumn(M.matrixWorld,1);ze.addScaledVector(Ec,Zi*.9),sr.y=0,sr.normalize(),ze.addScaledVector(sr,-Os*1.05)}m.min=3,m.max=_t*1.6,m.set(ze,Ke,_t)}function rt(_,P){if(_===D.doll)return;let L=()=>{D.doll=_;{let H=J.move;J.move=J.other,J.other=H,J.n=J.sum=J.hi=J.good=0,J.probe=null}for(let H of ee)H.visible=!_;ni(),Vh();for(let H of Ee)H.visible=!_;for(let H of be)H.visible=_;for(let H of ht)H.visible=!_;Ft.visible=!1,m.enabled=_,Fn.clear(),_&&je(!0),G.exp=Pe(),de(_),r.doll&&r.doll(_)};P?L():Te(L)}let gt=_=>_.areaPlan??_.area;function U(_){let P=_[0],L=-1,H=_.map(Ne=>Ne[0]),q=_.map(Ne=>Ne[1]),le=Math.min(...H),Ae=Math.max(...H),Ke=Math.min(...q),$e=Math.max(...q);for(let Ne=1;Ne<16;Ne++)for(let qe=1;qe<16;qe++){let _t=le+(Ae-le)*Ne/16,ze=Ke+($e-Ke)*qe/16,wt=I.rooms.find(Vt=>Vt.poly===_);if(wt&&I.roomAt(_t,ze)!==wt)continue;let Lt=1e9;for(let Vt=0,jt=_.length-1;Vt<_.length;jt=Vt++)Lt=Math.min(Lt,Sn(_t,ze,[_[Vt],_[jt]]));Lt>L&&(L=Lt,P=[_t,ze])}return P}let j=[];function de(_){if(j.forEach(P=>P.remove()),j=[],!!_)for(let P of I.rooms.slice().sort((L,H)=>H.area-L.area)){if((P.area||0)<3)continue;let L=U(P.poly),H=ue("div",{class:"rl"},[ue("b",{text:P.short||P.name}),ue("span",{text:cn(gt(P))+" m²"})]);H.p=[L[0],.9,-L[1]],x.append(H),j.push(H)}}let Oe=new Ba,Ze=new ut,Ft,Ve,Bt;function Nt(){Bt=new oi;let _=(P,L,H)=>{let q=new vn(new Ca(P,L,48).rotateX(-Math.PI/2),new Jn({color:16777215,transparent:!0,opacity:H,toneMapped:!1,depthWrite:!1}));return q.renderOrder=9,q.visible=!1,q.matrixAutoUpdate=!1,Bt.add(q),q};Ft=_(.14,.17,.9),Ve=_(.001,.05,.9),E.add(Bt),m=new mc(M,h,Ht,wi);{let[P,L,H,q]=I.bounds;m.box=[P,H,-q,-L]}h.style.touchAction="none"}function gn(_){for(let P of[Ft,Ve])P.visible=!!_,_&&(P.position.set(_.x,_.y+.005,_.z),P.updateMatrix(),P.updateMatrixWorld(!0))}function fn(_,P){let L=D.doll?M:C;D.doll||Xe(),Ze.set(_/o*2-1,-(P/l)*2+1),Oe.setFromCamera(Ze,L);let H=Oe.intersectObjects(D.doll?se.filter(q=>!q.userData._ceil):se,!1);for(let q of H){let le=q.object.material;if(le.transparent&&!q.object.userData.doorId&&le.opacity<.5)continue;let Ae=q.face.normal.clone().transformDirection(q.object.matrixWorld);if(Ae.dot(Oe.ray.direction)>0){if(le.side===xi)continue;Ae.negate()}return{p:q.point,n:Ae,o:q.object,d:q.distance,face:q.face}}return null}let Ns=_=>_&&_.n.y>.85&&_.p.y<.12;function hi(_,P){if(g.hit(_,P,D.locked?60:30))return g.toggle(),"luces";let L=fn(_,P);if(D.measure)return Up(L,_,P);if(!L)return null;if(D.doll){let H=I.roomAt(L.p.x,-L.p.z);return H?(r.enter&&r.enter(H.id),"enter"):null}if(L.o.userData.doorId&&L.d<6){let H=L.o.userData.doorId,q=W(H);return Ye.delete(H),r.hint&&r.hint(`${Y.get(H).name}: ${q?"puerta abierta":"puerta cerrada"}`,1500),"door"}if(Ns(L)){let H=K(L.p.x,-L.p.z);return H&&!wi()&&gn(L.p),H?"floor":null}return null}let pn=new Map,lt=null,nn=0,xn=null,Wt=0,on=4;function di(_,P){let L=Xe().fov*Rn/l*1.15;bn(-_*L),s.sensors&&s.sensors.on||(w.pitchT=vt(w.pitchT+P*L,-1.45,1.45)),Ht()}let Us=_=>{let P=e.getBoundingClientRect();return[_.clientX-P.left,_.clientY-P.top]},Qr={pointerdown(_){if(!u)return;let P=p.find(_.target);if(!(_.target!==h&&!P)){if(D.doll){lt={x:_.clientX,y:_.clientY,t:performance.now(),moved:!1,b:_.button},pn.set(_.pointerId,Us(_));return}if(P||h.focus({preventScroll:!0}),pn.set(_.pointerId,Us(_)),pn.size===1?lt={x:_.clientX,y:_.clientY,t:performance.now(),moved:!1,b:_.button,arrow:P}:(lt&&(lt.moved=!0),nn=0),!D.locked)try{e.setPointerCapture(_.pointerId)}catch{}P&&P.p.classList.add("hot")}},pointermove(_){if(!u)return;if(D.locked){if(!_.movementX&&!_.movementY)return;bn(_.movementX*.0021),w.pitchT=vt(w.pitchT-_.movementY*.0021,-1.45,1.45),Ht(),D.measure&&Hh(o/2,l/2);return}let P=pn.get(_.pointerId),L=Us(_);if(!P){_.pointerType==="mouse"&&_.target===h&&Hh(...L);return}if(pn.set(_.pointerId,L),lt&&!lt.moved&&Math.hypot(_.clientX-lt.x,_.clientY-lt.y)>(_.pointerType==="touch"?9:4)&&(lt.moved=!0,lt.arrow&&lt.arrow.p.classList.remove("hot"),Ce||gn(null),e.classList.add("drag")),!D.doll){if(pn.size===1)lt&&lt.moved&&di(L[0]-P[0],L[1]-P[1]);else if(pn.size===2){let[H,q]=[...pn.values()],le=Math.hypot(H[0]-q[0],H[1]-q[1]);nn&&(w.zoomT=vt(w.zoomT*le/nn,.75,2.6),w.zoom=w.zoomT,Ht()),nn=le}}},up(_){let P=pn.delete(_.pointerId);if(pn.size<2&&(nn=0),pn.size)return;e.classList.remove("drag");let L=lt;if(lt=null,!!L&&(L.arrow&&L.arrow.p.classList.remove("hot"),!(!P||L.moved||_.type!=="pointerup"||L.b!==0||performance.now()-L.t>700))){if(L.arrow){L.arrow.go();return}D.locked?hi(o/2,l/2):hi(...Us(_))}},wheel(_){if(!u||D.doll){_.target===h&&_.preventDefault();return}_.preventDefault();let P=_.deltaMode===1?16:_.deltaMode===2?l:1;if(_.ctrlKey){w.zoomT=vt(w.zoomT*Math.exp(-_.deltaY*P*.008),.75,2.6),Ht();return}ni(),gn(null),w.wheel=vt(w.wheel+vt(_.deltaY*P,-120,120)*.0038*_y,-2.2,2.2),Math.abs(_.deltaX)>Math.abs(_.deltaY)&&bn(vt(_.deltaX*P,-80,80)*.0016),Ht()}},kh=[],On=(_,P,L,H)=>{_.addEventListener(P,L,H),kh.push(()=>_.removeEventListener(P,L,H))};On(e,"pointerdown",Qr.pointerdown),On(e,"pointermove",Qr.pointermove),On(e,"pointerup",Qr.up),On(e,"pointercancel",Qr.up),On(e,"wheel",Qr.wheel,{passive:!1}),On(e,"contextmenu",_=>_.preventDefault()),On(e,"pointerleave",()=>{Ft&&Ft.visible&&!Ce&&(gn(null),Ht())});let Tc=0;On(e,"gesturestart",_=>{_.preventDefault(),Tc=w.zoomT}),On(e,"gesturechange",_=>{_.preventDefault(),Tc&&!D.doll&&!pn.size&&(w.zoomT=vt(Tc*_.scale,.75,2.6),Ht())}),On(e,"gestureend",_=>_.preventDefault());function Dp(_,P){Ze.set(_/o*2-1,-(P/l)*2+1),Oe.setFromCamera(Ze,M);let{origin:L,direction:H}=Oe.ray,q=H.y<-.001?-L.y/H.y:-1;return q>0?I.roomAt(L.x+H.x*q,-(L.z+H.z*q)):null}function Hh(_,P){let L=performance.now();if(xn){xn.x=_,xn.y=P;return}xn={x:_,y:P},setTimeout(()=>{let H=xn;if(xn=null,Wt=performance.now(),lt||!u||c||Un||Ce||fe)return;if(D.doll&&!D.measure){h.classList.toggle("door",!!Dp(H.x,H.y));return}let q=fn(H.x,H.y);if(on=performance.now()-Wt,h.classList.toggle("door",!!(q&&!D.measure&&(D.doll||q.o.userData.doorId))),D.measure){sn.b=Gh(q,H.x,H.y),Fs();return}let le=Ft.visible,Ae=!D.doll&&!D.locked&&Ns(q);gn(Ae?q.p:null),(Ae||le)&&Ht()},vt(Wt+Math.max(33,on*5)-L,0,400))}function Vh(){document.pointerLockElement&&document.exitPointerLock()}function Np(){if(h.requestPointerLock)try{let _=h.requestPointerLock();_&&_.catch&&_.catch(()=>{})}catch{}}On(document,"pointerlockchange",()=>{D.locked=document.pointerLockElement===h,e.classList.toggle("locked",D.locked),gn(null),D.locked&&r.hint&&r.hint("Mueve el ratón para mirar. Pulsa Esc para soltarlo.",3e3),Ht()});let sn={items:[],a:null,b:null};function Gh(_,P,L){if(!_)return null;let H=D.doll?M:C,q=_.o.geometry.attributes.position,le=null,Ae=14;for(let Ke of[_.face.a,_.face.b,_.face.c]){let $e=new V().fromBufferAttribute(q,Ke).applyMatrix4(_.o.matrixWorld),Ne=$e.clone().project(H),qe=Math.hypot((Ne.x*.5+.5)*o-P,(.5-Ne.y*.5)*l-L);qe<Ae&&(Ae=qe,le=$e)}return{p:le||_.p.clone(),n:_.n.clone()}}function Up(_,P,L){let H=Gh(_,P,L);return H?(sn.a?(sn.items.push([sn.a,H]),sn.a=sn.b=null,r.hint&&r.hint("Marca otros dos puntos para medir de nuevo.",0)):(sn.a=H,sn.b=null,r.hint&&r.hint("Ahora marca el segundo punto.",0)),Fs(),"measure"):null}let Fp=(_,P)=>{let L=P.p.clone().sub(_.p),H={total:L.length(),h:Math.hypot(L.x,L.z),v:Math.abs(L.y),gap:null};if(Math.abs(_.n.dot(P.n))>.995){let q=Math.abs(L.dot(_.n));q>.02&&Math.abs(q-H.total)>.004&&(H.gap=q)}return H};function Op(_){D.measure=_,e.classList.toggle("measure",_),sn.a=sn.b=null,_?(gn(null),r.hint&&r.hint("Marca el primer punto sobre cualquier superficie.",0)):(sn.items=[],r.hint&&r.hint("")),Ht()}let Li=new V,$i=new V;function Wh(_,P,L){Li.copy(_).applyMatrix4(L.matrixWorldInverse),$i.copy(P).applyMatrix4(L.matrixWorldInverse);let H=-.05;return Li.z>H&&$i.z>H?null:(Li.z>H?Li.lerp($i,(Li.z-H)/(Li.z-$i.z)):$i.z>H&&$i.lerp(Li,($i.z-H)/($i.z-Li.z)),[Li,$i].map(q=>(q.applyMatrix4(L.projectionMatrix),[(q.x*.5+.5)*o,(.5-q.y*.5)*l])))}function Bp(_){f.replaceChildren(),x.querySelectorAll(".ml").forEach(H=>H.remove());let P=[...sn.items];sn.a&&sn.b&&P.push([sn.a,sn.b]);let L=H=>f.append(nt("circle",{cx:H[0].toFixed(1),cy:H[1].toFixed(1),r:5,class:"md"}));for(let[H,q]of P){let le=Wh(H.p,q.p,_);if(!le)continue;let[Ae,Ke]=le,$e=`M${Ae[0].toFixed(1)} ${Ae[1].toFixed(1)}L${Ke[0].toFixed(1)} ${Ke[1].toFixed(1)}`;f.append(nt("path",{d:$e,class:"m0"}),nt("path",{d:$e,class:"m1"})),L(Ae),L(Ke);let Ne=Fp(H,q),qe=ue("div",{class:"ml"},[ue("b",{text:cn(Ne.total)+" m"}),Ne.gap!==null?ue("span",{text:`entre superficies ${cn(Ne.gap)} m`}):Ne.h>.02&&Ne.v>.02?ue("span",{text:`horizontal ${cn(Ne.h)}, vertical ${cn(Ne.v)}`}):null]);qe.style.transform=`translate(${vt((Ae[0]+Ke[0])/2,80,o-80).toFixed(1)}px,${vt((Ae[1]+Ke[1])/2,80,l-40).toFixed(1)}px) translate(-50%,-50%)`,x.append(qe)}if(sn.a&&D.measure){let H=Wh(sn.a.p,sn.a.p,_);H&&L(H[0])}}let Ac,Xh=!1;function Fs(){let _=D.doll?M:C;if((D.measure||Xh)&&(Bp(_),Xh=D.measure),D.doll){let q=[];for(let le of j){let Ae=Li.set(...le.p).project(M),Ke=(Ae.x*.5+.5)*o,$e=(.5-Ae.y*.5)*l;le.w=le.w||le.offsetWidth;let Ne=ze=>q.some(wt=>Math.abs(wt.x-Ke)<(wt.w+le.w)/2&&Math.abs(wt.y-$e)<(wt.h+ze)/2),qe=Math.min(o,l)>=430&&!Ne(48),_t=qe||!Ne(28);le.full!==qe&&(le.full=qe,le.classList.toggle("nm",!qe)),le.ok!==_t&&(le.ok=_t,le.style.visibility=_t?"":"hidden"),_t&&q.push({x:Ke,y:$e,w:le.w,h:qe?48:28}),_t&&(le.style.transform=`translate3d(${Ke.toFixed(1)}px,${$e.toFixed(1)}px,0) translate(-50%,-50%)`)}}let P=!D.doll&&!D.measure&&!fe&&!Ce;p.show(P),P&&(Math.hypot(w.vx,w.vy)<.05&&Math.abs(w.wheel)<.02&&![...Y.values()].some(q=>q.t!==q.target)&&p.set(X()),p.draw(w.yaw,w.pitch,C.fov*Rn,o,l,s.inset(),s.insetLeft()),Ft.visible&&!xn&&Ve.visible&&qh&&(gn(null),li=!0)),qh=!!Ce,g.update(w,C,o,l,s.inset(),!D.doll&&!D.measure&&!fe&&!Ce&&Math.hypot(w.vx,w.vy)<.25,R,P?p.rects:[]);let L=I.roomAt(w.x,w.y),H=L?L.id:Ac;H!==Ac&&(Ac=H,r.room&&r.room(H)),r.moved&&r.moved(w)}let qh=!1;function zp(){let _=o,P=l,L=Math.max(1,1920/Math.max(o,l)),H=Math.round(o*L),q=Math.round(l*L);gn(null),o=H,l=q,T.setPixelRatio(1),T.setSize(H,q,!1),M.aspect=H/q,M.updateProjectionMatrix(),st(!0);let le=document.createElement("canvas");return le.width=H,le.height=q,le.getContext("2d").drawImage(h,0,0),o=_,l=P,Fe(),le}let kp=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);On(window,"keydown",_=>{if(!u||Un||D.doll||_.metaKey||_.ctrlKey||_.altKey||!kp.has(_.code))return;let P=_.target;P.matches&&P.matches("input,select,textarea,[role=tab],[role=radio]")||(_.code.startsWith("Arrow")&&_.preventDefault(),Fn.add(_.code),D.measure||gn(null),Ht())}),On(window,"keyup",_=>Fn.delete(_.code)),On(window,"blur",()=>Fn.clear()),On(document,"visibilitychange",()=>{Fn.clear(),Jt=0,document.hidden||Ht()});let Yh=new ResizeObserver(()=>{Un||(Fe(),u&&!c&&(st(),Fs()))});Yh.observe(e);function Hp(){if(!c){c=!0,u=!1,cancelAnimationFrame(bt),bt=0,Yh.disconnect(),kh.forEach(_=>_()),Vh(),m&&m.dispose(),E&&E.traverse(_=>{_.geometry&&_.geometry.dispose()});for(let _ of Z)_.dispose();for(let _ of ce)_.dispose&&_.dispose();if(he&&he.dispose(),tn.tPlanar.value=null,A&&A.dispose(),T){T.dispose();try{T.forceContextLoss()}catch{}}h.width=h.height=1;for(let _ of[h,d,f,x,S])_.remove();g.dispose(),se=Ee=be=ht=[]}}let Kh=()=>{for(;fe;)Si(9);for(let _ of Y.values())_.t!==_.target&&(_.t=_.target,ye(_));G.day=i.day,G.lamp=i.lamps?1:0,G.exp=Pe(),w.eye=i.eye,w.zoom=w.zoomT,s.sensors&&s.sensors.on||(w.yaw=w.yawT,w.pitch=w.pitchT)},$h={load:De,dispose:Hp,resize:Fe,wake:Ht,nudge:ci,setDoll:rt,setMeasure:Op,setProfile:re,capture:zp,enter:Ue,goNode:Q,goPoint:K,lock:Np,exits:X,nav:I,get ready(){return u},pose:()=>({x:w.x,y:w.y,yaw:w.yaw,pitch:w.pitch}),turnTo(_){Re(_),Ht()},get profile(){return k},focus:()=>h.focus({preventScroll:!0}),canvas:h,pause(_){Un!==_&&(Un=_,Fn.clear(),_?(cancelAnimationFrame(bt),bt=0):(Fe(),Ht()))},clearMeasures(){sn.items=[],sn.a=sn.b=null,Fs()},get measuring(){return D.measure},get marks(){return sn.items.length+(sn.a?1:0)},doorState:()=>[...Y.values()].filter(_=>_.seg).map(_=>({id:_.id,open:_.target===1})),test:{keys:Fn,settle:Kh,render(){Kh(),st(),Fs()},tapAt:hi,castAt:fn,switches:g,toggleDoor:W,doors:Y,nodes:We,graph:n,P:w,leaf:Ot,mode:D,nav:I,state:()=>({x:w.x,y:w.y,eye:w.eye,yaw:w.yaw,pitch:w.pitch,room:(I.roomAt(w.x,w.y)||{}).id,node:(Ds()||{}).id,moving:!!(fe||Ce),running:!!bt,frames:ms,profile:k,fov:C&&C.fov,buffer:[h.width,h.height],scale:J.cur,doll:m&&{...m.c},tiny:ee.length,info:T&&{tex:T.info.memory.textures,geo:T.info.memory.geometries,calls:T.info.render.calls}}),adaptive(_){J.adaptive=_,_||(J.move=1)},step:Mi,log:Mt,jump:Ge,lose(){T.forceContextLoss()}}};return $h}var Jr=Math.PI/180,Oh=s=>Math.atan2(Math.sin(s),Math.cos(s)),vy=()=>{let s=globalThis.screen&&screen.orientation;return((s&&typeof s.angle=="number"?s.angle:typeof window.orientation=="number"?window.orientation:0)%360+360)%360};function yy(s,e,t,n=0){let i=s*Jr,r=e*Jr,a=t*Jr,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),h=Math.cos(a),d=Math.sin(a),f=-(o*d+l*u*h),x=-(l*d-o*u*h),S=-(c*h),p=Math.asin(Math.max(-1,Math.min(1,S))),g=Math.min(1,Math.max(0,(Math.abs(p)/Jr-65)/20)),R=g*g*(3-2*g),T=f,E=x;if(R>0){let C=Math.sin(n*Jr),M=Math.cos(n*Jr),m=C*(o*h-l*u*d)-M*l*c,A=C*(l*h+o*u*d)+M*o*c,z=Math.hypot(f,x);T=f*(1-R)+(f*z-S*m)*R,E=x*(1-R)+(x*z-S*A)*R}return{yaw:Math.atan2(T,E),pitch:p}}var Pp=()=>"DeviceOrientationEvent"in window&&(navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches),Sc=class{constructor({pose:e,wake:t,onChange:n}){Object.assign(this,{pose:e,wake:t,onChange:n}),this.on=!1,this.anchor=!0,this.yawOff=0,this.pitchOff=0,this.raw=null,this.seen=0,this.lock=null,this.h=i=>this.event(i),Ip().addEventListener("visibilitychange",()=>{this.on&&(document.hidden?this.mute():this.listen())}),Ip().addEventListener("pointerup",()=>{this.on&&!this.lock&&this.awake()})}async start(){if(this.on)return"ok";if(!("DeviceOrientationEvent"in window))return"none";let e=window.DeviceOrientationEvent.requestPermission;if(typeof e=="function"){let n;try{n=await e.call(window.DeviceOrientationEvent)}catch{n="denied"}if(n==="prompt")return"prompt";if(n!=="granted")return"denied"}this.on=!0,this.seen=0,this.raw=null,this.listen(),this.onChange("start");let t=await new Promise(n=>{let i=performance.now(),r=()=>{this.on?this.seen?n(!0):performance.now()-i>1800?n(!1):setTimeout(r,60):n(!1)};r()});return this.on?t?(this.awake(),"ok"):(this.stop(),"none"):"off"}listen(){this.anchor=!0,this.kind=null,addEventListener("deviceorientation",this.h),addEventListener("deviceorientationabsolute",this.h),this.seen&&this.awake()}mute(){removeEventListener("deviceorientation",this.h),removeEventListener("deviceorientationabsolute",this.h),this.lock&&(this.lock.release().catch(()=>{}),this.lock=null)}stop(){this.on&&(this.on=!1,this.mute(),this.onChange("stop"))}async awake(){try{navigator.wakeLock&&!this.lock&&!document.hidden&&(this.lock=await navigator.wakeLock.request("screen"),this.lock.addEventListener("release",()=>{this.lock=null}),this.on||this.lock.release())}catch{this.lock=null}}event(e){if(e.alpha===null||e.alpha===void 0||e.beta===null||e.gamma===null)return;let t=e.type==="deviceorientation"?"rel":"abs";if(t==="abs"&&this.kind==="rel")return;t!==this.kind&&(this.kind=t,this.anchor=!0);let n=yy(e.alpha,e.beta,e.gamma,vy());if(this.raw=n,this.seen++,this.anchor){let i=this.pose();this.yawOff=Oh(i.yaw-n.yaw),this.pitchOff=i.pitch-n.pitch,this.anchor=!1}this.wake()}drag(e){this.yawOff=Oh(this.yawOff+e)}target(e){return!this.on||this.anchor||!this.raw?null:(this.pitchOff*=Math.exp(-e*2.6),Math.abs(this.pitchOff)<8e-4&&(this.pitchOff=0),{yaw:Oh(this.raw.yaw+this.yawOff),pitch:Math.max(-1.45,Math.min(1.45,this.raw.pitch+this.pitchOff)),settling:this.pitchOff!==0})}},Ip=()=>document;var My={share:"M12 15V3.5M7.5 7.5L12 3l4.5 4.5M5 12v8h14v-8",more:"M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0",down:"M6 9.5l6 6 6-6",close:"M6 6l12 12M18 6L6 18",phone:"M8.5 3.5h7a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM3.5 8.5c-1.2 2.3-1.2 4.7 0 7M20.5 8.5c1.2 2.3 1.2 4.7 0 7M11 18h2",plus:"M12 5v14M5 12h14",minus:"M5 12h14",fit:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",ruler:"M3.5 16.5l13-13 4 4-13 13zM7 13l2 2M10 10l2 2M13 7l2 2"},bc=s=>nt("svg",{viewBox:"0 0 24 24",class:"i","aria-hidden":"true",focusable:"false"},[nt("path",{d:My[s]})]),In={get(s,e){try{return JSON.parse(localStorage.getItem(s))??e}catch{return e}},set(s,e){try{e===null?localStorage.removeItem(s):localStorage.setItem(s,JSON.stringify(e))}catch{}}},wc=navigator.userAgent,nr=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches,jr=/iPhone|iPod|iPad/.test(wc)||/Macintosh/.test(wc)&&navigator.maxTouchPoints>1,Bh=jr&&!/iPhone|iPod/.test(wc),zh=nr&&Math.min(screen.width,screen.height)<700,Lp=()=>{let s=Math.min(screen.width,screen.height),e=Math.max(screen.width,screen.height),t=window.devicePixelRatio||1;return jr?t>=3&&s>=390&&e>=844&&s!==414:(navigator.deviceMemory||0)>=8&&(navigator.hardwareConcurrency||0)>=8&&t>=2.5};function Sy(){let s=navigator.hardwareConcurrency||4,e=navigator.deviceMemory||0;return zh?Lp()?"alta":e&&e<4?"lite":"plus":Bh?Math.max(screen.width,screen.height)>=1180&&s>=8?"media":"plus":nr&&!(/Windows|CrOS/.test(wc)&&matchMedia("(any-pointer: fine)").matches)?e>=8?"media":e&&e<4?"lite":"plus":e&&e<4?"plus":"alta"}async function xw({root:s,key:e,cfg:t,at:n,remembered:i,forget:r}){let a=document,o=await Rc(e,n(t.index.file),"indice",t.index.size),l=JSON.parse(new TextDecoder().decode(await Cc(o))),{plan:c,scene:u,graph:h,sets:d}=l,f={day:1,exp:0,fov:68,eye:1.5,auto:!0,lamps:!0,quality:"auto",dims:!zh,furn:!0,...u.defaults||{},...In.get("visor3d",{})};delete f.qual;let x=()=>In.set("visor3d",{day:f.day,fov:f.fov,eye:f.eye,lamps:f.lamps,quality:f.quality,dims:f.dims,furn:f.furn}),S=U=>u.rooms.find(j=>j.id===U)||c.rooms.find(j=>j.id===U),p=(U,j,de,Oe,Ze)=>ue("button",{type:"button",class:U,"aria-label":Ze?void 0:j,title:Ze?void 0:j,onclick:Oe},[de&&bc(de),Ze&&ue("span",{text:Ze})]),g=ue("section",{class:"stage planv","aria-label":"Plano"}),R=ue("div",{class:"vh"}),T=ue("div",{class:"curtain"}),E=ue("section",{class:"stage walkv","aria-label":"Recorrido en 3D"},[R,T]),C=ue("b"),M=ue("span"),m=ue("button",{type:"button",class:"where","aria-haspopup":"dialog",onclick:()=>me(ve.rooms,m)},[ue("span",{class:"wt"},[C,M]),bc("down")]),A=p("ic","Compartir","share",()=>{ve.share.reset(),me(ve.share,A)}),z=p("ic","Ajustes","more",()=>{B(),me(ve.more,z)}),I=ue("header",{class:"top"},[m,ue("div",{class:"tr"},[A,z])]),k=ue("p",{class:"hint",role:"status","aria-live":"polite",hidden:!0}),w=ue("p",{class:"sr","aria-live":"polite"}),D=(U,j)=>{let de=ue("button",{type:"button",class:"chip","aria-pressed":String(!!f[j]),onclick:()=>{f[j]=!f[j],de.setAttribute("aria-pressed",String(f[j])),ke.toggle(j,f[j]),x()}},[ue("i"),ue("span",{text:U})]);return de},G=ue("div",{class:"scale","aria-hidden":"true"},[ue("i"),ue("span")]),Y=ue("div",{class:"card",hidden:!0,role:"group","aria-label":"Habitación elegida"}),ie=ue("div",{class:"pb"},[D("Medidas","dims"),D("Muebles","furn"),G]),Z=ue("p",{class:"note",text:c.note}),ce=Bh?"iPad":"móvil",ee="Mirar moviendo el "+ce,se=ue("button",{type:"button",class:"sens","aria-pressed":"false",hidden:!0,onclick:()=>rt()},[bc("phone"),ue("span",{text:ee})]),Ee=p("sens","","close",()=>{y.setMeasure(!1),F()},"Dejar de medir");Ee.hidden=!0;let be=ue("div",{class:"ctx"},[Z,ie,Y,se,Ee]),ht=(U,j,de)=>ue("button",{type:"button",role:"tab",class:"tab",id:"t-"+U,"aria-selected":"false","data-m":U,onclick:()=>X(U)},[ue("i"),ue("span",{text:j}),de&&ue("span",{class:"lg",text:de})]),ae=[ht("plan","Plano"),ht("walk","Recorrer"," en 3D"),ht("doll","Maqueta")],Le=ue("div",{class:"modes",role:"tablist","aria-label":"Modo de ver la casa"},ae);Le.addEventListener("keydown",U=>{let j=U.key==="ArrowRight"?1:U.key==="ArrowLeft"?-1:0;if(!j)return;U.preventDefault();let de=(ae.indexOf(a.activeElement)+j+3)%3;ae[de].focus(),X(ae[de].dataset.m)});let Be=ue("footer",{class:"dock"},[be,Le]),Ye=ue("div",{class:"mini",hidden:!0}),fe=ue("div",{class:"zoom"},[p("ic","Acercar","plus",()=>ke.zoom(1.4)),p("ic","Alejar","minus",()=>ke.zoom(1/1.4)),p("ic","Ver todo el plano","fit",()=>ke.home(300))]);s.append(g,E,I,fe,Ye,k,w,Be);let Ce=0,it=(U,j=2400)=>{clearTimeout(Ce),k.textContent=U||"",k.hidden=!U,U&&j&&(Ce=setTimeout(()=>{k.hidden=!0},j))},We=()=>innerWidth>innerHeight&&innerHeight<500,Mt=()=>{if(We())return 10;let U=Be.getBoundingClientRect(),j=s.getBoundingClientRect();return Math.max(0,j.bottom-U.top)},St=null,dt=null,O=ue("div",{class:"scrim",hidden:!0,onclick:()=>me(null)});s.append(O);let oe=(U,j)=>{let de=ue("section",{class:"sheet",id:"s-"+U,role:"dialog","aria-labelledby":"h-"+U,tabindex:"-1",hidden:!0},[ue("div",{class:"sh"},[ue("h2",{id:"h-"+U,text:j}),p("ic","Cerrar","close",()=>me(null))]),ue("div",{class:"sb"})]);return s.append(de),de};function me(U,j){St&&(St.hidden=!0),St===U&&(U=null);let de=St;St=U,O.hidden=!U,U?(dt=j||dt,U.hidden=!1,U.focus({preventScroll:!0})):de&&(dt&&dt.isConnected&&dt.offsetParent&&dt.focus({preventScroll:!0}),dt=null)}s.addEventListener("gesturestart",U=>U.preventDefault()),s.addEventListener("keydown",U=>{if(St&&U.key==="Tab"){let j=[...St.querySelectorAll("button,input,select,a[href]")].filter(Oe=>Oe.offsetParent);if(!j.length)return;let de=j.indexOf(a.activeElement);(U.shiftKey?de<=0:de===j.length-1)&&(U.preventDefault(),j[U.shiftKey?j.length-1:0].focus())}});let ve={rooms:oe("rooms","Habitaciones"),more:oe("more","Ajustes"),share:oe("share","Compartir"),sens:oe("sens",ee),help:oe("help","Cómo se usa")},De=U=>ue("button",{type:"button",class:"row",onclick:()=>{me(null),$==="plan"?(ke.select(U.id),ke.center(U.id)):Te(U.id)}},[ue("span",{text:U.name}),ue("span",{class:"m2",text:cn(U.area)+" m²"})]);ve.rooms.lastChild.append(ue("div",{class:"rows"},c.rooms.filter(U=>!U.closet).sort((U,j)=>j.area-U.area).map(De)),ue("div",{class:"rows sm"},c.rooms.filter(U=>U.closet).map(De)),ue("p",{class:"total"},[ue("span",{text:"Superficie útil total"}),ue("b",{text:cn(c.total)+" m²"})]),ue("p",{class:"fine",text:c.note}));{let U=ue("input",{type:"checkbox"}),j=ue("p",{class:"fine",role:"status"}),de=typeof navigator.share=="function",Oe=()=>{let Bt=new URL(n("./"));return U.checked&&(Bt.hash=Ge()),Bt.href},Ze=ue("input",{type:"text",readonly:!0,class:"link","aria-label":"Enlace",hidden:!0}),Ft=async()=>{try{await navigator.clipboard.writeText(Oe()),j.textContent="Enlace copiado. Manda la contraseña aparte."}catch{Ze.hidden=!1,Ze.value=Oe(),Ze.focus(),Ze.select();let Nt=!1;try{Nt=a.execCommand("copy")}catch{}j.textContent=Nt?"Enlace copiado. Manda la contraseña aparte.":"Copia el enlace del recuadro. Manda la contraseña aparte."}},Ve=async()=>{j.textContent="";try{await navigator.share({title:"Vivienda en 3D",url:Oe()}),j.textContent="Recuerda mandar la contraseña aparte."}catch(Bt){Bt&&Bt.name!=="AbortError"&&Ft()}};ve.share.lastChild.append(ue("p",{text:"Quien abra el enlace necesitará la contraseña. No va incluida: mándala aparte, por ejemplo en una llamada."}),ue("label",{class:"check"},[U,ue("span",{text:"Abrir justo en lo que estoy viendo"})]),ue("div",{class:"acts"},[de&&ue("button",{type:"button",class:"pri",onclick:Ve,text:"Compartir enlace"}),ue("button",{type:"button",class:de?"sec":"pri",onclick:Ft,text:"Copiar enlace"})]),Ze,j),ve.share.reset=()=>{j.textContent="",Ze.hidden=!0}}let et=(U,j,de,Oe,Ze,Ft)=>{let Ve=ue("output",{text:Ft(f[j])}),Bt=ue("input",{type:"range",min:de,max:Oe,step:Ze});return Bt.value=f[j],Bt.addEventListener("input",()=>{f[j]=+Bt.value,Ve.textContent=Ft(f[j]),x(),y&&y.wake()}),ue("label",{class:"rng"},[ue("span",{text:U}),Ve,Bt])},Tt=(U,j,de)=>{let Oe=ue("input",{type:"checkbox",role:"switch"});return Oe.checked=j,Oe.addEventListener("change",()=>de(Oe.checked)),ue("label",{class:"sw"},[ue("span",{text:U}),Oe,ue("i")])},It=()=>a.fullscreenElement||a.webkitFullscreenElement,yt=a.documentElement.requestFullscreen||a.documentElement.webkitRequestFullscreen;function B(){let U=ve.more.lastChild,j=$!=="plan",de=$==="walk",Oe=ue("select",{},[["auto","Automática"],["lite","Ligera"],["plus","Intermedia"],["media","Completa"],["alta","Completa, con reflejos en el suelo"]].map(([Ze,Ft])=>ue("option",{value:Ze,text:Ft})));Oe.value=f.quality,Oe.addEventListener("change",()=>Ki(Oe.value)),U.replaceChildren(...[j&&Tt("Lámparas encendidas",f.lamps,Ze=>{f.lamps=Ze,x(),y&&y.wake()}),j&&et("Luz de día","day",0,1.5,.01,Ze=>Ze<.005?"de noche":Math.round(Ze*100)+" %"),de&&et("Altura de los ojos","eye",1,1.9,.01,Ze=>cn(Ze)+" m"),de&&et("Campo de visión","fov",45,90,1,Ze=>Math.round(Ze)+"°"),j&&ue("div",{class:"acts"},[ue("button",{type:"button",class:"sec",onclick:()=>{me(null),y&&y.ready&&y.setMeasure(!0),F()}},[bc("ruler"),ue("span",{text:"Medir"})]),ue("button",{type:"button",class:"sec",onclick:Dt,text:"Guardar imagen"})]),ue("label",{class:"sel"},[ue("span",{text:"Calidad del 3D"}),Oe]),ue("div",{class:"rows"},[ue("button",{type:"button",class:"row",onclick:()=>ye(),text:"Cómo se usa"}),yt&&!(jr&&!Bh)&&ue("button",{type:"button",class:"row",onclick:qt,text:It()?"Salir de pantalla completa":"Pantalla completa"}),de&&!nr&&ue("button",{type:"button",class:"row",onclick:()=>{me(null),y&&y.lock()},text:"Mirar con el ratón sin pulsar"}),ue("button",{type:"button",class:"row",onclick:async()=>{await r(),Si()},text:i?"Olvidar la contraseña en este dispositivo":"Cerrar y volver a pedir la contraseña"})]),ue("p",{class:"fine",text:c.note})].filter(Boolean))}function qt(){me(null);try{let U=It()?(a.exitFullscreen||a.webkitExitFullscreen).call(a):yt.call(a.documentElement);U&&U.catch&&U.catch(()=>it("Este navegador no deja usar la pantalla completa."))}catch{it("Este navegador no deja usar la pantalla completa.")}}function Dt(){me(null),!(!y||!y.ready)&&y.capture().toBlob(U=>{let j=URL.createObjectURL(U);ue("a",{href:j,download:"vivienda.png"}).click(),setTimeout(()=>URL.revokeObjectURL(j),2e4),it("Imagen lista.")},"image/png")}let Ot=nr?[["Mirar","Arrastra con un dedo"],[`Mover el ${ce}`,`Toca «${ee}» y gira sobre ti`],["Avanzar","Toca una flecha o cualquier punto del suelo"],["Acercar la vista","Pellizca con dos dedos"],["Luces","Acércate a un interruptor y míralo: aparece el botón"],["Puertas","Toca una para abrirla o cerrarla"],["Maqueta","Gírala con un dedo y toca una habitación para entrar"]]:[["Mirar","Arrastra con el ratón"],["Avanzar","Haz clic en una flecha o en el suelo"],["Andar","Teclas W A S D, flechas del teclado o la rueda"],["Luces","Acércate a un interruptor y míralo: aparece el botón"],["Puertas","Haz clic en una para abrirla o cerrarla"],["Maqueta","Gírala arrastrando y haz clic en una habitación para entrar"],["Atajos","1, 2 y 3 cambian de modo, L enciende las lámparas y M mide"]];ve.help.lastChild.append(ue("dl",{class:"help"},Ot.flatMap(([U,j])=>[ue("dt",{text:U}),ue("dd",{text:j})])),ue("div",{class:"acts"},[ue("button",{type:"button",class:"pri",onclick:()=>me(null),text:"Entendido"})]));function ye(){In.set("visor3dAyuda",1),me(ve.help)}let ke=Jh({host:g,plan:c,area:()=>{let U=innerWidth,j=innerHeight;if(We())return{top:10,bottom:10,left:Math.min(290,U*.36),right:74};let de=I.getBoundingClientRect(),Oe=Be.getBoundingClientRect();return{top:de.bottom+4,bottom:Math.max(0,j-Oe.top)+6,left:U>900?76:10,right:U>900?76:10}},onSelect:U=>at(U),onView:U=>{let j=[.5,1,2,5].find(de=>de*U>=38)||5;G.firstChild.style.width=(j*U).toFixed(1)+"px",G.lastChild.textContent=cn(j,j<1?1:0)+" m"}});ke.toggle("dims",f.dims),ke.toggle("furn",f.furn);function at(U){if(Y.hidden=!U,ie.hidden=Z.hidden=!!U,!U)return;let j=S(U),de=c.rooms.find(Oe=>Oe.id===U);Y.replaceChildren(ue("div",{class:"ct"},[ue("b",{text:de.name}),ue("span",{text:`${cn(de.area)} m², techo a ${cn(de.h||j.h)} m`})]),ue("button",{type:"button",class:"pri",onclick:()=>Te(U),text:"Entrar"}),p("ic","Quitar la selección","close",()=>ke.select(null))),w.textContent=`${de.name}, ${cn(de.area)} metros cuadrados`}let y=null,v=null,W=null,he=null,$="plan",J=null,we=null,te=null,re=0,Se=0,Fe=null,N="visor3dUso",ne=new Sc({pose:()=>y?y.pose():{yaw:0,pitch:0},wake:()=>y&&y.nudge(),onChange:()=>F()}),ge=["alta","plus","lite","eco"],_e=()=>f.quality!=="auto"?f.quality:Sy(),Me=()=>Math.max(0,ge.indexOf(_e())),Ie=()=>In.get(N,{}).drop||0,Qe=()=>3-Me(),pe=()=>ge[Math.min(3,Me()+Ie())],pt=()=>Ie()?pe()==="eco"?"lite":pe():_e(),Xe=()=>({lite:"lite",plus:"medio"})[pt()]||"full",Pe=()=>{let U=pt();return Ie()&&pe()==="eco"?"eco":zh?{lite:"movil",plus:Lp()?"plus":"medial",media:"plus",alta:"altam"}[U]:U==="lite"||nr&&U!=="alta"?"tableta":U==="plus"?"media":U},st=U=>{let j=In.get(N,{});In.set(N,{...j,st:U,t:Date.now()})},bt=()=>{let U=In.get(N,{});U.st&&(delete U.st,In.set(N,U))},Jt=!1;{let U=In.get(N,{});if(U.st&&Date.now()-U.t<15*6e4){let j=Math.min(Qe(),Ie())+1;In.set(N,{drop:j,t:Date.now()}),Jt=!0,j>Qe()&&(te="crash")}else U.drop&&Date.now()-U.t>7*864e5&&In.set(N,null)}addEventListener("pagehide",bt),a.addEventListener("visibilitychange",()=>{a.hidden?bt():y&&y.ready&&$!=="plan"&&st("run")});let li=ue("i"),Pi=ue("p",{class:"ld",role:"status"}),ms=ue("div",{class:"acts"}),Un=nt("path",{d:"M132 128A128 128 0 0 0 4 0",pathLength:"100",class:"a1"}),Ht=nt("path",{d:"M4 128H132",class:"lf"}),ci=ue("div",{class:"br",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-label":"Carga del 3D"},[li]);T.append(ue("div",{class:"cb"},[nt("svg",{viewBox:"0 0 132 132",class:"dr","aria-hidden":"true"},[nt("path",{d:"M132 128A128 128 0 0 0 4 0",class:"a0"}),Un,nt("path",{d:"M-40 128H4M132 128H176",class:"wl"}),Ht]),ci,Pi,ms]));let ui=0,Fn=0,Kn="";function Mi(){let U=vt(ui*.72+Fn*.28,0,1);li.style.transform=`scaleX(${U})`,Un.style.strokeDashoffset=100-U*100,Ht.style.transform=`rotate(${-90*U}deg)`,ci.setAttribute("aria-valuenow",Math.round(U*100)),ae[1].firstChild.style.transform=ae[2].firstChild.style.transform=`scaleX(${U})`,Pi.textContent=ui<1?Kn:"Preparando el 3D"}let gs=U=>cn(U/1e6,1),Ls=(U="Ver el plano")=>ue("button",{type:"button",class:"sec",onclick:()=>X("plan"),text:U});function bn(U,j,de){Pi.textContent=U,s.classList.add("stuck"),s.classList.remove("busy"),ms.replaceChildren(...[de&&ue("button",{type:"button",class:"pri",onclick:de,text:j}),Ls()].filter(Boolean))}let ni=()=>xs().then(()=>{Q(),F()}).catch(()=>{});function xs(){if(y&&y.ready)return Promise.resolve(y);if(W)return W;if(te)return Promise.reject(new Error(te));s.classList.remove("stuck"),s.classList.add("busy"),ms.replaceChildren(Ls("Ver el plano mientras tanto")),ui=Fn=0,st("load");let U=v=new oo({key:e,at:n,set:d[Xe()],onProgress:(de,Oe)=>{U===v&&(ui=vt(de/Oe,0,1),Kn=`Descargando: ${gs(vt(de,0,Oe))} de ${gs(Oe)} MB`,Mi())}});Kn=`Descargando: 0,0 de ${gs(v.total)} MB`,Mi();let j=y=Cp({host:R,sc:u,graph:h,set:f,profile:Pe(),canDrop:f.quality==="auto",sensors:ne,start:Fe,inset:Mt,insetLeft:()=>We()?Be.getBoundingClientRect().right:0,on:{lamps:()=>{f.lamps=!f.lamps,x()},progress:de=>{Fn=de,Mi()},hint:it,enter:de=>Te(de,!0),room:de=>{if(we=de,$==="walk"){b(),J&&J.room(de);let Oe=S(de);Oe&&(w.textContent="Estás en: "+Oe.name)}},moved:de=>{J&&J.pose(de,Math.min(1,Math.atan(Math.tan(f.fov*Rn/2)*Math.min(1.6,R.clientWidth/R.clientHeight))))},still:()=>{y&&y.ready&&(Fe=y.pose()),$==="walk"&&Ue()},lost:()=>Ds()}});return W=j.load(U).then(de=>{if(j!==y)return null;if(W=null,v=null,s.classList.remove("busy"),s.classList.add("ready3d"),$==="plan"?bt():st("run"),he){let Oe=he;he=null,Oe()}else $==="plan"&&(de.pause(!0),it(Jt?"La última vez el 3D se quedó sin memoria, así que he abierto una versión más ligera.":"El recorrido en 3D ya está listo.",Jt?5e3:2600),Jt=!1);return F(),de}).catch(de=>{if(j!==y||de&&de.closed)return null;W=null,bt(),U.stop(),y.ready!==void 0&&y.dispose(),y=null,v=null;let Oe=()=>ni();if(de&&de.gone){if(_s())return null;bn("Falta una parte de la descarga. Puede que la página se esté actualizando.","Reintentar",Oe)}else de&&de.damaged?bn("Un archivo ha llegado dañado. Recarga la página; si sigue igual, avisa a quien te pasó el enlace.","Recargar la página",Si):de&&de.net?bn("Se ha cortado la descarga. Comprueba la conexión.","Reintentar",Oe):de&&de.webgl?(te="webgl",bn("Este navegador no puede mostrar el 3D. Prueba con Safari o Chrome actualizados. El plano sí funciona.")):(console.warn(de),bn("No se ha podido abrir el 3D.","Reintentar en una versión más ligera",()=>{In.set(N,{drop:Math.min(Qe(),Ie()+1),t:Date.now()}),ni()}));throw $==="plan"&&it("El 3D no se ha podido cargar. Toca «Recorrer» para reintentarlo.",5e3),de}),W.catch(()=>{}),W}function _s(){let U="visor3dAct";try{let j=+sessionStorage.getItem(U)||0;if(Date.now()-j<10*6e4)return!1;sessionStorage.setItem(U,Date.now())}catch{return!1}return it("La página se ha actualizado. La vuelvo a cargar.",0),fetch(n("./"),{cache:"reload"}).catch(()=>{}).then(()=>setTimeout(Si,1400)),!0}let Si=()=>{if(bt(),y){let U=y;y=null,U.dispose()}setTimeout(()=>location.reload(),60)};function ir(U){if(y){y.ready&&(Fe=y.pose());let de=y;y=null,de.dispose()}v&&(v.stop(),v=null),W=null,te=null,s.classList.remove("ready3d"),U&&it(U,3500);let j=ni();return F(),j}function Ds(){Date.now()-Se>3e5&&(re=0),Se=Date.now(),a.hidden||re++;let U=()=>{if(a.hidden){a.addEventListener("visibilitychange",U,{once:!0});return}if(re>1&&In.set(N,{drop:Math.min(Qe(),Ie()+1),t:Date.now()}),re>3){y&&(y.dispose(),y=null),W=null,bn("El navegador se ha quedado sin memoria. Cierra otras pestañas e inténtalo de nuevo.","Reintentar",()=>{re=1,ni()}),F();return}ir(re>1?"He recuperado la vista en una versión más ligera.":"He recuperado la vista donde estabas.")};U()}function Ki(U){let j=Xe();f.quality=U,x();let de=In.get(N,{});if(delete de.drop,In.set(N,de),re=0,!y){te==="crash"&&(te=null);return}j!==Xe()||!y.ready?ir("Cambiando la calidad…"):y.setProfile(Pe())}function b(){let U=$==="walk"&&we&&(c.rooms.find(j=>j.id===we)||S(we));C.textContent=U?U.name:"Toda la casa",M.textContent=U?U.area?cn(U.area)+" m²":"":cn(c.total)+" m² útiles"}function F(){let U=!!(y&&y.ready),j=U&&y.measuring,de=$==="plan";s.dataset.mode=$;for(let Oe of ae){let Ze=Oe.dataset.m===$;Oe.setAttribute("aria-selected",String(Ze)),Oe.tabIndex=Ze?0:-1}g.inert=!de,E.inert=de,T.hidden=de||U,R.inert=!U,Z.hidden=ie.hidden=!de||!!ke.chosen,Y.hidden=!de||!ke.chosen,se.hidden=!($==="walk"&&U&&nr&&Pp()&&!j),se.setAttribute("aria-pressed",String(ne.on)),se.lastChild.textContent=ne.on?"Mirar con el dedo":ee,Ee.hidden=!j,fe.hidden=!de,Ye.hidden=$!=="walk"||!U,b(),U&&(ke.pose(y.pose()),y.wake())}function Q(){if(!(!y||!y.ready)){if($==="plan"){ne.stop(),y.setMeasure(!1),y.pause(!0),bt();return}y.pause(!1),st("run"),$==="doll"&&ne.stop(),y.setDoll($==="doll"),$==="doll"&&!K&&(K=!0,it(nr?"Gira la maqueta con un dedo. Toca una habitación para entrar.":"Arrastra para girar. Haz clic en una habitación para entrar.",4200)),$==="walk"&&(J||(J=jh(Ye,c,(U,j)=>y&&y.ready&&y.goPoint(U,j)),J.room(we),J.pose(y.pose(),.6)),In.get("visor3dAyuda",0)||ye())}}let K=!1;function X(U){if(U===$&&(U==="plan"||y&&y.ready)){U==="plan"&&ke.home(300);return}$=U,he=null,me(null),it(""),U!=="plan"&&!(y&&y.ready)&&(te==="crash"?bn("El 3D ha fallado varias veces en este aparato. Puedes probar otra vez con la versión más ligera.","Probar el 3D",()=>{te=null,In.set(N,{drop:Qe(),t:Date.now()}),ni()}):!te&&!s.classList.contains("stuck")&&ni()),Q(),F(),Ue()}function Te(U,j){let de=()=>{let Oe=$==="doll"||!!j;$="walk",y.pause(!1),y.enter(U,Oe),Q(),F(),Ue()};if(me(null),y&&y.ready){de();return}$!=="walk"&&($="plan",X("walk")),te||(he=de),F()}let Ge=()=>{if($==="plan")return"#v=p";if($==="doll")return"#v=m";let U=y&&y.ready?y.pose():Fe;if(!U)return"#v=r";let j=de=>Math.round(de);return`#v=r.${j(U.x*100)}.${j(U.y*100)}.${j((U.yaw/Rn%360+360)%360)}.${j(U.pitch/Rn)}`},Re=0,Ue=()=>{clearTimeout(Re),Re=setTimeout(()=>{try{history.replaceState(null,"",Ge())}catch{}},350)},je=()=>{let U=/[#&]v=([prm])(?:\.(-?\d+)\.(-?\d+)\.(-?\d+)\.(-?\d+))?/.exec(location.hash);return U?{m:{p:"plan",r:"walk",m:"doll"}[U[1]],at:U[2]!==void 0?{x:U[2]/100,y:U[3]/100,yaw:U[4]*Rn,pitch:vt(U[5]*Rn,-1.4,1.4)}:null}:null};addEventListener("hashchange",()=>{let U=je();U&&(U.at&&(Fe=U.at,y&&y.ready&&y.turnTo(U.at)),U.m!==$&&X(U.m))});async function rt(){if(ne.on){ne.stop();return}let U=ne.start();se.classList.add("wait");let j=await U;if(se.classList.remove("wait"),F(),j==="ok"){it(`Gira sobre ti y mueve el ${ce} para mirar. También puedes arrastrar.`,4200);return}if(j==="off")return;if(j==="prompt"){it("Toca otra vez el botón y elige «Permitir».",5e3);return}let de=Ft=>ue("li",{text:Ft}),Oe=j==="denied",Ze=Oe?jr?["Cierra Safari del todo: desliza hacia arriba y quítalo de las apps abiertas.","Vuelve a abrir el enlace.","Toca el botón y elige «Permitir»."]:["Toca el icono que hay a la izquierda de la dirección.","En «Permisos», activa «Sensores de movimiento».","Vuelve a cargar la página."]:[jr?"Abre el enlace en Safari, no dentro de otra aplicación.":"Abre el enlace en Chrome, no dentro de otra aplicación.",jr?"Si sigue igual, cierra Safari del todo y ábrelo de nuevo.":"En los ajustes de Chrome, dentro de «Configuración de sitios», activa «Sensores de movimiento»."];ve.sens.lastChild.replaceChildren(ue("p",{text:Oe?"El navegador no ha dado permiso para usar los sensores de movimiento. Para activarlo:":"Este aparato no está enviando datos de movimiento. Prueba esto:"}),ue("ol",{},Ze.map(de)),ue("p",{text:"Mientras tanto puedes mirar arrastrando con el dedo."}),ue("div",{class:"acts"},[ue("button",{type:"button",class:"pri",onclick:()=>me(null),text:"Entendido"})])),me(ve.sens,se)}addEventListener("keydown",U=>{if(U.metaKey||U.ctrlKey||U.altKey||U.repeat)return;if(U.key==="Escape"){St?me(null):y&&y.ready&&y.measuring?y.marks?(y.clearMeasures(),it("Medidas borradas.",1500)):(y.setMeasure(!1),F()):ke.chosen&&ke.select(null);return}if(St||U.target.matches&&U.target.matches("input,select"))return;let j=U.key.toLowerCase();j==="1"?X("plan"):j==="2"?X("walk"):j==="3"?X("doll"):$==="plan"?j==="+"?ke.zoom(1.4):j==="-"?ke.zoom(1/1.4):j==="0"&&ke.home(300):j==="l"?(f.lamps=!f.lamps,x(),y&&y.wake(),it(f.lamps?"Lámparas encendidas":"Lámparas apagadas",1400)):j==="m"&&y&&y.ready&&(y.setMeasure(!y.measuring),F())}),globalThis.__casaDebug&&(globalThis.__casa={get view(){return y},plan:ke,sensors:ne,S:f,go:X,enter:Te,get mode(){return $},ensure:xs,quality:pt,profile:Pe,setQuality:Ki,core:l,sheets:ve,sheet:me});let gt=je();gt&&gt.at&&(Fe=gt.at),F(),requestAnimationFrame(()=>ke.resize()),gt&&gt.m!=="plan"?X(gt.m):!te&&!(navigator.connection&&navigator.connection.saveData)&&setTimeout(()=>{!y&&!W&&ni()},wi()?0:450)}export{Sy as pickQuality,xw as start};
