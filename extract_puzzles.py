"""Pull the puzzle data out of the App Inventor build (Screen1 string constants)."""
import json, re
from androguard.core.dex import DEX

d = DEX(open('base/dex/classes.dex', 'rb').read())
s1 = next(c for c in d.get_classes() if c.get_name().endswith('/Screen1;'))
strs = []
def n_str(m): return sum(1 for i in m.get_instructions() if i.get_name().startswith('const-string'))
run = max((m for m in s1.get_methods() if m.get_name() == 'run'), key=n_str)  # holds every list, in definition order
for m in [run]:
    for ins in m.get_instructions():
        if ins.get_name().startswith('const-string'):
            s = ins.get_output().split(',', 1)[1].strip()
            if s.startswith("'") and s.endswith("'"): s = s[1:-1]
            s = s.encode().decode('unicode_escape', 'ignore') if '\\' in s else s
            s = s.strip('"') if s.startswith('"') and s.endswith('"') else s
            strs.append(s)  # keep duplicates: lists repeat directors/artists

def idx(prefix):
    return next(i for i, s in enumerate(strs) if s.startswith(prefix))

def take(start, n=25): return strs[start:start+n]

std_hint   = take(idx('Meaning: Experience'))
p90        = take(idx('Smells Like'))
movies     = take(idx('Once Upon a Time'))
mov_h1     = take(idx('Director: Quentin'))
a90        = take(idx('Artist: Nirvana'))
d90        = take(idx('Details: Expresses the disillusionment'))
mov_h2     = take(idx('Details: Set in 1969'))
music      = take(idx('Bohemian Rhapsody'))
mus_h1     = take(idx('Artist: Queen'))
mus_h2     = take(idx('Details: A multi-themed'))
p2000      = take(idx('Feel Good Inc'))
a2000      = take(idx('Artist: Gorillaz'))
standard   = take(idx('You live and you learn'))
d2000      = take(idx('Details: Explores the themes of consumerism'))

# The compiler stores a repeated string only once, so repeats vanish from the sequence.
# Restore them (the order of the app's lists makes the right answer unambiguous).
mov_h1 = ['Quentin Tarantino','Stanley Kubrick','Miloš Forman','Frank Darabont','Francis Ford Coppola','Christopher Nolan',
  'Steven Spielberg','Robert Zemeckis','Bryan Singer','Quentin Tarantino','Gus Van Sant','Stanley Donen, Gene Kelly',
  'James McTeigue','Sergio Leone','Terry Gilliam, Terry Jones','Steven Spielberg','Peter Weir','Stanley Kubrick',
  'Quentin Tarantino','Martin Scorsese','Sean Penn','Steven Spielberg','Joel Coen','Paul Thomas Anderson','Harold Ramis']
a2000[24] = 'Daft Punk'
def build(cat, sub, ph, h1, h2=None):
    return [dict(cat=cat, sub=sub, phrase=ph[i].strip(), hint1=h1[i], hint2=(h2[i] if h2 else '')) for i in range(len(ph))]

fix = {'intercoarse':'intercourse','Whinehouse':'Winehouse','Mathews':'Matthews','were kill in':'were killed in',"it's one-note":"its one-note",'then-boyfriend now-husband':'then-boyfriend, now-husband'}
out = (build('Standard','Standard',standard,std_hint) + build('Music','General',music,mus_h1,mus_h2)
     + build('Music','90s',p90,a90,d90) + build('Music','2000s',p2000,a2000,d2000)
     + build('Movie','Movie',movies,mov_h1,mov_h2))
for p in out:
    for k in ('hint1','hint2'):
        for a,b in fix.items(): p[k] = p[k].replace(a,b)
    pre = r'^(Artist|Director|Meaning|Details): ?'
    p['hint1'] = re.sub(pre, '', p['hint1']); p['hint2'] = re.sub(pre, '', p['hint2'])
    p['hint1'] = p['hint1'].replace('The Rolling Stone','The Rolling Stones') if p['hint1']=='The Rolling Stone' else p['hint1']
    p['phrase'] = p['phrase'].replace('’',"'").replace('in hollywood','in Hollywood').replace("Cuckoo's nest","Cuckoo's Nest")
    if p['phrase'].startswith('…'): p['phrase'] = p['phrase'][1:]
    if p['phrase'].startswith('Baby One More'): p['phrase'] = '...' + p['phrase']
open('/home/claude/site/puzzles.js','w').write('const PUZZLES = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
print(len(out), [ (len(x)) for x in (std_hint,p90,movies,mov_h1,a90,d90,mov_h2,music,mus_h1,mus_h2,p2000,a2000,standard,d2000)])
for i in (0,25,50,75,100,124): print(out[i]['sub'],'|',out[i]['phrase'],'|',out[i]['hint1'],'|',out[i]['hint2'][:60])
