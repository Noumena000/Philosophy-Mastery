"""Build synchronized working copies from the live export, run at repository root."""
from audit import *
import os,sys,hashlib
from bs4 import BeautifulSoup
sys.path.insert(0,'scripts')
from build_editions import server,sync_playwright,browser_executable
out=Path('editions');out.mkdir(exist_ok=True)
meta=json.loads((D/'PUBLICATION_METADATA.json').read_text())['volumes']
roman='I II III IV V VI VII VIII'.split()
esc=html.escape
style="""
body{max-width:42rem;color:#162f3b;background:white;line-height:1.54;overflow-wrap:anywhere}
h1,h2,h3,h4,dt{color:#143c49}h2,h3{margin-top:1.5em} h3,dt{font: bold 1.08em/1.3 sans-serif}
a{color:#12535f}p,li,dd{orphans:3;widows:3}aside{background:#eff5f4;border-color:#176158;padding:.2em 1em}
.cover{background:#123748;color:white;padding:8%;break-after:page;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;min-height:32rem}
.cover h1{font:normal clamp(2rem,6vw,3.25rem)/1.06 Georgia,serif;color:white;margin:1.2em 0}
.cover small{font: bold .76rem/1.4 sans-serif;color:#f0cb84;letter-spacing:.16em}
.cover hr{width:65%;margin:1em 0;border:0;border-top:3px solid #f0cb84}
.cover hr+hr{width:41%;margin-left:24%}.cover hr+hr+hr{width:19%;margin-left:46%}
.cover p{margin:.4em 0}.titlepage{break-after:page}dt,h4,caption,li>p:first-child{break-after:avoid}
dt{margin-top:1em} dd{margin:.35em 0} td,th{font-size:.93em}li{margin:.25em 0}
@media print{body{margin:0;max-width:none;padding:0;font:11.5pt/1.44 Georgia,serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.cover{height:238mm} .cover h1{font-size:37pt}h2{font-size:20pt}h3{font-size:13pt}h4{font-size:12pt}
nav,#answer-explanations,.back{break-before:page}article>h2{margin-top:0}
figure{break-inside:auto}tr,aside,figure table{break-inside:avoid}table{font-size:10pt}a{color:#153d4c}ol,ul{padding-left:1.6em}}
"""
def enrich(raw,group,book):
    title=book['name'];v=roman[book['position']-1]
    doc=BeautifulSoup(raw,'html.parser')
    doc.style.string=doc.style.text+style
    doc.title.string='Philosophy Mastery • '+title
    for x in list(doc.body.children):
        if x==doc.nav:break
        x.extract()
    front=f"""<header class="cover"><small>PHILOSOPHY MASTERY　 /　 VOLUME {v}</small>
    <h1>{esc(title)}</h1><div><hr><hr><hr></div>
    <div><p>Benjamin Moss, M.A.</p><p>Noumena Open Education Initiative</p></div><small>DEVELOPMENT DRAFT　 ·　 DECEMBER 2026</small></header>
    <section class="titlepage"><p>Philosophy Mastery　 /　 {v}</p><h2>{esc(title)}</h2><p>An Open Textbook for Undergraduate Education and Independent Study</p>
    <p>Benjamin Moss, M.A. · Proposed imprint, Noumena Open Education Initiative</p>
    <h3>Preface</h3><p>{esc(book['description'])} Read each problem twice. First try to answer it in your own words. Then follow the argument and find the first premise a reasonable opponent might reject. Return to your answer after the reading.</p>
    <p>Instructors can assign individual chapters by stable identifier. Ask students to defend a rejected alternative before revealing the explanations. The public questions are for practice.</p>
    <h3>Authorship and editorial method</h3><p>Benjamin Moss teaches philosophy and applied ethics. AI tools assisted with prose, exercises, software, tables and preliminary checks. Examples and interpretations remain under review. Independent review, classroom evaluation and formal publication are pending. No institutional endorsement is implied.</p>
    <h3>Access and use</h3><p>Structured headings, linked contents and textual activities are included. Use the <a href="{site}#book-{group[0]['slug']}">web reader</a> for interactive practice and optional narration. Screen-reader and reading-order checks remain incomplete.</p>
    <p>Suggested citation — Moss, Benjamin. 2026. <i>{esc(title)}</i>. Philosophy Mastery {v}. Development draft, December 19. {site}#book-{group[0]['slug']}</p>
    <p>Original teaching material is available under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> where rights permit. Linked works and translations retain their terms.</p></section>"""
    doc.nav.insert_before(BeautifulSoup(front,'html.parser'))
    glossary={};persons=collections.defaultdict(list);subjects=collections.defaultdict(list);refs={}
    for c,a in zip(group,doc.find_all('article'),strict=True):
        link=f'<a href="#{c["id"]}">{c["number"]}</a>'
        for dt in a.select('dl dt'):
            glossary.setdefault(dt.text,dt.find_next_sibling('dd').text)
            subjects[dt.text].append(link)
        for q in c['checks']:
            if q.get('concept') and link not in subjects[q['concept']]:subjects[q['concept']].append(link)
        for name in 'Socrates|Plato|Aristotle|Confucius|Mozi|Mencius|Mengzi|Zhuangzi|Nāgārjuna|Aquinas|Augustine|Avicenna|Descartes|Locke|Leibniz|Spinoza|Hume|Kant|Berkeley|Mill|Hegel|Nietzsche|Du Bois|Russell|Moore|Wittgenstein|Gettier|Quine|Foot|Anscombe|Thomson|Rawls|Nozick|Fricker|Zagzebski|Austin|Harman|Kripke|Putnam|Sextus Empiricus|Williamson|Goldman|Sosa|Nagel|Jackson|Husserl|Heidegger|Frege|Lewis|Parfit|Kuhn|Popper|Appiah|Singer|Korsgaard|Scanlon|Kant|Burge|Dretske|Chalmers|Searle'.split('|'):
            if re.search(r'\b'+name+r'\b',a.get_text(' ')) and link not in persons[name]:persons[name].append(link)
        for label,url in c['references']:refs[label]=url
    back='<h2 class="back" id="directory">Reading and reference guide</h2><p>Numbers link to chapters. The indexes are selective. Consult each chapter’s guided reading for passage assignments.</p>'
    if glossary:back+='<h3>Glossary</h3><dl>'+''.join(f'<dt>{esc(k)}</dt><dd>{esc(t)}</dd>' for k,t in sorted(glossary.items(),key=lambda x:x[0].lower()))+'</dl>'
    for title2,index in [('Philosophers',persons),('Subjects',subjects)]:
        back+='<h3>'+title2+'</h3><ul>'+''.join('<li>'+esc(k)+' · '+', '.join(index[k])+'</li>' for k in sorted(index,key=str.lower))+'</ul>'
    back+='<h3>Bibliography and further reading</h3><ul>'+''.join(f'<li><a href="{esc(url)}">{esc(t)}</a></li>' for t,url in sorted(refs.items()))+'</ul>'
    back+=f'<h3>Credits and corrections</h3><p>The tables and study activities are project teaching materials prepared with AI assistance. We acknowledge the authors and translators named with each reading. No external reviewer credit is claimed.</p><p>December 19, 2026 · Development build with revised cases, indexes and teaching prompts. Report errors through <a href="{repo}/issues">project issues</a> with the chapter, section, evidence and suggested correction. Do not include personal records. Accepted changes will be logged with their scope and edition.</p>'
    doc.footer.insert_before(BeautifulSoup(back,'html.parser'))
    doc.nav.ol.append(BeautifulSoup('<li><a href="#directory">Reading and reference guide</a></li>','html.parser'))
    return str(doc)
def make():
    with server() as base,sync_playwright() as p:
        browser=p.chromium.launch(executable_path=browser_executable())
        app=browser.new_page(service_workers='block');app.goto(base)
        page=browser.new_page()
        for book in meta:
            group=[c for c in rows if c['volume']==book['position']]
            slug=group[0]['slug']
            if sys.argv[1:] and slug not in sys.argv[1:]:continue
            path=out/(slug+'.html')
            path.write_text(enrich(app.evaluate('id=>PHILOSOPHY_EXPORT(id)',slug),group,book))
            page.goto(path.resolve().as_uri())
            cover=out/(slug+'-cover.png')
            if group:
                page.set_viewport_size({'width':810,'height':1060})
                page.add_style_tag(content='.cover{height:970px}')
                page.locator('header.cover').screenshot(path=str(cover))
                page.reload()
            page.pdf(path=path.with_suffix('.pdf'),tagged=True,outline=True,print_background=True,format='A4',
                display_header_footer=True,header_template='<div></div>',footer_template='<div style="width:100%;font:9px sans-serif;margin:0 9%;color:#345464">PHILOSOPHY MASTERY　 /　 '+roman[book['position']-1]+'　　 ·　　 DEVELOPMENT DRAFT <span style="float:right" class="pageNumber"></span></div>',
                margin={'top':'19mm','bottom':'21mm','left':'23mm','right':'23mm'})
            source=BeautifulSoup(path.read_text(),'html.parser')
            source.select_one('header.cover').decompose()
            source.select_one('section.titlepage h2').name='h1'
            source.select_one('section.titlepage').unwrap()
            source.h1['id']='volume-title'
            source.body.insert(0,source.h1.extract())
            subprocess.run(['pandoc','--epub-cover-image',str(cover),'-f','html','-t','epub3','--toc','--split-level=2','--toc-depth=2','-M','lang=en','-M','author=Benjamin Moss','-M','title='+book['name'],'-M','date='+date,'-o',str(path.with_suffix('.epub'))],input=str(source),text=True,check=True)
            print(slug,flush=True)
        browser.close()
if __name__=='__main__':make()
