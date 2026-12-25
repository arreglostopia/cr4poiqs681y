# NEXUS · personal xatframe (male take on the xChocolata space)

Static site ready for **GitHub Pages** and for use as your **xatframe** on your xatspace.
It is based on the structure and design of the public xatframe [Spaceprototype2026](https://github.com/clbbtgl/Spaceprototype2026)
(the one used by `xat.me/xChocolata`), adapted to a masculine look:

- **V1.0 — Electric Blue:** dark main theme with electric blue and cyan.
- **V2.0 — Ember Crimson:** alternative crimson/orange mode with animated rain, boot screen and a different song.
- All original personal data, photos, dedications and songs were replaced with editable
  placeholders and original assets (avatars/covers generated for this version and two
  instrumental tracks synthesized as demos).
- **No libraries or external requests:** hand-written HTML, CSS and JavaScript (native ES modules),
  local embedded fonts and local JSON data. No cookies, localStorage or analytics.
- Everything in the project (UI, data, docs and comments) is in English.

## Local preview

Pages load their JSON with `fetch`, so they need a local server (opening the file directly
with `file://` won't work):

```bash
cd mi-xatspace
python3 -m http.server 8080
# open http://localhost:8080
```

Press **Enter** on the welcome screen to enter the profile (that gesture also starts the music,
because of the browsers' autoplay policy). Press the **ACTIVATE V2.0** button to see the crimson mode.

## Files you care about

| File | What it is for |
| --- | --- |
| `index.html` | Entry screen (splash) and profile viewer. Change `NEXUS` if you want another brand. |
| `profile.html` | The profile page loaded inside the splash. |
| `data/home.json` | Cover texts: `pageTitle`, `title` (`ENTER NEXUS`), `subtitle`, `tag`, `path`, `button`, `hint`. |
| `data/profile.json` | The whole profile: ID, card, quote, stickers, V1 and V2 versions, boot, player, friends and wall. |
| `data/friends.json` | Friends and dedications (iMiaa and neliaguadalupe; edit or add your own). |
| `assets/img/avatar-v1.jpg`, `avatar-v2.jpg` | V1 and V2 avatars (square; 1024×1024 is plenty). |
| `assets/img/cover-v1.jpg`, `cover-v2.jpg` | Covers that spin in the player (square). |
| `assets/audio/music.mp3`, `music2.mp3` | V1 and V2 songs (played on loop). |
| `css/home.css`, `css/profile.css` | Theme colors. The main palette is in `:root` and the V2 one in `:root.v2`. |
| `.nojekyll` | Stops GitHub Pages from processing the site with Jekyll. Don't delete it. |

## 1. Make it yours

Search and replace these placeholders (they live in `data/` and in the HTML files):

| Placeholder | Where it appears | What to put |
| --- | --- | --- |
| `YOUR_ALIAS` | `profile.json` (caption, scribble, card, quote), HTML | Your display name. |
| `YOUR_NICK` | `profile.json` → `shop.subtitle`, `shop.url` | Your xat username (without `@`). |
| `YOUR_XAT_ID` | `profile.json` → `id` | Your xat account ID number. |
| `YOUR_CITY` | `profile.json` → card `location` | Your city or whatever you want. |
| `YOUR_MUSIC` | `profile.json` → card `listens to` | Your music taste. |
| `YOUR_HOBBY` | `profile.json` → card `obsession` | Your vice/hobby. |
| `YOUR_FRIEND_1`, `YOUR_FRIEND_2`, `YOUR_FRIEND_3` | `friends.json` | Your friends' xat usernames. |
| `NEXUS` | `home.json` (`pageTitle`, `title`) and `index.html` (`<title>`) | Your space name, if you want to change it. |

Tips for `profile.json`:

- `versions.v1` and `versions.v2` are the two faces of the profile. Each one has its `avatar`, `cover`,
  `music`, `song`, `quote`, `scribble`, `stickers`, `card` and `trail`.
- `quote.highlight` must be a **single word** from `quote.text` (it is painted in the accent color).
- `stickers[].icon` accepts text (`✕`, `†`, `☠`, `♛`, `☁`, etc.) or the special value `crazy`.
- `wall.show`: `true` shows the notes wall under the profile; `false` hides it (it is currently `false` so it only shows inside the Friends window; set it to `true` if you want the bottom wall back).
- `letters`: speed, copy and the `empty` fallback shown when a friend has no dedication yet.
- `boot.lines`: boot screen lines when switching to V2 (skipped if `prefers-reduced-motion` is active).

For friends (`data/friends.json`), each entry looks like this:

```json
{
  "name": "Friend 1",
  "nick": "YOUR_FRIEND_1",
  "id": "YOUR_FRIEND_ID",
  "featured": true,
  "alias": "My brother",
  "avatar": "",
  "dedication": "Dedication text...",
  "web": "https://xat.me/YOUR_FRIEND_1"
}
```

- `featured: true` shows it in the **Friends** panel. Add `"hidden": true` to hide it without deleting it.
- `id` is the friend's xat ID; when present it appears next to the alias (for example `id 10000051`) in the Friends list and the dedication window.
- If `dedication` is empty, the dedication window types the fallback from `profile.json` → `letters.empty` (`> ACCESS DENIED_ / ERR 403 // no dedication found`).
- If `avatar` is empty a circle with the initial is shown; if you provide a path (for example
  `assets/friends/alex.png`), that image is used.
- `web` feeds the 'visit their space' button in the modal; leave it empty and it shows 'no home yet'.

To change the assets:

- **Avatar/cover:** replace `assets/img/avatar-v1.jpg`, `avatar-v2.jpg`, `cover-v1.jpg` or
  `cover-v2.jpg` keeping the name (or change the path in `profile.json`). Square (1:1) is best.
- **Music:** replace `assets/audio/music.mp3` and/or `music2.mp3` with your songs (the player names
  live in `profile.json` → `versions.v1.song` and `versions.v2.song`). The player loops them, so
  ideally they should be loops or songs you don't mind repeating.
- **Colors:** in `css/profile.css` edit the `:root` (V1) and `:root.v2` (V2) variables; the cover
  palette is in `css/home.css`. Values like `--ac`, `--ro`, `--li`, `--ln` are comma-separated RGB
  components (used inside `rgba(var(--ac), .5)`).

## 2. Publish on GitHub Pages

1. Create a public repository on GitHub (for example `mi-xatspace`).
2. Upload **the contents** of the `mi-xatspace/` folder to the repository root
   (`index.html` must sit at the root, next to `profile.html`, `css/`, `js/`, `data/` and `assets/`).
   You can drag the files on the GitHub website or use git:
   ```bash
   cd mi-xatspace
   git init -b main
   git add .
   git commit -m "My xatframe"
   git remote add origin https://github.com/YOUR_USER/mi-xatspace.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/(root)`, **Save**.
4. In about a minute you'll have the URL `https://YOUR_USER.github.io/mi-xatspace/`.
   Check it in the browser before touching xat.

## 3. Use it as a xatframe on your xatspace

1. You need the **ME** power (xatframe is an option of the ME power).
2. Go to `xat.me`, log in with your account and open **edit xatspace**.
3. In the **xatframe** field paste your GitHub Pages URL:

   ```
   https://YOUR_USER.github.io/mi-xatspace/~1
   ```

   The `~1` suffix is just how the reference xatspace had it configured
   (`https://clbbtgl.github.io/Spaceprototype2026~1`). If it doesn't load, try without the suffix
   (`https://YOUR_USER.github.io/mi-xatspace/`) and check the rules at `https://xat.wiki/Xatframe`.
4. Recommended settings in the xatspace editor so there is no flash while loading:
   - **outer background:** color `#03060d` (or a dark image).
   - **inner background:** transparent / **transparent inner** on, or color `#03060d`.
   - **text color:** `#5cc8ff` (cyan) if you want it to match the theme.
   - Save and wait a few minutes (xat says changes may take up to ~30 min to go live).

## 4. Security and credits

- **No external libraries:** no CDNs, jQuery, Bootstrap, remote fonts, analytics or third-party
  requests. The only `fetch` reads the local `data/*.json` files. There is no `eval`, cookies,
  browser storage or embedded remote content either.
- **Base design:** [clbbtgl/Spaceprototype2026](https://github.com/clbbtgl/Spaceprototype2026)
  (public xatframe used by the reference space). The structure and animation logic were kept;
  all personal data, photos, dedications and songs from the original version were removed and
  replaced with placeholders, original images and demo music. If you publish it, it is nice to
  credit the original creator for the base design.
- **Fonts:** Rock Salt, Caveat, Cormorant Garamond and Pinyon Script, embedded as `.woff2`
  (Google Fonts, SIL Open Font License). The V1.2 terminal interior also uses
  **Press Start 2P**, **VT323** and **Share Tech Mono** (also OFL; their licenses are in
  `assets/fonts/OFL-*.txt`).
- **Images and demo music:** avatar/cover generated for this project and the tracks
  "Neon Circuit" and "Ember Drive", synthesized as instrumental loops so you can replace them with
  your own songs.

## 5. Notes

- The **ACTIVATE V2.0** button triggers the glitch effect and the boot screen before switching to
  the crimson version; if the system asks for reduced motion, the switch is instant.
- Music starts when you press **Enter** on the cover; if you open `profile.html` directly, the player
  tries to start the V1 song on its own (and if the browser blocks it for lack of interaction, press ▶
  on the player). The pause button is on the player.
- `CNAME` is not included: if you ever use a custom domain, add it at the root folder.

## 6. Versions

This project is versioned with git to keep every stage:

- `main` + tag `v1.0-azul` → **V1.0**, original two-column (vertical) layout.
- Tag `v1.1-collage` → **V1.1**, collage layout: content on the left, large polaroid on the right, player top-left, shop top-right, tilted marquee at the bottom and V2 button bottom-right.
- Branch `diseno-collage` + tag `v1.2-terminal` → **V1.2**, same collage but with the window interior in hybrid terminal style: large pixel/CRT fonts (`Press Start 2P`, `VT323`), labels in `Share Tech Mono` and ANSI palette per theme (cyan/blue in V1, red/amber in V2). The polaroid, cover and background keep their handmade style.
- Tag `v1.3-codec` → **V1.3**, the large polaroid is replaced by a compact **intercom codec** module (ANSI frame, `CALL ●` and `FRQ 140.85`, animated scanlines, signal bars and back ID card as a data screen), the marquee becomes an **integrated bottom status bar** (`> STATUS` + words with lightning bolts) and the left labels (`// ABOUT ME`, stickers and Friends button) wear the same terminal style with ANSI frames; stickers keep a prompt-label style related to Friends (thin border, accent bar on the left, mono accent text and amber icons), without cloning the button. The CRT-style quote and ID ticket are kept.
- Tag `v1.4-portada` → **V1.4**, the cover (`index.html`) is terminal too: window with ANSI frame and centered pixel title, `ENTER NEXUS` in CRT (`VT323`), `> Welcome_` subtitle in mono with blinking cursor, floating `// nexus` ticket-style tag and `> ⚡ ENTER` prompt button; it keeps the `welcome` window title, the `online` status, the background fire and Enter to enter.
- Tag `v1.5-coherente` → **V1.5**, full coherence with the terminal language: the player (`#now-playing`), the shop, the V2 button (and its mini `V2` version on scroll), the **The Wall** section (log panel with dark ticket notes), the dedications modal (dialog with typed text and cursor), the visit/back buttons and the boot screen all become ANSI panels and prompts (mono `Share Tech Mono`, titles in `Press Start 2P`, thin frames, hard shadows and theme accents). Personal data is filled in (Johan, ChocolateHell, ID 1293320308, card Unknown/Rock/Unknown).
- Tag `v1.6-vim` → **V1.6**, the **Friends** panel and the **dedication** window open as fully tuned Neovim/Vim windows: buffer tabline with path (`~/xat.me/ChocolateHell`, `~/dedications/user`), friends tree with line numbers, caret, square avatar, cursorline and `~` empty lines; the dedication is a buffer with a line gutter, text typed with a block cursor, note as a comment (`# ...`), statusline (`NORMAL | main | … | utf-8 · unix | ln X, col Y`), `:` command line to visit their space and a buffer-style close. The Friends panel is an overlay terminal that fills the whole profile window on desktop (and the whole screen on mobile), with the buffer `~` lines filling the available height, and opening `profile.html` directly starts V1 music on its own (if the browser blocks autoplay, press ▶).
- Tag `v1.6.1` → **V1.6.1**, Friends goes back to filling the whole profile window on desktop (and the whole screen on mobile), hiding the player, shop, V2 button and wall behind it; the main window animation no longer traps the fixed panel on mobile.
- Tag `v1.6.2` → **V1.6.2**, the bottom wall is hidden (`wall.show: false`) and the Friends `▌` cursor moves to the end of the command line.
- Tag `v1.7-tabline` → **V1.7**, the main window title bar (`profile`) becomes a terminal tabline just like Friends and the dedication: `1 profile ●` tab in the accent color, `~/xat.me/ChocolateHell` path on the right and `ONLINE` status, no checkerboard or little circles. The bottom wall stays hidden (`wall.show: false`) and the Friends `~` lines are calculated from the available height; in that case the Friends command line shows `: select a friend` (if you re-enable the wall, it shows `: view the full wall ↓` again).
- Tag `v1.7.1` → **V1.7.1**, the Friends command line shows `: select a friend` while the wall is hidden, driven by `friendsPanel.cmd`, and hides that hint automatically if the wall comes back.
- Tag `v1.8-crt` → **V1.8**, subtle CRT screen mode across the whole site: global scanlines + vignette + phosphor glow overlay (on cover and profile, also above the modal and boot), dimmed aurora, sparkles turned into phosphor dust (`·`, `0`, `1`, `+`) and player cover with scanlines. The cover window also uses the tabline (`1 welcome ●`, `~/nexus` and `ONLINE`), no checkerboard or corner glyphs.
- Tag `v1.9-en` → **V1.9**, everything in English: UI copy, `data/*.json` values, Friends keys (`name`, `featured`, `hidden`, `dedication`), accessibility labels, console messages and CSS comments; the profile file is renamed from `perfil.html` to `profile.html`, the wall id to `#wall`, the dedication window classes to `.letter-*` and the path to `~/dedications/`. No visual changes.
- Tag `v1.10-friends` → **V1.10**, the friends list is filled with **iMiaa** (xat ID 10000051, alias `Co-op partner`) and **neliaguadalupe** (xat ID 382017253, alias `Co-op partner`), each with their `xat.me` link; friends now support an `id` field shown beside the alias, and a friend with no dedication displays the retro game/terminal `letters.empty` fallback (`> ACCESS DENIED_` / `ERR 403 // no dedication found` / `This friend hasn't left a message yet ⚡`).
- Tag `v1.10.1-alias` → **V1.10.1**, neliaguadalupe's alias is set to `Co-op partner`, the same as iMiaa (the `aunt & best friend` note is removed).

To go back to any stage: `git checkout v1.0-azul`, `git checkout v1.1-collage`, `git checkout v1.2-terminal`, `git checkout v1.3-codec`, `git checkout v1.4-portada`, `git checkout v1.5-coherente`, `git checkout v1.6-vim`, `git checkout v1.6.1`, `git checkout v1.6.2`, `git checkout v1.7-tabline`, `git checkout v1.7.1`, `git checkout v1.8-crt`, `git checkout v1.9-en`, `git checkout v1.10-friends` or `git checkout v1.10.1-alias`.

If you publish on GitHub Pages, upload the branch you want to show (or merge `diseno-collage` into `main` once you are happy).
