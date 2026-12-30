from mark import *
import json
def eyes(k,dx=0,dy=0,ry=25):
    return U(oval(-24+dx,-2+dy,11,ry,7),oval(14+dx,-2+dy,11,ry,7))
lid=lambda dx=0:P(f'M-90 -60H90V-14L{-5+dx} -1L-90 -16Z')
hap=lambda:U(F('M-42 5C-37 -17 -15 -17 -10 5',8.5),F('M4 5C9 -17 31 -17 36 5',8.5))
E={'open':eyes(0),'right':eyes(0,16),'left':eyes(0,-9),'up':eyes(0,8,-14),'down':eyes(0,2,12),'mid':eyes(0,0,2,13),'blink':eyes(0,0,4,4),'happy':hap(),
'lid':D(eyes(0),lid()),'lidr':D(eyes(0,16),lid(16)),'lidl':D(eyes(0,-9),lid(-9)),'lidup':D(eyes(0,6,-4),lid(6)),'lidblink':D(eyes(0,0,8,5),P('M-60 -40H60V6H-60Z'))}
d={'eye':{k:out(D(disc(),e)) for k,e in E.items()}}
b,a=good();h=T(D(P(C(0,0,45,21)),P(C(0,0,30,9.5))),0,0,1,11);d['halo']=out(h)
d['rays']=[out(F(s,15)) for s in('M-48 -35L-62 -59','M2 -39V-68','M48 -27L67 -47')]
d['horns']=out(bad()[1]);d['star']=STAR
json.dump(d,open('parts.json','w'))
