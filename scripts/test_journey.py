"""Browser verification. Uses test-results for captures and requires no production hooks."""
from check_film import sync_playwright, url, seek, wait, save, out
import json
from pathlib import Path
import os

problems=[]
report={}
def monitor(p):
    p.on("pageerror",lambda error:problems.append(str(error)))
    p.on("response",lambda r:problems.append([r.status,r.url]) if r.status>=400 else None)
    p.on("console",lambda m:problems.append(m.text) if m.type=="error" else None)
    p.on("requestfailed",lambda req:problems.append([req.url,req.failure]) if req.failure!='net::ERR_ABORTED' else None)
    p.set_default_timeout(12000)

def check(p,i):
    wait(p,i)
    assert p.locator('.chapter-dot.is-active').get_attribute("aria-label").endswith(p.locator('.film-chapter-title').inner_text())
    assert p.locator('.film-chapter-overlay').evaluate("e=>Number(e.style.opacity)")>.95
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")

def navigation(b):
    p=b.new_page(viewport=dict(width=1280,height=720))
    monitor(p)
    p.goto(url)
    wait(p,0)
    p.wait_for_timeout(600)
    report['webgl']=p.evaluate("!!document.createElement('canvas').getContext('webgl2')")
    p.get_by_text("Begin Journey").click()
    check(p,0)
    p.evaluate("window.firstCanvas=document.querySelector('.chapter-canvas')")
    for i in [1,2,3,4,5,6,0,5,2]:
        p.locator('.chapter-dot').nth(i).click()
        check(p,i)
    p.keyboard.press(']')
    check(p,3)
    p.keyboard.press('[')
    check(p,2)
    for i in [0,6,1,5,3,0,6,2,4]:
        seek(p,i,.52)
        p.wait_for_timeout(35)
    check(p,4)
    for i in reversed(range(7)):
        seek(p,i,.58)
        check(p,i)
    # Exercise a very slow crossing and stop on either side of the cut.
    for i in range(1,7):
        for idx,u in [(i-1,.989),(i-1,.998),(i,.002),(i,.012),(i,.002),(i-1,.998)]:
            seek(p,idx,u)
            wait(p,idx)
            assert p.locator('.film-chapter-overlay').get_attribute('data-scene')==str(idx+1)
    assert p.evaluate("window.firstCanvas===document.querySelector('.chapter-canvas')")
    for i in [1,3,6]:
        seek(p,i,.57)
        check(p,i)
        p.reload()
        check(p,i)
    report['navigation']='7 chapters, brackets, jumps, reverse and 3 reloads passed'
    print(report,flush=True)
    p.close()

def media(b,mobile):
    p=b.new_page(viewport=dict(width=390,height=844) if mobile else dict(width=1440,height=900),is_mobile=mobile,has_touch=mobile)
    monitor(p)
    p.goto(url)
    wait(p,0)
    p.wait_for_timeout(500)
    click=lambda label:p.get_by_label(label,exact=True).click()
    click("Enable soundtrack and ambience")
    p.wait_for_function("document.querySelector('audio').currentTime>.15")
    p.locator('header .chrome-pill--ghost').click()
    click("Play concept teaser")
    p.wait_for_function("document.querySelector('video').currentTime>.15 && document.querySelector('audio').paused")
    click("Pause teaser")
    click("Mute trailer")
    assert p.locator("video").evaluate('v=>v.muted')
    click("Unmute trailer")
    p.get_by_label('Seek trailer').press('End')
    p.get_by_label('Seek trailer').press('ArrowLeft')
    assert p.locator('video').evaluate('v=>v.currentTime>40')
    p.get_by_label('Seek trailer').press('Home')
    p.get_by_label('Trailer volume').press('ArrowLeft')
    if not mobile:
        click("Toggle fullscreen")
        p.wait_for_function('!!document.fullscreenElement')
        click("Toggle fullscreen")
        p.wait_for_function('!document.fullscreenElement')
    click("Play teaser")
    p.wait_for_function("document.querySelector('video').currentTime>.1")
    p.eval_on_selector('#soundtrack',"e=>e.scrollIntoView({behavior:'instant'})")
    click("Play soundtrack")
    p.wait_for_function("document.querySelector('video').paused && !document.querySelector('audio').paused")
    p.get_by_role("slider",name="Soundtrack waveform seek bar").click()
    p.get_by_role("slider",name="Soundtrack waveform seek bar").press('ArrowLeft')
    assert p.locator('audio').evaluate('a=>a.currentTime>18&&a.currentTime<24')
    click("Mute soundtrack")
    p.get_by_label("Enable soundtrack and ambience").wait_for()
    click("Unmute soundtrack")
    click("Pause soundtrack")
    for filename in ["yugen-poster.jpg","yugen-score.mp3"]:
        with p.expect_download() as download:
            p.locator('[download="'+filename+'"]').first.click()
        assert download.value.suggested_filename==filename
        assert download.value.path().read_bytes()==Path('public/assets/'+('audio/' if filename.endswith('mp3') else 'scenes/')+filename).read_bytes()
    p.evaluate("navigator.share=undefined;navigator.clipboard.writeText=async s=>window.shared=s")
    p.get_by_text("Share Release").click()
    p.wait_for_function("window.shared===location.href.split('#')[0]")
    p.get_by_text("Replay Film").click()
    wait(p,0)
    assert p.evaluate('scrollY===0')
    report['mobile' if mobile else 'desktop']='media, mutual exclusion, downloads, share fallback and replay passed'
    print(report,flush=True)
    p.close()

def fallback(pw):
    b=pw.chromium.launch(args=['--disable-webgl'])
    p=b.new_page(reduced_motion='reduce')
    monitor(p)
    session=p.context.new_cdp_session(p)
    session.send('Network.enable')
    session.send('Network.emulateNetworkConditions',dict(offline=False,latency=110,downloadThroughput=820000,uploadThroughput=330000))
    p.goto(url,wait_until='domcontentloaded')
    wait(p,0)
    assert not p.evaluate("document.createElement('canvas').getContext('webgl')")
    seek(p,3,.63)
    check(p,3)
    first=p.locator(".chapter-canvas").screenshot()
    p.wait_for_timeout(350)
    assert first==p.locator(".chapter-canvas").screenshot()
    save(p,'reduced-bridge')
    p.close()
    p=b.new_page(reduced_motion='reduce')
    monitor(p)
    held=[]
    p.route('**/layers/islands.webp',lambda route:held.append(route))
    p.goto(url,wait_until='domcontentloaded')
    wait(p,0)
    first=p.locator(".chapter-canvas").screenshot()
    seek(p,4,.52)
    p.wait_for_timeout(600)
    assert len(held)==1 and first==p.locator(".chapter-canvas").screenshot()
    assert p.locator(".chapter-canvas").get_attribute('data-chapter')=='1'
    held.pop().continue_()
    check(p,4)
    report["fallback"]="WebGL off, reduced motion, throttling and held image passed"
    b.close()

def record(b):
    p=b.new_page(viewport=dict(width=1280,height=720),record_video_dir=out,record_video_size=dict(width=1280,height=720))
    monitor(p)
    p.goto(url)
    wait(p,0)
    p.wait_for_timeout(1400)
    result=p.evaluate("""async()=> {
      const span=document.querySelector('#film-journey').offsetHeight-innerHeight
      const frames=[]
      async function glide(top,dist,duration) {
        const start=performance.now()
        await new Promise(resolve=>{
          function next(t) {
            const u=Math.min(1,Math.max(0,(t-start)/duration))
            scrollTo({top:top+dist*u,behavior:"instant"})
            frames.push(t)
            if(u===1)resolve()
            else requestAnimationFrame(next)
          }
          requestAnimationFrame(next)
        })
      }
      await glide(0,span,36500)
      await glide(span,document.documentElement.scrollHeight-innerHeight-span,10500)
      return [frames.length,Array.from(new Set(performance.getEntriesByType('resource').map(r=>r.name).filter(s=>s.includes('/cinematic')||s.includes('/frames/'))))]
    }""")
    p.wait_for_timeout(950)
    p.close()
    p.video.save_as(out/'journey.webm')
    p.video.delete()
    report['recording']=result

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        if os.getenv('RECORD'):
            record(b)
        else:
            navigation(b)
            media(b,False)
            media(b,True)
            fallback(pw)
        b.close()
        report['errors']=problems
        print(report)
        (out/('recording.json' if os.getenv('RECORD') else 'checks.json')).write_text(json.dumps(report,indent=2))
        assert not problems
