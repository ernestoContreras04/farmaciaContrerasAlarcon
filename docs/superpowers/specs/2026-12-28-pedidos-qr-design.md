# Diseño: Pedidos con QR — Farmacia Contreras Alarcón

**Fecha:** 2026-12-28
**Estado:** Borrador para aprobación

## Intención y porqué
Hoy el pedido pasa por WhatsApp: el cliente pulsa «Enviar por WhatsApp», se abre la app y tiene que volver a pulsar «enviar» allí. Son dos saltos de app y un paso manual que se puede olvidar. Queremos que todo ocurra dentro de la web: el cliente confirma el pedido, recibe un QR y lo muestra al recoger. La farmacia gestiona los pedidos y ve su estado.

El valor real no es «un twin de WhatsApp» (descartado), sino: (a) cero fricción al pedir, (b) un QR por pedido que resuelve «dar el pedido correcto a la persona correcta» en el mostrador, (c) que el cliente reencuentre sus pedidos sin login.

## Goals
- El cliente confirma el pedido sin salir de la web (un botón, sin abrir otras apps).
- Cada pedido se registra en la base de datos con número único y estado.
- El cliente ve el QR de su pedido y puede consultar sus pedidos anteriores en el mismo dispositivo.
- La farmacia puede ver la cola de pedidos y su estado (fase 2).
- WhatsApp queda solo para dudas («¿me conseguís esta marca?»).

## Non-goals
- Chat o mensajería entre cliente y farmacia.
- Cuentas de usuario, login, registro.
- Pagos online (se paga en la farmacia al recoger).
- Notificaciones push, email o SMS (coste mensual).

## Anti-goals
- Construir una app de mensajería («twin de WhatsApp»). Es un producto entero, con auth, tiempo real y mantenimiento, y obliga al cliente a abandonar WhatsApp. El valor pedido está en la gestión de pedidos + QR, no en el chat.

## Constraints
- Ya existe un proyecto Firebase (`farmacia-9737f`) usado solo para leer el catálogo (JSON público en Storage). **Hay que activar Cloud Firestore** en la consola de Firebase (capa gratuita sobrada para el volumen de una farmacia).
- No hay SDK de Firebase instalado; hay que añadir el paquete `firebase`.
- No hay servidor con base de datos propia; el backend es Firestore.
- Los pedidos no llevan datos personales (solo productos, cantidades y una nota opcional). Esto acota el riesgo de privacidad.

## Approaches
**Elegida: Firestore (desde el cliente) + IDs no adivinables.**
- El cliente escribe el pedido directamente en Firestore (reglas que validan los campos).
- Cada pedido tiene un ID largo aleatorio; el QR del cliente apunta a `/pedidos/{id}`, la vista de entrega del personal (con contraseña); `/pedido/{id}` es la página pública del cliente.
- «Mis pedidos» guarda los IDs en localStorage y lee cada pedido de Firestore por ID.
- Pros: aprovecha el Firebase existente, coste cero, sin servidor que mantener, prepara el terreno para el panel (fase 2) y para tiempo real.
- Contra: hay que activar Firestore; las reglas deben validar para evitar pedidos basura.

**Descartada: solo localStorage (sin base de datos).**
- La farmacia no podría ver los pedidos. No satisface el objetivo central.

**Descartada: cuentas de usuario + Auth.**
- Más fricción (login), más coste, más complejidad. Sin valor para una farmacia de barrio con recogida en 1-2 días. Se puede añadir después si algún día importa recuperar pedidos entre dispositivos.

**Descartada: otro backend (Vercel KV, Google Sheets, etc.).**
- Añade un servicio nuevo y coste o fricción; Firestore ya está a mano.

## Cómo (partes decididas con el usuario)
- **Reencuentro del cliente:** en su dispositivo (localStorage + Firestore por ID). Sin login. Consecuencia aceptada: si borra datos o cambia de dispositivo, pierde el acceso a sus pedidos.
- **WhatsApp:** queda para dudas, no para pedidos.
- **Fases:** (1) flujo del cliente — confirmar pedido, QR, «Mis pedidos», página `/pedido/{id}` de solo lectura. (2) panel de la farmacia en `/pedidos` con contraseña, estados (pendiente → preparando → entregado) y marcar entregado al escanear.

## Decisiones del builder
- **Librería QR:** `qrcode` (npm), generada en cliente. Evita enviar datos del pedido a un servicio externo de QR.
- **Reglas de Firestore:** permitir `create` validando la estructura (productos, total, estado inicial «pendiente», fecha); permitir `read` por ID. Evitar listados públicos en la medida de lo posible. ID de pedido aleatorio de ~128 bits.
- **Estado inicial:** «pendiente». Los cambios de estado los hace la farmacia (fase 2), nunca el cliente.
- **Página `/pedido/{id}`:** muestra resumen del pedido + QR, solo lectura en fase 1.
- **Número de pedido:** legible para humanos (p. ej. consecutivo con fecha) además del ID interno.

## Decisiones tras la revisión del constructor
- **El total no tiene que ser a prueba de manipulación.** Las reglas validan estructura (tipos, campos no vacíos, estado «pendiente»), no el importe contra el catálogo. Motivo: el cliente paga en el mostrador el precio real de los productos que recoge; el total del pedido es informativo. Un total falso no cambia lo que se cobra. Si algún día hiciera falta fiabilidad de importes, haría falta sincronizar precios a Firestore o una Cloud Function (cambio de plan mayor).
- **Se acepta el riesgo de spam.** La escritura es desde el cliente con API key pública; cualquiera podría crear pedidos basura. Las reglas limitan la estructura, no la frecuencia. Se asume: la capa gratuita absorba el ruido y la farmacia ignore los pedidos basura. Endurecerlo con Firebase App Check es posible pero añade pasos de consola; queda como mejora futura, no entra en fase 1.
- **Config de la app web:** el repo no tiene ninguna config de Firebase. El usuario ya confirmó que tiene acceso a la consola; se guiará para registrar/obtener la app web y entregar la config (apiKey, projectId). Es prerequisito para probar Firestore.
- **Copy que promete pedir por WhatsApp (ABIERTO):** Hero, HowItWorks, Services, Location, CatalogView y los metadatos del layout dicen «envía tu pedido por WhatsApp». Si el flujo cambia y el texto queda, la web publica algo falso. Pendiente de decisión del usuario: actualizar ahora o después.

## Qué queda para el builder
- Activar Firestore + reglas (requiere acceso del usuario a la consola de Firebase).
- Instalar `firebase` y `qrcode`.
- Flujo de confirmación en el carrito (sustituir al botón de WhatsApp).
- Pantalla de pedido confirmado con QR.
- Página «Mis pedidos» + acceso en el header.
- Página `/pedido/{id}`.
- (Fase 2) Panel `/pedidos`.