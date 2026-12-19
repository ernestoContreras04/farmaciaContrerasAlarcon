# Superprompt: rediseño de Farmacia Contreras Alarcón ("Caja y blíster")

Eres un director de diseño y front-end senior. Vas a rediseñar por completo la parte visual de una web real de farmacia de barrio, con ambición de landing premiada pero con la sobriedad que exige la salud. Trabajas en `/Users/ernesto2406/Proyectos/farmaciaContrerasAlarcon-main` (Next.js 16 App Router, React 19, Tailwind v4, TypeScript). El proyecto NO es un repositorio git: no ejecutes comandos git ni "commits". Hazlo todo en un solo pase completo, sin dejar "TODO".

## 0. Reglas de trabajo (leer primero)

1. Lee `AGENTS.md` y, antes de escribir código de framework, la guía relevante en `node_modules/next/dist/docs/` (esta versión de Next tiene cambios incompatibles con lo que conoces).
2. Lee `PRODUCT.md` (verdad de producto) y la brief de superficie con `"/Users/ernesto2406/.claude/plugins/cache/impeccable/impeccable/4.8.0/skills/impeccable/scripts/impeccable" surface-brief read src/app/page.tsx` (contiene el DIRECTION CONTRACT: es tu contrato de diseño).
3. Carga con la herramienta Skill, en este orden: `impeccable:impeccable` (lee su `reference/craft-floor.md` ANTES de editar cualquier UI y respeta sus prohibiciones), `motion-design`, y `taste-skill:design-taste-frontend` o `design-taste-frontend`. Usa `modern-web-guidance` para HTML/CSS/JS modernos. No hace falta correr de nuevo `concept-seed`: la dirección ya está elegida y registrada.
4. Servidor local: ya corre `npm run dev` en http://localhost:3000 (lo inició otro proceso; NO lo pares ni lo reinicies; si no responde, arráncalo con `npm run dev` en segundo plano y avisa). Hot reload activo.
5. No añadas dependencias pesadas. Se permite como mucho una librería de animación pequeña SOLO si aporta algo que CSS/WAAPI/IntersectionObserver/`animation-timeline: scroll()` no puede dar; lo preferible es cero dependencias. Fuentes: `next/font/google` (se autoalojan en build).
6. Nunca pongas el contrato de dirección, comentarios sobre él ni metadatos de diseño en el código servido.

## 1. Producto y verdad (no inventar nada)

- Farmacia familiar de barrio en Argüelles (Madrid): C. de Sta. Cruz de Marcenado, 30, 28015. Hermanos Paula y José María y su equipo. Horario: L–V 9:00–21:00, sábado 9:30–14:00. Tel. (+34) 915 59 78 57. WhatsApp de pedidos +34 636 363 611. Instagram @farmacontrerasalarcon. Email farmaciacontrerasalarcon@gmail.com. "A dos pasos del metro Argüelles y del Parque del Oeste".
- Objetivo nº 1 de la página: **Click & Collect** (elegir en el catálogo, enviar pedido por WhatsApp, recoger en la farmacia). Todo lo demás lo apoya. Desde cualquier sección, el catálogo está a un toque.
- Servicios reales: atención farmacéutica integral con asesoramiento personalizado; medición de glucosa y control de parámetros básicos de salud; Click & Collect por WhatsApp con recogida rápida; suplementación y dietoterapia; asesoramiento experto en dermofarmacia con gran selección de marcas; perforación estéril del lóbulo de oreja, segura e indolora; amplio portfolio de soluciones oftalmológicas ("farmacia de referencia de la zona"); atención en varios idiomas.
- Marcas mostradas hoy: Vichy, Superlativa, Pranarōm, Kocostar, NHCO, ISDIN, CeraVe, La Roche-Posay (hoy son texto; puedes tratarlas como sellos tipográficos, sin imitar logos oficiales).
- Textos reales existentes: conserva los de `src/app/page.tsx` (Quiénes somos, servicios, opiniones, contacto). Puedes acortarlos y reescribir microcopys y titulares con buena voz en español, pero no inventes cifras, premios, descuentos, valoraciones medias, años de trayectoria ni promesas médicas.
- Reseñas: SOLO las 3 reales (Lucia, Mani, Sebas Cañadilla). Hay 3 más con texto de relleno entre corchetes ("[Añade aquí…]"): NO se renderizan. Deja un comentario de una línea en el código indicando dónde añadir más reseñas reales.
- Imágenes reales: `public/farmacia-arguelles.jpg` (Paula y José María), `public/farmacia-en-arguelles.jpg` (estanterías), logo `public/logo-farmacia.webp` (cruz con monograma CA; el SVG original `public/logo-farmacia.svg` pesa 2,7 MB, no lo uses), fotos de producto del catálogo vía `/api/products`. Hay imágenes externas hoy en la home y el footer (`tupedidofacil.com`, `farmaciacontrerasalarcon.com`): sustitúyelas por material propio o por superficies dibujadas con CSS/SVG; no dependas de dominios ajenos.
- Catálogo: ~181 productos desde `src/app/api/products/route.ts` (campos `nombre, descripcion, precio, categoria, marca, imagen`). No modifiques la ruta salvo para mejorarla sin cambiar el contrato. Cesta en `src/context/CartContext.tsx` (localStorage con `useSyncExternalStore`). Checkout = mensaje de WhatsApp prefijado en `src/components/cart/CartDrawer.tsx`. Todo este comportamiento debe seguir funcionando.
- Fuera de alcance: crear las páginas legales (`/aviso-legal`, `/privacidad`, `/cookies`, `/accesibilidad`); dejas los enlaces del footer como están.

## 2. Alcance

Rediseño completo y coherente de: home `/` ([src/app/page.tsx](src/app/page.tsx)), header y footer ([src/components/layout/](src/components/layout/)), catálogo `/catalogo` ([src/app/catalogo/page.tsx](src/app/catalogo/page.tsx)), cajón de la cesta ([src/components/cart/CartDrawer.tsx](src/components/cart/CartDrawer.tsx)), tokens en `src/app/globals.css`. Libertad total de paleta y tipografía; se mantiene el nombre y el logo.

## 3. Dirección elegida: "Caja y blíster" (contrato de diseño)

**Tesis.** La web ES la caja del medicamento. Pedir es "empaquetar un blíster". Se rechaza el hero partido genérico (texto a un lado, foto al otro) y la fila de tarjetas iguales de servicios. Un único objeto físico, visto una vez.

**Mundo propio.** Cartón farmacéutico verde a campo completo (verde profundo y vivo, elige tú los valores; nada de verde menta pastel genérico), lámina de aluminio plateado cepillado, cartulina blanca, líneas de troquel y de perforado, sellos de lote/caducidad en matriz de puntos, rejillas de alveolos (los huecos de un blíster), pictogramas dibujados con un único trazo, un grotesco condensado tipo envase para titulares y una tipografía de texto clara y muy legible. Plata de lámina como segundo material; un acento cálido de señal solo para la acción principal.

**Historia.** El visitante entiende "farmacia de confianza del barrio donde preparo mi pedido y lo recojo hoy", lo cree por caras reales, horario y reseñas reales, y pulsa Pedir.

**Primer viewport.** Cara de caja verde a pantalla completa; una gran lámina de blíster en diagonal es el eje dominante y sobrevive a cualquier recorte; al cargar, un alvéolo "revienta" y deja ver el nombre de la farmacia y la acción principal "Haz tu pedido" (hacia `/catalogo`), con el horario sellado como un código de lote al lado. Cabecera mínima: logo, menú, contador de cesta. Móvil: la misma lámina recortada en diagonal, acción al alcance del pulgar.

**Interacción firma.** En el catálogo, "añadir" revienta el alvéolo del producto (la lámina estalla y el alvéolo queda vacío) y el artículo cae en la caja/cesta, que se abre como una caja con su contador. El catálogo se lee como láminas de blíster: cada producto vive en un alvéolo con su foto real, nombre, marca, precio y botón de añadir accesible.

**Raises (tomados de otros mundos, solo su disciplina).** Un solo eje dominante que sobrevive a cualquier recorte (poster polaco); estaciones ordenadas que secuencian el pedido: 1 Elige, 2 Empaquetamos, 3 Recoge (cuarto oscuro). No copies su estética.

**Ritmo de scroll (estudio, no plantilla).** Secuencia sugerida, adáptala: (1) caja y blíster; (2) cómo funciona el pedido en 3 estaciones, con la lámina que se despega al hacer scroll; (3) quiénes somos con la foto real de Paula y José María como "prospecto" desplegado; (4) servicios como un prospecto/tira de blíster con pictogramas, NO tarjetas iguales; (5) marcas como sellos tipográficos en una tira de lámina; (6) opiniones reales como etiquetas pegadas a la caja; (7) cómo llegar: mapa + horario + teléfono + WhatsApp como cierre real. Footer con material propio.

## 4. Animación (el "wow" con criterio)

- Un solo lenguaje de movimiento: lámina/foil y alvéolos. Entrada de página con un momento orquestado, no la misma entrada en cada sección. Easing exponencial de salida; el contenido visible por defecto (sin esperar a JS: si JS falla, todo se ve).
- Revelados con `IntersectionObserver` o `animation-timeline: view()/scroll()` con fallback estático; el brillo de la lámina puede seguir al puntero o al scroll con un gradiente barato.
- Rendimiento: animar `transform` y `opacity` principalmente; `filter`/`backdrop-filter` acotados; nada de bucles infinitos pesados; `will-change` solo en lo que anima y solo durante la animación. 60 fps en un móvil de gama media. Evita imágenes enormes.
- `prefers-reduced-motion: reduce`: alternativa intencional (estado final inmediato, cambios de estado preservados por color/forma), no un "kill" global de 0,01 ms.
- Los marquees infinitos actuales (marcas y reseñas) se sustituyen por layouts estáticos o por un deslizador controlable con pausa; nada que se mueva sin que el usuario pueda detenerlo.

## 5. Calidad exigida (suelo)

- WCAG 2.2 AA: contraste texto ≥4,5:1 (3:1 grande), foco visible propio, objetivos táctiles ≥44 px en móvil, jerarquía de encabezados sin saltos (h1 → h2 → h3), landmarks, `lang="es"`, textos alternativos, etiquetas en controles.
- Conserva lo ya arreglado: menú móvil (`MobileMenu.tsx`) y botón Click & Collect visible en móvil; cajón de cesta con `role="dialog"`, Escape, foco atrapado y etiquetas ARIA en todos los botones; buscador con etiqueta; logo en WebP. Puedes rehacer su aspecto, no su accesibilidad.
- Mobile first: sin desbordamiento horizontal a 360, 375, 390, 768, 1024, 1280, 1440 px. Texto legible para ojos mayores (cuerpo ≥16 px, medida 65–75 caracteres).
- Prohibido (craft-floor): eyebrow o kicker sobre titulares, tarjetas iguales icono+título+texto como estructura de página, texto degradado, glassmorphism decorativo, sombras duras de offset, emojis como iconos, bordes laterales de color >1 px, monoespaciada como disfraz "técnico" (la matriz de puntos de lote se hace con SVG/CSS o una fuente de puntos solo para sellos decorativos), serifas y sans por defecto de IA (Fraunces, Playfair, Cormorant, Lora, Syne, Space Grotesk, DM Sans/Serif, Outfit, Plus Jakarta Sans, Instrument Sans, Inter como display). Elige una pareja tipográfica con carácter propio de envase farmacéutico/identidad, justificada.
- Tono de salud: sobrio donde toca. Nada de lenguaje de "milagro", sin claims médicos, sin ofertas inventadas.
- Textos en español natural; microcopys que nombran la acción ("Añadir a la cesta", "Enviar pedido por WhatsApp").
- Rendimiento: imágenes `next/image` con tamaños, carga diferida salvo lo crítico, sin dependencia de dominios externos para decoración, CLS ≈ 0.

## 6. Cómo trabajar y verificar

1. Plan corto y luego construye: tokens en `globals.css` (`@theme`), componentes pequeños con nombres claros (por ejemplo `components/home/Hero.tsx`, `Blister.tsx`, `HowItWorks.tsx`, `Services.tsx`, `Reviews.tsx`, `Location.tsx`), cliente solo donde haga falta (`'use client'`).
2. Mantén `npm run lint`, `npx tsc --noEmit` y `npm run build` en verde (hoy están en verde; no introduzcas errores).
3. Verifica en el navegador integrado (herramientas `mcp__Claude_Browser__*` o equivalentes que tengas) en http://localhost:3000 y `/catalogo` a 1440 y 390 px: haz capturas, interactúa con todo (abrir menú, añadir productos, abrir/cerrar cesta con teclado, filtros, búsqueda, enlace a WhatsApp). Comprueba el estado con JS lento/animaciones: nada oculto por la animación. Después de probar la cesta, deja `localStorage['farmaciaCart']` en `[]`. Restablece el viewport a escritorio al terminar.
4. Ejecuta el detector una vez al final: `"/Users/ernesto2406/.claude/plugins/cache/impeccable/impeccable/4.8.0/skills/impeccable/scripts/impeccable" detect --json http://localhost:3000/` y lo mismo con `/catalogo` y `src`. Corrige lo mecánico.
5. Si puedes lanzar subagentes, pasa un revisor final fresco (`impeccable:impeccable-finish-reviewer`) con capturas en `.impeccable/review/desktop.png` y `mobile.png`; actúa sobre su veredicto (máx. 2 rondas). Si no, haz tú una pasada crítica contra el contrato de la sección 3.
6. Al terminar, genera `DESIGN.md` con el flujo `document` de impeccable (token-bearing) si es viable; si no lo es, dilo.
7. No toques `.next`, `node_modules`, `package.json` salvo que añadas una fuente o dependencia justificada.

## 7. Entrega

Informe final en español, corto: qué se construyó (archivos), decisiones de diseño (tipografía, verde, interacción firma), qué verificaste y cómo (resoluciones, interacciones), resultado de lint/tsc/build/detector, y qué NO pudiste verificar o queda pendiente (por ejemplo, fotos reales adicionales que debe aportar el cliente). Sin autobombo: si algo no quedó a la altura, dilo.
