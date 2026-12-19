"""Run from repository root. Generated ledgers are discovery aids. Record adjudications separately."""
import csv,json,subprocess,re,collections,html
from pathlib import Path
D=Path('publication')
date='2026-12-19'
site='https://noumena000.github.io/Philosophy-Mastery/'
repo='https://github.com/Noumena000/Philosophy-Mastery'
rows=json.loads(subprocess.check_output(['node','publication/snapshot.cjs']))
def table(name,head,data):
    with (D/(name+'.csv')).open('w',newline='') as f:
        w=csv.writer(f,lineterminator='\n')
        w.writerow(head.split());w.writerows(data)
def dump(name,x):
    (D/(name+'.json')).write_text(json.dumps(x,ensure_ascii=False,indent=1)+'\n')
def words(p):return len(re.findall(r"[^\W_]+(?:[’'‑-][^\W_]+)*",p))
def norm(p):return ' '.join(p.casefold().split())
def source_checks():
    return list(csv.reader((D/'evidence.csv').open()))[1:]
def audit():
    checks=source_checks()
    sources=[];rights=[];inventory=[];matrix=[];bank=[];seen=set();vols=[];ids=set()
    for c in rows:
        id=c['id'];v=c['volume'];secs=[];count=0;dups=0
        primary=c.get('primaryReading',{})
        for i,(name,ps) in enumerate(c['sections'],1):
            n=0
            for j,p in enumerate(ps,1):
                if norm(p) in seen:dups+=words(p)
                else:n+=words(p);seen.add(norm(p))
                loc=f'{i}.{j}'
                sources.append([id,loc,p,'','', '', '', '', 'unmapped paragraph · check individual assertions','map claim to edition and passage'])
                for q in re.findall(r'“([^”]+)”|"([^"]+)"',p):
                    rights.append([id,loc,'possible quotation',q[0] or q[1],'identify speaker, source and translation'])
            count+=n;secs.append(dict(section=i,heading=name,words=n))
        refs=[(t,u,'bibliographic entry') for t,u in c['references']]
        if primary:refs.append((primary.get('citation'),primary.get('url'),'guided reading'))
        for t,u,typ in refs:
            sources.append([id,typ,t,u,'','','','','open','match edition and locator'])
            rights.append([id,typ,'external link',u,'linked only · verify translation before excerpting'])
        for typ,data in [('diagram',c.get('visuals',[])),('activity',c['activities'])]:
            for x in data:rights.append([id,x['section']+1,typ,x.get('caption',x.get('title')),'project material · confirm origin and license'])
        rights.append([id,'whole chapter','prose and bank',site+'#'+id,'CC BY 4.0 where permitted · check employment and external sources'])
        qs=c['checks']
        for q in qs:
            a=q['answer'];opts=q['options'];f=q['feedback']
            assert q['id'] not in ids and 0<=a<len(opts)==len(f) and all(x.strip() for x in f) and 0<=q['section']<len(secs)
            ids.add(q['id'])
            bank.append([v,id,q['id'],q['section']+1,q.get('concept') or c['sections'][q['section']][0],q['difficulty'],q['question'],opts[a],f[a],len(opts[a])>max(len(o) for i,o in enumerate(opts) if i!=a),'manual key, distractor and outcome review pending'])
        todo=[]
        if count<1000:todo.append('expand short exposition with objection and worked reply')
        elif count<(3000 if v==1 else 4000):todo.append('review depth against learning goals')
        if not c.get('summary'):todo.append('synthesize main argument')
        if not primary:todo.append('add guided reading')
        if not c.get('textbookNotes'):todo.append('consider interpretive notes')
        if not c.get('seminar'):todo.append('develop transfer exercise')
        todo.append('check claims and answer rationales')
        info={k:c.get(k) for k in ['volume','book','number','part','id','title','objectives','primaryReading','references','activities']}
        info.update(sections=secs,words=count,duplicateWords=dups,questions=len(qs),concepts=[q.get('concept') or c['sections'][q['section']][0] for q in qs],visuals=[x['caption'] for x in c.get('visuals',[])],notes=len(c.get('textbookNotes',[])),summary=bool(c.get('summary')),revision=todo)
        inventory.append(info)
        matrix.append([v,id,c['title'],count,len(qs),'under editorial development','accuracy unconfirmed',bool(c.get('summary')),sum(r[0]==id for r in checks), 'structure only',len(info['visuals']),len(c['activities']),'manual review pending','unconfirmed','hold',' / '.join(todo)])
    table('PUBLICATION_READINESS_MATRIX','volume id title words questions status scholarship summary limited_checks assessment visuals activities accessibility human_review eligible actions',matrix)
    table('SOURCE_VERIFICATION_REGISTER','chapter section_paragraph claim_or_entry source edition locator method date result human_action',checks+sources)
    table('RIGHTS_AND_PERMISSIONS_REGISTER','chapter location kind material status',rights)
    table('ASSESSMENT_BLUEPRINT','volume chapter item section concept level stem keyed_text feedback longest status',bank)
    dump('CHAPTER_INVENTORY',inventory)
    report=['# Manuscript audit · '+date,'','Reader order from curriculum.js after overlays. Counts include letters and numbers with internal apostrophes or hyphens. Only section paragraphs count, once per normalized exact match across the collection. Near-duplicates and filler require editorial inspection. Numbered section headings and paragraph positions locate source leads. A paragraph is a screening unit and may contain several claims. The source register preserves whole paragraphs for traceability. Quotation detection is heuristic.','', '|Volume|Chapters|Words|Items|Under 1,000|Summaries|Status|','|---|---:|---:|---:|---:|---:|---|']
    for v in range(1,9):
        group=[r for r in inventory if r['volume']==v];title=group[0]['book'];slug=next(c['slug'] for c in rows if c['volume']==v)
        report.append(f"|{v} · {title}|{len(group)}|{sum(r['words'] for r in group):,}|{sum(r['questions'] for r in group)}|{sum(r['words']<1000 for r in group)}|{sum(r['summary'] for r in group)}|Under editorial development|")
        vols.append({'@context':'https://schema.org','@type':['Book','LearningResource'],'name':title,'position':v,'isPartOf':{'@type':'BookSeries','name':'Philosophy Mastery'},'author':{'@type':'Person','name':'Benjamin Moss'},'inLanguage':'en','bookEdition':'Development draft','url':site+'#book-'+slug,'license':'https://creativecommons.org/licenses/by/4.0/','educationalLevel':'Undergraduate','description':'Independent study with guided readings and untimed practice. '+', '.join(dict.fromkeys(x['part'] for x in group))+'.','keywords':[r['title'] for r in group],'accessibilitySummary':'Text and structured headings. Device testing and assistive technology review incomplete.'})
    dump('PUBLICATION_METADATA',dict(collection='Philosophy Mastery',repository=repo,proposedImprint='Noumena Open Education Initiative',targetYear=2027,publicationDate=None,doi=None,isbn=None,volumes=vols))
    report+=['','## Chapter decisions','','All chapters require source, rights, assessment and human review. Counts alone imply no decision about accuracy. See the CSV matrix for individual evidence.','']
    report.extend(f"- **{r['id']} · {r['title']}** ({r['words']:,} words) — "+', '.join(r['revision'])+'.' for r in inventory)
    (D/'MANUSCRIPT_AUDIT.md').write_text('\n'.join(report)+'\n')
    print(len(inventory),len(bank),len(sources),len(rights),sum(r['words'] for r in inventory))
if __name__=='__main__':audit()
