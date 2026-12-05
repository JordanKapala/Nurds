"""
add_clues.py  -  adds crossword-style clue data to puzzles.js.

Run it from the folder that holds puzzles.js:      python3 add_clues.py
(or pass a path:                                   python3 add_clues.py path/to/puzzles.js)

For every puzzle it works out:
  1. the CORE words   - words with 3+ letters that are not on the STOPWORDS list below
  2. how many get a clue - 1-2 core words -> 1 clue, 3-5 -> 2 clues, 6+ -> 3 clues (the cap)
  3. WHICH core words get the clues - the highest "score" (see choose_clue_words)
and stores all of it in a new "core" list on the puzzle. Each core word looks like:

    {"word": "dime", "index": 1, "chosen": true, "clue": "Clue for dime"}

    word    the word, lowercase, punctuation trimmed off its ends
    index   its position in the phrase, counting every word, starting at 0 (A=0, Dime=1, ...).
            This matches how game.js splits the phrase into words, so the UI can use it to
            point at the right word.
    chosen  true if the current algorithm picked this word to receive a clue
    clue    the clue text. Placeholder for now: "Clue for <word>" if chosen, "" if not.

It is safe to run again whenever you change the settings or word list:
  - any clue you have written by hand is kept (it stays attached to its word)
  - "chosen" and the placeholders are recalculated
  - your old puzzles.js is saved as puzzles.js.bak first
It also writes clue_report.txt, a readable list of every puzzle's core words and picks.
"""
import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

PUZZLES_FILE = 'puzzles.js'
REPORT_FILE = 'clue_report.txt'

MIN_LENGTH = 3          # a core word needs at least this many letters
PLACEHOLDER = 'Clue for {word}'

# Common "function" words that never count as core words (a clue for them would be repetitive).
# Edit freely. Words shorter than MIN_LENGTH are already excluded, so they aren't listed.
STOPWORDS = {
    # articles / conjunctions
    'the', 'and', 'but', 'yet', 'nor', 'for', 'not', 'because', 'while', 'although', 'though',
    'unless', 'until', 'whether', 'once',
    # be / have / do / modals
    'are', 'was', 'were', 'been', 'being', 'has', 'had', 'have', 'having', 'does', 'did',
    'doing', 'can', 'could', 'would', 'should', 'will', 'shall', 'may', 'might', 'must',
    # pronouns / possessives
    'you', 'your', 'yours', 'our', 'ours', 'his', 'her', 'hers', 'him', 'she', 'they', 'them',
    'their', 'theirs', 'its', 'this', 'that', 'these', 'those', 'who', 'whom', 'whose',
    'myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'themselves',
    # prepositions / adverbs of place
    'with', 'without', 'from', 'into', 'onto', 'upon', 'over', 'under', 'out', 'off', 'about',
    'above', 'below', 'between', 'through', 'than', 'then', 'when', 'where', 'what', 'which',
    'why', 'how', 'here', 'there', 'now', 'per', 'via', 'among', 'against', 'across', 'after',
    'before', 'around', 'along', 'toward', 'towards', 'within',
    # quantifiers / filler
    'all', 'any', 'some', 'each', 'every', 'such', 'same', 'own', 'else', 'ever', 'too',
    'very', 'just', 'only', 'also', 'more', 'most', 'many', 'much', 'few', 'less', 'other',
}

# Manual picks. Use this when you disagree with the algorithm for a particular phrase:
#     "A Dime A Dozen": ["dozen"],
# The phrase must match puzzles.js exactly; list the words in lowercase. The count rule is
# ignored for these - exactly the words you list get the clues.
OVERRIDES = {
}


# ---------- Step 1: split the phrase into words and find the core words ----------

def trim_to_letters(text):
    """Cut anything that isn't a letter off both ends:  '...Baby,' -> 'Baby'"""
    start, end = 0, len(text)
    while start < end and not text[start].isalpha():
        start += 1
    while end > start and not text[end - 1].isalpha():
        end -= 1
    return text[start:end]


def letters_only(text):
    return ''.join(ch for ch in text.lower() if ch.isalpha())


def classify(token):
    """Returns (word, reason). word is the cleaned lowercase word if it is a core word, else None.
    reason says why a word was skipped: 'contraction', 'stopword', 'short' (or None for pure punctuation)."""
    text = trim_to_letters(token.replace('’', "'").replace('‘', "'")).lower()
    if not text:
        return None, None                       # punctuation or a number, no letters at all

    base = text
    if "'" in base:
        possessive = re.fullmatch(r"([^']+)'s", base)
        if not possessive:
            return None, 'contraction'          # don't, you're, I'll ...
        base = possessive.group(1)              # Cuckoo's -> judge it as "cuckoo"

    key = letters_only(base)
    if len(key) < MIN_LENGTH:
        return None, 'short'
    if key in STOPWORDS:
        return None, 'stopword'
    return text, None


def analyze(phrase):
    """Finds the distinct core words of a phrase and scores each one.

    score = length + reveals
      length  = number of letters in the word
      reveals = how many letter tiles ELSEWHERE in the phrase would be filled in if the player
                solved this word (tiles outside the word whose letter appears in the word)
    """
    tokens = [t for t in phrase.split(' ') if t]       # same split game.js uses
    token_letters = [letters_only(t) for t in tokens]

    core, skipped, seen = [], [], set()
    for i, token in enumerate(tokens):
        word, reason = classify(token)
        if word is None:
            if reason in ('contraction', 'stopword'):
                skipped.append((token, reason))
            continue
        key = letters_only(word)
        if key in seen:                                # a repeated word counts once
            continue
        seen.add(key)

        letters = token_letters[i]
        letter_set = set(letters)
        reveals = sum(1 for j, other in enumerate(token_letters) if j != i
                      for ch in other if ch in letter_set)
        core.append({'word': word, 'index': i, 'length': len(letters),
                     'reveals': reveals, 'score': len(letters) + reveals})
    return core, skipped


# ---------- Step 2: how many clues, and which words ----------

def clue_count(core_words):
    if core_words == 0:
        return 0
    if core_words <= 2:
        return 1
    if core_words <= 5:
        return 2
    return 3                                           # the cap


def choose_clue_words(phrase, core):
    """THE ALGORITHM (temporary): the highest-scoring core words get the clues.
    Ties go to the longer word, then the earlier one."""
    if phrase in OVERRIDES:
        wanted = [w.lower() for w in OVERRIDES[phrase]]
        known = {c['word'] for c in core}
        for w in wanted:
            if w not in known:
                print(f'  WARNING: override "{w}" is not a core word of "{phrase}"')
        return {w for w in wanted if w in known}

    ranked = sorted(core, key=lambda c: (-c['score'], -c['length'], c['index']))
    return {c['word'] for c in ranked[:clue_count(len(core))]}


# ---------- Step 3: store it on the puzzle (keeping any clue you wrote by hand) ----------

def is_written(clue):
    clue = clue.strip()
    return clue != '' and not clue.startswith('Clue for ')


def build_core_entries(puzzle, core, chosen):
    old = {e['word']: e for e in puzzle.get('core', [])}
    entries = []
    for c in core:
        old_clue = old.get(c['word'], {}).get('clue', '')
        if is_written(old_clue):
            clue = old_clue                            # your hand-written clue wins
        elif c['word'] in chosen:
            clue = PLACEHOLDER.format(word=c['word'])
        else:
            clue = ''
        entries.append({'word': c['word'], 'index': c['index'],
                        'chosen': c['word'] in chosen, 'clue': clue})

    kept = {e['word'] for e in entries}
    for word, e in old.items():
        if word not in kept and is_written(e.get('clue', '')):
            print(f'  WARNING: hand-written clue for "{word}" in "{puzzle["phrase"]}" was dropped '
                  f'(it is no longer a core word): {e["clue"]!r}')
    return entries


# ---------- Reading and writing puzzles.js ----------

PREFIX = 'const PUZZLES ='


def read_puzzles(path):
    text = path.read_text(encoding='utf-8').strip()
    if not text.startswith(PREFIX):
        sys.exit(f'{path} does not start with "{PREFIX}" - not the file this script expects.')
    body = text[len(PREFIX):].strip().rstrip(';').strip()
    try:
        return json.loads(body)
    except json.JSONDecodeError as error:
        sys.exit(f'Could not read {path} as JSON ({error}). '
                 'Check for a trailing comma or a comment someone added by hand.')


def write_puzzles(puzzles, path):
    blocks = []
    for puzzle in puzzles:
        lines = [f'"{key}": {json.dumps(value, ensure_ascii=False)}'
                 for key, value in puzzle.items() if key not in ('core', 'id')]
        core = puzzle.get('core', [])
        if core:
            entries = ',\n'.join('  ' + json.dumps(e, ensure_ascii=False) for e in core)
            lines.append(f'"core": [\n{entries}\n]')
        else:
            lines.append('"core": []')
        blocks.append('{\n' + ',\n'.join(lines) + '\n}')
    path.write_text('const PUZZLES = [\n' + ',\n'.join(blocks) + '\n];\n', encoding='utf-8')


def write_report(puzzles, analyses, skipped_counter, path):
    out = []
    clue_totals = Counter(sum(1 for e in p['core'] if e['chosen']) for p in puzzles)
    out.append(f'{len(puzzles)} puzzles.  Number of clues per puzzle: ' +
               ', '.join(f'{n} clue(s): {clue_totals[n]}' for n in sorted(clue_totals)))
    out.append('Each core word: length + reveals = score.   >>> marks the words that get a clue.\n')

    for number, (puzzle, core) in enumerate(zip(puzzles, analyses)):
        picked = {e['word'] for e in puzzle['core'] if e['chosen']}
        out.append(f'#{number}  [{puzzle["cat"]}/{puzzle["sub"]}]  {puzzle["phrase"]}')
        if not core:
            out.append('      (no core words, so no clues)')
        for c in sorted(core, key=lambda c: c['index']):
            marker = '>>>' if c['word'] in picked else '   '
            out.append(f'   {marker} word {c["index"] + 1}: {c["word"]:<14} '
                       f'{c["length"]:>2} + {c["reveals"]:>2} = {c["score"]:>2}')
        out.append('')

    out.append('---- Words skipped as stopwords / contractions (check the STOPWORDS list against this) ----')
    for (word, reason), n in sorted(skipped_counter.items(), key=lambda kv: (-kv[1], kv[0])):
        out.append(f'   {word:<14} {reason:<12} x{n}')
    path.write_text('\n'.join(out) + '\n', encoding='utf-8')


def main():
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(PUZZLES_FILE)
    puzzles = read_puzzles(path)

    analyses, skipped_counter = [], Counter()
    for puzzle in puzzles:
        core, skipped = analyze(puzzle['phrase'])
        chosen = choose_clue_words(puzzle['phrase'], core)
        puzzle['core'] = build_core_entries(puzzle, core, chosen)
        analyses.append(core)
        for token, reason in skipped:
            skipped_counter[(trim_to_letters(token).lower(), reason)] += 1

    shutil.copyfile(path, path.with_name(path.name + '.bak'))
    write_puzzles(puzzles, path)
    report_path = path.with_name(REPORT_FILE)
    write_report(puzzles, analyses, skipped_counter, report_path)

    total_clues = sum(1 for p in puzzles for e in p['core'] if e['chosen'])
    print(f'Updated {len(puzzles)} puzzles in {path} ({total_clues} clue slots). Report: {report_path}')


if __name__ == '__main__':
    main()
