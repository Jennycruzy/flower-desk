"""Two pictures for sharing: the post cover and the link preview.   python page/cover.py OUTDIR"""
import sys,subprocess,os
sys.path[:0]=['.','page']
from picture import picture
from report import load
K=load('v1-kitten'); T=' '.join(s['think'] for r in K for s in r['steps']).lower(); n=sum(r['worry']['worry.extras'] for r in K); out=os.path.abspath(sys.argv[1])
for name,w,h,fs,left,pw in(('post-cover',2000,840,104,90,1060),('cover',1200,630,64,54,640)):
    pic=picture(n,0,f'“vase” {T.count("vase")} times',f'“kitten” {T.count("kitten")} times').replace('font-size="25"','font-size="30"').replace('@keyframes pin{from','@keyframes nope{from')
    open(f'{out}/{name}.html','w').write(f'''<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700&family=Young+Serif&display=block"><style>*{{margin:0}}body{{width:{w}px;height:{h}px;background:#134a3a;overflow:hidden;position:relative}}h1{{position:absolute;left:{left}px;top:50%;transform:translateY(-50%);width:{w-pw-left+40}px;font:400 {fs}px/1.06 'Young Serif';color:#fff}}svg{{position:absolute;right:0;bottom:0;width:{pw}px;overflow:visible}}.pin{{animation:none!important}}</style><h1>My AI sold lilies to a house with a kitten. It worried about the vase.</h1>{pic}''')
    subprocess.run(['google-chrome','--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars',f'--window-size={w},{h}','--virtual-time-budget=6000',f'--screenshot={out}/{name}.png',f'file://{out}/{name}.html'],stderr=subprocess.DEVNULL,timeout=50)
