// Luz de escenario a través del rótulo. Sigue al puntero y, al bajar, el rótulo gira hasta leerse al revés.
(()=>{const c=document.getElementById('luz'),telon=document.querySelector('.telon'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});let prog=0;
const mide=()=>{const r=telon.getBoundingClientRect(),h=r.height-innerHeight;prog=quieto||h<=0?0:Math.min(1,Math.max(0,-r.top/h));const s=telon.style;s.setProperty('--fr',Math.max(0,1-prog*4));s.setProperty('--re',Math.min(1,Math.max(0,(prog-.62)*5)));document.querySelector('.frente').inert=prog>.24};addEventListener('scroll',mide,{passive:true});mide();
if(!gl)return;
const F=`precision highp float;uniform vec2 R;uniform float T,G,K;uniform vec2 P;uniform sampler2D X;uniform vec2 S;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 p){return n(p)*.55+n(p*2.1+4.)*.3+n(p*4.3)*.15;}
float tx(vec2 p){float c=cos(G),s=sin(G);c=abs(c)<.02?.02:c;float x=p.x/(c-p.x*s*.42);vec2 q=vec2(x,p.y*(1.+x*s*.42));q=q/S+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;return texture2D(X,q).r;}
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec2 o=p-vec2(0.,K);vec2 L=P-vec2(0.,K);vec2 d=(o-L)/42.*.86;float j=h(gl_FragCoord.xy+fract(T)*61.);vec2 q=o-d*j;float r=0.,w=1.;
for(int i=0;i<42;i++){r+=tx(q)*w;q-=d;w*=.957;}r/=16.;
float D=length(o-L),nb=f(p*2.6+vec2(T*.05,-T*.03)),nb2=f(p*6.-vec2(T*.03,T*.06));float t=tx(o);
float pool=exp(-D*D*2.2);vec3 am=vec3(1.,.66,.30),cl=vec3(1.,.93,.80);
vec3 k=vec3(.020,.016,.013);k+=am*pool*(.06+.15*nb);k+=mix(am,cl,.35)*r*(.35+1.15*nb)*(.75+.7*exp(-D*1.4));
k+=cl*exp(-D*D*60.)*.55+cl*exp(-D*13.)*.25;
k=mix(k,cl*(.40+.75*exp(-D*D*1.1)),t*.94);
vec2 g=p*vec2(70.)+vec2(T*.5,T*.28);vec2 gi=floor(g);float m=step(.988,h(gi));float mo=m*smoothstep(.11,.0,length(fract(g)-.5+.3*(h(gi+3.)-.5)))*(.5+.5*sin(T+h(gi)*40.));k+=am*mo*(pool+.12)*.8;
k*=.93+.14*nb2;k*=1.-.35*dot(p*vec2(R.y/R.x,1.),p*vec2(R.y/R.x,1.))*1.8;k+=(h(gl_FragCoord.xy*.7+T)-.5)*.028;gl_FragColor=vec4(pow(max(k,0.),vec3(.88)),1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
let u,ok=false,S=[1,1],K=0;const pr=gl.createProgram();try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);gl.useProgram(pr)}catch(e){console.warn(e.message);return}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);u=Object.fromEntries('RTGKPXS'.split('').map(k=>[k,gl.getUniformLocation(pr,k)]));gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
const rot=()=>{const mov=innerWidth<641,dpr=Math.min(devicePixelRatio||1,mov?1.6:1.4),W=c.clientWidth,H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;gl.viewport(0,0,c.width,c.height);
 const b=document.createElement('canvas'),N=2048;b.width=N;b.height=1024;const x=b.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,N,1024);x.fillStyle='#fff';x.font="300 500px 'Cormorant Garamond'";x.textBaseline='alphabetic';
 const esc=(s,y)=>{const e=36,a=[...s],w=a.map(l=>x.measureText(l).width),t=w.reduce((p,q)=>p+q)+e*(a.length-1);let X=(N-t)/2;a.forEach((l,i)=>{x.fillText(l,X,y);X+=w[i]+e});return t};const w1=esc('MAMA',440),w2=esc('HUHU',880);const m=Math.max(w1,w2);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const alto=Math.min(.7,(W/H)*(mov?.88:.62)*1024/m);S=[alto*2,alto];K=mov?.13:.085};
let P=[-.12,.2],M=null,t0=0,vis=true,raf;const pinta=t=>{raf=0;if(!t0)t0=t;const s=(t-t0)/1000,A=c.width/c.height;const q=M||[Math.sin(s*.33)*A*.3,K+.1+Math.sin(s*.47)*.12];P=P.map((v,i)=>v+(q[i]-v)*.055);const e=Math.min(1,Math.max(0,(prog-.12)/.6)),g=(e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2)*Math.PI;
 gl.uniform2f(u.R,c.width,c.height);gl.uniform1f(u.T,quieto?8:s+3);gl.uniform1f(u.G,g);gl.uniform1f(u.K,K);gl.uniform2f(u.P,P[0],P[1]);gl.uniform2f(u.S,S[0],S[1]);gl.drawArrays(gl.TRIANGLES,0,3);if(!ok){ok=true;document.documentElement.classList.add('gl-ok')}if(vis&&!quieto&&!document.hidden)raf=requestAnimationFrame(pinta)};
const va=()=>{if(!raf)raf=requestAnimationFrame(pinta)};document.fonts.load("300 100px 'Cormorant Garamond'").then(()=>{rot();va()}).catch(()=>{});addEventListener('resize',()=>{rot();va()});document.addEventListener('visibilitychange',va);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)va()}).observe(telon);
c.parentElement.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect();M=[(e.clientX-r.left-r.width/2)/r.height,.5-(e.clientY-r.top)/r.height]});c.parentElement.addEventListener('pointerleave',()=>M=null);
c.addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.remove('gl-ok');c.hidden=true})})();
