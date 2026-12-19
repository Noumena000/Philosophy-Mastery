from audit import *
from zipfile import ZipFile
from bs4 import BeautifulSoup
import fitz,unicodedata
def key(s):
    return ''.join(a for a in unicodedata.normalize('NFKC',s).casefold() if a.isalnum())
out=Path('editions')
fail=[]
for slug in dict.fromkeys(c['slug'] for c in rows):
    p=out/slug
    doc=fitz.open(p.with_suffix('.pdf'))
    assert doc.get_toc()
    pdf=key(''.join(page.get_text(clip=fitz.Rect(0,0,596,805)) for page in doc))
    with ZipFile(p.with_suffix('.epub')) as z:
        epub=key(' '.join(BeautifulSoup(z.read(n),'xml').get_text(' ') for n in z.namelist() if n.endswith('.xhtml')))
    web=key(BeautifulSoup(p.with_suffix('.html').read_text(),'html.parser').get_text(' '))
    total=0
    for c in rows:
        if c['slug']!=slug:continue
        units=[p for _,ps in c['sections'] for p in ps]+[q['question'] for q in c['checks']]+[x for q in c['checks'] for x in q['options']+q['feedback']]+c.get('summary',[])+c.get('objectives',[])+[r[0] for r in c['references']]
        total+=len(units)
        for fmt,s in [('html',web),('epub',epub),('pdf',pdf)]:
            for u in units:
                if key(u) not in s:fail.append((c['id'],fmt,u[:105]))
    print(slug,len(doc),len(doc.get_toc()),total,flush=True)
print('misses',len(fail),collections.Counter((x[0],x[1]) for x in fail))
for x in fail[:10]:print(x)
assert not fail
