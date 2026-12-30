from mark import *
I,B,S='#0E0E0F','#ECE9E2','#FF4A1C'
def pg(*p,r=2.2):return rnd(P('M'+'L'.join(f'{a:.2f} {b:.2f}' for a,b in p)+'Z'),r)
def sym(*h,r=2.2):return pg(*h,*[(-a,b) for a,b in reversed(h) if a],r=r)
def mir(*h,r=2.2):return U(pg(*h,r=r),pg(*[(-a,b) for a,b in h],r=r))
CUR=[(0,0),(0,92),(22,73),(36,106),(55,98),(41,66),(70,64)]
def cur(x,y,k):return pg(*[(x+a*k,y+b*k) for a,b in CUR],r=1.5)
G=11
def front():
    head=sym((0,-76),(38,-90),(106,-204),(132,-70),(168,10),(130,30),(134,66),(74,104),(46,150),(24,172),(0,172))
    head=D(head,mir((98,-152),(68,-88),(108,-66),r=1.2))
    head=D(head,mir((28,26),(106,-20),(92,20),(54,38),r=1.2))
    head=D(head,D(sym((0,132),(34,132),(20,158),(0,158),r=1),sym((0,142),(20,142),(12,166),(0,166),r=1)))
    body=sym((0,20),(118,40),(200,118),(236,256),(236,372),(0,372))
    scr=sym((0,118),(166,118),(178,322),(0,322),r=6)
    base=sym((0,333),(212,333),(236,372),(0,372),r=5)
    fin=U(*[mir((200,y),(134+d,y),(123+d,y+13),(133+d,y+27),(200,y+27),r=4) for y,d in((176,7),(209,0),(242,7))])
    hs=U(head,SR(head,2*G))
    scr2=D(scr,U(hs,SR(fin,2*G),fin));body=D(D(body,U(scr,SR(scr,2*G),base,SR(base,2*G),P('M-400 333H400V500H-400Z'))),hs)
    return [(U(head,body,fin),'a'),(D(U(scr2,base),cur(-27,206,.95)),'b')],(-236,-206,472,580)
def prof():
    w=rnd(P("M170 0L214 96H252L304 0L320 124C330 206 362 246 398 312C414 344 420 390 424 506H120L140 330L146 292L100 276L90 257L122 245L130 226H86L74 252L62 226H34L22 218L6 178L16 162L122 134L150 108Z"),2.2)
    w=D(w,P("M148 152L208 141L197 162L164 167Z"))
    scr=pg((56,304),(312,304),(287,464),(31,464),r=5);base=pg((18,475),(300,475),(326,506),(-8,506),r=4)
    fin=U(*[pg((360,y),(258+d,y),(245+d,y+14),(254+d,y+29),(360,y+29),r=4) for y,d in((340,5),(374,-4),(408,-3))])
    body=D(w,U(scr,SR(scr,2*G),base,SR(base,2*G),P('M-50 420H300V600H-50Z')))
    if ARM:body=D(body,P('M318 322L392 366L402 380L318 335Z'))
    scr2=D(scr,U(fin,SR(fin,2*G)))
    return [(U(body,fin),'a'),(D(U(scr2,base),cur(110,331,1.0)),'b')],(-8,0,432,506)
def prof2():
    global ARM;ARM=1;r=prof();ARM=0;return r
ARM=0
def lap():
    s=sym((0,-60),(58,-60),(120,-170),(172,-40),(172,150),(0,150),r=5)
    e=mir((28,42),(116,-4),(100,44),(58,62),r=2);n=sym((0,94),(24,94),(0,122),r=2)
    base=sym((0,164),(196,164),(236,206),(0,206),r=5)
    fin=U(*[mir((x,140),(x+26,140),(x+26,186),(x+13,196),(x,186),r=5) for x in(66,98,130)])
    return [(D(s,U(e,n)),'a'),(base,'b')],(-240,-175,480,385)
def svg(parts,a,b):return ''.join(f'<path fill="{ {"a":a,"b":b}[c]}" d="{out(p)}"/>' for p,c in parts)
if __name__=='__main__':
    o='';x=0
    for f in(front,prof,prof2):
        p,(bx,by,bw,bh)=f()
        for j,(bg,a,b) in enumerate(((B,I,S),(I,B,S))):
            k=520/max(bw,bh);o+=f'<rect x="{x}" y="{j*640}" width="640" height="640" fill="{bg}"/><g transform="translate({x+320-(bx+bw/2)*k} {j*640+320-(by+bh/2)*k}) scale({k})">{svg(p,a,b)}</g>'
            q=48/max(bw,bh);o+=f'<g transform="translate({x+590-(bx+bw/2)*q} {j*640+600-(by+bh/2)*q}) scale({q})">{svg(p,a,b)}</g>'
        x+=640
    open('t.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1280" width="1920" height="1280">{o}</svg>')
