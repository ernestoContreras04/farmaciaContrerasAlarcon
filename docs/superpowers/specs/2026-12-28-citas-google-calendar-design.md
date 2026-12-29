# Diseño: Citas de asesoramiento dermofarmaceutico con Google Calendar

Fecha: 2026-12-28 · Estado: aprobado por el usuario (opción 1, Google Calendar como fuente única)

## Intención

Página `/citas` donde el cliente reserva un asesoramiento dermofarmaceutico de 30 min con Paula.
Cada cita ES un evento del Google Calendar dedicado de la farmacia: no hay colección Firestore.
Bidireccional de forma natural: la farmacia edita/mueve/borra eventos en Google Calendar y la web lo refleja;
una franja bloqueada manualmente deja de ser reservable.

## Decisiones acordadas

- Fuente única: Google Calendar (sin Firestore para citas).
- Calendario dedicado «Citas dermofarmacia», compartido con la cuenta de servicio.
- Franjas de 30 min dentro del horario de apertura: L–V 9:00–21:00, Sáb 9:30–14:00, Dom cerrado.
- Antelación reservable: 14 días (constante `DIAS_ANTELACION = 14`).
- Solo Paula (un calendario, sin asignación de personal).
- Sin login de cliente: el cliente guarda el ID del evento en localStorage (`farmaciaMisCitas`), igual que pedidos. El ID del evento acts como secreto para cancelar (id inguessable, mismo criterio que los pedidos).
- Zona horaria: Europe/Madrid.
- Fail-closed: si faltan credenciales/config, `/citas` muestra aviso «reserva no disponible» (mismo patrón que el panel `/pedidos` con 503).

## Partes

### Config (variables de entorno, las pone el usuario)

- `GCALENDAR_SERVICE_ACCOUNT`: ruta a JSON de cuenta de servicio (por defecto `serviceAccount.json` de la raíz, que ya existe y está gitignoreada; basta activar Calendar API en el proyecto GCP `farmacia-9737f` y compartir el calendario con su `client_email`).
- `GCALENDAR_CALENDAR_ID`: id/email del calendario dedicado.
- Scope: `https://www.googleapis.com/auth/calendar`.

### Google Calendar (src/lib/gcalendar.ts)

- Token OAuth2: JWT RS256 firmado con `node:crypto` (SIN dependencias nuevas), POST a `https://oauth2.googleapis.com/token` (`grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer`). Cachear el token hasta 5 min antes de expirar.
- Funciones: `listarEventos(dia)`, `crearEvento(...)`, `borrarEvento(id)`, `obtenerEvento(id)`.
- Eventos: `start`/`end` con `dateTime` local + `timeZone: "Europe/Madrid"`; `summary: "Cita dermofarmacia — <nombre>"`; `description` con teléfono y fecha de creación; `extendedProperties.shared.origen = "web"` (orientativo, no crítico).
- Disponibilidad: para un día, listar eventos solapados y descartar las franjas de 30 min solapadas (cualquier evento manual de Paula también bloquea).
- Re-chequear franja libre justo antes de insertar (evita doble reserva por carrera).

### API

- `GET /api/citas?fecha=YYYY-MM-DD` (pública): franjas del día con `libre: boolean`.
- `POST /api/citas` (pública): `{nombre, telefono, fecha, hora}` → valida, re-chequea, crea evento → `{id}`.
- `GET /api/citas/[id]` (pública, id = secreto): detalle del evento para `/mis-citas`.
- `DELETE /api/citas/[id]` (pública, id = secreto): cancelar cita del cliente.
- Panel (cookie del panel, reutilizar `panelAutenticado()` de `src/lib/admin.ts`):
  - `GET /api/admin/citas`: próximos eventos.
  - `DELETE /api/admin/citas/[id]`: cancelar desde el panel.

### Páginas

- `/citas`: explicación breve + flujo: selector de día (próximos 14 días con horario) → rejilla de franjas → formulario nombre+teléfono → confirmar → pantalla de confirmación con código (id corto legible) y enlace a `/mis-citas`. Guarda el id en localStorage.
- `/mis-citas`: lista de ids guardados → detalle vía API → botón cancelar.
- Panel `/pedidos`: añadir pestaña «Citas» (junto a la de pedidos, misma cookie): lista de próximas citas con botón cancelar. Auto-refresh ya existente.

### Validación

- nombre no vacío; teléfono no vacío (mín. 9 dígitos); fecha dentro de ventana y con horario; hora = franja de 30 min válida y libre en el momento de insertar.
- Errores con status 4xx y mensaje claro; 503 si falta config de Google.

## No objetivos

- Sin pagos, sin email/push, sin chat.
- Sin sincronización inversa Firestore→Calendar (no hay Firestore).
- Gestión fina de asistentes/recurrencias: solo citas simples de 30 min.

## Pendiente del usuario (setup de Google, fuera del código)

1. Google Cloud Console (proyecto `farmacia-9737f`): activar Google Calendar API.
2. Crear calendario dedicado «Citas dermofarmacia» y compartirlo con el `client_email` de `serviceAccount.json` (permiso «hacer cambios en eventos compartidos»).
3. Definir `GCALENDAR_CALENDAR_ID` en `.env.local`.