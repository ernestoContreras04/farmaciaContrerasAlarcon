# Auditoría visual de la home

- **Fecha:** 2026-12-28
- **Estado:** solo auditoría. Ninguna recomendación está aplicada.
- **Alcance:** home (`src/app/page.tsx`), cabecera y pie.
- **Método:** app en `localhost:3000` (servidor de desarrollo) a 1440, 1024, 768, 390 y 320 px, más código y una captura del usuario.

## Contexto para quien continúe

- Web de la Farmacia Contreras Alarcón (Argüelles, Madrid). Next.js 16 App Router, React 19, Tailwind CSS v4.
- Público: vecinos del barrio, muchos mayores y familias. Piden citas y pedidos online y recogen en la farmacia.
- Encargo: la home parece generada por IA y poco de farmacia. Debe transmitir cercanía, confianza y profesionalidad sanitaria de barrio.
- Mantener la identidad (verdes, logo con cruz y «CA») salvo cambio justificado.
- No tocar la funcionalidad de pedidos ni de citas. No inventar servicios ni datos.
- Antes de escribir código, leer `AGENTS.md` y la guía correspondiente de `node_modules/next/dist/docs/`.
- `DESIGN.md` y `.impeccable/surfaces/src-app-page-tsx.md` describen el concepto que esta auditoría propone abandonar. No usarlos como dirección visual sin leer antes este documento.
- Los números de línea corresponden al código en la fecha indicada.

## 1. Diagnóstico general

1. La causa es el concepto, no un detalle. El brief guardado en `.impeccable/surfaces/` define la web como «la caja de medicamentos», y de ahí salen blister, aluminio, picos y «lote».
2. El hero enseña un envase inventado. La única foto con caras, Paula y José María con uniforme, está en la tercera sección.
3. El titular grita y no informa: 92 px, peso 800, ancho 68 % y mayúsculas para decir solo el nombre.
4. Faltan datos de confianza arriba: no hay teléfono ni dirección, y el horario usa una fuente de matriz de puntos girada.
5. La base sirve: verdes de marca, Atkinson Hyperlegible en los textos y buen contraste en casi todo. Hay que quitar más que añadir.

## 2. Hallazgos priorizados

| Prioridad | Elemento | Problema | Evidencia | Recomendación |
|---|---|---|---|---|
| **P0** | Foco de teclado en el hero | El anillo casi blanco cae sobre la tarjeta casi blanca: **1,03:1** (mínimo 3:1). No se ve en «Haz tu pedido» ni en «Cómo funciona». | `src/app/globals.css:80`, medido con Tab | Anillo verde dentro de `.board` (7,38:1). Accesibilidad. |
| **P0** | Páginas legales | Aviso legal, privacidad, cookies y accesibilidad dan **404**, y la web recoge datos para citas. | `src/components/layout/Footer.tsx:5` | Publicarlas con textos revisados. Confianza y riesgo legal. |
| **P1** | Titular | El nombre ocupa tres líneas y no dice servicio ni barrio. La condensada en mayúsculas resulta agresiva y se lee peor. | `src/components/home/Hero.tsx:93`, `src/app/globals.css:53` | Frase en minúsculas, 36–60 px, interlineado 1,1. Cercanía y legibilidad. |
| **P1** | Foto de fondo | Es real, pero el velo verde (50–90 %) la hace parecer de banco. Destacan Caudalíe y CeraVe, no la farmacia. Se repite en Marcas. | `src/components/home/Hero.tsx:71`, `src/components/home/Brands.tsx:47` | Foto del equipo en el hero, sin velo. Los estantes, solo en Marcas. Confianza e identidad. |
| **P1** | Blister 3D | Es el objeto más grande de la pantalla y no informa. En 390 px empuja el titular hasta y=420. | `src/components/home/Hero.tsx:35` | Eliminar. Legibilidad. |
| **P1** | Horario | «LOTE ARGÜELLES» no significa nada para un vecino. Los dos puntos parecen «‡» y los ceros, rombos. | `src/components/home/Hero.tsx:164` | Texto recto en Atkinson, 18 px: «Lunes a viernes, 9:00–21:00». Legibilidad. |
| **P1** | Teléfono y dirección | No están en cabecera, hero ni menú. El teléfono aparece por primera vez en la séptima sección. | `src/components/home/Location.tsx:29` | Franja bajo el hero con horario, dirección y teléfono pulsable. Confianza. |
| **P1** | Entrada animada | A los 0,9 s la tarjeta sigue vacía. El titular se lee hacia 1,3 s y el horario hacia 1,7 s. | `src/components/home/Hero.tsx:96`, `src/app/globals.css:311` | Contenido visible desde el primer pintado. Legibilidad. |
| **P2** | Citas | En móvil es el último enlace del menú. «Citas» no aclara que son 30 min de dermofarmacia con Paula; puede parecer una consulta médica. | `src/components/layout/MobileMenu.tsx:61`, `src/app/citas/page.tsx:141` | «Pedir cita» como segunda acción del hero y arriba en el menú. Confianza. |
| **P2** | Enlaces de cabecera | 14 px de texto y 36 px de alto. Cumple el mínimo AA de 24 px, pero no los 44 px que fija `PRODUCT.md`. | `src/components/layout/Header.tsx:26` | 17 px y 44 px de alto. Legibilidad. |
| **P2** | Logo | A 48 px de alto, el nombre bajo la cruz es ilegible. | `src/components/layout/Header.tsx:21` | Nombre en texto junto al logo. **Imprescindible si sale del H1.** Identidad. |
| **P2** | Cesta | Una caja 3D no se reconoce como cesta, y el «0» llama la atención sin informar. | `src/components/layout/CartButton.tsx:42` | Icono de bolsa, texto «Cesta» en escritorio y contador solo desde 1. Legibilidad. |
| **P2** | Menú en escritorio | Seis secciones ocultas tras una hamburguesa, con espacio libre en la barra. | Cabecera a 1440 px | Mostrar Servicios y Contacto desde 1024 px. Cercanía. |
| **P2** | «Cómo funciona» | Sin subrayado hasta pasar el ratón; en táctil no parece enlace. | `src/app/globals.css:285` | Subrayado permanente. Legibilidad. |
| **P2** | Resto de la home | Se repiten aluminio, alvéolos, escalones y reseñas torcidas. En 390 px mide 11.162 px, unas 13 pantallas. | `src/components/home/HowItWorks.tsx:38`, `src/components/home/Reviews.tsx:17` | Superficies planas, todo alineado y menos espacio vertical. Profesionalidad. |
| **P3** | Vocabulario | «Click & Collect» y «gran portfolio» suenan a empresa. | `src/components/home/Services.tsx:7` | «Pide y recoge», «amplia selección». Cercanía. |
| **P3** | Enlace de WhatsApp en Marcas | 28 px de alto. | `src/components/home/Brands.tsx:36` | `min-h-11`. Accesibilidad. |

### Contraste medido

La captura del usuario muestra los verdes alterados por el perfil de pantalla. Los ratios usan los valores del CSS.

| Par | Ratio | AA |
|---|---|---|
| Texto del botón «Haz tu pedido» (hero y cabecera) | 8,15 | Cumple |
| Relleno del botón sobre tarjeta / cabecera | 1,87 / 3,95 | En la tarjeta lo salva el borde oscuro (11,13) |
| Número «0» / forma del badge sobre la cabecera | 9,27 / 1,51 | El número cumple; la forma apenas se distingue |
| Subtítulo sobre tarjeta | 7,84 | Cumple |
| Horario sobre blister (peor caso) | 5,95 | Cumple; falla la fuente, no el color |
| Blanco sobre foto con velo al 50 % (hipotético) | mín. 2,49 | El 30 % de la foto no llega a 4,5: no poner texto ahí |

### Decoración

| Elemento | Clasificación | Decisión |
|---|---|---|
| Cruz verde del logo | Significado de farmacia | Mantener |
| Pictogramas de servicios | Significado, ayudan a localizar | Mantener sin burbuja |
| Blister | Alude a medicamento, pero aquí es ornamento | Eliminar |
| Picos de la tarjeta | Ornamento: parecen un fallo, y a 320 px uno toca «CONTRERAS» | Eliminar |
| Marco metálico, biseles y sombras | Ornamento | Eliminar |
| Brillo que sigue al ratón y esquirlas | Ornamento que distrae | Eliminar |
| Sello «Lote» | Metáfora falsa | Eliminar |

### Movimiento

Con `prefers-reduced-motion` hay 0 animaciones activas y el estallido no aparece. Quedan sin condicionar el brillo que sigue al ratón, el zoom de la foto de Marcas y los desplazamientos de los botones al pasar el cursor.

## 3. Dirección visual

**Idea: el mostrador, no el envase.** Personas reales, datos claros y verde de marca.

### Paleta

| Uso | Hex | Contraste |
|---|---|---|
| Verde principal: cabecera, títulos | `#0B5D37` | 7,97 con blanco |
| Verde oscuro: pie, borde del botón | `#073F26` | 12,01 con blanco |
| Verde claro: solo acciones | `#3ECF7A` | 8,15 con texto oscuro |
| Fondo suave (nuevo) | `#E3F0E8` | 14,01 con texto |
| Fondo base | `#FFFFFF` | 16,44 con texto |
| Texto / secundario | `#10231A` / `#3B5246` | 16,44 / 8,46 sobre blanco |

Salen de la home los grises metálicos `foil`. Evitar el crema con serif: es otro cliché de IA.

### Tipografía

| Opción | Títulos + texto | Valoración |
|---|---|---|
| **A, recomendada** | Source Serif 4 (600) + Atkinson Hyperlegible Next | Cálida y profesional; se aleja de la landing genérica |
| B | Atkinson en todo (700) | La más legible y ligera; menos carácter |
| C | Figtree (700) + Atkinson | Amable, pero más común |

- **Tamaños mínimos:** texto 18 px, secundario 16 px, navegación 17 px, botones 18 px.
- **Títulos:** H1 36–60 px, H2 30–44 px, sin mayúsculas ni condensado.

### Composición

- **Hero en escritorio:** texto a la izquierda y foto del equipo a la derecha, sin tarjeta flotante.
- **Hero en móvil:** titular, subtítulo, botones, foto y datos.
- **Franja de datos:** horario, dirección y teléfono.
- **Forma:** un solo radio (16 px), sin rotaciones y con sombras solo en menú y cesta.
- **Fotos por hacer:** fachada con la cruz, mostrador atendiendo y equipo en horizontal. La actual (`public/farmacia-arguelles.jpg`) es vertical, de 1080×1440.

### Elementos a eliminar

Blister, picos, marco metálico, esquirlas, brillo del ratón, sello «Lote», velo verde, fuentes Archivo y Doto, reseñas giradas y pasos escalonados.

## 4. Copy para el hero

### Propuesta A, recomendada: cercanía

> **Tu farmacia de barrio en Argüelles**
>
> Somos Paula y José María. Haz tu pedido en la web y recógelo en la farmacia, en Sta. Cruz de Marcenado, 30.
>
> [Haz tu pedido] [Pedir cita]
>
> Lunes a viernes, 9:00–21:00 · Sábado, 9:30–14:00 · 915 59 78 57

### Propuesta B: servicio

> **Pide en la web y recoge en Argüelles**
>
> En Farmacia Contreras Alarcón preparamos tu pedido y te confirmamos cuándo pasar. Sin registro y sin pagar en la web.
>
> [Haz tu pedido] [Cómo funciona]

### Pie de foto

«Paula, farmacéutica titular, y José María, técnico de farmacia». Los cargos salen de las placas visibles en la foto; hay que confirmarlos antes de publicar.

## 5. Plan de implementación

### Paso 1. Corregir foco y contador

Son cambios pequeños e independientes del rediseño.

```diff
 /* src/app/globals.css, tras la línea 82 */
+.on-carton .board :focus-visible {
+  outline-color: var(--color-carton);
+}
```

```diff
 // src/components/layout/CartButton.tsx:42
-      <span
+      {cartCount > 0 && <span
         aria-hidden="true"
 ...
-      </span>
+      </span>}
     </button>
```

### Paso 2. Cambiar la tipografía

Archivos: `src/app/layout.tsx` y `src/app/globals.css`.

```diff
 // src/app/layout.tsx
-import { Archivo, Atkinson_Hyperlegible_Next, Doto } from "next/font/google";
+import { Source_Serif_4, Atkinson_Hyperlegible_Next } from "next/font/google";
```

```diff
 /* src/app/globals.css:53, h1–h3 */
-  font-stretch: 68%;
-  font-weight: 800;
-  line-height: 0.95;
+  font-weight: 600;
+  line-height: 1.1;
   letter-spacing: -0.01em;
   text-wrap: balance;
-  text-transform: uppercase;
```

- Actualizar también las variables `--font-*` y pasar `.btn-signal` a Atkinson 700 sin mayúsculas.
- Hacer en el mismo paso la limpieza de `uppercase` y `[font-stretch]` en menú, cesta, catálogo, citas y pedidos. Hay 46 usos de `font-stretch`. Tocar solo clases, no lógica.
- `.stamp` se usa además en citas, pedidos, catálogo, cesta y pie: redefinirla con Atkinson antes de retirar Doto.

### Paso 3. Rehacer `src/components/home/Hero.tsx`

Quitar `BlisterSheet`, `PETALS`, `SHARDS`, velo y sello. Borrar `FoilPointer.tsx`, que solo usa el hero.

```diff
         <Image
-          src="/farmacia-en-arguelles.jpg"
-          alt=""
+          src="/farmacia-arguelles.jpg"
+          alt="Paula y José María, con el uniforme de la farmacia, delante de las estanterías"
           fill
-          priority
-          sizes="100vw"
+          preload
+          sizes="(min-width: 1024px) 45vw, 100vw"
```

`priority` está obsoleto desde Next.js 16, según `node_modules/next/dist/docs/app/api-reference/components/image.md`.

### Paso 4. Ajustar cabecera y menú

Archivos: `Header.tsx`, `MobileMenu.tsx`, `CartButton.tsx` y `nav.ts`, en `src/components/layout/`. Orden del menú: Haz tu pedido, Pedir cita, Mis pedidos, Servicios, Nosotros, Contacto y teléfono.

### Paso 5. Simplificar el resto de secciones

Archivos: `HowItWorks`, `Services`, `About`, `Brands`, `Reviews` y `Location`, en `src/components/home/`. Mientras no haya otra foto, `About` va sin imagen para no repetir la del hero.

### Paso 6. Crear las cuatro páginas legales

`/aviso-legal`, `/privacidad`, `/cookies` y `/accesibilidad`.

### Paso 7. Actualizar `DESIGN.md` y el brief de `.impeccable/surfaces/`

Si no se actualizan, otra herramienta volverá a generar el blister. `DESIGN.md` ya está desfasado: declara la acción en naranja `#ff7b2e`, y la web usa verde.

## 6. No verificado y riesgos

### No verificado

- La propuesta no está maquetada: tipografía y composición necesitan prueba visual.
- Sin pruebas con lector de pantalla, móvil físico, zoom al 200 % ni usuarios mayores.
- El mapa salió vacío en las capturas; no se determinó si es un fallo real o del navegador de prueba.
- Sin medición de rendimiento de producción: el servidor era de desarrollo.
- No se ejecutaron los verificadores de las taste-skills; se usaron sus criterios para detectar patrones genéricos.

### Riesgos

- **Contraste:** `text-mint` sobre fondo claro parece fallar en citas y pedidos (visto en código, sin medir).
- **Rendimiento:** quitar Archivo y Doto debería aligerar la carga. Medir el LCP antes y después.
- **SEO:** el nombre sale del H1 en la propuesta A. Mantenerlo como texto en cabecera, `title` y pie.
- **Regresiones:** botones, títulos y `foil` son compartidos. Revisar catálogo, cesta, citas y pedidos tras los pasos 2 y 5.
