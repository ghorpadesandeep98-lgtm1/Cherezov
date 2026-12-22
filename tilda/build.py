import re,sys
B='https://cdn.jsdelivr.net/gh/ghorpadesandeep98-lgtm1/Cherezov@portfolio-site/'
s=open('index.html').read()
body=s[s.index('<div id="op-pre"'):s.rindex('</body>')]
n0=len(re.findall(r'(["\'`(])img/',body))
body=re.sub(r'(["\'`(])img/',r'\1'+B+'img/',body)
body=body.replace('href="/vendor/fonts.css"','href="'+B+'vendor/fonts.css"')
body=re.sub(r'<link rel="preload" href="/vendor/[^"]+" as="script">\n?','',body)
# mascot: full-screen link -> Tilda page /mascot ; iframe filled by loader via srcdoc
body=body.replace("demo:['Открыть на весь экран','mascot/index.html']","demo:['Открыть на весь экран','/mascot']")
body=body.replace('<iframe src="mascot/index.html"','<iframe data-op-mascot="1"')
assert 'mascot/index.html' not in body, 'mascot left'
open('tilda/app.html','w').write(body)
j=open('support.js').read().replace('"/vendor/',' "'+B+'vendor/'.strip()) if False else open('support.js').read().replace('"/vendor/','"'+B+'vendor/')
assert j.count(B)==3
j+=open('tilda/seo-head.js').read()
open('tilda/support.js','w').write(j)
print(n0,len(body))
