const full=f=>{x.drawImage(BD,0,0,1080,1920);x.save();x.translate(0,60);f();x.restore()};
const STORY={six(){full(()=>all(13.62))}};
window.story=async n=>{cv.width=2160;cv.height=3840;for(let i=0;i<3;i++){USED=new Set();PICK={};x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;STORY[n]();const L=[...USED].filter(k=>!IMG[k]);await Promise.all(L.map(async k=>{const m=new Image();m.src=k;await m.decode();IMG[k]=m}))}return cv.toDataURL("image/png").split(",")[1]};
