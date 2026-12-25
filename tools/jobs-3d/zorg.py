from lib import *
import random
def whl(x,y,z,r,w=.1): cyl(r,w,(x,y,z),M(DK,.55),(90,0,0),bev=.03); cyl(r*.55,w*1.1,(x,y,z),steel(),(90,0,0),bev=.01)
def tillift():
    w=M('#E6ECF2',.3,0,.6); b=M(BL,.3)
    for y in(-.62,.62): tube([(-1.1,y*.7,-1.3),(1.2,y,-1.3)],.08,w,smooth=False); whl(1.15,y,-1.42,.12); whl(-1.05,y*.7,-1.42,.16)
    box((.3,1.05,.16),(-1.05,0,-1.25),w,bev=.05); box((.2,.24,2.5),(-1.0,0,.0),w,bev=.06); box((.34,.36,.55),(-1.16,0,-.3),b,bev=.08); tube([(-1.0,0,1.2),(.0,0,1.65),(.75,0,1.5)],.1,w); tube([(-.9,0,-.05),(-.1,0,1.5)],.06,steel(),smooth=False)
    tube([(.75,0,1.45),(.75,0,1.2)],.05,steel()); tube([(.75,-.55,1.05),(.75,0,1.22),(.75,.55,1.05)],.055,b); s=M(TE if 'TE' in globals() else '#2BB3A3',.7,0,0,bump=.2,scale=30)
    for y in(-.52,.52): tube([(.75,y,1.05),(.45,y*.9,.35)],.03,M(DK)); tube([(.75,y,1.05),(1.15,y*.8,-.1)],.03,M(DK))
    v=[];f=[];n=9
    for i in range(n+1):
        for j in range(n+1): u=i/n*2-1; t=j/n; a=math.radians(200+t*140); v.append((.72+.62*math.cos(a)*(1 if t<.5 else .95),u*.5,.25+.62*math.sin(a)+(.55*(1-t)**2)+.12*u*u))
    for i in range(n):
        for j in range(n): k=i*(n+1)+j; f.append((k,k+1,k+n+2,k+n+1))
    o=mesh(v,f); fin(o,s,(0,0,0),(0,0,0),sub=1); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.06; return dict(az=26,el=12)
def rollator():
    b=M(RE,.25,0,.7); d=M(DK,.5)
    for y in(-.5,.5):
        tube([(-.75,y,-1.15),(-.35,y,.3),(-.45,y,1.05),(-.8,y,1.15)],.06,b); tube([(-.4,y,.25),(.65,y,-1.1)],.06,b,smooth=False); tube([(-.78,y,1.15),(-1.05,y,1.13)],.09,d); tube([(-.75,y,1.0),(-.98,y,.95)],.03,steel()); whl(-.75,y,-1.22,.24); whl(.68,y,-1.2,.24)
    box((.62,.94,.1),(-.12,0,-.05),d,bev=.05); 
    for i in range(4): cyl(.018,.95,(.35,0,-.62+i*.13),steel(),(90,0,0),bev=0)
    box((.5,.8,.5),(.22,0,-.42),M(BL,.7,0,0,bump=.2,scale=30),bev=.08); tube([(-.42,-.5,.75),(-.3,0,.75),(-.42,.5,.75)],.05,d); return dict(az=32,el=14)
def wandelstok():
    w=M('#8A5428',.4,wood='Z'); t=tube([(0,0,-1.6),(0,0,.95),(.05,0,1.3),(.35,0,1.5),(.68,0,1.35),(.75,0,1.05)],.095,w); cyl(.13,.22,(0,0,-1.62),M(DK,.7)); tor(.1,.035,(0,0,.7),M(YE,.2,.7)); turn((0,18,0)); return dict(az=10,el=8)
def washandje():
    c=M('#43B5D9',.95,0,0,bump=.9,scale=45); p=[(-.75,-1.1),(.75,-1.1),(.78,.5),(.6,1.0),(.2,1.22),(-.2,1.22),(-.6,1.0),(-.78,.5)]; extr(p,.38,c,bev=.16,smooth=True); box((1.62,.46,.3),(0,0,-1.05),M('#2A8FB3',.95,0,0,bump=.6,scale=45),bev=.1); tube([(.62,0,-1.15),(.78,0,-1.5),(.5,0,-1.55),(.52,0,-1.18)],.045,M(WH,.8)); random.seed(2)
    for i in range(9): sph(.07+.09*random.random(),(random.uniform(-.9,.9),-.35,random.uniform(-.2,1.25)),M('#EAF7FF',.04,0,1)); 
    turn((0,-10,0)); return dict(az=18,el=10)
def kunstgebit():
    g=M('#E8718A',.2,0,1); t=M('#FFFDF5',.12,0,1)
    for k,z in((1,.32),(-1,-.32)):
        P=[(1.0*math.cos(math.radians(a)),-1.0*math.sin(math.radians(a))*1.05,z*1.35) for a in range(-5,186,12)]; tube(P,.27,g)
        for i in range(12):
            a=math.radians(8+i*15); fr=abs(i-5.5)<4; o=box((.25 if fr else .3,.2 if fr else .3,.42),(0,0,0),t,bev=.09); o.location=(1.03*math.cos(a),-1.08*math.sin(a),z*.55); o.rotation_euler=(0,0,-a+math.pi/2)
    return dict(az=22,el=16)
def hoorapparaat():
    b=M('#C9A48A',.25,0,.8); tube([(-.55,0,-.75),(-.78,0,-.1),(-.55,0,.6),(-.1,0,.95)],.34,b,radii=[1.1,1.15,.95,.55]); box((.12,.3,.34),(-1.02,-.05,.05),M(DK,.4),(0,0,0),.04); tube([(-.1,0,.95),(.35,0,1.1),(.75,0,.7),(.85,-.1,.1),(.75,-.2,-.35)],.06,M('#DDF1FA',.05,0,1,trans=.4)); sph(.3,(.72,-.22,-.5),M('#F2D9C6',.3,0,.7),(1,.9,.85)); sph(.2,(.72,-.3,-.72),M('#F2D9C6',.3,0,.7)); 
    for r in(.28,.46,.64): tube([(1.0+r*math.cos(math.radians(a)),-.2,-.5+r*math.sin(math.radians(a))) for a in range(-38,39,12)],.04,M(BL,.3,emit=.2))
    return dict(az=12,el=10)
def dossier():
    f=M(BL,.45); box((2.0,.1,2.5),(0,.16,0),f,bev=.05); box((.8,.1,.3),(.45,.16,1.3),f,bev=.05); 
    for i,r in enumerate((3,-2)): box((1.8,.03,2.3),(0,.06-i*.05,.03),M(WH,.6),(0,r,0),.01)
    box((2.0,.09,2.15),(0,-.12,-.2),M('#4A8CF0',.45),(8,0,0),.05); w=M(WH,.35); box((.75,.05,.22),(0,-.22,-.05),w,(8,0,0),.04); box((.22,.05,.75),(0,-.22,-.05),w,(8,0,0),.04); box((.9,.04,.16),(0,-.31,-.85),w,(8,0,0),.03); return dict(az=20,el=10)
def dienblad():
    box((3.2,2.0,.1),(0,0,-.1),M('#C98F55',.4,wood='X'),bev=.05)
    for y in(-1,1): box((3.25,.1,.24),(0,y,0),M('#A86F39',.4,wood='X'),bev=.04)
    for x in(-1.6,1.6): box((.1,2.0,.24),(x,0,0),M('#A86F39',.4,wood='X'),bev=.04)
    w=M(WH,.12,0,1); lathe([(0,0),(.5,0),(.75,.12),(.78,.16),(.5,.06),(0,.05)],w,(-.45,-.05,-.03)); sph(.26,(-.62,-.2,.12),M('#E9C46A',.6),(1,1,.6)); sph(.24,(-.25,-.2,.12),M('#8E4B26',.6),(1.2,.9,.5)); [sph(.075,(-.55+i%4*.12,.2+i//4*.12,.12),M(GR,.4)) for i in range(8)]
    lathe([(0,0),(.27,0),(.3,.55),(.25,.55),(.23,.06),(0,.06)],w,(.85,.45,-.03)); cyl(.24,.02,(.85,.45,.42),M('#6B3A1E',.15)); tor(.15,.04,(1.17,.45,.25),w,(90,0,0)); lathe([(0,0),(.26,0),(.38,.25),(.34,.25),(.24,.05),(0,.05)],w,(.85,-.45,-.03)); cyl(.33,.02,(.85,-.45,.19),M(YE,.3)); s=steel()
    tube([(-1.32,-.6,.0),(-1.32,.1,.0)],.035,s); [tube([(-1.32+k*.05,.1,.0),(-1.32+k*.07,.4,.02)],.018,s) for k in(-1,0,1)]; tube([(.12+.12,-.7,.0),(.24,.0,.0)],.035,s) ; return dict(az=22,el=40)
def drinkbeker():
    c=M('#7CC8F2',.08,0,1,trans=.5); b=M(OR,.25,0,.6); lathe([(0,-1.0),(.62,-1.0),(.72,.5),(.66,.5),(.57,-.93),(0,-.93)],c); lathe([(0,-.92),(.56,-.92),(.62,.0),(0,.0)],M('#F5A623',.1)); lathe([(0,.5),(.78,.5),(.78,.68),(.4,.86),(0,.88)],b); tube([(.25,0,.8),(.38,0,1.1),(.55,0,1.3)],.16,b,radii=[1.2,1,.8],flat=.7)
    for k in(-1,1): tube([(k*.66,0,.3),(k*1.15,0,.3),(k*1.2,0,-.35),(k*.62,0,-.55)],.1,b)
    return dict(az=14,el=14)
def pantoffels():
    for x,r in((-.62,10),(.62,-8)):
        P=[(math.cos(a)*(.5+.08*math.sin(a)),math.sin(a)*1.15) for a in [i*math.pi/14 for i in range(28)]]; a=[extr(P,.16,M('#6B4A3A',.8),(0,0,-.3),(0,0,0),bev=.05),extr([(q*.9,w*.93) for q,w in P],.1,M('#F2E2C8',.95,0,0,bump=.9,scale=40),(0,0,-.18),(0,0,0),bev=.04)]
        c=M('#3E6FC0',.9,0,0,bump=.35,scale=30); v=[];f=[];n=14
        for i in range(n+1):
            t=i/n; y=-1.12+t*1.15; w=.55*math.sqrt(max(0,1-((y+.05)/1.12)**2))+.04 if y<0 else .55; h=.52*math.sin(min(1,.12+t)*math.pi/2)
            for j in range(13): g=math.pi*j/12; v.append((w*math.cos(g),y,-.24+h*math.sin(g)))
        for i in range(n):
            for j in range(12): k=i*13+j; f.append((k,k+1,k+14,k+13))
        o=mesh(v,f); fin(o,c,(0,0,0),(0,0,0),sub=1); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.07; a+=[o,tube([(.56*math.cos(math.pi*j/12),.04,-.24+.53*math.sin(math.pi*j/12)) for j in range(13)],.08,M('#F2E2C8',.95,0,0,bump=.9,scale=40)),sph(.12,(0,-.55,.3),M(YE,.8,0,0,bump=.6))]
        t=turn((0,0,r),a); t.location=(x,0,0)
    return dict(az=152,el=36)
def pyjama():
    c=M('#8FB8F0',.75,0,0,bump=.12); s=M('#3E6FC0',.7,0,0); top=[(-.3,1.5),(-.72,1.36),(-1.42,.5),(-1.05,.2),(-.72,.62),(-.74,-.1),(.74,-.1),(.72,.62),(1.05,.2),(1.42,.5),(.72,1.36),(.3,1.5),(0,1.15)]; extr(top,.24,c,bev=.08); extr([(-.66,-.05),(.66,-.05),(.74,-1.6),(.16,-1.6),(0,-.6),(-.16,-1.6),(-.74,-1.6)],.22,c,(0,.08,-.16),bev=.07)
    for x in(-.5,-.25,.25,.5): box((.05,.02,1.2 if abs(x)<.4 else 1.2),(x,-.13,.52),s,bev=.004); 
    for x in(-.52,-.34,.34,.52): box((.05,.02,1.3),(x*1.02,-.035,-1.05),s,bev=.004)
    tube([(0,-.13,1.1),(0,-.13,-.08)],.035,s,smooth=False); [cyl(.055,.04,(0,-.17,.9-i*.28),M(WH,.2),(90,0,0),bev=.01) for i in range(4)]
    for k in(-1,1): extr([(0,1.12),(k*.34,1.52),(k*.48,1.34),(k*.2,.88)][::-k],.08,s,(0,-.12,0),bev=.03); box((.46,.28,.1),(k*1.24,0,.36),s,(0,-k*42+(0),0),.03); box((.62,.26,.12),(k*.45,.08,-1.72),s,bev=.04)
    return dict(az=14,el=8)
def pillow(loc,c,s=(1.5,1.0,.42),rot=(0,0,0),b=.25):
    v=[];f=[];n=20
    for q in(1,-1):
        for i in range(n+1):
            for j in range(n+1): x=i/n*2-1; y=j/n*2-1; e=(1-x**4)*(1-y**4); k=1-.1*(1-abs(x*y)); v.append((x*s[0]*k,y*s[1]*k,q*s[2]*max(0,e)**.55))
    for q in range(2):
        o=q*(n+1)**2
        for i in range(n):
            for j in range(n): k=o+i*(n+1)+j; g=(k,k+n+1,k+n+2,k+1); f.append(g if q==0 else g[::-1])
    return fin(mesh(v,f),M(c,.85,0,0,bump=b,scale=5),loc,rot,sub=1)
def kussen(): pillow((0,0,0),'#7FB2F0',(1.5,1.15,.62),(62,0,-6)); pillow((-.25,-.62,-.42),'#FFFFFF',(1.35,.95,.55),(48,0,8)); return dict(az=20,el=20)
def deken():
    c=M('#D9534F',.95,0,0,bump=.7,scale=35); l=M('#F6D7A8',.95,0,0,bump=.7,scale=35)
    for i in range(4): z=-.62+i*.36; box((2.5-i*.05,1.7,.32),(0,0,z),c,bev=.15,seg=8); cyl(.17,2.45-i*.05,(0,-.78,z),c,(0,90,0),bev=.05); [box((.16,1.95,.335),(x,-.02,z),l,bev=.15,seg=8) for x in(-.7,.7)]
    for i in range(24): tube([(-1.15+i*.1,-.93,-.6),(-1.15+i*.1,-1.02,-.92)],.025,l)
    return dict(az=30,el=24)
def medicatie():
    lathe([(0,-1.1),(.62,-1.1),(.68,-1.02),(.68,.45),(.5,.62),(0,.62)],M('#F07F1C',.08,0,1,trans=.35),(-.35,.2,0)); lathe([(.69,-.75),(.69,.2)],M(WH,.4),(-.35,.2,0)); cyl(.62,.42,(-.35,.2,.82),M(WH,.3),bev=.06)
    for i in range(24): a=i*math.pi/12; box((.05,.05,.34),(-.35+.62*math.cos(a),.2+.62*math.sin(a),.82),M('#DDE5EC',.35),(0,0,math.degrees(a)),.015)
    for z,w in((-.1,.7),(-.28,.9),(-.46,.6)): lathe([(.7,z-.035),(.7,z+.035)],M(BL,.4),(-.35,.2,0),n=72)
    random.seed(3)
    def cap(x,y,r,c): t=turn((0,90,r),[lathe([(0,-.3),(.1,-.27),(.15,-.18),(.15,0)],M(c,.15,0,1)),lathe([(.155,0),(.155,.18),(.1,.27),(0,.3)],M(WH,.15,0,1))]); t.location=(x,y,-.94)
    cap(.75,-.55,20,RE); cap(1.15,-.1,-50,BL); cap(.35,-.95,70,GR)
    for x,y in((1.25,-.75),(.75,.15),(.0,-.75)): cyl(.19,.12,(x,y,-1.02),M('#FBE7A1',.4),bev=.04)
    return dict(az=16,el=22)
def verband():
    c=M('#F6F1E6',.95,0,0,bump=.8,scale=60); lathe([(0,-.55),(.8,-.55),(.8,.55),(0,.55)],c,(0,0,0),(90,0,0)); d=M('#D8CFBC',.95)
    for y in(-.555,): tube([((.08+.68*i/90)*math.cos(i*.42),y,(.08+.68*i/90)*math.sin(i*.42)) for i in range(91)],.022,d)
    P=[(0,-.8),(.6,-.8),(1.2,-.82),(1.9,-.72),(2.4,-.8)]; v=[];f=[]
    for x,z in P: v+=[(x,-.55,z),(x,.55,z)]
    for i in range(4): f.append((2*i,2*i+2,2*i+3,2*i+1))
    o=mesh(v,f); fin(o,c,(0,0,0),(0,0,0),sub=2); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.06; [box((.12,.42,.07),(2.2,k*.27,-.72),steel(),bev=.02) for k in(-1,1)]; return dict(az=28,el=22)
def bel():
    w=M('#EEF2F6',.25,0,.7); a=[extr([(-.45,-1.2),(.45,-1.2),(.58,-.9),(.58,.9),(.4,1.2),(-.4,1.2),(-.58,.9),(-.58,-.9)],.34,w,bev=.13),cyl(.36,.12,(0,-.2,.5),M(RE,.2,0,.9,emit=.15),(90,0,0),bev=.05),cyl(.45,.06,(0,-.17,.5),M('#C3CCD6',.3),(90,0,0)),cyl(.18,.08,(-.2,-.2,-.5),M(YE,.3),(90,0,0)),cyl(.18,.08,(.22,-.2,-.5),M(GR,.3),(90,0,0))]
    f=M(WH,.3); a+=[sph(.075,(0,-.28,.63),f,(1,.4,1)),box((.2,.03,.2),(0,-.28,.42),f,bev=.05),tube([(0,.0,1.15),(0,0,1.5),(.4,.1,1.8),(.9,.1,1.6),(1.15,.1,1.0),(1.1,.1,.2)],.075,M('#C3CCD6',.4))]; turn((0,-12,0),a); return dict(az=18,el=10)
ALL=dict(tillift=tillift,rollator=rollator,wandelstok=wandelstok,washandje=washandje,kunstgebit=kunstgebit,hoorapparaat=hoorapparaat,dossier=dossier,dienblad=dienblad,drinkbeker=drinkbeker,pantoffels=pantoffels,pyjama=pyjama,kussen=kussen,deken=deken,medicatie=medicatie,verband=verband,bel=bel)
