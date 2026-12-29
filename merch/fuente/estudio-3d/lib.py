import bpy,math,random,sys
from mathutils import Vector
S='/tmp/claude-0/s/530537109896/scratchpad/real/'
def hexc(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in c)+(1,)
def nueva(w=1080,h=1350,smp=96):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=smp;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03
    s.cycles.use_denoising=True
    try:s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception as e:print(e)
    s.cycles.max_bounces=6;s.render.resolution_x=w;s.render.resolution_y=h;s.view_settings.view_transform='AgX'
    try:s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e:print(e)
    wd=bpy.data.worlds.new('w');s.world=wd;wd.use_nodes=True;b=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value=(.78,.86,1,1);b.inputs[1].default_value=.45
    o=wd.node_tree.nodes.get('World Output') or wd.node_tree.nodes.new('ShaderNodeOutputWorld');wd.node_tree.links.new(b.outputs[0],o.inputs[0]);return s
def mat(n,col,rough=.8,img=None,weave=0,ws=900,noise=0,ns=6,var=.0,sub=0,imgrough=None,metal=0,wood=False):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;N=t.nodes;L=t.links
    p=next(x for x in N if x.type=='BSDF_PRINCIPLED');p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
    if sub:p.inputs['Subsurface Weight'].default_value=sub;p.inputs['Subsurface Scale'].default_value=.01
    tc=N.new('ShaderNodeTexCoord');c=N.new('ShaderNodeRGB');c.outputs[0].default_value=hexc(col);out=c.outputs[0]
    if var:
        z=N.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=ns;z.inputs['Detail'].default_value=8;L.new(tc.outputs['Object'],z.inputs['Vector'])
        if wood:
            mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.2,14,14);L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],z.inputs['Vector'])
        h=N.new('ShaderNodeHueSaturation');mr=N.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=.3;mr.inputs['From Max'].default_value=.7;mr.inputs['To Min'].default_value=1-var;mr.inputs['To Max'].default_value=1+var*.5
        L.new(z.outputs[0],mr.inputs[0]);L.new(mr.outputs[0],h.inputs['Value']);L.new(out,h.inputs['Color']);out=h.outputs[0]
    if img:
        i=N.new('ShaderNodeTexImage');i.image=bpy.data.images.load(img);i.extension='CLIP';u=N.new('ShaderNodeUVMap');L.new(u.outputs[0],i.inputs[0]);x=N.new('ShaderNodeMix');x.data_type='RGBA'
        L.new(i.outputs[1],x.inputs[0]);L.new(out,x.inputs[6]);L.new(i.outputs[0],x.inputs[7]);out=x.outputs[2]
        if imgrough is not None:
            r=N.new('ShaderNodeMapRange');r.inputs['To Min'].default_value=rough;r.inputs['To Max'].default_value=imgrough;L.new(i.outputs[1],r.inputs[0]);L.new(r.outputs[0],p.inputs['Roughness'])
    L.new(out,p.inputs['Base Color'])
    if weave or noise:
        last=None
        def bump(h,st,d):
            nonlocal last
            b=N.new('ShaderNodeBump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=d;L.new(h,b.inputs['Height'])
            if last:L.new(last,b.inputs['Normal'])
            last=b.outputs[0]
        if noise:
            z=N.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=ns*3;z.inputs['Detail'].default_value=10;L.new(tc.outputs['Object'],z.inputs['Vector']);bump(z.outputs[0],noise,.01)
        if weave:
            hs=[]
            for d in('X','Z'):
                w=N.new('ShaderNodeTexWave');w.bands_direction=d;w.inputs['Scale'].default_value=ws/20;w.inputs['Distortion'].default_value=1.2;w.inputs['Detail'].default_value=2;w.inputs['Detail Scale'].default_value=1.5;L.new(tc.outputs['Object'],w.inputs['Vector']);hs.append(w.outputs[1])
            a=N.new('ShaderNodeMath');a.operation='ADD';L.new(hs[0],a.inputs[0]);L.new(hs[1],a.inputs[1]);bump(a.outputs[0],weave,.0012)
        L.new(last,p.inputs['Normal'])
    return m
def malla(n,v,f,m=None,uv=None,smooth=True):
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o)
    if uv:
        l=me.uv_layers.new(name='UVMap')
        for lp in me.loops:l.data[lp.index].uv=uv(me.vertices[lp.vertex_index].co)
    if m:me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def mod(o,t,**k):
    x=o.modifiers.new(t,t)
    for a,b in k.items():setattr(x,a,b)
    return x
def luz(t,loc,to,e,size=1,col=(1,1,1),ang=None):
    d=bpy.data.lights.new(t,t);d.energy=e;d.color=col
    if t=='AREA':d.size=size
    if ang is not None:d.angle=ang
    o=bpy.data.objects.new(t,d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def camara(loc,to,lens=60,foc=None,f=4):
    d=bpy.data.cameras.new('c');d.lens=lens;o=bpy.data.objects.new('c',d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o
    if foc is not None:d.dof.use_dof=True;d.dof.focus_distance=(Vector(foc)-Vector(loc)).length;d.dof.aperture_fstop=f
    return o
def hojas(base,dirv,sol,n=9,esc=1,seed=3):
    from mathutils import Matrix
    r=random.Random(seed);m=mat('h','#33402a');dirv=Vector(dirv);Z=Vector(sol).normalized();D=(dirv-Z*dirv.dot(Z)).normalized()
    def tira(c,d,L,W):
        Y=Z.cross(d);v=[];f=[]
        for k in range(13):
            t=k/12;w=W*math.sin(math.pi*min(1,t*.97+.03))**.8+.0006;p=c+d*t*L;v+=[p-Y*w,p+Y*w]
        for k in range(12):f.append((2*k,2*k+1,2*k+3,2*k+2))
        malla('hoja',v,f,m)
    tira(Vector(base),D,dirv.length,.004)
    for i in range(n):
        c=Vector(base)+D*dirv.length*(i+.6)/n;L=.30*esc*(.7+r.random()*.4);a=(1 if i%2 else -1)*(.65+r.random()*.35);tira(c,(Matrix.Rotation(a,3,Z)@D),L,L*.13)
def foto(p):bpy.context.scene.render.filepath=S+p;bpy.context.scene.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
