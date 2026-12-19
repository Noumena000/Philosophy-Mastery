from audit import *
from xml.etree import ElementTree as ET
import zipfile
esc=html.escape
meta=json.loads((D/'PUBLICATION_METADATA.json').read_text())['volumes']
style="""body{font:1.1rem/1.55 Georgia,serif;max-width:48rem;padding:1em;margin:auto;color:#173646;background:#fffdf8;overflow-wrap:anywhere}header,section{border-top:3px solid #ad7638;padding:.8rem 0}h1,h2,h3{line-height:1.15}small,summary,button{font: bold 1rem/1.5 system-ui}a{color:#145969}a:focus,summary:focus{outline:3px solid #80510e}details{padding:.5em 0}summary{cursor:pointer} @media print{section{break-before:page}}"""
def page(title,body):
    return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>{style}</style></head><body><main><h1>{title}</h1>{body}</main></body></html>'
guide="""<header><small>INSTRUCTOR COMPANION　 /　 DEVELOPMENT DRAFT</small><h2>Foundations of Philosophical Inquiry</h2><p>By the end of this course, students should be able to reconstruct a philosophical argument, test a proposed condition, interpret a passage in context and defend a qualified thesis against an objection.</p></header>
<h2>Fifteen weeks</h2><p>Week 1 · Read the preface. Write a 150-word argument about a promise before consulting the text. Keep it for revision. Weeks 2–13 · One chapter per week, in order. Week 14 · Exchange drafts. Identify the premise doing the most work and propose one counterexample. Week 15 · Submit a revision with a response to the critic. Compare the final argument with the first one.</p>
<p>Eight-week route · In weeks 1–6 pair consecutive chapters. In week 7 hold the draft workshop and in week 8 defend revisions. Six-week intensive · Use the same pairs, post a proposal after week 2, exchange drafts in week 5 and defend the final paper in week 6.</p>
<h2>Assessment and access</h2><p>Suggested marks out of 100 · Four reading memos at 5 each, two argument maps at 10 each, a passage interpretation at 20, peer response at 10 and a final essay at 30. Offer linear numbered premises in place of diagrams. Use public quizzes for ungraded retrieval. The XML, book and repository reveal answers.</p>
<p>Reading memo · Give the passage locator, reconstruct one inference and mark one premise as explicit or supplied. Map · Number each premise and show which conclusion depends on it. Interpretation · In 600 words contrast two readings of the return to the cave. Cite a passage that could decide between them. Peer response · Quote a sentence from the draft with permission, test it, and state what would change your mind.</p>
<p>Final paper · In 1,200–1,500 words defend a criterion for consent, knowledge or persistence. Test a case that defeats your first formulation. Respond to the strongest objection and explain one remaining cost. Include a source trail and a 150-word revision note.</p>
<h2>Scoring</h2><p>For each task score five dimensions from 0 to 3. Assess specificity of thesis, fidelity to evidence, visibility of inferential steps, force of the challenge and precision of the response. Award 3 for an explicit, defensible move tested against the text or case, 2 for a defensible move with a gap, 1 for an assertion without grounds and 0 for omission. Divide by 15 and multiply by the task weight. For a map, score the conclusion as thesis and the weakest link and its repair as challenge and response.</p>
<h2>Sample responses</h2><p>“A signature is enough because people sign when they agree” earns at most one point for inference. It reverses a conditional and ignores actors signing stage documents. A stronger answer is “An actor signs without undertaking a debt. A signature therefore cannot suffice on its own. A convention giving the signer authority might explain why a similar mark binds in a loan agreement. Coercion still threatens this account.” This earns 3 for challenge and 2 for response until the writer explains what coercion changes.</p>
<p>“Even if an educated prisoner owes the community service, the obligation could be met by teaching. Rule needs a further argument.” This separates two conclusions. Before awarding full evidence credit require a locator and a reason the city’s contribution matters.</p>
<h2>Class routine</h2><p>Open with a private vote. In ten minutes present the first two reading sections. Give pairs ten minutes to defend opposite readings and five to exchange objections. End with the transfer prompt. Online, post a numbered argument and ask each participant to revise one premise in response to a peer. Accept text or a recording with transcript. No personal disclosure is required.</p>"""
slides='';links=[];quiz=ET.Element('quiz')
def field(x,k,t):ET.SubElement(ET.SubElement(x,k),'text').text=t
for i,c in enumerate(rows[:12],1):
    d,e,w=map(esc,c['seminar']);title=esc(c['title'])
    outline=' → '.join(esc(s[0]) for s in c['sections'])
    goals=''.join('<li>'+esc(g)+'</li>' for g in c['objectives'])
    guide+=f'<section><small>WEEK {i+1}　 /　 CHAPTER {i}</small><h2>{title}</h2><ul>{goals}</ul><h3>Lecture sequence</h3><p>{outline}</p><p><b>Close reading</b> · {esc(c["primaryReading"]["citation"])}</p><p><b>Debate</b> · {d}</p><p><b>Exit ticket</b> · {e}</p><p><b>Writing option</b> · {w}</p><p><b>Teaching point</b> · {esc(c["summary"][0])}</p></section>'
    slides+=f'<section id="s{i}"><small>FOUNDATIONS　 /　 {i:02}</small><h2>{title}</h2><p>{d}</p><ul>{goals}</ul><p>{e}</p><details><summary>Model synthesis</summary><p>{esc(c["summary"][-1])}</p></details></section>'
    links.append([i+1,c['id'],' | '.join(c['objectives']),c['primaryReading']['citation'],*c['seminar'],' '.join(q['id'] for q in c['checks']),'chapter association only'])
    for q in c['checks']:
        x=ET.SubElement(quiz,'question',type='multichoice')
        field(x,'name',q['id']);field(x,'questiontext',q['question']);x.find('questiontext').set('format','plain_text')
        ET.SubElement(x,'single').text='true';ET.SubElement(x,'shuffleanswers').text='true'
        for j,opt in enumerate(q['options']):
            ans=ET.SubElement(x,'answer',fraction='100' if j==q['answer'] else '0',format='plain_text')
            ET.SubElement(ans,'text').text=opt;field(ans,'feedback',q['feedback'][j]);ans.find('feedback').set('format','plain_text')
table('ALIGNMENT','week chapter objectives reading discussion exercise essay item_pool scope',links)
(D/'instructor.html').write_text(page('Teaching Philosophy Mastery',guide))
(D/'seminars.html').write_text(page('Twelve seminar openings','<style>section{min-height:86vh;font-size:clamp(1.1em,2vw,1.65em)}</style>'+slides))
ET.ElementTree(quiz).write(D/'moodle.xml',encoding='utf-8',xml_declaration=True)
assert len(ET.parse(D/'moodle.xml').findall('question'))==228
body="""<header><small>NOUMENA OPEN EDUCATION INITIATIVE　 /　 DEVELOPMENT</small><p>These texts are being revised. Independent review and classroom evaluation are pending. No formal edition, release date or DOI has been assigned.</p><a href="../index.html">Open the reader</a> · <a href="../index.html#editions">Downloads and legacy builds</a><p>Use the reader’s HTML export for current text. Existing PDF and EPUB downloads may predate these revisions.</p></header><h2>Volumes and citations</h2><p>Select a volume to reveal citations for this draft.</p>"""
for b in meta:
    url=b['url'];n=b['position'];t=esc(b['name'])
    body+=f'<details><summary>{n} · {t}</summary><p>{esc(b["description"])}</p><a href="{url.replace(site,"../index.html")}">Read volume {n}</a><p>Chicago · Moss, Benjamin. 2026. <i>{t}</i>. Philosophy Mastery {n}. Development draft. {url}</p><p>APA · Moss, B. (2026). <i>{t}</i> (Philosophy Mastery, Vol. {n}, development draft). {url}</p></details>'
body+=f"""<h2>Teaching Foundations</h2><a href="instructor.html">Instructor companion</a> · <a href="seminars.html">Seminar slides</a> · <a href="ALIGNMENT.csv">Course map</a> · <a href="moodle.xml" download>Practice XML (untested import)</a>
<h2>Editorial process</h2><p>Benjamin Moss directs the project. AI assistance includes drafting, revision, teaching examples, assessment design, software, visual tables and preliminary source checks. Editorial work includes counterexamples and passage comparison. See the <a href="PUBLICATION_READINESS_MATRIX.csv">chapter matrix</a> for unfinished work.</p>
<h2>Access and reuse</h2><p>Text, optional audio and table alternatives support different reading needs. Voice availability varies. Assistive technology and reading order require further evaluation. Original instructional material is offered under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> where permitted. Software uses MIT. External texts retain their own terms.</p><p><a href="{repo}/issues">Report an error or access barrier</a> with chapter and section. Omit personal data.</p>"""
(D/'index.html').write_text(page('Philosophy Mastery',body).replace('</head>','<script type="application/ld+json">'+json.dumps(meta)+'</script></head>'))
