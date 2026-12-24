import subprocess,glob,os,sys
from concurrent.futures import ThreadPoolExecutor
S='/tmp/claude-0/s/530537109896/scratchpad/';U=glob.glob('/root/.claude/uploads/*/')[0]
def o(p):return glob.glob(U+p+'*')[0]
def ff(*a):
    r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error',*map(str,a)],capture_output=True,text=True)
    if r.returncode:print(r.stderr[-500:]);sys.exit(1)
H='zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=0.9:gamma=0.96,'
X=['-an','-c:v','libx264','-preset','veryfast','-crf','17','-threads','2','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','30']
L=S+'nuevas/l4/'
J=[('a0',L and o('4e12bca4'),.7,2.2,'a0'),('a1',o('40b4214b'),1.3,2.6,'a1'),('a2',o('0aa583b4'),5.2,1.7,'a2'),('a3',L+'1613.mp4',6.3,1.9,'a2'),('a4',o('4e12bca4'),2.9,3.1,'a3')]
def vid(j):
    n,f,a,d,t=j;q=round(d*30)
    fi='' if n=='a3' else 'format=rgba,fade=t=in:st=0:d=0.2:alpha=1,'
    ff('-ss',a,'-t',d+.3,'-i',f,'-loop',1,'-t',d+.3,'-framerate',30,'-i',f't/{t}.png','-filter_complex',f"[0:v]scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,{H}fps=30,setpts=PTS-STARTPTS[v];[1:v]{fi}fps=30[t];[v][t]overlay=format=auto,tpad=stop_mode=clone:stop_duration=1,format=yuv420p",'-frames:v',q,*X,f'{n}.mp4')
def foto(_):
    ff('-loop',1,'-framerate',30,'-t',3,'-i','/home/user/textos-cortos-para-enero/catalogo/fuente/fotos/r-soft-root.jpg','-loop',1,'-framerate',30,'-t',3,'-i','t/a4.png','-filter_complex',"[0:v]scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,zoompan=z='1+0.0008*on':x='iw/2-iw/zoom/2':y='ih*0.45-ih/zoom*0.45':d=1:s=1080x1920:fps=30[v];[1:v]format=rgba,fade=t=in:d=0.2:alpha=1[t];[v][t]overlay,format=yuv420p",'-frames:v',78,*X,'a5.mp4')
def fin(k):ff('-loop',1,'-framerate',30,'-t',3,'-i',f't/{k}f.png','-vf','format=yuv420p,fade=t=in:d=0.25:color=0x4A4B39','-frames:v',78,*X,f'{k}6.mp4')
def et(_):
    f=o('c6cefc2e')
    ff('-i',f,*sum((['-loop',1,'-framerate',30,'-t',12,'-i',f't/{k}.png'] for k in('b0','b1','b2')),[]),'-filter_complex',"color=c=0xF9F2E4:s=1080x1920:r=30[bg];[0:v]crop=ih:ih:(iw-ih)*0.42:0,scale=1080:1080:flags=lanczos,setpts=(PTS-STARTPTS)/1.25,fps=30[v];[bg][v]overlay=0:580:shortest=1[x];[x][1:v]overlay=enable='lt(t,2.6)'[y];[y][2:v]overlay=enable='between(t,2.6,7.2)'[z];[z][3:v]overlay=enable='gt(t,7.2)',format=yuv420p",'-t',11.3,*X,'b0.mp4')
with ThreadPoolExecutor(3) as e:list(e.map(lambda f:f[0](f[1]),[(vid,j) for j in J]+[(foto,0),(fin,'a'),(fin,'b'),(et,0)]))
m=open(S+'equipo/musica.py').read().replace(S+'equipo/mus.wav','SAL')
for k,P,tr,bpm,name in(('a',['a0','a1','a2','a3','a4','a5','a6'],0,96,'reel-soft-root'),('b',['b0','b6'],3,108,'reel-etiqueta')):
    open(k+'.txt','w').write('\n'.join(f"file {p}.mp4" for p in P))
    ff('-f','concat','-i',k+'.txt','-c','copy',k+'v.mp4')
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',k+'v.mp4'],capture_output=True,text=True).stdout)
    s=m.replace("'SAL'",f"'{k}.wav'").replace('B = 60 / 92',f'B = 60 / {bpm}').replace('(m - 69)',f'(m + {tr} - 69)');open(k+'m.py','w').write(s)
    subprocess.run(['python3',k+'m.py',str(d)],check=True)
    ff('-i',k+'v.mp4','-i',k+'.wav','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5','-ar',48000,'-ac',2,'-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',name+'.mp4')
    print(name,d,os.path.getsize(name+'.mp4')//1000)
    ff('-i',name+'.mp4','-vf','fps=2/3,scale=200:-1,tile=12x1','-frames:v',1,k+'.png')
