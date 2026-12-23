# Converts the first ChatGPT art pack (unzipped folder) into game-ready webp files.
# Usage: python tools/build_assets.py <unzipped-art-folder> [assets]
# Needs Pillow (pip install pillow). New packs need their own size rules added here.
import os,glob,json
from PIL import Image
import sys
SRC=sys.argv[1].rstrip('/')+'/'
OUT=sys.argv[2].rstrip('/')+'/' if len(sys.argv)>2 else 'assets/'
os.makedirs(OUT,exist_ok=True)
def save(im,name,q=86,lossless=False):
    p=OUT+name+'.webp';im.save(p,'WEBP',quality=q,method=6,lossless=lossless);return os.path.getsize(p)
def trim(im):
    bb=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox();return im.crop(bb) if bb else im
def fit(im,w=None,h=None):
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    if h and im.height>h: im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
    return im
tot=0;meta={}
o=lambda f:Image.open(SRC+f).convert('RGBA')
# backdrops: keep full width for repeat, no trim
for w in range(1,6):
    for l in ['far','near']:
        im=o(f'w{w}_{l}.png').resize((1024,256),Image.LANCZOS);tot+=save(im,f'w{w}_{l}',84)
# props: trim to content; floating ones keep centre
for f in sorted(glob.glob(SRC+'p_*.png')):
    n=os.path.basename(f)[:-4];im=trim(o(n+'.png'));im=fit(im,h=320 if n!='p_gate' else 420,w=420 if n!='p_gate' else 900)
    if n=='p_obstacle':
        a=im.getchannel('A');bb=a.point(lambda v:255 if v>8 else 0)
    tot+=save(im,n,86);meta[n]=[im.width,im.height]
im=trim(o('turntable.png'));im=fit(im,w=640);tot+=save(im,'turntable',86);meta['turntable']=[im.width,im.height]
# ships
for f in sorted(glob.glob(SRC+'slices/ships/*.png')):
    n=os.path.basename(f)[:-4];im=trim(Image.open(f).convert('RGBA'));im=fit(im,w=360 if n.endswith('rear') else 560)
    tot+=save(im,n,90);meta[n]=[im.width,im.height]
# fx frames
for f in sorted(glob.glob(SRC+'slices/fx/*.png')):
    n=os.path.basename(f)[:-4];im=Image.open(f).convert('RGBA').resize((192,192),Image.LANCZOS);tot+=save(im,n,85)
# icons and small ui
for f in sorted(glob.glob(SRC+'i_*.png'))+[SRC+x for x in ['node_boss.png','node_done.png','node_locked.png','node_open.png','badge_level.png','swatch_ring.png','pip_on.png','pip_off.png','joy_knob.png','btn_boost.png','hud_speed.png','btn_round.png','btn_square.png']]:
    n=os.path.basename(f)[:-4];im=Image.open(f).convert('RGBA').resize((160,160),Image.LANCZOS);tot+=save(im,n,88)
# stretchable ui: buttons 768x256 -> 384x128 ; panels 768 -> 384
for n in ['btn_cyan','btn_glass','btn_gold','btn_green','btn_magenta','btn_off','btn_violet','chip','tab_on','tab_off','toggle_on','toggle_off','bar_track','bar_fill','joy_track']:
    im=o(n+'.png').resize((384,128),Image.LANCZOS);tot+=save(im,n,92)
for n in ['ui_hud','ui_panel','ui_panel_alt','ui_popup','ui_tile','ui_tile_active','hud_minimap']:
    im=o(n+'.png').resize((384,384),Image.LANCZOS);tot+=save(im,n,92)
# key art
for n in ['k_garage','k_home','k_map','k_menu','k_splash']:
    im=o(n+'.png').convert('RGB').resize((1280,round(1280*800/1728)),Image.LANCZOS);tot+=save(im,n,80)
# colours from textures
def avg(n,box=None):
    im=o(n+'.png').convert('RGB').resize((1,1),Image.BOX);return '#%02x%02x%02x'%im.getpixel((0,0))
meta['ground']=[avg(f't_ground{i}') for i in range(1,6)];meta['track']=avg('t_track')
json.dump(meta,open('asset_meta.json','w'),indent=0)
print('total KB',tot//1024,'files',len(os.listdir(OUT)));print(meta['ground'],meta['track'])
