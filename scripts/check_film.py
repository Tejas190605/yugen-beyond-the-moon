"""Run with Playwright for Python and Pillow. Outputs stay in test-results."""
import os,sys,io
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
url=os.getenv('FILM_URL','http://127.0.0.1:5173')
out=Path(os.getenv('FILM_OUT','test-results'))
out.mkdir(exist_ok=True,parents=True)
weights=[115,125,110,115,110,130,120]
def progress(i,u):
    return (sum(weights[:i])+u*weights[i])/sum(weights)
def seek(p,i,u):
    p.evaluate("v=>window.scrollTo({top:v*(document.querySelector('#film-journey').offsetHeight-innerHeight),behavior:'instant'})",progress(i,u))
def wait(p,i):
    p.wait_for_selector(f'.chapter-canvas[data-chapter="{i+1}"]',timeout=15000)
    p.wait_for_timeout(320)
def save(p,name):
    return Image.open(io.BytesIO(p.screenshot(path=out/f'{name}.jpg',type='jpeg',quality=93)))
def sheets(browser,mobile):
    name='mobile' if mobile else 'desktop'
    w,h=(390,844) if mobile else (1440,900)
    p=browser.new_page(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile,device_scale_factor=1)
    p.on('pageerror',lambda e:print(e))
    p.on('console',lambda msg:print(msg.text) if msg.type=='error' else None)
    p.goto(url)
    wait(p,0)
    p.wait_for_timeout(600)
    a,b=(196,424) if mobile else (400,250)
    sheet=Image.new('RGB',(a*5,b*7),'#0c1421')
    for i in range(7):
        for j,u in enumerate([.012 if i else 0,.25,.5,.75,.985]):
            seek(p,i,u)
            wait(p,i)
            im=save(p,f'{name}-{i+1}-{j}')
            sheet.paste(im.resize((a,b),Image.Resampling.LANCZOS),(a*j,b*i))
        sheet.save(out/f'{name}.jpg',quality=93)
    for section in ['premiere','soundtrack','return']:
        p.eval_on_selector('#'+section,"e=>e.scrollIntoView({behavior:'instant'})")
        p.wait_for_timeout(450)
        save(p,name+'-'+section)
    for i in range(7):
        folder=out/'chapters'
        folder.mkdir(exist_ok=True)
        row=sheet.crop((0,i*b,a*5,(i+1)*b))
        row.save(folder/f'{i+1}-{name}.jpg',quality=94)
    p.close()
if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for mode in sys.argv[1:] or ['desktop','mobile']:
            sheets(b,mode=='mobile')
        b.close()
