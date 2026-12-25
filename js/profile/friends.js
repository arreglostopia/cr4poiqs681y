import { $, mk } from '../shared/dom.js';
import { burstFrom } from '../shared/effects.js';
import { openLetter, initialOf } from './letters.js';

let open = false;
export const isPanelOpen = () => open;

export function togglePanel() {
  open = !open;
  const panel = $('friends-panel'), btn = $('friends-btn');
  if (open) {
    const b = btn.getBoundingClientRect(), p = panel.getBoundingClientRect();
    panel.style.setProperty('--ox', b.left + b.width / 2 - p.left + 'px');
    panel.style.setProperty('--oy', b.top + b.height / 2 - p.top + 'px');
    $('friends-inner').scrollTop = 0;
  }
  panel.classList.toggle('open', open);
  panel.setAttribute('aria-hidden', String(!open));
  document.documentElement.classList.toggle('panel-open', open);
  btn.classList.toggle('open', open);
  (open ? $('fp-close') : btn).focus({ preventScroll: true });
}

function friendItem(friend, index, n) {
  const el = mk('button', 'friend-item');
  el.type = 'button';
  el.style.setProperty('--i', n);
  const avatar = friend.avatar ? mk('img', 'friend-avatar') : mk('span', 'friend-avatar friend-initial', initialOf(friend));
  if (friend.avatar) {
    avatar.alt = '';
    avatar.src = friend.avatar;
    avatar.onerror = () => avatar.replaceWith(mk('span', 'friend-avatar friend-initial', initialOf(friend)));
  }
  const info = mk('span', 'friend-info');
  info.append(mk('span', 'friend-name', friend.nick || friend.nombre), mk('span', 'friend-status', friend.alias));
  el.append(
    mk('span', 'fi-num', String(n + 1).padStart(2, '0')),
    mk('span', 'fi-caret', '▸'),
    avatar,
    info,
    mk('span', 'friend-online ' + (friend.online === false ? 'offline-dot' : 'online-dot')),
    mk('span', 'fi-enter', '→')
  );
  el.addEventListener('click', e => { burstFrom(el, e); openLetter(index); });
  return el;
}

function tildes() {
  const el = mk('div', 'fp-tildes', Array(16).fill('~').join('\n'));
  el.setAttribute('aria-hidden', 'true');
  return el;
}

export function buildFriends(friends) {
  const items = [];
  friends.forEach((f, index) => {
    if (f.destacado && !f.oculto) items.push(friendItem(f, index, items.length));
  });
  $('friends-inner').replaceChildren(...items, tildes());
  $('fp-count').textContent = items.length;
}

export function showFriendsError(message) {
  $('friends-inner').replaceChildren(mk('p', 'fp-error', message));
}

export function initFriends() {
  $('friends-btn').addEventListener('click', togglePanel);
  $('fp-close').addEventListener('click', togglePanel);
}
