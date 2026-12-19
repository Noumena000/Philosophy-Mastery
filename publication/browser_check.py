from pathlib import Path
import os,sys,json
sys.path.insert(0,'scripts')
from build_editions import server,sync_playwright,browser_executable
with server() as base,sync_playwright() as p:
 for engine in ['chromium','firefox','webkit']:
    b=getattr(p,engine).launch(executable_path=browser_executable() if engine=='chromium' else None)
    for width in [375,768,1366]:
        page=b.new_page(viewport={'width':width,'height':844})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        for path in ['#intro-08/continuous','#intro-12/review','#critical-14/section-1','publication/index.html','editions/foundations.html']:
            page.goto(base+path)
            page.wait_for_selector('h1')
            if path.startswith('#'):page.wait_for_function("document.querySelector('main h1')?.textContent.includes('·')")
            over=page.evaluate('document.documentElement.scrollWidth-innerWidth')
            print(engine,width,path,over,errors,flush=True)
            if engine=='chromium' and width==375 and os.getenv('AXE'):
                page.add_script_tag(path=os.environ['AXE'])
                result=page.evaluate("""async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target])""")
                print('axe',path,result,flush=True)
        page.close()
    b.close()
