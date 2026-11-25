# HOTAPE — Plan de proyecto web

> Raw / Hypnotic Techno — Barcelona
> Concepto: **«La cinta no para»** · Tempo del sistema: **132 BPM**

Landing one-page que funciona como portafolio artístico, agenda de eventos y herramienta de contratación.
Público prioritario: promotores y bookers. Regla de oro: en menos de 10 segundos deben saber **quién es, cómo suena y cómo contactar**.

---

## 00. Preguntas abiertas y supuestos

El plan se construye sobre estos supuestos. Si alguno cambia, se ajusta la parte afectada.

| # | Pregunta | Supuesto del plan |
|---|---|---|
| 1 | **Idioma.** ¿Solo castellano o bilingüe? | Bilingüe, inglés por defecto (bookers internacionales) y castellano como alternativa. |
| 2 | **Booking.** ¿Agencia o gestión directa? | Gestión directa con email propio, con hueco para añadir agencia y territorios. |
| 3 | **Agenda.** ¿Quién actualiza las fechas y desde dónde? | El artista, a menudo desde el móvil. |
| 4 | **Audio propio.** ¿Se puede alojar un fragmento de 60–90 s de un mix? | Sí. Necesario para que el hero reaccione al audio real (ver punto 05). |
| 5 | **Tipografías.** ¿Presupuesto para licencias de pago? | Se lanza con gratuitas; la versión de pago queda prevista. |

---

## 01. Concepto creativo

### Concepto elegido: «La cinta no para»

El nombre ya lo contiene: *Hotape* = cinta caliente. La web se comporta como una cinta magnética en marcha:

- El scroll es el transporte de la cinta.
- Un contador de timecode (`00:00:00`) avanza con el scroll.
- Las secciones son pistas (A1, A2, B1…).
- Todo el movimiento está cuantizado a 132 BPM.

El scroll pasa a ser a la vez indicador de progreso, navegación e identidad, sin añadir ningún adorno.

### Alternativas descartadas

- **A — «05:00».** La web es la pista a oscuras: el contenido se revela con el cursor como una linterna o con destellos secos al hacer scroll. Muy atmosférica, pero penaliza la legibilidad y la velocidad de lectura de un booker. Su luz se aprovecha en el hero.
- **B — «Patrón».** Toda la página se rige por una retícula de 16 pasos, como un secuenciador; los elementos aparecen y desaparecen en pasos de 1/16. Muy hipnótica, pero menos ligada al nombre. Su lógica de cuantización se incorpora al concepto elegido.

### Por qué gana

Nace del nombre, así que no se puede copiar a otro DJ. El timecode cumple una función real (dónde estás en la página) y da un sistema de nomenclatura que ordena el contenido sin parecer una plantilla.

---

## 02. Arquitectura de la página

La primera pantalla muestra, sin scroll: nombre, descriptor sonoro, botón de play y botón de booking. La cabecera fija mantiene **BOOKING** y **PRESS KIT** accesibles siempre.

| Pista | Sección | Objetivo | Contenido exacto |
|---|---|---|---|
| — | Cabecera fija | Contacto siempre a un clic | Logo, timecode, enlaces Escuchar / Fechas / Bio, botón Booking (acento), enlace Press kit, selector EN/ES |
| A1 | Hero | Quién es y cómo suena en 3 s | Nombre gigante, «Raw / Hypnotic Techno — Barcelona», play del último mix (título + duración), próxima fecha, CTA Booking |
| A2 | Escuchar | Demostrar el sonido | 3 mixes destacados (podcast, set de club, mix de estudio) con player propio y enlaces a SoundCloud/Mixcloud |
| A3 | Fechas | Actividad y demanda | Próximas fechas en tabla y archivo plegable por años con contador total («+140 fechas desde 2019») |
| B1 | Perfil | Credibilidad | Bio corta, retrato, rejilla tipográfica «Ha tocado en» (clubs y festivales), sellos |
| B2 | Releases | Trayectoria como productor | Portadas con sello, número de catálogo, año y enlaces a Bandcamp/Beatport |
| B3 | Vídeo | Prueba en pista | 1 set destacado en vídeo y 2–3 secundarios |
| B4 | Prensa | Validación externa | 3–4 citas cortas con medio y año; logos de medios en monocromo |
| C1 | Booking | Convertir | Formulario, email directo, agencia si la hay, descargas del press kit |
| — | Pie | Cierre | Redes (Instagram, SoundCloud, RA, Bandcamp, Spotify, Beatport), aviso legal, créditos |

El orden es intencionado: primero el sonido y las fechas (lo que el booker juzga), después el relato.

---

## 03. Wireframe descriptivo

### Cabecera (sticky, 56 px)
- **Desktop:** logo a la izquierda; timecode en mono en el centro (`A2 · 00:01:34`); a la derecha, navegación y botón Booking en rojo.
- **Móvil:** logo y timecode arriba. Abajo, barra fija de 2 botones (`▶ PLAY` | `BOOKING`) al alcance del pulgar. Es la decisión de UX más importante en móvil.

### A1 Hero (100svh)
- **Desktop:** foto de prensa en monocromo a sangre, procesada por shader. «HOTAPE» ocupa el ancho completo abajo, comprimido (~22vw). Arriba izquierda: descriptor en mono. Abajo izquierda: `▶ ÚLTIMO MIX — [Título] — 62:14`. Abajo derecha: `PRÓXIMA FECHA 14.12 — BARCELONA — [CLUB]`.
- **Móvil:** foto vertical. Nombre al 100 % del ancho, descriptor encima y próxima fecha debajo. Play y Booking en la barra fija inferior.

### A2 Escuchar
- **Desktop:** 3 filas tipo tracklist (número, título, contexto, duración, play) con forma de onda estática en SVG. Al dar play se activa un **mini‑player persistente** en la base de la pantalla que sigue sonando con el scroll.
- **Móvil:** mismas filas apiladas, con la forma de onda bajo el título.

### A3 Fechas
- **Desktop:** tabla de 5 columnas: `FECHA · CIUDAD · CLUB · EVENTO / LINE-UP · ESTADO`. Estado: «ENTRADAS →» con punto rojo, «SOLD OUT» en gris o «GRATIS». Debajo, bloque «Archivo» plegado por años.
- **Móvil:** cada fecha es una tarjeta de 2 líneas (fecha grande + ciudad; club + estado). El line-up se despliega al tocar.

### B1 Perfil
- **Desktop:** retrato a 5 columnas a la izquierda, bio a 6 columnas a la derecha. Debajo, rejilla tipográfica densa de clubs (solo nombres en mono, sin logos); en hover aparecen ciudad y año.
- **Móvil:** retrato, bio y lista de clubs en 2 columnas.

### B2 Releases
- **Desktop:** rejilla de 4 columnas, portadas en escala de grises. En hover recuperan el color y aparecen sello, catálogo y enlaces.
- **Móvil:** carrusel horizontal con scroll-snap; la portada activa en color.

### B3 Vídeo
- **Desktop:** sección fijada (pin). Una tarjeta de vídeo crece con el scroll hasta pantalla completa. Loop mudo; al hacer clic se abre el set completo con sonido.
- **Móvil:** vídeo 16:9 sin pin; miniaturas debajo.

### B4 Prensa
- **Desktop:** citas a 7 columnas en display medio, medio y año en mono. Fila de logos en gris.
- **Móvil:** citas apiladas.

### C1 Booking
- **Desktop:** titular grande a la izquierda con el email directo debajo; formulario a la derecha. Debajo, tres botones de descarga (EPK PDF, fotos HQ ZIP, rider técnico) con su peso indicado.
- **Móvil:** titular, email (`mailto:` pulsable), formulario y descargas.

---

## 04. Sistema visual

### Paleta

Acento: **rojo REC** (la luz de grabación de una pletina). Solo para estados activos, botón de booking y «en venta». Nunca como fondo grande.

| Rol | Nombre | HEX | Contraste sobre `#0A0A0A` |
|---|---|---|---|
| Fondo | Negro cinta | `#0A0A0A` | — |
| Superficie | Carbón | `#141414` | — |
| Bordes / tarjetas | Grafito | `#1F1F1F` | — |
| Líneas divisorias | Gris línea | `#2E2E2E` | decorativo |
| Texto secundario | Gris óxido | `#8C8C88` | ≈5.8:1 (AA) |
| Texto principal | Blanco roto | `#E8E6E1` | ≈16:1 (AAA) |
| Acento | Rojo REC | `#FF3B2F` | ≈5.6:1 (AA) |

```css
:root {
  --c-bg: #0A0A0A;
  --c-surface: #141414;
  --c-border: #1F1F1F;
  --c-line: #2E2E2E;
  --c-text-2: #8C8C88;
  --c-text: #E8E6E1;
  --c-accent: #FF3B2F;
}
```

### Tipografías (solo dos familias)

| Uso | De pago (ideal) | Alternativa gratuita |
|---|---|---|
| Display y titulares | GT America Compressed Black (Grilli Type) | **Archivo** variable (Google Fonts), `wdth` 62, peso 800–900 |
| Texto corrido | GT America Standard Regular | **Archivo** `wdth` 100, peso 400 |
| Datos, timecode, etiquetas | ABC Diatype Mono (Dinamo) | **IBM Plex Mono** 400/500 |

Archivo variable cubre titulares comprimidos y texto corrido con un solo archivo. La mono se reserva para todo lo que es «dato»: fechas, duraciones, catálogos y timecode.

### Escala tipográfica (fluida)

| Elemento | Tamaño | Notas |
|---|---|---|
| Display hero | `clamp(5rem, 22vw, 22rem)` | interlineado 0.85, `letter-spacing: -0.02em`, mayúsculas |
| H2 de sección | `clamp(3rem, 9vw, 8rem)` | interlineado 0.9 |
| H3 | `clamp(1.5rem, 3vw, 2.25rem)` | — |
| Texto corrido | 1.0625rem desktop / 1rem móvil | interlineado 1.55, medida máx. 62 caracteres |
| Mono / etiquetas | 0.75–0.8125rem | mayúsculas, `letter-spacing: 0.08em` |

### Retícula y espaciado

- 12 columnas en desktop, 4 en móvil. Márgenes `clamp(16px, 4vw, 48px)`.
- Unidad base 8 px. Escala: 8 / 16 / 24 / 32 / 48 / 80 / 128 / 200.
- Entre secciones: 200 px desktop, 128 px móvil.
- Cada sección arranca con una línea de 1 px en `#2E2E2E` y su etiqueta de pista (`A3 — FECHAS`).

### Estilo de imagen

- Monocromo de alto contraste con negros aplastados.
- Grano fino animado y global, opacidad 6–8 %.
- Nada de destellos de lente, humo de colores ni multitudes con brazos en alto. Encuadres cerrados, manos sobre el mixer, sombras duras.
- Las portadas de los releases son la única imagen en color, y solo al interactuar.

---

## 05. Plan de animaciones

**Principio rector:** todo cuantizado a **132 BPM**.

| Valor | Duración |
|---|---|
| 1 pulso (negra) | 0.455 s |
| 1/8 | 0.227 s |
| 1/16 | 0.114 s |
| 1 compás 4/4 | 1.82 s |

Ataque rápido, sin rebotes elásticos: la web se siente «al tempo» sin anunciarlo.

```js
// tokens de tempo
export const BPM = 132;
export const BEAT = 60 / BPM;      // 0.4545 s
export const T8 = BEAT / 2;        // 0.227 s
export const T16 = BEAT / 4;       // 0.114 s
export const BAR = BEAT * 4;       // 1.818 s
```

| Sección | Animación | Disparador | Duración | Easing | Librería |
|---|---|---|---|---|---|
| Preloader | Timecode de 00:00:00 a 00:00:04 y clic de pletina; las letras de «HOTAPE» entran en 6 pasos de 1/16 | Carga (solo 1.ª visita de la sesión) | 1 compás (1.82 s) | `steps(6)` → `expo.out` | GSAP |
| Hero | Shader sobre la foto: grano, ligero bamboleo de cinta (wow & flutter) y barra de luz que barre la imagen en cada pulso | Bucle; al dar play reacciona a los graves | Infinito | Pulso 132 BPM | OGL (WebGL) |
| Hero | El nombre se comprime (`wdth` 62 → 58) en cada kick | Audio o reloj de BPM | 1/16 | `power4.out` | GSAP + Web Audio API |
| Cabecera | Timecode ligado al scroll; la etiqueta de pista cambia por sección | Scroll | Inmediato | Lineal | GSAP ScrollTrigger |
| Global | Scroll suavizado con inercia corta | Scroll | — | Lerp 0.1 | Lenis |
| Títulos H2 | Reveal por líneas con máscara, desde abajo, escalonado en 1/16 | Entrada al viewport | 1/4 (0.455 s) | `expo.out` | GSAP SplitText |
| Escuchar | La forma de onda se «graba» de izquierda a derecha; en reproducción el cabezal sigue el progreso real | Scroll / estado del player | 1 pulso / tiempo real | Lineal | GSAP + Widget API SoundCloud |
| Fechas | Filas escalonadas en 1/16 | Scroll | 1/8 por fila | `power3.out` | GSAP |
| Fechas | La fila se invierte (fondo blanco roto, texto negro) en 2 pasos | Hover / foco | 1/16 | `steps(2)` | CSS |
| Perfil | Parallax suave del retrato (−8 % eje Y) | Scroll (scrub) | — | Lineal | GSAP ScrollTrigger |
| Releases | Portada de grises a color con barrida de escaneo | Hover / foco | 1/8 | `power2.out` | CSS (`filter` + máscara) |
| Vídeo | Sección fijada: la tarjeta crece a pantalla completa | Scroll (scrub, pin) | ~1.5 alturas de pantalla | Lineal | GSAP ScrollTrigger |
| Prensa | Las comillas se escriben letra a letra en mono | Scroll | 1 compás | `steps(n)` | GSAP |
| Global | Cursor propio: punto de 8 px que en enlaces pasa a anillo con etiqueta (PLAY, VER, RESERVAR). Solo en `pointer: fine` | Movimiento / hover | 1/16 | Lerp | GSAP `quickTo` |
| Botones | El fondo rojo se llena de izquierda a derecha | Hover / foco | 1/16 | `power4.out` | CSS |

### Rendimiento por librería (aprox., comprimido)

- **GSAP + ScrollTrigger + SplitText:** ~45 KB. GSAP es gratuito, plugins incluidos.
- **Lenis:** ~4 KB.
- **OGL:** ~25 KB. Preferible a Three.js (~150 KB): solo hace falta un plano con un fragment shader.
- Total de JS de animación < 80 KB, con el shader cargado de forma diferida tras el primer pintado.

> **Nota técnica clave:** el iframe de SoundCloud o Mixcloud no deja leer el audio (otro origen), así que no se puede analizar. Por eso hace falta un fragmento de audio propio (MP3/Opus) analizado con `AnalyserNode`. Sin él, el hero late con un reloj a 132 BPM.

---

## 06. Módulo de agenda

### Campos de cada evento

- Fecha, hora de set y zona horaria.
- Ciudad, país, club y URL del club.
- Nombre del evento y line-up (lista; el nombre del artista se resalta automáticamente).
- Tipo de set: `solo` | `b2b` | `live`.
- URL de entradas.
- Estado: `on_sale` | `sold_out` | `free` | `soon` | `cancelled` | `postponed`.
- Casilla `featured` (la lleva a «próxima fecha» del hero).
- Flyer (opcional).

### Próximos y pasados

Separación automática por fecha, sin marcar nada a mano. Un evento pasa al archivo a las **08:00 del día siguiente** (hora local), porque los sets de techno acaban de madrugada. El archivo se agrupa por año y muestra el contador total.

### Comparativa de opciones

| Opción | Valoración |
|---|---|
| JSON en el repositorio | Gratis y simple, pero exige tocar código y hacer git. Descartado. |
| Google Sheets | Fácil desde el móvil, pero frágil: una columna mal escrita rompe la web y no hay validación. |
| Bandsintown | Tiene API para artistas, pero apenas se usa en la escena techno y obliga a mantener otra plataforma. |
| Resident Advisor | Es donde está el público, pero no tiene API pública oficial y extraer datos incumple sus términos. Solo como enlace de entradas. |
| **CMS headless (Sanity)** | **Recomendado.** Validación de campos, editor usable desde el móvil, capa gratuita suficiente. |

### Recomendación: Sanity

- Esquema de evento con los estados como desplegable (no se pueden escribir mal).
- Al publicar, un webhook reconstruye la web en Vercel en menos de un minuto.
- Una tarea programada diaria (cron) reconstruye la web para mover los eventos pasados al archivo.
- De la misma fuente salen el JSON-LD de cada evento y un calendario `.ics` suscribible.

---

## 07. Integraciones

### SoundCloud y Mixcloud
- Patrón «fachada»: el player visible es propio y el iframe solo se carga al pulsar play (ahorra ~500 KB y cookies de terceros en la carga inicial).
- Control con la Widget API de SoundCloud y el Widget de Mixcloud (play, pausa, progreso).
- Mini‑player persistente que mantiene el audio al hacer scroll.

### Vídeo
- Loops de fondo de 6–10 s autoalojados (MP4 H.264 + WebM), sin audio, ≤1.5 MB, con póster. Para entrega adaptativa: Mux o Cloudflare Stream.
- Sets completos en YouTube con `lite-youtube-embed` (solo miniatura hasta el clic).

### Formulario de booking
- Campos: nombre, promotora o club, ciudad y país, fecha(s), aforo, tipo de evento (club / festival / otro), duración de set, horquilla de presupuesto (desplegable, opcional), mensaje.
- Envío mediante endpoint de Astro + **Resend** al email de booking; autorrespuesta con enlace al EPK.
- Antispam: honeypot + Cloudflare Turnstile.

### Press kit
- Descarga directa, **sin pedir email**.
- Contenido: EPK en PDF (2–4 MB), ZIP de fotos HQ con créditos, rider técnico en PDF, logo en SVG/PNG.
- Descargas medidas como eventos de analítica.

### Redes y analítica
- Instagram, SoundCloud, Resident Advisor, Bandcamp, Spotify y Beatport como texto en mono en el pie, sin iconos de colores. Sin feed de Instagram incrustado.
- Plausible o Umami, sin cookies (sin banner de consentimiento). Eventos: `play`, `booking_sent`, `epk_download`.

---

## 08. Stack técnico

**Elección: Astro 5 + GSAP + Lenis + OGL + Sanity + Vercel.**

| Opción | Pros | Contras |
|---|---|---|
| **Astro (elegido)** | HTML estático con 0 KB de JS por defecto; JS solo donde hay interacción. Integración nativa con Sanity e i18n. Ideal para Lighthouse ≥95. | Menos ecosistema de componentes que Next.js (aquí no hace falta). |
| Next.js | Muy potente con datos dinámicos y aplicaciones. | Sobredimensionado para una landing: más JS base, más complejidad. |
| HTML + GSAP puro | Control absoluto y mínimo peso. | Sin i18n ni CMS cómodos; agenda manual o con scripts propios. |

- **Hosting:** Vercel (capa gratuita): deploys por webhook, funciones serverless para el formulario, tareas programadas. Alternativa: Cloudflare Pages.
- **Dominio:** `hotape.com` o `hotape.net`, con email de booking en el dominio (`booking@…`).

---

## 09. Rendimiento y accesibilidad

### Objetivos

| Métrica | Objetivo |
|---|---|
| Lighthouse móvil | Rendimiento ≥90 · Accesibilidad 100 · Buenas prácticas 100 · SEO 100 |
| LCP | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| JS inicial | < 120 KB comprimido |

### Decisiones de rendimiento

- **El preloader no puede tapar el LCP.** El texto «HOTAPE» del preloader es el elemento LCP y se pinta en HTML desde el primer milisegundo; la animación solo lo «cuantiza». Solo en la primera visita de la sesión.
- **Shader:** se inicializa tras `load` con `requestIdleCallback`, solo si hay WebGL y el dispositivo no es de gama baja (`hardwareConcurrency`, `deviceMemory`). Si no, imagen estática con grano en CSS. Se pausa fuera de pantalla.
- **Vídeo:** `preload="none"`, reproducción con IntersectionObserver, sin autoplay con `Save-Data`.
- **Imágenes:** AVIF/WebP con `srcset` y el componente `<Image>` de Astro.
- **Tipografías:** subset latino, `font-display: swap`, precarga solo de Archivo.

### Accesibilidad

- **`prefers-reduced-motion`:** desactiva Lenis, pins, parallax, bamboleo del shader y texto letra a letra. Reveals → fundidos de 150 ms. Grano estático. Interruptor visible «Movimiento: on/off» en el pie.
- **Destellos:** ninguno supera 3 por segundo (WCAG 2.3.1). El pulso de luz a 132 BPM (~2.2 Hz) está dentro del límite, con bajo contraste.
- **Contraste:** todos los textos cumplen AA. El rojo nunca en texto menor de 14 px.
- **Foco y teclado:** contorno rojo de 2 px con offset, enlace «saltar al contenido», navegación completa con teclado en player y agenda.
- **Formularios:** el cursor propio no oculta el cursor nativo en campos de texto.
- **Semántica:** la agenda es una `<table>` real en desktop.

---

## 10. SEO y redes

| Elemento | Propuesta |
|---|---|
| Título (EN) | `Hotape — Techno DJ & Producer, Barcelona \| Booking` |
| Título (ES) | `Hotape — DJ y productor de techno en Barcelona \| Booking` |
| Meta descripción (ES) | Hotape, DJ y productor de techno crudo e hipnótico con base en Barcelona. Escucha sus mixes, consulta las próximas fechas y contacta para booking. |
| Open Graph | Imagen 1200×630 monocromo con el nombre comprimido y «Raw / Hypnotic Techno — Barcelona». `og:type` website, `summary_large_image`, `hreflang` en/es. |

### Datos estructurados (JSON-LD)

- `Person` (o `MusicGroup`) con `name`, `genre`, `homeLocation` y `sameAs` con todos los perfiles.
- Un `MusicEvent` por fecha próxima, generado desde Sanity.
- Los eventos pasados no llevan JSON-LD.

```json
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "name": "[Nombre del evento]",
  "startDate": "2026-12-14T23:59:00+01:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "[Club]",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Barcelona",
      "addressCountry": "ES"
    }
  },
  "performer": { "@type": "Person", "name": "Hotape" },
  "offers": {
    "@type": "Offer",
    "url": "[URL de entradas]",
    "availability": "https://schema.org/InStock"
  }
}
```

**Otros:** `sitemap.xml`, `robots.txt`, URL canónica y anchor por sección (`#booking`, `#fechas`).

---

## 11. Textos de ejemplo

### Hero

```
HOTAPE
RAW / HYPNOTIC TECHNO — BARCELONA
```

El nombre es el titular. Un lema inventado sería el cliché a evitar; para un booker, la línea de género y ciudad dice más.

### Bio corta (~50 palabras)

> Hotape es DJ y productor de Barcelona. Su techno se mueve entre lo crudo y lo hipnótico: bucles largos, graves que empujan y una tensión que se sostiene sin concesiones. Ha tocado en [club], [club] y [club], y publica en [sello]. Sus sets están pensados para la pista de madrugada.

### CTA de booking

> **Reservar fecha.**
> Clubs, festivales y showcases. Respuesta en 48 horas.
> `[ CONSULTAR DISPONIBILIDAD ]` · Descargar press kit (PDF, 3 MB)

### Microtextos

- Botón de play: «▶ Escuchar último mix — 62 min»
- Archivo de fechas: «Archivo — 140 fechas desde 2019»
- Sin fechas: «Próximas fechas en preparación. Para booking, escribe.»

---

## 12. Hoja de ruta

### Fase 0 — Descubrimiento y contenido (semana 1)
1. Responder las 5 preguntas y cerrar supuestos.
2. Inventario: 8–10 fotos, 3 mixes, 1 set en vídeo, releases, citas de prensa, lista de clubs.
3. Recortar el fragmento de audio (60–90 s) y el loop de vídeo (6–10 s).
4. Actualizar el EPK si está desfasado: web y EPK deben contar lo mismo.

### Fase 1 — Dirección de arte (semana 2)
5. Moodboard y tratamiento fotográfico de prueba (monocromo + grano) sobre 3 fotos.
6. Pruebas tipográficas del hero: Archivo comprimido frente a la opción de pago.
7. Prototipo del shader en aislado para validar que transmite «cinta» y no «VHS retro».

### Fase 2 — UX y diseño (semanas 2–3)
8. Wireframes en Figma (desktop y móvil) según el punto 03.
9. Diseño en alta de hero, agenda y booking primero; luego el resto.
10. Test rápido con 2–3 promotores reales: «¿cuánto tardas en saber cómo suena y cómo contactarle?».

### Fase 3 — Desarrollo base (semanas 3–4)
11. Astro, i18n, tokens (color, tipografía, espaciado) y retícula.
12. Maquetar todas las secciones **sin animaciones**: debe funcionar entera así (es la versión de movimiento reducido).
13. Esquemas en Sanity (eventos, mixes, releases, prensa) y conexión con Astro.

### Fase 4 — Integraciones (semana 5)
14. Player propio con Widget API y mini‑player persistente.
15. Formulario con Resend y Turnstile; descargas del press kit.
16. Vídeos con fachada, JSON-LD automático, `.ics`, webhook + tarea diaria.

### Fase 5 — Animación (semanas 5–6)
17. Reloj de BPM global, Lenis y timecode.
18. Reveals, pins y microinteracciones según el punto 05.
19. Shader del hero con análisis de audio y versiones de respaldo.
20. Preloader al final (depende de que todo lo demás esté cerrado).

### Fase 6 — QA (semana 7)
21. Lighthouse y WebPageTest en móvil de gama media hasta cumplir objetivos.
22. Auditoría de accesibilidad: teclado, VoiceOver y NVDA, movimiento reducido.
23. Pruebas en Safari iOS (el más delicado con WebGL y vídeo), Chrome Android, Firefox y Chrome desktop.
24. Validar datos estructurados con la prueba de resultados enriquecidos de Google.

### Fase 7 — Lanzamiento y después (semana 8)
25. Dominio, email de booking en el dominio, analítica y Search Console.
26. Sesión de 20 minutos para editar la agenda desde el móvil.
27. Actualizar enlaces en bios de redes, RA y firma de email.
28. Revisión a los 30 días: plays, descargas del EPK y formularios; ajustar el orden de secciones si los datos lo piden.

**Calendario total:** ~8 semanas con una persona de diseño y una de desarrollo a tiempo parcial. Se puede comprimir a 5 si el contenido está listo desde el primer día.

---

## Notas para el agente de código (Claude Code / Antigravity)

- Trabajar **una fase por sesión**, en el orden de la hoja de ruta. Hacer commit al terminar cada fase.
- No añadir librerías que no estén en el punto 08. Fijar versiones exactas.
- Usar siempre los tokens de color, tipografía, espaciado y tempo de los puntos 04 y 05; no inventar valores nuevos.
- Toda animación debe tener su versión con `prefers-reduced-motion`.
- Antes de cerrar cada fase, verificar en navegador: desktop, móvil (390 px) y movimiento reducido.
