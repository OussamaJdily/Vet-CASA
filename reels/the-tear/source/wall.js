// the wall: black paper that tears. the edges are computed line by line here, the light is done in a shader
const W=1080,H=1920,TAU=Math.PI*2,O='#FF4A1C',I='#0E0E0F',B='#ECE9E2';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),g=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u,ex=u=>{u=cl(u);return u>=1?1:1-Math.pow(2,-10*u)},sm=u=>{u=cl(u);return u*u*(3-2*u)},io=u=>{u=cl(u);return u<.5?4*u**3:1-4*(1-u)**3},bk=u=>{u=cl(u)-1;return 1+2.4*u*u*u+1.4*u*u};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)},n1=(y,s)=>{const i=Math.floor(y),f=y-i,u=f*f*(3-2*f);return mix(rnd(i+s*57.3),rnd(i+1+s*57.3),u)*2-1},n1l=(y,s)=>{const i=Math.floor(y),f=y-i;return mix(rnd(i+s*57.3),rnd(i+1+s*57.3),f)*2-1};
// where the paper is weak: a zigzag down the middle
const Z=y=>540+58*n1l(y/118,3)+20*n1l(y/43,5)-.03*(y-900);
const JL=[],JR=[],CL=[],CR=[],FL_=[],FR_=[];for(let y=-40;y<H+40;y++){const j=s=>10*n1l(y/31,s)+3*n1l(y/9,s+1)+1.1*n1l(y/3,s+2);JL[y+40]=j(11);JR[y+40]=j(21);CL[y+40]=9+7*n1l(y/27,31)+5*n1l(y/7,32)+2*n1l(y/2.5,33);CR[y+40]=9+7*n1l(y/25,41)+5*n1l(y/7,42)+2*n1l(y/2.5,43);
 FL_[y+40]=1+.62*n1l(y/190,51)+.10*n1l(y/44,52)+.014*n1l(y/7,53);FR_[y+40]=1+.62*n1l(y/210,64)+.10*n1l(y/40,62)+.014*n1l(y/7,63)}
const Y0=-120,Y1=1655,YC=900,WID=y=>50+16*n1(y/150,8)+16*sm(1-y/500);
const shape=y=>{const u=y<YC?(YC-y)/(YC-Y0+90):(y-YC)/(Y1-YC);return u>=1?0:Math.pow(1-Math.pow(u,1.45),.92)};
// st: {tip, open, gl, gr}. gives the two edges and the width of the folded flaps for one line
const E=[0,0,0,0];const edge=(y,st)=>{const i=cl(Math.round(y)+40,0,H+79),z=Z(y),k=y>st.tip?0:Math.pow(cl((st.tip-y)/210),.62),w=WID(y)*k,s=shape(y)*st.open;
 E[0]=z-w+JL[i]*Math.min(1,k*2)*(k>0)-s*st.w;E[1]=z+w+JR[i]*Math.min(1,k*2)*(k>0)+s*st.w;if(k<=0)E[0]=E[1]=z;E[2]=s*st.f*Math.max(.12,FL_[i])+CL[i]*k;E[3]=s*st.f*Math.max(.12,FR_[i])+CR[i]*k;return E};
// ---- shader
const GC=document.createElement('canvas');GC.width=W;GC.height=H;const gl=GC.getContext('webgl2',{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});gl.getExtension('EXT_color_buffer_float');
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,HD=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;uniform float t,opn,seed;uniform sampler2D N,ED,TX;
vec4 nz(vec2 p,float s){return texture(N,p/s);}
vec2 P(){return vec2(gl_FragCoord.x,1920.-gl_FragCoord.y);}`;
const FW=HD+`
vec2 hs(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
// crumple: flat facets with sharp creases between them
vec2 fac(vec2 p,float s){p=p/s+(nz(p,1700.).zw-.5)*.9;vec2 g=floor(p),n=vec2(0);float W=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=g+vec2(i,j),h=hs(c);float d=length(c+h-p),k=exp(-16.*d);n+=(hs(c+17.)-.5)*k;W+=k;}return n/W*2.;}
void main(){vec2 p=P();vec4 e=texelFetch(ED,ivec2(0,int(clamp(p.y,0.,1919.))),0);float L=e.x,R=e.y;
 if(R-L>1.&&p.x>L&&p.x<R){ // the shadow the paper throws into the hole
  vec4 s4=texelFetch(ED,ivec2(1,int(clamp(p.y,0.,1919.))),0);float w=R-L;float dl=max(p.x-s4.x,0.),d=min(dl,max(s4.y-p.x,0.));float a=.78*exp(-d/(18.+.10*w))*(1.-.35*step(p.x-L,R-p.x)*0.);a+=.5*exp(-dl/(30.+.12*w));vec2 q=vec2(0);o=vec4(vec3(.10,.012,.0)*clamp(a,0.,.9),clamp(a,0.,.9));return;}
 bool lf=p.x<=(L+R)*.5;float d=lf?L-p.x:p.x-R,f=lf?e.z:e.w,op=smoothstep(0.,40.,R-L),side=lf?1.:-1.;
 vec4 a=nz(p,1024.),b=nz(p+vec2(300.,70.),410.),c=nz(p,150.),big=nz(p*vec2(1.,.6)+vec2(91.,17.),2300.);
 vec3 n=vec3((a.xy-.5)*.26+(b.xy-.5)*.2+(c.xy-.5)*.34,1.);n.xy+=(big.xy-.5)*.7+fac(p,520.)*.10;
 // the paper strains round the hole
 float st=exp(-max(d-f,0.)/(70.+190.*opn))*(.35+1.15*opn)*op;n.xy+=(fac(p*vec2(.8,1.)+vec2(side*400.,0.),230.)*.62+fac(p+77.,95.)*.16)*min(st,1.2);n.x+=side*-.34*st;
 vec3 Lg=normalize(vec3(-.52,-.62,.72));vec3 nn=normalize(n);float df=max(dot(nn,Lg),0.);float sp=pow(max(dot(nn,normalize(Lg+vec3(0,0,1))),0.),26.);
 vec3 base=vec3(.082,.080,.081)*(1.+.35*(a.z-.5));float vg=1.-.55*pow(length((p-vec2(500.,820.))/vec2(1050.,1500.)),1.7);
 vec4 tx=texture(TX,p/vec2(1080.,1920.));base=mix(base,tx.rgb*(.80+.35*a.z),tx.a*(.90+.2*(c.z-.5)));
 vec3 col=base*(.25+1.45*df)*vg+vec3(.055)*sp*vg*(1.-tx.a);
 vec3 glow=vec3(1.,.235,.055);
 // the hair crack that runs ahead of the tear comes from the last line
 float cy=e.y;if(R-L<1.){float dd=abs(p.x-L);float ahead=texelFetch(ED,ivec2(0,1919),0).w;float k=smoothstep(ahead+230.,ahead,p.y)*step(ahead-3.,p.y);col*=1.-.85*k*smoothstep(4.5*k+.6,.4,dd);col+=vec3(.10)*k*smoothstep(3.5,1.,abs(p.x-L+4.));d=1e4;f=0.;}
 float sh=exp(-max(d-f,0.)/(16.+58.*opn))*op*(lf?.55:.92);col*=1.-.80*sh;
 col+=glow*exp(-max(d-f*.3,0.)/(60.+110.*opn))*.055*op*(.5+max(0.,dot(nn,vec3(side,0.,.25))));
 if(d<f){float core=min(f,14.+8.*b.z);float u=d/max(f,1.);
  if(opn<.02||f<30.){ // torn core: pale fibres, lit from inside
   float fb=.55+.9*(c.z-.5)+.5*(a.z-.5);vec3 k=mix(glow*1.15,vec3(.30,.285,.275)*(.7+fb),smoothstep(0.,.75,u));col=k*(.55+.5*fb);}
  else{ // the flap: the back of the paper, folded over, catching the light
   vec2 q2=vec2(d*1.2,p.y+d*.5);vec3 m=vec3(fac(q2+vec2(side*900.,0.),210.)*.75+fac(q2,80.)*.16+(c.xy-.5)*.4,1.);m.x+=side*mix(1.5,-.55,smoothstep(0.,.55,u));m=normalize(m);float q=max(dot(m,Lg),0.);
   vec3 bk=vec3(.255,.245,.24)*(1.+.3*(a.z-.5));col=bk*(.22+1.25*q);col+=glow*(.95*exp(-d/9.)+.34*exp(-d/46.))*(.7+.6*c.z);
   float r=f-d;col=mix(vec3(.60,.575,.55)*(.55+.6*c.z)*(.5+.8*q),col,smoothstep(0.,5.+5.*b.z,r));}}
 o=vec4(pow(max(col,0.),vec3(1./1.28)),1.);}`;
const FB=HD+`
void main(){vec2 p=P();vec2 q=(p-vec2(540.,1010.))/vec2(560.,900.);float r=length(q);vec4 a=nz(p+vec2(t*38.,-t*70.),1500.),b=nz(p*1.3+vec2(-t*55.,-t*90.)+a.xy*260.,1100.);float s=a.w*.55+b.w*.45;
 vec3 c=mix(vec3(1.,.36,.12),vec3(1.,.27,.085),smoothstep(0.,.55,r));c=mix(c,vec3(.55,.085,.012),smoothstep(.35,1.25,r));c*=.70+.62*s;c+=vec3(1.,.55,.25)*.22*exp(-r*r*5.);o=vec4(c,1.);}`;
const sh=(ty,s)=>{const k=gl.createShader(ty);gl.shaderSource(k,s);gl.compileShader(k);if(!gl.getShaderParameter(k,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(k));return k},pg=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
const PW_=pg(FW),PB_=pg(FB);{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);for(const p of[PW_,PB_]){const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}}
// tileable paper: xy slope, z fibres, w slow clouds
const TN=gl.createTexture();{const n=1024,oct=(per,sd)=>{const v=new Float32Array(per*per);for(let i=0;i<per*per;i++)v[i]=rnd(i*1.37+sd*911);const o=new Float32Array(n*n);for(let y=0;y<n;y++){const fy=y/n*per,iy=Math.floor(fy),uy=sm(fy-iy);for(let X=0;X<n;X++){const fx=X/n*per,ix=Math.floor(fx),ux=sm(fx-ix),a=v[iy%per*per+ix%per],b=v[iy%per*per+(ix+1)%per],c=v[(iy+1)%per*per+ix%per],d=v[(iy+1)%per*per+(ix+1)%per];o[y*n+X]=mix(mix(a,b,ux),mix(c,d,ux),uy)}}return o};
 const hh=new Float32Array(n*n),sl=new Float32Array(n*n);[[6,1],[13,.6],[29,.34],[61,.2],[127,.13],[255,.085],[511,.05]].forEach(([p,w],i)=>{const o=oct(p,i+1);for(let k=0;k<n*n;k++)hh[k]+=o[k]*w});[[4,1],[8,.55],[16,.3],[32,.16]].forEach(([p,w],i)=>{const o=oct(p,i+20);for(let k=0;k<n*n;k++)sl[k]+=o[k]*w/2.01});const f1=oct(340,40),f2=oct(150,41);
 const D=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let X=0;X<n;X++){const k=y*n+X,dx=hh[y*n+(X+1)%n]-hh[y*n+(X+n-1)%n],dy=hh[(y+1)%n*n+X]-hh[(y+n-1)%n*n+X];D[k*4]=cl(.5+dx*7)*255;D[k*4+1]=cl(.5+dy*7)*255;D[k*4+2]=cl(.5*f1[k]+.5*f2[k])*255;D[k*4+3]=cl(sl[k])*255}
 gl.bindTexture(gl.TEXTURE_2D,TN);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,D);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
const TE=gl.createTexture(),ED=new Float32Array(H*8);gl.bindTexture(gl.TEXTURE_2D,TE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
const TT=gl.createTexture();const print=c=>{gl.bindTexture(gl.TEXTURE_2D,TT);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
const pass=(p,t,o)=>{gl.useProgram(p);gl.viewport(0,0,W,H);const u=n=>gl.getUniformLocation(p,n);gl.uniform1f(u('t'),t);gl.uniform1f(u('opn'),o);[[TN,'N'],[TE,'ED'],[TT,'TX']].forEach(([x,n],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(u(n),i)});gl.activeTexture(gl.TEXTURE0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)};
const inside=(x,t)=>{pass(PB_,t,0);x.drawImage(GC,0,0)};
const wall=(x,t,st)=>{for(let y=0;y<H;y++){edge(y,st);ED.set(E,y*8)}for(const k of[0,1]){const R=26;let s=0;const v=y=>ED[cl(y,0,H-1)*8+k];for(let y=-R;y<=R;y++)s+=v(y);for(let y=0;y<H;y++){ED[y*8+4+k]=s/(2*R+1);s+=v(y+R+1)-v(y-R)}}ED[(H-1)*8+3]=st.tip;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,TE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,2,H,0,gl.RGBA,gl.FLOAT,ED);pass(PW_,t,cl(st.open));x.drawImage(GC,0,0)};
