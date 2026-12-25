# NEXUS · xatframe personal (adaptación masculina del space xChocolata)

Sitio estático listo para **GitHub Pages** y para usarlo como **xatframe** en tu xatspace.
Está basado en la estructura y el diseño del xatframe público [Spaceprototype2026](https://github.com/clbbtgl/Spaceprototype2026)
(el que usa `xat.me/xChocolata`), adaptado a un estilo masculino:

- **V1.0 — Electric Blue:** tema principal oscuro con azul eléctrico y cian.
- **V2.0 — Ember Crimson:** modo alternativo carmesí/naranja con lluvia animada, pantalla de boot y otra canción.
- Todos los datos personales, fotos, dedicatorias y canciones originales fueron reemplazados por
  marcadores editables y recursos propios (avatares/portadas generados para esta versión y dos pistas
  instrumentales sintetizadas como demo).
- **Sin librerías ni peticiones externas:** HTML, CSS y JavaScript a mano (módulos ES nativos), fuentes
  incrustadas en local y datos en JSON local. No usa cookies, localStorage ni analítica.

## Vista previa local

Las páginas cargan los JSON con `fetch`, así que necesitan un servidor local (no vale abrir el archivo
directamente con `file://`):

```bash
cd mi-xatspace
python3 -m http.server 8080
# abre http://localhost:8080
```

Pulsa **Enter** en la pantalla de bienvenida para entrar al perfil (ese gesto también inicia la música,
por la política de autoplay de los navegadores). Pulsa el botón **ACTIVAR V2.0** para ver el modo carmesí.

## Archivos que te interesan

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Pantalla de entrada (splash) y visor del perfil. Cambia `NEXUS` si quieres otra marca. |
| `perfil.html` | Página del perfil que se carga dentro del splash. |
| `data/home.json` | Textos de la portada: `pageTitle`, `title` (`ENTER NEXUS`), `subtitle`, `tag`, `button`, `hint`. |
| `data/profile.json` | Todo el perfil: ID, tarjeta, cita, stickers, versión V1 y V2, boot, reproductor, amigos y muro. |
| `data/friends.json` | Amigos y dedicatorias (3 ejemplos editables). |
| `assets/img/avatar-v1.jpg`, `avatar-v2.jpg` | Avatares de V1 y V2 (cuadrados; 1024×1024 va sobrado). |
| `assets/img/cover-v1.jpg`, `cover-v2.jpg` | Portadas que giran en el reproductor (cuadradas). |
| `assets/audio/music.mp3`, `music2.mp3` | Canciones de V1 y V2 (se reproducen en bucle). |
| `css/home.css`, `css/profile.css` | Colores del tema. La paleta principal está en `:root` y la de V2 en `:root.v2`. |
| `.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll. No lo borres. |

## 1. Personaliza tus marcadores

Busca y reemplaza estos textos (están en `data/` y en los HTML):

| Marcador | Dónde aparece | Qué poner |
| --- | --- | --- |
| `TU_ALIAS` | `profile.json` (caption, scribble, card, quote), HTML | Tu apodo visible. |
| `TU_NICK` | `profile.json` → `shop.subtitle`, `shop.url` | Tu usuario de xat (sin `@`). |
| `TU_ID_XAT` | `profile.json` → `id` | El número de ID de tu cuenta de xat. |
| `TU_CIUDAD` | `profile.json` → card `location` | Tu ciudad o lo que quieras. |
| `TU_MÚSICA` | `profile.json` → card `listens to` | Tus gustos musicales. |
| `TU_HOBBY` | `profile.json` → card `obsession` | Tu vicio/hobby. |
| `TU_AMIGO_1`, `TU_AMIGO_2`, `TU_AMIGO_3` | `friends.json` | Usuarios de xat de tus amigos. |
| `NEXUS` | `home.json` (`pageTitle`, `title`) e `index.html` (`<title>`) | El nombre de tu space, si quieres cambiarlo. |

Consejos para `profile.json`:

- `versions.v1` y `versions.v2` son las dos caras del perfil. Cada una tiene su `avatar`, `cover`,
  `music`, `song`, `quote`, `scribble`, `stickers`, `card` y `trail`.
- `quote.highlight` debe ser **una sola palabra** del texto de `quote.text` (se pinta en color de acento).
- `stickers[].icon` admite texto (`✕`, `†`, `☠`, `♛`, `☁`, etc.) o el valor especial `crazy`.
- `wall.show`: `true` muestra el muro de notas debajo del perfil; `false` lo oculta (ahora está en `false` para que solo se vea dentro de la ventana de Friends; ponlo en `true` si quieres recuperar el muro de abajo).
- `letters`: velocidad y textos del modal de dedicatorias.
- `boot.lines`: líneas de la pantalla de arranque al pasar a V2 (si usas `prefers-reduced-motion` se salta).

Para amigos (`data/friends.json`), cada entrada tiene esta forma:

```json
{
  "nombre": "Amigo 1",
  "nick": "TU_AMIGO_1",
  "destacado": true,
  "alias": "Mi hermano",
  "avatar": "",
  "dedicatoria": "Texto de la dedicatoria...",
  "web": "https://xat.me/TU_AMIGO_1"
}
```

- `destacado: true` lo muestra en el panel **Friends**. Añade `"oculto": true` para esconderlo sin borrarlo.
- Si `avatar` está vacío se muestra un círculo con la inicial; si pones una ruta (por ejemplo
  `assets/friends/alex.png`), se usa esa imagen.
- `web` alimenta el botón «visitar su space» del modal; si lo dejas vacío aparece «aún sin casita».

Para cambiar los recursos:

- **Avatar/portada:** reemplaza `assets/img/avatar-v1.jpg`, `avatar-v2.jpg`, `cover-v1.jpg` o
  `cover-v2.jpg` manteniendo el nombre (o cambia la ruta en `profile.json`). Mejor cuadradas (1:1).
- **Música:** sustituye `assets/audio/music.mp3` y/o `music2.mp3` por tus canciones (los nombres del
  reproductor están en `profile.json` → `versions.v1.song` y `versions.v2.song`). El reproductor las
  reproduce en bucle, así que idealmente que sean loops o canciones que no te importe repetir.
- **Colores:** en `css/profile.css` cambia las variables de `:root` (V1) y `:root.v2` (V2); en
  `css/home.css` está la paleta de la portada. Los valores tipo `--ac`, `--ro`, `--li`, `--ln` son
  componentes RGB separados por comas (se usan dentro de `rgba(var(--ac), .5)`).

## 2. Publicar en GitHub Pages

1. Crea un repositorio público en GitHub (por ejemplo `mi-xatspace`).
2. Sube **el contenido** de la carpeta `mi-xatspace/` a la raíz del repositorio
   (`index.html` debe quedar en la raíz, junto a `perfil.html`, `css/`, `js/`, `data/` y `assets/`).
   Puedes arrastrar los archivos desde la web de GitHub o usar git:
   ```bash
   cd mi-xatspace
   git init -b main
   git add .
   git commit -m "Mi xatframe"
   git remote add origin https://github.com/TU_USUARIO/mi-xatspace.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   rama `main`, carpeta `/(root)`, **Save**.
4. En ~1 minuto tendrás la URL `https://TU_USUARIO.github.io/mi-xatspace/`.
   Compruébala en el navegador antes de tocar xat.

## 3. Usarlo como xatframe en tu xatspace

1. Necesitas el power **ME** (xatframe es una opción de ME power).
2. Entra en `xat.me`, inicia sesión con tu cuenta y abre **editar xatspace**.
3. En el campo **xatframe** pega la URL de tu GitHub Pages:

   ```
   https://TU_USUARIO.github.io/mi-xatspace/~1
   ```

   El sufijo `~1` es tal como lo tenía configurado el xatspace de referencia
   (`https://clbbtgl.github.io/Spaceprototype2026~1`). Si no cargara, prueba sin el sufijo
   (`https://TU_USUARIO.github.io/mi-xatspace/`) y revisa las reglas en `https://xat.wiki/Xatframe`.
4. Ajustes recomendados del editor de xatspace para que no haya destellos mientras carga:
   - **outer background:** color `#03060d` (o una imagen oscura).
   - **inner background:** transparente / **transparent inner** activado, o color `#03060d`.
   - **text color:** `#5cc8ff` (cian) si quieres que combine con el tema.
   - Guarda y espera unos minutos (xat indica que los cambios pueden tardar hasta ~30 min en publicarse).

## 4. Seguridad y créditos

- **Sin librerías externas:** no hay CDNs, jQuery, Bootstrap, fuentes remotas, analítica ni peticiones a
  terceros. El único `fetch` lee los archivos locales `data/*.json`. Tampoco hay `eval`, cookies,
  almacenamiento del navegador ni contenido remoto incrustado.
- **Diseño base:** [clbbtgl/Spaceprototype2026](https://github.com/clbbtgl/Spaceprototype2026)
  (xatframe público usado por el space de referencia). Se conservaron la estructura y la lógica de
  animaciones; se eliminaron todos los datos personales, fotos, dedicatorias y canciones de la versión
  original, y se reemplazaron por marcadores, imágenes propias y música de demo. Si lo publicas, está
  bien dar crédito a la creadora original por la base del diseño.
- **Fuentes:** Rock Salt, Caveat, Cormorant Garamond y Pinyon Script, incrustadas como `.woff2`
  (Google Fonts, licencia SIL Open Font License). El interior terminal de la V1.2 usa además
  **Press Start 2P**, **VT323** y **Share Tech Mono** (también OFL; sus licencias están en
  `assets/fonts/OFL-*.txt`).
- **Imágenes y música de demo:** avatar/portada generados para este proyecto y las pistas
  «Neon Circuit» y «Ember Drive», sintetizadas como loops instrumentales para que las reemplaces por
  tus propias canciones.

## 5. Notas

- El botón **ACTIVAR V2.0** lanza el efecto glitch y la pantalla de arranque antes de cambiar a la
  versión carmesí; si el sistema pide movimiento reducido, el cambio es directo.
- La música empieza al pulsar **Enter** en la portada; si abres `perfil.html` directamente, el reproductor intenta arrancar la canción de V1 por su cuenta (y si el navegador lo bloquea por falta de interacción, pulsa ▶ en el reproductor). El botón de pausa está en el reproductor.
- `CNAME` no está incluido: si algún día usas dominio propio, añádelo en la carpeta raíz.

## 6. Versiones

Este proyecto está versionado con git para conservar todas las etapas:

- `main` + etiqueta `v1.0-azul` → **V1.0**, distribución original en dos columnas (vertical).
- Etiqueta `v1.1-collage` → **V1.1**, distribución tipo collage: contenido a la izquierda, polaroid grande a la derecha, reproductor arriba-izquierda, tienda arriba-derecha, marquee inclinado abajo y botón V2 abajo-derecha.
- Rama `diseno-collage` + etiqueta `v1.2-terminal` → **V1.2**, mismo collage pero con el interior de la ventana en estilo terminal híbrido: textos grandes en fuente píxel/CRT (`Press Start 2P`, `VT323`), etiquetas en `Share Tech Mono` y paleta ANSI por tema (cian/azul en V1, rojo/ámbar en V2). La polaroid, la portada y el fondo conservan su estilo artesanal.
- Etiqueta `v1.4-portada` → **V1.4**, la portada (`index.html`) también es terminal: ventana con marco ANSI y título pixel centrado, `ENTER NEXUS` en CRT (`VT323`), subtítulo `> Welcome_` en mono con cursor parpadeante, etiqueta flotante `// nexus` tipo ticket y botón prompt `> ⚡ ENTER`; conserva el título de ventana `welcome`, el estado `online`, el fuego de fondo y la entrada con Enter.
- Etiqueta `v1.3-codec` → **V1.3**, la polaroid grande se sustituye por un módulo compacto tipo **codec de intercomunicador** (marco ANSI, `CALL ●` y `FRQ 140.85`, scanlines animadas, barras de señal y ficha trasera como pantalla de datos), el marquee pasa a ser **barra de estado inferior** integrada en la ventana (`> STATUS` + palabras con rayos) y las etiquetas de la izquierda (`// ABOUT ME`, stickers y botón Friends) visten el mismo estilo de terminal con marcos ANSI; los stickers siguen un estilo de etiqueta-prompt emparentado con Friends (borde fino, barra de acento a la izquierda, texto mono en acento e iconos en ámbar), sin copiar el botón. La cita tipo CRT y el ticket de ID se conservan.
- Etiqueta `v1.5-coherente` → **V1.5**, coherencia total con el lenguaje de terminal: el reproductor (`#now-playing`), la tienda, el botón V2 (y su versión mini `V2` al hacer scroll), la sección **El Muro** (panel de log con notas-ticket oscuras), el modal de dedicatorias (diálogo con texto tecleado y cursor), los botones de visitar/volver y la pantalla de boot pasan a paneles y prompts ANSI (mono `Share Tech Mono`, títulos en `Press Start 2P`, marcos finos, sombras duras y acentos por tema). Los datos personales quedan rellenos (Johan, ChocolateHell, ID 1293320308, ficha Unknown/Rock/Unknown).
- Etiqueta `v1.8-crt` → **V1.8**, modo pantalla CRT sutil en todo el sitio: overlay global de scanlines + viñeta + brillo de fósforo (en portada y perfil, también sobre el modal y el boot), aurora atenuada, chispas convertidas en polvo de fósforo (`·`, `0`, `1`, `+`) y cover del reproductor con scanlines. La ventana de la portada también usa la tabline (`1 welcome ●`, `~/nexus` y `ONLINE`), fuera el tablero de ajedrez y los glifos de esquina.
- Etiqueta `v1.7-tabline` → **V1.7**, la barra de título de la ventana principal (`profile`) se convierte en una tabline de terminal igual que las de Friends y la dedicatoria: pestaña `1 profile ●` en el color de acento, ruta `~/xat.me/ChocolateHell` a la derecha y estado `ONLINE`, sin tablero de ajedrez ni circulitos. El muro inferior queda oculto (`wall.show: false`) y las líneas `~` de Friends se calculan según el alto disponible; en ese caso la línea de comandos de Friends muestra `: selecciona un amigo` (si reactivas el muro, vuelve a mostrar `: ver el muro completo ↓`).
- Etiqueta `v1.6-vim` → **V1.6**, el panel **Friends** y la ventana de **dedicatorias** se abren como ventanas de Neovim/Vim super tuneado: tabline de buffers con ruta (`~/xat.me/ChocolateHell`, `~/dedicatorias/usuario`), árbol de amigos con número de línea, caret, avatar cuadrado, cursorline y `~` de líneas vacías; la dedicatoria es un buffer con gutter de líneas, texto tecleado con cursor bloque, aviso como comentario (`# ...`), statusline (`NORMAL | main | … | utf-8 · unix | ln X, col Y`), línea de comandos `:` para visitar el space y cierre tipo buffer. El panel de Friends es una terminal superpuesta que ocupa toda la ventana del perfil en escritorio (y toda la pantalla en móvil), con las líneas `~` del buffer rellenando el alto disponible, y al abrir `perfil.html` directamente la música de V1 arranca sola (si el navegador bloquea el autoplay, pulsa ▶).

Para volver a cualquier etapa: `git checkout v1.0-azul`, `git checkout v1.1-collage`, `git checkout v1.2-terminal`, `git checkout v1.3-codec`, `git checkout v1.4-portada`, `git checkout v1.5-coherente`, `git checkout v1.6-vim`, `git checkout v1.6.1`, `git checkout v1.6.2`, `git checkout v1.7-tabline`, `git checkout v1.7.1` o `git checkout v1.8-crt`.

Si publicas en GitHub Pages, sube la rama que quieras mostrar (o haz merge de `diseno-collage` en `main` cuando estés conforme).
