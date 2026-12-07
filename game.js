/* game.js = everything that happens when you use the page.
   It reads the PUZZLES list from puzzles.js, and finds page elements by the ids in index.html.

   Sections:  1 Helpers   2 Saved progress   3 The cipher (3b revealed letters)   4 Daily puzzle   5 Categories
              6 Screens (6b Unlimited checkout)   7 Home screen      8 Play screen (8b pencil guesses)   9 Guessing       10 Hints
              11 Settings and startup
*/

/* ========== 1. HELPERS ========== */

// $("#id") finds one element on the page
const $ = (selector) => document.querySelector(selector);

// Makes text safe to put inside HTML (so "<" in a phrase can't break the page)
function escapeHtml(text) {
  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
  return text.replace(/[&<>]/g, (ch) => replacements[ch]);
}

// Give every puzzle an id number (its position in the list) so we can remember which are solved
PUZZLES.forEach((puzzle, index) => { puzzle.id = index; });


/* ========== 2. SAVED PROGRESS (stored in the browser's localStorage) ========== */

const STORAGE_KEY = 'nurds-v1';

// saved.solved  -> { puzzleId: 1 }                          puzzles you've solved
// saved.daily   -> { dayNumber: {done, guesses, hints} }    daily results
// saved.noHints -> true/false                               the hard-mode setting
// saved.unlimited -> null, or { email, number, code, emailSent }   the Unlimited purchase
// saved.freePlays -> { 'YYYY-M-D': count }                  free puzzles solved today
let saved = { solved: {}, daily: {}, noHints: false, unlimited: null, freePlays: {} };

try {
  Object.assign(saved, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
} catch (error) { /* storage blocked or corrupt: just start fresh */ }

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (error) { }
}


/* ========== 3. THE CIPHER (the heart of the game) ========== */

function isLetter(ch) { return /\p{L}/u.test(ch); }

// 1 -> "i", 2 -> "ii", 4 -> "iv", 9 -> "ix" ...
function toRoman(number) {
  const table = [[10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']];
  let result = '';
  for (const [value, symbol] of table) {
    while (number >= value) { result += symbol; number -= value; }
  }
  return result;
}

// Turns "Better" into one list per word, one item per character:
//   letters become { number: 2, set: 'ii', letter: 'e' }
//     (how often it appears, its "set" numeral, and the letter itself if it is revealed, else '')
//   punctuation stays as a plain string like "'"
//
// The "set" tells apart different letters that share a count. In "Better", e and t both
// appear twice, so both are 2s: e gets set "i" and t gets set "ii". Every 2 marked "i" is
// the same letter. Letters that appear only once get no set (every 1 is a different letter).
function makeCipher(text, revealedLetters = []) {
  const lowerText = text.toLowerCase();

  // Step 1: count how often each letter appears in the WHOLE phrase
  const counts = {};
  for (const ch of lowerText) {
    if (isLetter(ch)) counts[ch] = (counts[ch] || 0) + 1;
  }

  // Step 2: for each count, number the letters that share it, in order of first appearance
  // (first, work out how many different letters have each count)
  const lettersWithCount = {};   // count -> how many different letters have it
  for (const letter in counts) {
    const count = counts[letter];
    lettersWithCount[count] = (lettersWithCount[count] || 0) + 1;
  }

  const setOf = {};         // letter -> 'i', 'ii', ... (or '' if no numeral is needed)
  const lettersSoFar = {};  // count  -> how many letters with that count we've numbered
  for (const ch of lowerText) {
    if (!isLetter(ch) || ch in setOf) continue;
    const count = counts[ch];
    lettersSoFar[count] = (lettersSoFar[count] || 0) + 1;
    const needsNumeral = count >= 2 && lettersWithCount[count] >= 2;
    setOf[ch] = needsNumeral ? toRoman(lettersSoFar[count]) : '';
  }

  // Step 3: build the words.
  // Each tile also gets a "group": tiles in the same group are the same letter AS FAR AS THE PLAYER
  // CAN TELL (same number + same numeral). A letter that appears once is its own group.
  let position = 0;
  return text.split(' ').filter(Boolean).map((word) =>
    [...word].map((ch) => {
      if (!isLetter(ch)) return ch;
      const letter = ch.toLowerCase();
      const number = counts[letter];
      position++;
      return {
        number,
        set: setOf[letter],
        letter: revealedLetters.includes(letter) ? letter : '',
        group: number >= 2 ? `${number}${setOf[letter]}` : `single${position}`,
        index: position - 1,
      };
    })
  );
}

// Apostrophes and quotation marks sit at the TOP of a line of text, unlike periods and commas.
// cipherToHtml gives them class="high" so style.css can raise them.
const isHighMark = (ch) => '\'’‘"“”'.includes(ch);

// Same thing, but as the HTML for the number tiles.  options:
//   revealed     letters shown as given clues (filled tiles)
//   pencil       the player's guesses, { group: letter } (dashed tiles)
//   selected     the group currently selected (outlined)
//   interactive  true on the main puzzle, so tiles can be clicked
function cipherToHtml(text, options = {}) {
  const { revealed = [], pencil = {}, selected = null, cursor = null, interactive = false } = options;

  // How many groups use each letter (revealed letters count too), to flag a letter used twice
  const usage = {};
  revealed.forEach((letter) => { usage[letter] = 1; });
  Object.values(pencil).forEach((letter) => { usage[letter] = (usage[letter] || 0) + 1; });

  // The longest word decides how small the tiles must get to fit on one line (punctuation counts
  // as a third of a tile). Every word gets the same number, so all the tiles stay the same size.
  const words = makeCipher(text, revealed);
  const longest = Math.max(1, ...words.map((word) =>
    word.reduce((sum, item) => sum + (typeof item === 'string' ? 0.35 : 1), 0)));

  return words.map((word) => {
    const tiles = word.map((item) => {
      if (typeof item === 'string') return `<i${isHighMark(item) ? ' class="high"' : ''}>${escapeHtml(item)}</i>`;               // punctuation

      const setLabel = item.set ? `<sup class="set">${item.set}</sup>` : '';           // numeral, top right
      const countLabel = `<small class="count">${item.number}</small>`;                // count, top left
      const style = `style="--n:${item.number}"`;

      if (item.letter) {                                                               // revealed clue
        return `<b class="shown" ${style}>${item.letter.toUpperCase()}${countLabel}${setLabel}</b>`;
      }
      const guess = pencil[item.group];                                                // player's pencil mark
      const classes = [guess ? 'pencil' : '', guess && usage[guess] > 1 ? 'conflict' : '',
                       item.group === selected ? 'sel' : '',
                       item.index === cursor ? 'cur' : ''].join(' ').trim();
      const clickable = interactive ? ` data-group="${item.group}" data-index="${item.index}" tabindex="0" role="button"` : '';
      const inside = guess ? `${guess.toUpperCase()}${countLabel}${setLabel}` : `${item.number}${setLabel}`;
      return `<b class="${classes}" ${style}${clickable}>${inside}</b>`;
    }).join('');
    return `<span class="w" style="--len:${longest}">${tiles}</span>`;
  }).join('');
}

// For comparing guesses: ignore case, apostrophes and punctuation ("Don't!" == "dont")
function normalize(text) {
  return text.toLowerCase()
    .replace(/['’‘]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')   // the "u" flag is required for \p{L} to mean "any letter"
    .trim();
}


/* ========== 3b. REVEALED LETTERS (free starting clues) ========== */

// Same text always gives the same number (so reveals never change on refresh)
function hashString(text) {
  let hash = 0;
  for (const ch of text) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return hash >>> 0;
}

// Which letters start revealed for this puzzle?
//  1. If the puzzle has its own  reveal: ['o', 'k']  in puzzles.js, use exactly that.
//     (An empty list means "reveal nothing".)
//  2. Otherwise choose automatically: harder-looking phrases get more reveals.
function revealedLettersFor(puzzle) {
  if (Array.isArray(puzzle.reveal)) return puzzle.reveal.map((l) => l.toLowerCase());

  const words = normalize(puzzle.phrase).split(' ');
  const counts = {};
  for (const ch of normalize(puzzle.phrase).replace(/ /g, '')) counts[ch] = (counts[ch] || 0) + 1;
  const totalLetters = Object.values(counts).reduce((a, b) => a + b, 0);

  // How many to reveal: 1, +1 if no short word to get a foothold, +1 if the phrase is long
  const hasShortWord = words.some((word) => word.length <= 3);
  const howMany = 1 + (hasShortWord ? 0 : 1) + (totalLetters >= 25 ? 1 : 0);

  // Which: letters that appear at least twice, but not the most common letter (too obvious)
  const mostCommon = Math.max(...Object.values(counts));
  let candidates = Object.keys(counts).filter((l) => counts[l] >= 2 && counts[l] < mostCommon);
  if (candidates.length === 0) candidates = Object.keys(counts).filter((l) => counts[l] >= 2);
  if (candidates.length === 0) candidates = Object.keys(counts);

  // Put the candidates in a scrambled-but-repeatable order, then take the first few
  candidates.sort((a, b) => hashString(puzzle.phrase + a) - hashString(puzzle.phrase + b));
  return candidates.slice(0, howMany);
}


/* ========== 4. DAILY PUZZLE (no server: the date picks the puzzle) ========== */

const LAUNCH_DATE = new Date(2026, 10, 4);   // Nov 4, 2026 (JS months start at 0) = puzzle #1

// How many days since launch (0 on launch day)
function todaysDayNumber() {
  const now = new Date();
  const midnightToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((midnightToday - LAUNCH_DATE) / 86400000);   // ms in a day
}

// A shuffled list of puzzle positions. It uses a fixed seed, so every visitor gets the
// SAME shuffle, which is what makes the daily puzzle identical for everyone.
function makeShuffledOrder(length) {
  let seed = 20261104;
  const order = [...Array(length).keys()];          // [0, 1, 2, ... length-1]

  function random() {                               // seeded random number (mulberry32)
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  for (let i = length - 1; i > 0; i--) {            // Fisher-Yates shuffle
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const DAILY_ORDER = makeShuffledOrder(PUZZLES.length);

// Pin specific days to specific puzzles. Key = days since Nov 4, 2026 (Dec 7, 2026 = 33).
// Value = the phrase exactly as it's written in puzzles.js.
const DAILY_OVERRIDES = {
  32: 'When pigs fly',
  33: 'There are other fish in the sea', //PHRASE FOR PRESENTATION DAY
  34: 'Your phrase here',
};

function dailyPuzzleFor(dayNumber) {
  const pinned = PUZZLES.find((p) => p.phrase === DAILY_OVERRIDES[dayNumber]);
  if (pinned) return pinned;
  const n = DAILY_ORDER.length;
  return PUZZLES[DAILY_ORDER[((dayNumber % n) + n) % n]];   // wraps around after all 125
}


/* ========== 5. CATEGORIES ========== */

const CATEGORIES = [
  { name: 'Standard',     includes: (p) => p.cat === 'Standard' },
  { name: 'Music',        includes: (p) => p.sub === 'General' },
  { name: 'Music: 90s',   includes: (p) => p.sub === '90s' },
  { name: 'Music: 2000s', includes: (p) => p.sub === '2000s' },
  { name: 'Movies',       includes: (p) => p.cat === 'Movie' },
];
CATEGORIES.forEach((category) => { category.puzzles = PUZZLES.filter(category.includes); });

// The category name to show for a puzzle, e.g. "Music: 90s"
function categoryNameFor(puzzle) {
  return CATEGORIES.find((category) => category.includes(puzzle)).name;
}

// What to call a puzzle's first hint
function hint1Label(puzzle) {
  if (puzzle.cat === 'Movie') return 'Director';
  if (puzzle.cat === 'Music') return 'Artist';
  return 'Hint';
}


/* ========== 6. SCREENS ========== */

const SCREENS = ['home', 'play', 'rules', 'settings', 'unlimited'];

function showScreen(name) {
  SCREENS.forEach((screen) => { $('#' + screen).hidden = (screen !== name); });
  scrollTo(0, 0);
}

// Any button with data-go="..." in index.html switches to that screen
document.querySelectorAll('[data-go]').forEach((button) => {
  button.onclick = () => {
    if (button.dataset.go === 'home') renderHome();
    if (button.dataset.go === 'unlimited') { showUnlimited(); return; }
    showScreen(button.dataset.go);
  };
});


/* ========== 6b. UNLIMITED (demo checkout: no real payment is taken) ========== */

const PRICE = 5;                        // dollars
const FREE_LIMIT_ENABLED = false;       // false = free players can play everything. Set to true to turn the daily limit back on.
const FREE_PUZZLES_PER_DAY = 3;         // category puzzles a free player can solve per day (the daily puzzle is always free)
const DISCOUNT_CODES = { rishi: 1 };    // code -> fraction off (1 = 100% off). Anyone can read this file, so it is demo-only.

// EmailJS sends the confirmation email (emailjs.com). These three values are meant to be public.
const EMAILJS = { serviceId: 'service_ctzbj1m', templateId: 'template_svwb4ly', publicKey: 'oemU1ltrNxbV1AzRR' };

function hasUnlimited() { return !!saved.unlimited; }

// --- the free daily limit ---
function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}
function freePuzzlesUsedToday() { return (saved.freePlays && saved.freePlays[todayKey()]) || 0; }
function recordFreePlay() { saved.freePlays = { [todayKey()]: freePuzzlesUsedToday() + 1 }; }   // keeps only today

// Locked = free player, a category puzzle they haven't solved yet, and today's free puzzles are used up
function isLockedByLimit(puzzle, context) {
  return FREE_LIMIT_ENABLED && !hasUnlimited() && context.daily == null && !saved.solved[puzzle.id]
      && freePuzzlesUsedToday() >= FREE_PUZZLES_PER_DAY;
}

// Owners get a badge and no placeholder ads
function applyUnlimitedLook() {
  document.body.classList.toggle('unlimited', hasUnlimited());
  $('#unlimitedBadge').hidden = !hasUnlimited();
}

// --- the checkout form ---
const money = (amount) => '$' + amount.toFixed(2);
function discountFor(code) {                                       // fraction off: 0 to 1
  const key = code.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(DISCOUNT_CODES, key) ? DISCOUNT_CODES[key] : 0;
}
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function buyMessage(text, cssClass) {
  $('#buyMessage').textContent = text;
  $('#buyMessage').className = 'note ' + (cssClass || '');
}

// The receipt lines and the big price, updated as the code is typed
function renderOrderSummary() {
  const off = discountFor($('#buyCode').value);
  const discount = PRICE * off;
  const total = PRICE - discount;
  $('#priceLine').textContent = money(total);
  $('#codeNote').textContent = off ? 'Code applied.' : '';
  $('#orderSummary').innerHTML =
      `<div><span>Nurds Unlimited</span><span>${money(PRICE)}</span></div>`
    + (off ? `<div><span>Discount (${escapeHtml($('#buyCode').value.trim())})</span><span>−${money(discount)}</span></div>` : '')
    + `<div><span>Shipping</span><span>Free (digital delivery)</span></div>`
    + `<div class="total"><span>Total</span><span>${money(total)}</span></div>`;
}

// Shows the checkout form, or the "you own it" card
function renderUnlimited() {
  const owned = hasUnlimited();
  $('#checkoutCard').hidden = owned;
  $('#ownedCard').hidden = !owned;
  if (owned) {
    const order = saved.unlimited;
    const emailStatus = order.emailSent === null ? 'Sending your confirmation email…'
      : order.emailSent ? `A confirmation email has been sent to ${order.email}.`
      : 'We couldn’t send the confirmation email, but your pass is active.';
    $('#ownedDetails').textContent = `Order ${order.number}. ${emailStatus}`;
  } else {
    $('#buyButton').disabled = false;
    buyMessage('');
    renderOrderSummary();
  }
}

// notice (optional) is the reason we sent the player here, e.g. "you've used your free puzzles"
function showUnlimited(notice) {
  renderUnlimited();
  $('#limitNotice').textContent = notice || '';
  $('#limitNotice').hidden = !notice;
  showScreen('unlimited');
}

// Sends the order confirmation through EmailJS. Returns true if it was accepted.
async function sendConfirmationEmail(order) {
  const body = {
    service_id: EMAILJS.serviceId,
    template_id: EMAILJS.templateId,
    user_id: EMAILJS.publicKey,
    template_params: {                      // these names must match the {{placeholders}} in the EmailJS template
      to_email: order.email,
      order_number: order.number,
      item: 'Nurds Unlimited',
      price: money(PRICE),
      discount: `−${money(PRICE * discountFor(order.code))} (code: ${order.code})`,
      total: money(PRICE - PRICE * discountFor(order.code)),
      shipping: 'Free (digital delivery)',
      date: new Date().toLocaleDateString(),
    },
  };
  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    return response.ok;
  } catch (error) { return false; }
}

$('#buyCode').addEventListener('input', renderOrderSummary);

$('#buyButton').onclick = async () => {
  const email = $('#buyEmail').value.trim();
  const code = $('#buyCode').value.trim();
  const total = PRICE - PRICE * discountFor(code);

  if (!isValidEmail(email)) { buyMessage('Enter a valid email address for your order confirmation.', 'bad'); return; }
  if (total > 0) {
    buyMessage(code ? 'That discount code isn’t valid.'
                    : 'Card payments aren’t connected in this demo. Enter a discount code to complete the order.', 'bad');
    return;
  }

  $('#buyButton').disabled = true;
  const order = { email, code, number: 'NURDS-' + String(Date.now()).slice(-6), emailSent: null };
  saved.unlimited = order;                   // unlock first, so a slow email never blocks the purchase
  saveProgress();
  applyUnlimitedLook();
  renderUnlimited();

  order.emailSent = await sendConfirmationEmail(order);
  saveProgress();
  renderUnlimited();
};

// How-to-play overlay on the puzzle screen: copies the rules text from the rules screen
const rulesOverlay = $('#rulesOverlay');

function openRulesOverlay() {
  const copy = $('#rules .card').cloneNode(true);
  copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));   // avoid duplicate ids
  $('#overlayBody').replaceChildren(copy);
  rulesOverlay.hidden = false;
  $('#closeRulesButton').focus();
}

function closeRulesOverlay() {
  rulesOverlay.hidden = true;
  $('#playRulesButton').focus();
}

$('#playRulesButton').onclick = openRulesOverlay;
$('#closeRulesButton').onclick = closeRulesOverlay;
$('#overlayBackdrop').onclick = closeRulesOverlay;
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !rulesOverlay.hidden) closeRulesOverlay();
});


/* ========== 7. HOME SCREEN ========== */

function renderHome() {
  $('#freeLeft').textContent = !FREE_LIMIT_ENABLED ? ''                 // no limit, so nothing to show
    : hasUnlimited() ? 'Unlimited: play as many as you like.'
    : `${Math.max(0, FREE_PUZZLES_PER_DAY - freePuzzlesUsedToday())} of ${FREE_PUZZLES_PER_DAY} free puzzles left today (the daily puzzle is always free).`;

  // Daily card
  const dayNumber = todaysDayNumber();
  const result = saved.daily[dayNumber] || {};
  const plural = result.guesses === 1 ? '' : 'es';

  const dailyPuzzle = dailyPuzzleFor(dayNumber);

  $('#dailyCard').innerHTML = `
    <h2>Daily puzzle #${dayNumber + 1}</h2>
    <p class="note">Category: <strong>${categoryNameFor(dailyPuzzle)}</strong></p>
    <p class="note">${result.done
      ? `Solved today in ${result.guesses} guess${plural}. Come back tomorrow.`
      : 'A new puzzle every day, the same for everyone.'}</p>
    <button class="primary" id="playDailyButton">${result.done ? 'View it' : 'Play today’s puzzle'}</button>`;

  $('#playDailyButton').onclick = () =>
    openPuzzle(dailyPuzzle, { daily: dayNumber });

  // One button per category, showing how many you've solved
  const buttons = $('#categoryButtons');
  buttons.innerHTML = '';
  CATEGORIES.forEach((category) => {
    const solvedCount = category.puzzles.filter((p) => saved.solved[p.id]).length;
    const button = document.createElement('button');
    button.innerHTML = `${category.name}<span>${solvedCount}/${category.puzzles.length} solved</span>`;
    button.onclick = () => {
      // jump to the first unsolved level (or level 1 if all are solved)
      const firstUnsolved = category.puzzles.find((p) => !saved.solved[p.id]);
      openPuzzle(firstUnsolved || category.puzzles[0], { category });
    };
    buttons.append(button);
  });
}


/* ========== 8. PLAY SCREEN ========== */

// Everything about the puzzle currently on screen.
// context is either { daily: dayNumber } or { category: <one of CATEGORIES> }
let current = null;

function openPuzzle(puzzle, context) {
  if (isLockedByLimit(puzzle, context)) {      // today's free puzzles are used up
    showUnlimited(`You’ve solved your ${FREE_PUZZLES_PER_DAY} free puzzles for today. Come back tomorrow, or get Unlimited.`);
    return;
  }
  current = { puzzle, context, guesses: 0, lastChecked: null, hintsUsed: 0, shownHints: {}, openHints: {}, finished: false,
              revealed: revealedLettersFor(puzzle), pencil: {}, selected: null, cursor: null };
  const isDaily = context.daily != null;

  // Reset the screen
  $('#whereLabel').textContent = isDaily
    ? `Daily #${context.daily + 1} · ${categoryNameFor(puzzle)}`
    : `${context.category.name} · level ${context.category.puzzles.indexOf(puzzle) + 1}`;
  renderPuzzleTiles();
  $('#message').textContent = '';
  renderHints();
  renderClues(puzzle);
  $('#afterSolve').innerHTML = '';

  // Hint buttons (disabled in hard mode; Standard puzzles have no second hint)
  $('#hint1Button').textContent = hint1Label(puzzle);
  $('#hint2Button').hidden = !puzzle.hint2;
  $('#hint1Button').disabled = saved.noHints;
  $('#hint2Button').disabled = saved.noHints;

  // Level grid (not shown for the daily puzzle)
  $('#levelsTitle').hidden = isDaily;
  $('#levelButtons').hidden = isDaily;
  if (!isDaily) buildLevelButtons(puzzle, context);

  // Coming back to a daily puzzle you already solved: show the answer right away
  const dailyResult = isDaily && saved.daily[context.daily];
  if (dailyResult && dailyResult.done) showAnswer();

  showScreen('play');
}

// 1 -> "1st", 2 -> "2nd", 11 -> "11th", 23 -> "23rd" ...
function ordinal(n) {
  const suffix = (n % 100 >= 11 && n % 100 <= 13) ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  return n + suffix;
}

// Word clues: the core words that puzzles.js marks as "chosen" and has clue text for.
// Hidden in hard mode.
function renderClues(puzzle) {
  const clues = (puzzle.core || [])
    .filter((entry) => entry.chosen && entry.clue)
    .sort((a, b) => a.index - b.index);
  const show = false && clues.length > 0 && !saved.noHints;
  $('#clueBox').hidden = !show;
  $('#clueList').innerHTML = show
    ? clues.map((entry) => `<div class="clue"><strong>${ordinal(entry.index + 1)} word:</strong> ${escapeHtml(entry.clue)}</div>`).join('')
    : '';
}

function buildLevelButtons(puzzle, context) {
  const grid = $('#levelButtons');
  grid.innerHTML = '';
  context.category.puzzles.forEach((levelPuzzle, index) => {
    const button = document.createElement('button');
    button.textContent = index + 1;
    if (saved.solved[levelPuzzle.id]) button.className = 'done';
    if (levelPuzzle === puzzle) button.classList.add('cur');
    button.onclick = () => openPuzzle(levelPuzzle, context);
    grid.append(button);
  });
}

$('#backButton').onclick = () => { renderHome(); showScreen('home'); };

/* ========== 8b. PENCIL GUESSES (click a tile, type a letter) ========== */

// Draw the main puzzle tiles from the current state
function renderPuzzleTiles() {
  $('#puzzleTiles').innerHTML = cipherToHtml(current.puzzle.phrase, {
    revealed: current.revealed,
    pencil: current.pencil,
    selected: current.selected,
    cursor: current.selected ? current.cursor : null,
    interactive: !current.finished,
  });
}

// The groups you can pencil, in reading order (revealed tiles can't be changed)
function selectableGroups() {
  const groups = [];
  makeCipher(current.puzzle.phrase, current.revealed).flat().forEach((item) => {
    if (typeof item !== 'string' && !item.letter && !groups.includes(item.group)) groups.push(item.group);
  });
  return groups;
}

// All letter tiles in reading order (revealed ones included)
function allLetterTiles() {
  return makeCipher(current.puzzle.phrase, current.revealed).flat().filter((item) => typeof item !== 'string');
}

// Select a group and put the cursor on its first tile
function selectGroup(group) {
  current.selected = group;
  current.cursor = allLetterTiles().findIndex((item) => item.group === group);
}

// After typing a letter, jump to the next tile that isn't revealed and isn't in the group
// we just filled in (those tiles already changed together)
function jumpToNextTile() {
  const tiles = allLetterTiles();
  let next = current.cursor + 1;
  while (next < tiles.length && tiles[next].letter) next++;      // only skip revealed tiles
  if (next < tiles.length) {
    current.cursor = next;
    current.selected = tiles[next].group;
  }
}

// Move the cursor one tile left (-1) or right (+1), skipping revealed tiles
function moveCursor(step) {
  const tiles = allLetterTiles();
  let next = current.cursor + step;
  while (next >= 0 && next < tiles.length && tiles[next].letter) next += step;
  if (next >= 0 && next < tiles.length) {
    current.cursor = next;
    current.selected = tiles[next].group;
  }
}


// Click a tile: select it (and every tile in its group), then focus the hidden text box so
// typing works. (Focusing it is also what opens the keyboard on a phone.)
$('#puzzleTiles').onclick = (event) => {
  const tile = event.target.closest('[data-group]');
  if (!tile || current.finished) return;
  current.selected = tile.dataset.group;
  current.cursor = Number(tile.dataset.index);
  renderPuzzleTiles();
  $('#tileKeyboard').focus();
};
// Same thing for keyboard users who Tab to a tile and press Enter or Space
$('#puzzleTiles').onkeydown = (event) => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.target.click(); }
};

// Typing a letter pencils it onto the whole selected group
$('#tileKeyboard').addEventListener('input', (event) => {
  const typed = event.target.value;
  event.target.value = '';
  const letter = [...typed].reverse().find(isLetter);      // use the last letter typed
  if (letter && current.selected) {
    current.pencil[current.selected] = letter.toLowerCase();
    jumpToNextTile(); 
    renderPuzzleTiles();
    showMessage('');
    checkGuess();
  }
});

// Backspace/Delete erases, arrows move between groups, Escape deselects
$('#tileKeyboard').addEventListener('keydown', (event) => {
  if (!current.selected) return;
  //const groups = selectableGroups();
  //const here = groups.indexOf(current.selected);
  if (event.key === 'Backspace') {delete current.pencil[current.selected]; moveCursor(-1);}
  else if (event.key === 'Delete') delete current.pencil[current.selected];
  else if (event.key === 'ArrowRight') moveCursor(1);
  else if (event.key === 'ArrowLeft') moveCursor(-1);
  else if (event.key === 'Escape') current.selected = null;
  else return;
  event.preventDefault();
  renderPuzzleTiles();
});

// Buttons (these also work on phones, where Backspace can be unreliable)
$('#eraseSelectedButton').onclick = () => {
  if (!current.selected) return;
  delete current.pencil[current.selected];
  renderPuzzleTiles();
  $('#tileKeyboard').focus();
};
$('#clearPencilButton').onclick = () => { current.pencil = {}; renderPuzzleTiles(); };

// The phrase spelled out by the tiles, or null if some tile is still empty
function phraseFromTiles() {
  const words = makeCipher(current.puzzle.phrase, current.revealed).map((word) => {
    let spelled = '';
    for (const item of word) {
      if (typeof item === 'string') { spelled += item; continue; }
      const letter = item.letter || current.pencil[item.group];
      if (!letter) return null;
      spelled += letter;
    }
    return spelled;
  });
  return words.includes(null) ? null : words.join(' ');
}


/* ========== 9. GUESSING ========== */

function showMessage(text, cssClass) {
  const message = $('#message');
  message.textContent = text;
  message.className = cssClass || '';
}

// Runs every time a letter is typed. Once every tile is filled, the phrase is checked automatically.
function checkGuess() {
  if (current.finished) return;
  const guess = phraseFromTiles();
  if (!guess || guess === current.lastChecked) return;   // tiles not all filled, or same guess as last time
  current.lastChecked = guess;
  current.guesses++;

  if (normalize(guess) === normalize(current.puzzle.phrase)) {
    showMessage('Correct!', 'good');
    recordWin();
  } else {
    showMessage('Incorrect. Keep going.', 'bad');
    const message = $('#message');          // restart the shake animation
    message.classList.remove('shake');
    void message.offsetWidth;
    message.classList.add('shake');
  }
}

function recordWin() {
  const firstTime = !saved.solved[current.puzzle.id];
  saved.solved[current.puzzle.id] = 1;
  // Only first-time solves of category puzzles use up a free play (not the daily, not replays)
  if (firstTime && current.context.daily == null && !hasUnlimited()) recordFreePlay();
  if (current.context.daily != null) {
    saved.daily[current.context.daily] = { done: 1, guesses: current.guesses, hints: current.hintsUsed };
  }
  saveProgress();
  celebrate();
}

// Win animation: a wave ripples left to right across the tiles (styles in style.css), then the
// answer card appears. Keep WIN_POP_MS in sync with the .5s in style.css.
const WIN_STAGGER_MS = 45, WIN_POP_MS = 500;

function celebrate() {
  const winning = current;
  winning.finished = true;                  // no more typing while it plays
  winning.selected = null;
  renderPuzzleTiles();                      // clears the selection outline

  const tiles = document.querySelectorAll('#puzzleTiles .w b');
  tiles.forEach((tile, i) => {
    tile.style.setProperty('--d', `${i * WIN_STAGGER_MS}ms`);
    tile.classList.add('win');
  });

  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = reduceMotion ? 0 : (tiles.length - 1) * WIN_STAGGER_MS + WIN_POP_MS + 150;
  setTimeout(() => { if (current === winning) showAnswer(); }, wait);
}

// Shows the answer card plus either "Copy result" (daily) or "Next unsolved level"
function showAnswer() {
  current.finished = true;
  const { puzzle, context } = current;

  // Fill the tiles in with the answer
  current.revealed = [...new Set(normalize(puzzle.phrase).replace(/ /g, ''))];
  current.selected = null;
  renderPuzzleTiles();

  current.openHints = {};                       // the answer card below already shows the hints
  renderHints();
  $('#hint1Button').disabled = true;
  $('#hint2Button').disabled = true;

  let html = `<div class="card"><h2>${escapeHtml(puzzle.phrase)}</h2>`
    + (puzzle.hint1 ? `<p class="note">${hint1Label(puzzle)}: ${escapeHtml(puzzle.hint1)}</p>` : '')
    + (puzzle.hint2 ? `<p>${escapeHtml(puzzle.hint2)}</p>` : '')
    + `</div>`;

  if (context.daily != null) {
    html += `<button class="primary" id="shareButton">Copy result</button> <span class="note" id="shareNote"></span>`;
    $('#afterSolve').innerHTML = html;
    $('#shareButton').onclick = copyDailyResult;
  } else {
    const nextPuzzle = context.category.puzzles.find((p) => !saved.solved[p.id]);
    html += nextPuzzle
      ? '<button class="primary" id="nextButton">Next unsolved level</button>'
      : '<p class="note">Every level in this category is solved.</p>';
    $('#afterSolve').innerHTML = html;
    if (nextPuzzle) $('#nextButton').onclick = () => openPuzzle(nextPuzzle, context);

    // mark this level green in the grid
    const levelIndex = context.category.puzzles.indexOf(puzzle);
    document.querySelectorAll('#levelButtons button')[levelIndex].className = 'done cur';
  }
}

function copyDailyResult() {
  const result = saved.daily[current.context.daily];
  const guessWord = result.guesses === 1 ? 'guess' : 'guesses';
  const hintText = result.hints ? `${result.hints} hint${result.hints === 1 ? '' : 's'}` : 'no hints';
  const text = `Nurds #${current.context.daily + 1}: solved in ${result.guesses} ${guessWord}, ${hintText}`;

  const copied = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  copied.then(
    () => { $('#shareNote').textContent = 'Copied!'; },
    () => { $('#shareNote').textContent = text; }      // clipboard blocked: just show the text
  );
}


/* ========== 10. HINTS ========== */

// Which hints are open right now (current.openHints) is drawn from scratch each time, in order.
function hintText(number) {
  return number === 1
    ? `${hint1Label(current.puzzle)}: ${current.puzzle.hint1}`
    : current.puzzle.hint2;
}

function renderHints() {
  $('#hintList').innerHTML = [1, 2]
    .filter((number) => current.openHints[number])
    .map((number) => `<div class="hint">${escapeHtml(hintText(number))}</div>`)
    .join('');
  [1, 2].forEach((number) => {
    $('#hint' + number + 'Button').setAttribute('aria-expanded', current.openHints[number] ? 'true' : 'false');
  });
}

// Pressing a hint button opens it; pressing it again hides it.
function toggleHint(number) {
  if (!current.shownHints[number]) {                // the first time counts as a hint used; reopening doesn't
    current.shownHints[number] = true;
    current.hintsUsed++;
  }
  current.openHints[number] = !current.openHints[number];
  renderHints();
}
$('#hint1Button').onclick = () => toggleHint(1);
$('#hint2Button').onclick = () => toggleHint(2);


/* ========== 11. SETTINGS AND STARTUP ========== */

$('#noHintsCheckbox').checked = !!saved.noHints;
$('#noHintsCheckbox').onchange = (event) => { saved.noHints = event.target.checked; saveProgress(); };

$('#eraseButton').onclick = () => {
  if (confirm('Erase all your solved puzzles and history?')) {
    // (the Unlimited purchase and today's free-play count are deliberately kept)
    saved.solved = {};
    saved.daily = {};
    saveProgress();
    renderHome();
    showScreen('home');
  }
};

$('#rulesExample').innerHTML = cipherToHtml('Better');   // the examples on the rules screen
$('#rulesRevealExample').innerHTML = cipherToHtml('Better', { revealed: ['e'] });
applyUnlimitedLook();
renderHome();                                                  // draw the home screen