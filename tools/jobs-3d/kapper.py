from lib import *
import random
HB=lambda c=HA:M(c,.42,0,.25)
def tuft(p,c=HA,r=.12,k=None): return tube(p,r,HB(c),radii=k or [.7,1,1,.25][:len(p)] if len(p)==4 else k)
def cap(c=HA,front=.35,s=1.07):  # hair on the head: a slightly bigger sphere without the face
    v=[];f=[];n,q=64,40
    for i in range(q+1):
        for j in range(n): a=math.pi*i/q;b=2*math.pi*j/n; v.append((s*.95*math.sin(a)*math.cos(b),s*.93*math.sin(a)*math.sin(b),s*1.02*math.cos(a)))
    for i in range(q):
        for j in range(n):
            t=(v[i*n+j][1]+v[(i+1)*n+(j+1)%n][1])/2; z=(v[i*n+j][2]+v[(i+1)*n+j][2])/2
            if t<-.12 and z<front or z<-.72: continue
            f.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    o=fin(mesh(v,f),HB(c),(0,.04,0),(0,0,0),ang=180); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.12; m.offset=1; return o
def kam():
    b=M(BL,.25); box((2.6,.17,.42),(0,0,.42),b,bev=.08); box((.17,.17,1.05),(-1.215,0,0),b,bev=.06); box((.17,.17,1.05),(1.215,0,0),b,bev=.06)
    for i in range(23): box((.05,.12,.86),(-1.05+i*.0955,0,-.1),b,bev=.02)
    turn((0,-26,0)); return dict(az=16,el=14)
def borstel():
    o=M('#D9368B',.25); sph(1,(0,0,.55),o,(.62,.2,.85)); tube([(0,0,-.2),(0,0,-.8),(0,0,-1.65)],.15,o,radii=[1,.85,1.15]); sph(1,(0,-.12,.55),M('#F7C6DC',.5),(.5,.14,.72)); d=M(DK,.4)
    for i in range(-4,5):
        for j in range(-6,7):
            x,z=i*.105,j*.108
            if (x/.46)**2+(z/.68)**2<1: tube([(x,-.2,.55+z),(x*1.08,-.52,.55+z*1.05)],.014,d,smooth=False,caps=False); sph(.028,(x*1.08,-.53,.55+z*1.05),d)
    turn((0,30,0)); return dict(az=34,el=14)
def haardroger():
    r=M('#E32D77',.22); d=M(DK,.4); lathe([(0,-.7),(.42,-.7),(.6,-.45),(.62,-.1),(.5,.35),(.36,.8),(0,.8)],r,(0,0,.6),(0,-90,0),ang=60); cyl(.38,.3,(-.92,0,.6),d,(0,90,0),bev=.05); box((.14,.95,.2),(-1.12,0,.6),d,bev=.05)
    for q in(.1,.2,.3,.4): tor(q,.02,(.71,0,.6),steel(),(0,90,0))
    box((.4,.32,1.35),(.22,0,-.42),r,(0,-10,0),.13); box((.1,.16,.3),(.0,0,-.12),d,(0,-10,0),.03); tor(.625,.03,(.18,0,.6),steel(),(0,90,0)); tube([(.36,0,-1.05),(.42,0,-1.35),(.8,.1,-1.5),(1.1,.1,-1.2)],.05,d); return dict(az=-26,el=14)
def tondeuse():
    d=M(DK,.35); box((.72,.52,1.9),(0,0,-.2),d,bev=.2,taper=(.92,.95),seg=8); box((.3,.05,1.0),(0,-.27,-.35),M(OR,.3),bev=.02); box((.8,.48,.3),(0,0,.86),steel(),bev=.06); 
    for i in range(13): box((.032,.2,.26),(-.36+i*.06,-.08,1.1),steel(.18),(12,0,0),.01)
    cyl(.1,.08,(0,-.29,.42),M(RE),(90,0,0)); turn((0,24,0)); return dict(az=22,el=16)
def wasbak():
    w=M('#FFFFFF',.12,0,1); lathe([(0,-.05),(.55,.0),(.95,.3),(1.08,.72),(1.2,.78),(1.2,.66),(1.05,.12),(.6,-.28),(0,-.32)],w,scale=(1.2,.95,1),ang=80); lathe([(0,-1.55),(.55,-1.55),(.42,-1.2),(.34,-.25),(0,-.25)],w,ang=60); s=steel(.15)
    cyl(.09,.02,(0,0,-.03),s); cyl(.17,.12,(0,.95,.82),s); tube([(0,.95,.8),(0,.95,1.5),(0,.7,1.72),(0,.35,1.6),(0,.33,1.45)],.085,s); 
    for x,c in((-.42,RE),(.42,BL)): cyl(.1,.25,(x,.92,.88),s); box((.34,.08,.08),(x,.92,1.03),s); cyl(.06,.03,(x,.92,1.08),M(c))
    tube([(0,.33,1.42),(0,.33,.05)],.05,M('#6FC3F5',.05,0,1)); return dict(az=18,el=30)
def shampoo():
    b=M(BL,.18,0,.8); lathe([(0,-1.2),(.55,-1.2),(.62,-1.1),(.62,.35),(.5,.58),(.22,.68),(0,.68)],b,scale=(1.1,.72,1),ang=60); cyl(.24,.2,(0,0,.74),M(WH)); cyl(.07,.36,(0,0,.95),M(WH)); box((.62,.24,.16),(-.14,0,1.18),M(WH),bev=.06); lathe([(.63,-.85),(.63,.15)],M(WH,.35),scale=(1.1,.72,1)); sph(.17,(0,-.44,-.42),M(BL,.2),(1,.35,1)); lathe([(0,.3),(.165,-.06)],M(BL,.2),(0,-.44,-.33),scale=(1,.35,1))
    for x,y,z,r in((.95,-.3,-.95,.24),(1.25,-.1,-.6,.15),(.85,-.45,-.52,.11),(-.95,-.2,-1.0,.19),(-1.1,-.2,-.65,.1)): sph(r,(x,y,z),M('#CDEBFF',.05,0,1))
    return dict(az=10,el=12)
def haarlak():
    cyl(.5,1.9,(0,0,-.35),M('#8A3FD1',.2,0,.8),bev=.06); lathe([(.5,.6),(.46,.75),(.25,.86),(0,.88)],steel()); cyl(.2,.24,(0,0,.98),M(WH),bev=.05); cyl(.05,.05,(-.2,0,1.0),M(DK),(0,90,0)); lathe([(.505,-.75),(.505,.2)],M(WH,.35)); lathe([(.51,-.1),(.51,.1)],M(YE,.35)); tube([(-.3,-.44,-.6),(-.1,-.5,-.35),(.1,-.5,-.55),(.3,-.44,-.3)],.035,M(HA))
    random.seed(1)
    for i in range(34): t=random.random(); sph(.022+.03*random.random(),(-.35-t*1.1,(random.random()-.5)*.5*t,1.0+(random.random()-.5)*.95*t),M('#BFE3FF',.1,0,1))
    return dict(az=14,el=12)
def krultang():
    d=M(DK,.35); a=[cyl(.2,1.35,(0,0,-1.0),d,r2=.23,bev=.08),cyl(.24,.14,(0,0,-.3),M('#E32D77')),cyl(.13,1.75,(0,0,.62),steel(.15)),cyl(.15,.16,(0,0,1.55),d,bev=.06),box((.12,.08,1.5),(0,-.17,.62),steel(.2),bev=.03),box((.14,.4,.1),(0,-.3,-.12),d,(-20,0,0),.04),tube([(0,0,-1.65),(.1,0,-1.95),(.5,0,-2.0),(.7,0,-1.6)],.05,d)]
    a+=[tube(helix(.25,1.05,4.5,.15,14),.12,HB(),radii=[1]*63+[.3])]; turn((0,38,0),a); return dict(az=10,el=12)
def kapmantel():
    c=M('#2D3F8F',.45,0,.15); v=[];f=[];n=144;k=26
    for i in range(k+1):
        t=i/k; r=.42+1.0*(t**.75); 
        for j in range(n): a=2*math.pi*j/n; q=r*(1+.085*t*math.sin(a*11)); v.append((q*math.cos(a),q*.8*math.sin(a),-.75-1.75*t))
    for i in range(k):
        for j in range(n): f.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    o=fin(mesh(v,f),c,(0,0,0),(0,0,0),ang=180); s=o.modifiers.new('t','SOLIDIFY'); s.thickness=.05
    tor(.44,.09,(0,0,-.76),M(WH,.5),scale=(1,.85,1)); cyl(.33,.5,(0,.02,-.85),M(SK,.5),bev=0); head(loc=(0,0,.12)); h=cap(front=.45); h.location=(0,.04,.12)
    for x in(-.6,-.35,-.1,.15,.4,.62): tuft([(x*.12,.1,1.27),(x*.85,-.5,1.18-.15*abs(x)),(x*1.1,-.96,.66)],r=.16,k=[.8,1.15,.5])
    return dict(az=16,el=8)
def haarspeld():
    def one(c): m=M(c,.2,.6,.3); return [tube([(.13,0,1.2),(.17,0,.3),(.17,0,-.6),(.15,0,-1.05),(0,0,-1.25),(-.15,0,-1.05),(-.15,0,-.65),(-.02,0,-.42),(-.18,0,-.18),(-.02,0,.06),(-.18,0,.3),(-.04,0,.55),(-.12,0,.85),(-.28,0,1.12)],.055,m),sph(.085,(.13,0,1.22),m),sph(.085,(-.28,0,1.14),m)]
    a=turn((0,32,0),one('#3A3F4B')); b=turn((0,-30,0),one('#D9A21B')); b.location=(.1,.35,0); a.location=(0,-.1,0); return dict(az=8,el=12)
def elastiek():
    a=turn((66,0,0),[tor(.85,.2,(0,0,0),M(RE,.7,0,0,bump=.5,scale=16),wave=.13)]); a.location=(-.3,-.2,.1); b=turn((58,24,0),[tor(.62,.1,(0,0,0),M(BL,.6,0,0,bump=.4,scale=20)),cyl(.115,.24,(0,-.62,0),steel(),(0,90,0))]); b.location=(.75,-.35,-.35); return dict(az=6,el=14)
def baard():
    head(); random.seed(3)
    for ring,(h,d) in enumerate(((-.28,.55),(-.42,.72),(-.55,.85),(-.68,.92))):
        for i in range(-9,10):
            a=R(i*11.5); x=math.sin(a)*(.93-.07*ring); y=-math.cos(a)*(.9-.05*ring)
            if abs(i)<4 and ring==0: continue
            tuft([(x,y,h+.02),(x*1.06,y*1.08,h-.22),(x*.9,y*.96,h-.5-.2*(1-abs(i)/10))],r=.13,k=[.9,1.1,.35])
    for k in(-1,1): tuft([(0,-.98,-.25),(k*.25,-1.0,-.27),(k*.46,-.86,-.42),(k*.52,-.76,-.56)],r=.12,k=[.9,1.1,.9,.3])
    return dict(az=12,el=8)
def snor():
    random.seed(5)
    for k in(-1,1):
        for i in range(7): z=.24-i*.085; tube([(k*.02,-.1,.1-i*.02),(k*.5,-.16-.05*math.sin(i),z),(k*1.05,-.05,z*.8-.22),(k*1.5,.05,.12+z*.35),(k*1.62,.05,.36+z*.2)],.125,HB(HA if i%2 else '#6E3815'),radii=[.9,1.25,1.05,.6,.12])
    return dict(az=6,el=8)
def long_hair(c=HA,back=-1.35):
    for i in range(-11,12):
        a=R(90+i*13); x=math.cos(a)*1.0; y=math.sin(a)*.95
        if y>-.32: tuft([(x*.75,y*.75,.75),(x*1.07,y*1.05,.1),(x*1.08,y*1.0,-.7),(x*.98,y*.92,back)],c,.17,[1,1.1,1.1,.5])
def pony():
    head(); cap(front=.62); long_hair()
    for i in range(-5,6): x=i*.145; tuft([(x*.12,.1,1.15),(x*.8,-.55,1.04-.12*abs(x)),(x*1.03,-.97,.55),(x*1.02,-1.02,.17)],HL,.125,[.7,1.1,1.15,.6])
    return dict(az=12,el=8)
def krullen():
    head(); cap(front=.55); random.seed(8)
    for i in range(-10,11):
        a=R(90+i*13.5); x=math.cos(a)*1.02;y=math.sin(a)*.96
        if y<-.45: continue
        o=tube(helix(.17,-1.75,4.2,.55-abs(y)*.1,10,.75),.095,HB(HA if i%2 else '#A15A28'),radii=[1]*42+[.4]); o.location=(x,y,0)
    for i in range(-4,5):
        for j in range(3): t=i*.24; o=tor(.15,.09,(t*.95,-.55+j*.4-.1*abs(i),1.02-abs(t)*.42-(.12 if j==0 else 0)),HB(HA if (i+j)%2 else '#A15A28'),(random.random()*70,random.random()*70,0))
    return dict(az=10,el=8)
def vlecht():
    n=60
    for s in range(3):
        p=[];rr=[]
        for i in range(n+1): u=i/n; t=u*math.pi*2*3.1+s*2*math.pi/3; q=1-.45*u; p.append((.33*q*math.sin(t),.17*q*math.sin(2*t),1.3-2.5*u)); rr.append(q)
        for d,c in((0,(HA,'#A15A28','#7A3E18')[s]),): tube(p,.245,HB(c),radii=rr)
    cyl(.17,.2,(0,0,-1.26),M(RE,.4),bev=.06)
    for i in range(-3,4): tuft([(i*.03,0,-1.3),(i*.075,0,-1.6),(i*.05,0,-1.95)],HL,.075,[1,1.2,.2])
    for i in range(-4,5): tuft([(i*.17,.05,2.05),(i*.12,-.1,1.65),(i*.05,0,1.22)],r=.16,k=[.8,1.1,1])
    turn((0,10,0)); return dict(az=10,el=6)
def staart():
    head(); cap(front=.5); 
    for i in range(-6,7): x=i*.14; tuft([(x*1.05,-.82+abs(x)*.25,.55),(x*.8,-.45,1.0),(x*.35,.45,1.05),(0,.95,.72)],r=.14,k=[.6,1.1,1,.8])
    tor(.2,.09,(0,1.12,.72),M(RE,.4),(70,0,0))
    for i in range(-4,5): tuft([(i*.02,1.15,.72),(i*.09,1.65,.75),(i*.12,2.0,.0),(i*.06,1.85,-1.05)],HA if i%2 else '#A15A28',.17,[.8,1.3,1.4,.25])
    return dict(az=62,el=10)
def scheiding():
    head(); cap(front=.8)
    for k in(-1,1):
        for i in range(9): y=-.78+i*.2; tuft([(k*.06,y,1.1-.14*abs(y)),(k*.55,y*1.02-.06,1.0-.12*abs(y)),(k*1.05,y*.9,.3),(k*1.12,y*.7+.05,-1.0)],HA if i%2 else '#A15A28',.15,[.7,1.15,1.25,.6])
    tube([(0,-.72,.93),(0,-.3,1.15),(0,.4,1.18)],.055,M('#FFDDBD',.5)); return dict(az=8,el=30)
def stoel():
    r=M(RE,.3); s=steel(.15); d=M(DK,.4); box((1.5,1.35,.36),(0,0,0),r,bev=.14,seg=8); box((1.4,.32,1.6),(0,.72,.95),r,(-10,0,0),.14,seg=8); box((.8,.26,.42),(0,.95,2.02),r,(-10,0,0),.12,seg=8); 
    for x in(-.86,.86): tube([(x,.6,0),(x,.55,.55),(x,-.45,.55),(x,-.5,.05)],.055,s,smooth=False); box((.2,1.05,.14),(x,.02,.62),d,bev=.06)
    cyl(.17,.95,(0,0,-.6),s); cyl(.26,.2,(0,0,-.25),d); lathe([(0,-1.0),(.35,-1.02),(.85,-1.12),(.9,-1.2),(0,-1.2)],s,ang=60); tube([(-.45,-.6,-.15),(-.45,-1.1,-.85),(.45,-1.1,-.85),(.45,-.6,-.15)],.055,s,smooth=False); box((1.0,.4,.07),(0,-1.2,-.86),d,bev=.03); return dict(az=32,el=14)
def kassa():
    g=M('#3C4656',.35); w=M('#E9EDF2',.3); box((2.1,1.5,.5),(0,0,-.75),g,bev=.08); box((1.85,.06,.34),(0,-.77,-.75),w,bev=.03); box((.4,.08,.07),(0,-.82,-.72),steel(),bev=.03); box((1.9,1.35,.75),(0,.05,-.15),w,(0,0,0),.1,taper=(1,.55))
    col=['#FFFFFF']*9+[YE,GR,RE]
    for i in range(3):
        for j in range(4): box((.24,.2,.12),(-.6+i*.32,-.5+j*.155+.02,-.13+j*.24),M('#5B7FB5' if j<3 else (GR,YE,RE)[i],.3),(58,0,0),.04)
    box((.4,.3,.5),(.62,.1,.3),w,bev=.04); cyl(.07,.55,(.5,.3,.5),g); box((1.25,.2,.68),(.4,.28,1.0),g,(-10,0,0),.08); box((1.08,.05,.5),(.4,.165,1.02),M('#9BF08A',.2,emit=.5),(-10,0,0),.02); text('12,50',.36,(.4,.12,1.03),M('#12391A'),(80,0,0)); box((.36,.02,.6),(-.62,.05,.45),M('#FFFFFF',.6),(-14,0,0),.005); return dict(az=20,el=26)
def prijs():
    extr([(-1.35,.62),(.65,.62),(1.25,.12),(1.25,-.12),(.65,-.62),(-1.35,-.62)],.16,M(YE,.28),bev=.05,holes=[circ(.88,0,.13)]); tor(.17,.035,(.88,-.1,0),steel(),(90,0,0)); text('€ 25',.72,(-.38,-.1,0),M(DK),d=.03); tube([(.88,-.12,.0),(1.3,-.3,.35),(1.75,0,.25),(1.5,.3,-.1),(.9,.12,0)],.035,M(RE)); turn((0,24,0)); return dict(az=14,el=12)
def tijdschrift():
    box((1.7,.13,2.3),(0,.02,0),M('#FFFFFF',.6),bev=.02); box((1.74,.03,2.34),(0,-.07,0),M('#F0468C',.2,0,.8),bev=.012); box((1.74,.03,2.34),(0,.11,0),M('#F0468C',.2),bev=.012); text('STYLE',.52,(0,-.1,.85),M(WH)); cyl(.62,.02,(0,-.095,-.12),M('#FFD9E6'),(90,0,0)); 
    sph(.32,(0,-.12,-.1),M(SK,.5),(1,.25,1.1)); 
    for k in(-1,1): tube([(0,-.17,.27),(k*.27,-.17,.14),(k*.36,-.15,-.2),(k*.33,-.13,-.52)],.1,HB(),radii=[1,1.2,1.2,.5]); sph(.035,(k*.12,-.21,-.08),M('#33231B'))
    tube([(-.07,-.2,-.24),(0,-.205,-.27),(.07,-.2,-.24)],.018,M('#B0372B'));
    for z,w in((-.85,1.1),(-1.0,.7)): box((w,.02,.07),(0,-.095,z),M(WH),bev=.008)
    turn((0,-9,0)); return dict(az=26,el=12)
def schaar():
    s=steel(.18); o=M(OR,.25)
    for k in(-1,1):
        extr([(k*x,z) for x,z in[(-.1,-.15),(.12,-.12),(.62,1.9),(.55,1.95),(.32,1.5)]][::k],.09,s,(0,-.05*k,0),bev=.025); tube([(0,-.05*k,-.1),(-k*.3,-.05*k,-.55)],.1,o); tube([(-k*(.5+.34*math.cos(R(a))),-.05*k,-1.0+.46*math.sin(R(a))) for a in range(0,360,30)],.1,o,closed=True)
    cyl(.11,.3,(0,0,.0),M(DK),(90,0,0)); turn((0,24,0)); return dict(az=12,el=14)
def scheermes():
    b=M(BL,.22,0,.8); box((1.3,.34,.42),(0,-.08,1.0),b,(14,0,0),.08)
    for i in range(4): box((1.12,.03,.045),(0,-.27+i*.012,.87+i*.085),steel(.12),(14,0,0),.008)
    box((1.16,.05,.07),(0,-.21,1.23),M('#7CF0C0',.4),(14,0,0),.02); tube([(0,.02,.8),(0,.12,.4),(0,.02,-.3),(0,0,-1.3)],.17,b,radii=[.7,.9,1.1,1.0]); 
    for i in range(6): tor(.185,.03,(0,.0,-.35-i*.14),M(WH,.4))
    turn((0,30,0)); return dict(az=20,el=14)
def agenda():
    box((1.9,.34,2.3),(0,.05,0),M('#7A2E8E',.35),bev=.08); box((1.8,.26,2.2),(.09,.04,0),M('#FFFFFF',.7),bev=.02); box((1.9,.05,2.3),(0,-.14,0),M('#8F3AA6',.35),bev=.02); cyl(.3,.04,(.06,-.18,.62),M(YE,.3),(90,0,0)); tube([(.06,-.22,.8),(.06,-.22,.62),(.19,-.22,.55)],.032,M(DK),smooth=False); box((1.2,.03,.85),(.06,-.17,-.35),M('#FFFFFF',.4),bev=.05)
    for i in range(4):
        for j in range(3): box((.2,.02,.17),(-.36+i*.28,-.19,-.12-j*.24),M(OR if (i,j)==(2,1) else '#C9D3E0',.4),bev=.02)
    for z in(-.85,-.5,-.15,.2,.55,.9): tor(.13,.03,(-.93,.0,z),steel(),(0,0,0),(1,1.7,1))
    tube([(.5,-.17,-1.1),(.5,-.2,-1.45)],.05,M(RE),smooth=False); return dict(az=26,el=14)
ALL={k:v for k,v in dict(schaar=schaar,scheermes=scheermes,agenda=agenda,kam=kam,borstel=borstel,haardroger=haardroger,tondeuse=tondeuse,wasbak=wasbak,shampoo=shampoo,haarlak=haarlak,krultang=krultang,kapmantel=kapmantel,haarspeld=haarspeld,elastiek=elastiek,baard=baard,snor=snor,pony=pony,krullen=krullen,vlecht=vlecht,staart=staart,scheiding=scheiding,stoel=stoel,kassa=kassa,prijs=prijs,tijdschrift=tijdschrift).items()}
