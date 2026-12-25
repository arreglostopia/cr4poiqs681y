import { $, mk, REDUCED } from '../shared/dom.js';
import { pauseRain } from './rain.js';

let config, letters = [];
let current = null, returnFocus = null, follow = true, timer = 0;
let finishTyping = () => {};

export const initialOf = f => (Array.from((f.name || '').trim())[0] || '★').toUpperCase();
export const metaOf = f => [f.alias, f.id ? 'id ' + f.id : ''].filter(Boolean).join(' · ');
export const isLetterOpen = () => current !== null;
export function setLetters(list) { letters = list; }

function showAvatar(friend) {
  const img = $('letter-avatar'), fallback = $('letter-avatar-fallback');
  const useInitial = () => { img.style.display = 'none'; fallback.style.display = 'flex'; };
  fallback.textContent = initialOf(friend);
  img.style.display = '';
  fallback.style.display = 'none';
  img.onerror = useInitial;
  if (friend.avatar) img.src = friend.avatar; else useInitial();
}

function showHome(friend) {
  let url = String(friend.web || '').trim();
  if (url && !/^[a-z][a-z0-9+.-]*:/i.test(url)) url = 'https://' + url;
  const valid = /^https?:\/\//i.test(url);
  const home = $('letter-home');
  home.classList.toggle('empty', !valid);
  home.title = valid ? url : '';
  if (valid) {
    home.href = url;
    home.removeAttribute('aria-disabled');
  } else {
    home.removeAttribute('href');
    home.setAttribute('aria-disabled', 'true');
  }
  $('home-label').textContent = valid ? config.visit : config.noPage;
  $('home-note').textContent = valid ? '' : config.noPageNote;
}

function pauseAfter(char, next) {
  if (char === next) return 0;
  if (/[.!?…]/.test(char)) return 8;
  if (/[,;:\n]/.test(char)) return 4;
  return 0;
}

function setPos(revealed) {
  const el = $('letter-pos');
  if (!el) return;
  const parts = revealed.split('\n');
  el.textContent = 'ln ' + parts.length + ', col ' + (parts[parts.length - 1].length + 1);
}

function fitGutter() {
  const body = $('letter-body'), text = $('letter-text'), gutter = $('letter-gutter');
  if (!body || !text || !gutter) return;
  const lh = parseFloat(getComputedStyle(text).lineHeight) || 25;
  const bcs = getComputedStyle(body);
  const pad = parseFloat(bcs.paddingTop) + parseFloat(bcs.paddingBottom);
  const lines = Math.max(1, Math.round(text.scrollHeight / lh));
  const room = Math.max(lines, Math.floor((body.clientHeight - pad) / lh));
  const frag = document.createDocumentFragment();
  for (let i = 1; i <= room; i++) frag.appendChild(mk('div', i <= lines ? 'dg-n' : 'dg-t', i <= lines ? String(i) : '~'));
  gutter.replaceChildren(frag);
}

function write(text) {
  const textEl = $('letter-text'), body = $('letter-body');
  const chars = Array.from(text);
  body.scrollTop = 0;
  clearInterval(timer);
  setPos('');
  finishTyping = () => {
    clearInterval(timer);
    textEl.textContent = text;
    body.classList.remove('typing');
    finishTyping = () => {};
    setPos(text);
    fitGutter();
  };
  if (REDUCED || !chars.length) return finishTyping();

  const spans = chars.map(c => mk('span', 'ch', c));
  textEl.replaceChildren(...spans);
  requestAnimationFrame(fitGutter);
  let total = 0;
  const startAt = chars.map((c, i) => {
    const t = total;
    total += 1 + pauseAfter(c, chars[i + 1]);
    return t;
  });
  const unit = Math.min(config.msPerChar, config.maxSeconds * 1000 / total);
  const t0 = performance.now() + 450;

  body.classList.add('typing');
  follow = true;
  let n = 0, nextScroll = 0;
  timer = setInterval(() => {
    const now = (performance.now() - t0) / unit;
    const from = n;
    while (n < spans.length && startAt[n] <= now) spans[n++].classList.add('on');
    if (n === from) return;
    if (from) spans[from - 1].classList.remove('pen');
    const pen = spans[n - 1];
    pen.classList.add('pen');
    let revealed = '';
    for (let i = 0; i < n; i++) revealed += chars[i];
    setPos(revealed);
    if (follow && performance.now() > nextScroll) {
      const over = pen.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 40;
      if (over > 0) {
        body.scrollBy({ top: over + 64, behavior: 'smooth' });
        nextScroll = performance.now() + 500;
      }
    }
    if (n >= spans.length) {
      clearInterval(timer);
      timer = setTimeout(() => finishTyping(), 1000);
    }
  }, 30);
}

export function openLetter(index) {
  const friend = letters[index];
  if (!friend) return;
  if (current === index) return closeLetter();
  current = index;

  showAvatar(friend);
  $('letter-name').textContent = friend.name || '';
  $('letter-alias').textContent = metaOf(friend);
  const slug = String(friend.nick || friend.name || 'friend').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '-');
  $('letter-path').textContent = '~/dedications/' + slug;
  showHome(friend);

  $('letter-overlay').classList.add('show');
  $('letter-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
  document.documentElement.classList.add('modal-open');
  pauseRain(true);

  returnFocus = document.activeElement;
  $('letter-close').focus({ preventScroll: true });
  write(String(friend.dedication || '').trim() || config.empty || 'Access denied.');
}

export function closeLetter() {
  $('letter-overlay').classList.remove('show');
  $('letter-modal').classList.remove('show');
  document.body.style.overflow = '';
  document.documentElement.classList.remove('modal-open');
  pauseRain(false);
  current = null;
  clearInterval(timer);
  finishTyping = () => {};
  returnFocus?.focus({ preventScroll: true });
  returnFocus = null;
}

export function initLetters(cfg) {
  config = cfg;
  const body = $('letter-body');
  ['wheel', 'touchmove', 'pointerdown'].forEach(ev =>
    body.addEventListener(ev, () => { follow = false; }, { passive: true }));
  body.addEventListener('click', () => finishTyping());
  window.addEventListener('resize', () => { if (current !== null) fitGutter(); });
  $('letter-overlay').addEventListener('click', closeLetter);
  $('letter-close').addEventListener('click', closeLetter);
  $('letter-modal').addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const items = [...e.currentTarget.querySelectorAll('button, a[href]')];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
