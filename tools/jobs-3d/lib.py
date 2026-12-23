# small modelling kit for the trade pictures: Blender (Cycles), glossy toy look, transparent background
import bpy, math, sys, os
from mathutils import Vector
R=math.radians; V=Vector; _m={}
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
def M(col,rough=.38,metal=0,coat=.35,bump=0,scale=12,emit=0,trans=0,wood=None,sss=0):
    k=(col,rough,metal,coat,bump,scale,emit,trans,wood,sss)
    if k in _m: return _m[k]
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n.get('Principled BSDF')
    b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.15
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.2,.08,.05)
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if emit: b.inputs['Emission Color'].default_value=lin(col); b.inputs['Emission Strength'].default_value=emit
    tc=n.new('ShaderNodeTexCoord')
    if wood:
        w=n.new('ShaderNodeTexWave'); w.wave_type='BANDS'; w.bands_direction=wood; w.inputs['Scale'].default_value=1.6; w.inputs['Distortion'].default_value=5; w.inputs['Detail'].default_value=3; w.inputs['Detail Scale'].default_value=1.2
        mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.35,1.6,1.6) if wood!='X' else (1.6,1.6,.35); r=n.new('ShaderNodeValToRGB'); c=lin(col); r.color_ramp.elements[0].color=[x*.62 for x in c[:3]]+[1]; r.color_ramp.elements[1].color=c
        r.color_ramp.elements[1].position=.75; l.new(tc.outputs['Object'],mp.inputs[0]); l.new(mp.outputs[0],w.inputs[0]); l.new(w.outputs[0],r.inputs[0]); l.new(r.outputs[0],b.inputs['Base Color'])
    if bump:
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=6; u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.06; l.new(tc.outputs['Object'],t.inputs[0]); l.new(t.outputs[0],u.inputs['Height']); l.new(u.outputs[0],b.inputs['Normal'])
    _m[k]=m; return m
def steel(r=.24): return M('#C9D0D8',r,1,0)
DK='#2B303B'; OR='#F56A12'; YE='#FFBE0B'; BL='#1F74F0'; RE='#E5342B'; GR='#39A845'; WH='#F4F2EC'; WD='#D79A55'; SK='#F7C39A'; HA='#8B4A1F'; HL='#C27A35'
def fin(o,m,loc,rot,bev=0,seg=4,ang=40,sub=0):
    o.location=loc; o.rotation_euler=[R(a) for a in rot]
    if m: o.data.materials.append(m)
    if hasattr(o.data,'shade_smooth'): o.data.shade_smooth(); 
    if hasattr(o.data,'set_sharp_from_angle') and not sub: o.data.set_sharp_from_angle(angle=R(ang))
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=R(35); b.harden_normals=False; o.data.set_sharp_from_angle(angle=R(180))
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    return o
def mesh(v,f): me=bpy.data.meshes.new('x'); me.from_pydata([tuple(p) for p in v],[],f); me.validate(); me.update(); o=bpy.data.objects.new('x',me); bpy.context.collection.objects.link(o); return o
def box(s,loc=(0,0,0),m=None,rot=(0,0,0),bev=.06,taper=(1,1),seg=4):
    x,y,z=[a/2 for a in s]; tx,ty=taper
    return fin(mesh([(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x*tx,-y*ty,z),(x*tx,-y*ty,z),(x*tx,y*ty,z),(-x*tx,y*ty,z)],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]),m,loc,rot,min(bev,min(s)*.48),seg)
def lathe(p,m,loc=(0,0,0),rot=(0,0,0),n=72,scale=(1,1,1),bev=0,ang=40,solid=0):
    v=[];f=[];k=len(p)
    for i in range(n):
        a=2*math.pi*i/n
        for r,z in p: v.append((r*math.cos(a)*scale[0],r*math.sin(a)*scale[1],z*scale[2]))
    for i in range(n):
        for j in range(k-1): a,b=i*k+j,((i+1)%n)*k+j; f.append((a,b,b+1,a+1))
    o=mesh(v,f); o.data.update()
    import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
    fin(o,m,loc,rot,bev,3,ang)
    if solid: s=o.modifiers.new('t','SOLIDIFY'); s.thickness=solid; s.offset=0
    return o
def cyl(r,h,loc=(0,0,0),m=None,rot=(0,0,0),r2=None,bev=.03,scale=(1,1,1),n=64):
    r2=r if r2 is None else r2; return lathe([(0,-h/2),(r,-h/2),(r2,h/2),(0,h/2)],m,loc,rot,n,scale,min(bev,r*.45,h*.45))
def sph(r,loc=(0,0,0),m=None,scale=(1,1,1),rot=(0,0,0)): return lathe([(math.sin(math.pi*i/28)*r,-math.cos(math.pi*i/28)*r) for i in range(29)],m,loc,rot,48,scale,0,180)
def tor(a,b,loc=(0,0,0),m=None,rot=(0,0,0),scale=(1,1,1),wave=0):
    n,k=120,20; v=[];f=[]
    for i in range(n):
        t=2*math.pi*i/n; bb=b*(1+wave*math.sin(t*16))
        for j in range(k): p=2*math.pi*j/k; q=a+bb*math.cos(p); v.append((q*math.cos(t)*scale[0],q*math.sin(t)*scale[1],bb*math.sin(p)*scale[2]))
    for i in range(n):
        for j in range(k): f.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+(j+1)%k,i*k+(j+1)%k))
    return fin(mesh(v,f),m,loc,rot,0,ang=180)
def tube(p,r,m,loc=(0,0,0),rot=(0,0,0),closed=False,smooth=True,radii=None,caps=True,flat=1):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.use_fill_caps=True; c.resolution_u=14
    s=c.splines.new('BEZIER' if smooth else 'POLY')
    if smooth:
        s.bezier_points.add(len(p)-1)
        for i,q in enumerate(p): b=s.bezier_points[i]; b.co=q; b.handle_left_type=b.handle_right_type='AUTO'; b.radius=radii[i] if radii else 1
    else:
        s.points.add(len(p)-1)
        for i,q in enumerate(p): s.points[i].co=(*q,1); s.points[i].radius=radii[i] if radii else 1
    s.use_cyclic_u=closed; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); c.materials.append(m); o.location=loc; o.rotation_euler=[R(a) for a in rot]
    if caps and not closed:
        for i in (0,-1):
            q=sph(r*(radii[i] if radii else 1),p[i],m); q.parent=o
    return o
def extr(p,d,m,loc=(0,0,0),rot=(90,0,0),bev=.04,smooth=False,holes=()):
    c=bpy.data.curves.new('e','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=max(0,d/2-bev); c.bevel_depth=bev; c.bevel_resolution=5; c.resolution_u=16; c.offset=-bev
    for q,sm in [(p,smooth)]+[(h,True) for h in holes]:
        s=c.splines.new('BEZIER' if sm else 'POLY')
        if sm:
            s.bezier_points.add(len(q)-1)
            for i,a in enumerate(q): b=s.bezier_points[i]; b.co=(*a,0); b.handle_left_type=b.handle_right_type='AUTO'
        else:
            s.points.add(len(q)-1)
            for i,a in enumerate(q): s.points[i].co=(*a,0,1)
        s.use_cyclic_u=True
    o=bpy.data.objects.new('e',c); bpy.context.collection.objects.link(o); c.materials.append(m); o.location=loc; o.rotation_euler=[R(a) for a in rot]; return o
def circ(x,y,r,n=8): return [(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def text(t,size,loc,m,rot=(90,0,0),d=.02):
    c=bpy.data.curves.new('t','FONT'); c.body=t; c.size=size; c.extrude=d; c.bevel_depth=.006; c.align_x='CENTER'; c.align_y='CENTER'; c.offset=.012*size
    o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); c.materials.append(m); o.location=loc; o.rotation_euler=[R(a) for a in rot]; return o
def cut(o,c): b=o.modifiers.new('cut','BOOLEAN'); b.operation='DIFFERENCE'; b.object=c; c.hide_render=True; c['cut']=1; return o
def helix(r,h,turns,z0=0,n=12,taper=1): k=int(turns*n); return [(r*(1-(1-taper)*i/k)*math.cos(2*math.pi*i/n),r*(1-(1-taper)*i/k)*math.sin(2*math.pi*i/n),z0+h*i/k) for i in range(k+1)]
def turn(rot,objs=None):
    e=bpy.data.objects.new('root',None); bpy.context.collection.objects.link(e)
    for o in list(objs or bpy.context.collection.objects):
        if o is not e and o.parent is None: o.parent=e
    e.rotation_euler=[R(a) for a in rot]; return e
def head(m=None,eyes=True,loc=(0,0,0),mouth=True):
    s=m or M(SK,.5,0,.1,sss=.15); sph(1,loc,s,(.92,.9,1)); x,y,z=loc
    for k in (-1,1):
        sph(.2,(x+k*.92,y+.02,z-.05),s,(.55,.8,1.15))
        if eyes: sph(.115,(x+k*.33,y-.83,z+.0),M('#33231B',.12),(1,.5,1.25)); sph(.035,(x+k*.33+.035,y-.9,z+.05),M('#FFFFFF',.2,emit=.6)); sph(.13,(x+k*.52,y-.75,z-.27),M('#F2977A',.6,0,0),(1,.35,.7)); tube([(x+k*.21,y-.87,z+.3),(x+k*.34,y-.85,z+.33),(x+k*.48,y-.79,z+.25)],.03,M('#6B3A1B',.6))
    if eyes: sph(.1,(x,y-.93,z-.16),s)
    if mouth and eyes: tube([(x-.19,y-.83,z-.38),(x,y-.85,z-.49),(x+.19,y-.83,z-.38)],.033,M('#A63B2C',.4))
    return s
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear()
def shoot(path,az=28,el=20,px=360,samples=40,margin=1.06):
    sc=bpy.context.scene; dg=bpy.context.evaluated_depsgraph_get(); pts=[]
    for o in sc.objects:
        if o.type in('MESH','CURVE','FONT') and not o.get('cut'):
            e=o.evaluated_get(dg); me=e.to_mesh(); pts+=[e.matrix_world@v.co for v in me.vertices][::max(1,len(me.vertices)//2500)]; e.to_mesh_clear()
    lo=V([min(p[i] for p in pts) for i in range(3)]); hi=V([max(p[i] for p in pts) for i in range(3)]); c=(lo+hi)/2; size=max((p-c).length for p in pts)
    cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); cam.data.lens=95; sc.camera=cam; sc.render.resolution_x=sc.render.resolution_y=px
    d=V((math.sin(R(az))*math.cos(R(el)),-math.cos(R(az))*math.cos(R(el)),math.sin(R(el)))); cam.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); cam.location=c+d*size*8; bpy.context.view_layer.update()
    loc,_=cam.camera_fit_coords(bpy.context.evaluated_depsgraph_get(),[x for p in pts for x in p]); cam.location=c+(loc-c)*margin if False else loc+d*(loc-c).length*(margin-1)
    right=cam.rotation_euler.to_matrix()@V((1,0,0)); up=cam.rotation_euler.to_matrix()@V((0,1,0))
    def area(pos,e,s,col):
        l=bpy.data.lights.new('l','AREA'); l.energy=e*size*size; l.size=s*size; l.color=col; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=c+pos*size; o.rotation_euler=(c-o.location).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
    area(d*2.6-right*2.2+up*2.6,185,2.2,(1,.96,.9)); area(d*2.4+right*2.8+up*.4,60,2.6,(.86,.92,1)); area(-d*2.4+right*1.6+up*2.4,170,1.6,(1,1,1))
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; bg=n.get('Background'); tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); r=n.new('ShaderNodeValToRGB'); mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1
    r.color_ramp.elements[0].color=(.22,.2,.2,1); r.color_ramp.elements[1].color=(1,1,1,1); e=r.color_ramp.elements.new(.5); e.color=(.5,.5,.54,1); l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs[2],mr.inputs[0]); l.new(mr.outputs[0],r.inputs[0]); l.new(r.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.75
    sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.max_bounces=5; sc.render.film_transparent=True; sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=-.12
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'; sc.render.filepath=path; sc.render.threads_mode='FIXED'; sc.render.threads=int(os.environ.get('TH','1')); bpy.ops.render.render(write_still=True)
