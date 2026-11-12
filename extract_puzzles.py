"""
extract_puzzles.py  -  one-time tool: pulls the puzzles out of the old App Inventor game.

You do NOT need this to run the website (puzzles.js is its finished output).
Only needed if you want to re-extract from the .aab.

How it works
  An .aab is a zip file. App Inventor compiles your blocks into Android bytecode (.dex files).
  Your 125 phrases and hints were stored there as plain text strings, in the order the blocks
  defined them. We read those strings back in order, then cut them into lists of 25.

Setup:   pip install androguard
Run:     unzip Nurds_FixedIcon.aab -d nurds && cd nurds && python3 ../extract_puzzles.py
Output:  puzzles.js (in the current folder)
"""
import json
import re
from androguard.core.dex import DEX

DEX_FILE = 'base/dex/classes.dex'
OUTPUT_FILE = 'puzzles.js'
LIST_SIZE = 25


# ---------- Step 1: read every text string from the game's main screen, in order ----------

def count_strings(method):
    return sum(1 for ins in method.get_instructions() if ins.get_name().startswith('const-string'))


def read_strings():
    dex = DEX(open(DEX_FILE, 'rb').read())
    screen1 = next(c for c in dex.get_classes() if c.get_name().endswith('/Screen1;'))

    # Several methods are named "run"; the one with the most strings holds all our lists.
    run_methods = [m for m in screen1.get_methods() if m.get_name() == 'run']
    run = max(run_methods, key=count_strings)

    strings = []
    for ins in run.get_instructions():
        if not ins.get_name().startswith('const-string'):
            continue
        text = ins.get_output().split(',', 1)[1].strip()
        if text.startswith("'") and text.endswith("'"):
            text = text[1:-1]
        if '\\' in text:
            text = text.encode().decode('unicode_escape', 'ignore')
        if text.startswith('"') and text.endswith('"'):
            text = text.strip('"')
        strings.append(text)
    return strings


# ---------- Step 2: cut the strings into lists ----------

def find_list(strings, first_item_starts_with):
    """Find where a list begins, then take the next 25 strings."""
    start = next(i for i, s in enumerate(strings) if s.startswith(first_item_starts_with))
    return strings[start:start + LIST_SIZE]


# ---------- Step 3: repair what the compiler lost ----------
# The compiler stores a repeated string only once, so repeated hints vanished from the
# sequence (e.g. Spielberg directed three of the movies). These were rebuilt by hand
# from the order of the lists.

MOVIE_DIRECTORS = [
    'Quentin Tarantino', 'Stanley Kubrick', 'Miloš Forman', 'Frank Darabont', 'Francis Ford Coppola',
    'Christopher Nolan', 'Steven Spielberg', 'Robert Zemeckis', 'Bryan Singer', 'Quentin Tarantino',
    'Gus Van Sant', 'Stanley Donen, Gene Kelly', 'James McTeigue', 'Sergio Leone',
    'Terry Gilliam, Terry Jones', 'Steven Spielberg', 'Peter Weir', 'Stanley Kubrick',
    'Quentin Tarantino', 'Martin Scorsese', 'Sean Penn', 'Steven Spielberg', 'Joel Coen',
    'Paul Thomas Anderson', 'Harold Ramis',
]

# Typos found in the original text
TYPO_FIXES = {
    'intercoarse': 'intercourse',
    'Whinehouse': 'Winehouse',
    'Mathews': 'Matthews',
    'were kill in': 'were killed in',
    "it's one-note": 'its one-note',
    'then-boyfriend now-husband': 'then-boyfriend, now-husband',
}

LABEL_PREFIX = re.compile(r'^(Artist|Director|Meaning|Details): ?')   # the website adds its own labels


def clean(puzzle):
    for field in ('hint1', 'hint2'):
        for wrong, right in TYPO_FIXES.items():
            puzzle[field] = puzzle[field].replace(wrong, right)
        puzzle[field] = LABEL_PREFIX.sub('', puzzle[field])

    if puzzle['hint1'] == 'The Rolling Stone':
        puzzle['hint1'] = 'The Rolling Stones'

    phrase = puzzle['phrase']
    phrase = phrase.replace('’', "'").replace('in hollywood', 'in Hollywood').replace("Cuckoo's nest", "Cuckoo's Nest")
    phrase = phrase.lstrip('…')
    if phrase.startswith('Baby One More'):
        phrase = '...' + phrase
    puzzle['phrase'] = phrase
    return puzzle


# ---------- Step 4: pair phrases with their hints and write puzzles.js ----------

def make_puzzles(category, subcategory, phrases, hint1s, hint2s=None):
    return [
        {'cat': category, 'sub': subcategory, 'phrase': phrases[i].strip(),
         'hint1': hint1s[i], 'hint2': hint2s[i] if hint2s else ''}
        for i in range(len(phrases))
    ]


def main():
    s = read_strings()

    # Each list is found by the beginning of its first item.
    standard_phrases = find_list(s, 'You live and you learn')
    standard_hints   = find_list(s, 'Meaning: Experience')

    music_phrases = find_list(s, 'Bohemian Rhapsody')
    music_artists = find_list(s, 'Artist: Queen')
    music_details = find_list(s, 'Details: A multi-themed')

    nineties_phrases = find_list(s, 'Smells Like')
    nineties_artists = find_list(s, 'Artist: Nirvana')
    nineties_details = find_list(s, 'Details: Expresses the disillusionment')

    noughts_phrases = find_list(s, 'Feel Good Inc')
    noughts_artists = find_list(s, 'Artist: Gorillaz')
    noughts_details = find_list(s, 'Details: Explores the themes of consumerism')
    noughts_artists[24] = 'Daft Punk'   # repeated string, see Step 3

    movie_phrases = find_list(s, 'Once Upon a Time')
    movie_details = find_list(s, 'Details: Set in 1969')

    puzzles = (
        make_puzzles('Standard', 'Standard', standard_phrases, standard_hints)
        + make_puzzles('Music', 'General', music_phrases, music_artists, music_details)
        + make_puzzles('Music', '90s', nineties_phrases, nineties_artists, nineties_details)
        + make_puzzles('Music', '2000s', noughts_phrases, noughts_artists, noughts_details)
        + make_puzzles('Movie', 'Movie', movie_phrases, MOVIE_DIRECTORS, movie_details)
    )
    puzzles = [clean(p) for p in puzzles]

    with open(OUTPUT_FILE, 'w') as f:
        f.write('const PUZZLES = ' + json.dumps(puzzles, ensure_ascii=False, indent=0) + ';\n')
    print(f'Wrote {len(puzzles)} puzzles to {OUTPUT_FILE}')


if __name__ == '__main__':
    main()