'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { hoyMadrid } from '@/lib/horario';
import { guardarIdLocal } from '@/lib/misCitas';
import type { DiaDisponible } from '@/lib/gcalendar';

const TEL_HREF = 'tel:+34915597857';
const TEL_TEXTO = '915 59 78 57';

const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

const formatearDia = (fecha: string) =>
  new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${fecha}T00:00:00Z`));

// Ficha compacta: día abreviado + número; el mes solo se muestra cuando cambia
// (la ventana es de ≤14 días, como mucho dos meses). Hoy se etiqueta explícitamente.
function etiquetaCorta(fecha: string, hoy: string, mostrarMes: boolean): string {
  if (fecha === hoy) return 'Hoy';
  const d = new Date(`${fecha}T00:00:00Z`);
  const base = `${DIAS_CORTOS[d.getUTCDay()]} ${d.getUTCDate()}`;
  return mostrarMes ? `${base} ${MESES_CORTOS[d.getUTCMonth()]}` : base;
}

function Telefono() {
  return (
    <p className="mt-4 text-ink-soft">
      ¿Prefieres hablar con la farmacia?{' '}
      <a href={TEL_HREF} className="font-bold text-carton underline">
        {TEL_TEXTO}
      </a>
    </p>
  );
}

export default function CitasClient() {
  const [dias, setDias] = useState<DiaDisponible[]>([]);
  const [dia, setDia] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(false);
  const [noDisponible, setNoDisponible] = useState(false);
  const [aviso, setAviso] = useState('');
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [version, setVersion] = useState(0);
  const [confirmada, setConfirmada] = useState<{ codigo: string; fecha: string; hora: string } | null>(null);
  const tituloConfirmacion = useRef<HTMLHeadingElement>(null);
  const avisoRef = useRef<HTMLParagraphElement>(null);

  // La disponibilidad de toda la ventana llega en una sola petición. Un error de
  // red/servidor se distingue de «no hay citas»: nunca se confunden entre sí.
  useEffect(() => {
    let activo = true;
    (async () => {
      setCargando(true);
      setErrorCarga(false);
      try {
        const res = await fetch('/api/citas');
        if (!activo) return;
        // Fail-closed: sin configuración de Google la API responde 503 y avisamos.
        if (res.status === 503) {
          setNoDisponible(true);
          setCargando(false);
          return;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { dias: DiaDisponible[] };
        setNoDisponible(false);
        setDias(data.dias);
        // Se conserva el día elegido si sigue teniendo horas; si no, el primer día
        // disponible. Nunca se preselecciona una hora.
        setDia(prev => (prev && data.dias.some(d => d.fecha === prev) ? prev : data.dias[0]?.fecha ?? null));
        setCargando(false);
      } catch {
        if (!activo) return;
        setErrorCarga(true);
        setCargando(false);
      }
    })();
    return () => {
      activo = false;
    };
  }, [version]);

  // Al confirmar, el foco salta al título.
  useEffect(() => {
    if (confirmada) tituloConfirmacion.current?.focus();
  }, [confirmada]);

  // En móvil el aviso puede quedar fuera de pantalla: se lleva a la vista.
  useEffect(() => {
    if (aviso && !cargando) avisoRef.current?.scrollIntoView({ block: 'nearest' });
  }, [aviso, cargando]);

  const hoy = hoyMadrid();
  const franjasDia = dias.find(d => d.fecha === dia)?.franjas ?? [];

  function elegirDia(fecha: string) {
    if (fecha === dia) return;
    setDia(fecha);
    setSeleccion(null);
    setAviso('');
  }

  function elegirHora(hora: string) {
    setSeleccion(hora);
    setAviso('');
  }

  async function reservar(e: React.FormEvent) {
    e.preventDefault();
    if (!dia || !seleccion || enviando) return;
    setEnviando(true);
    setAviso('');
    try {
      const res = await fetch('/api/citas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, telefono, fecha: dia, hora: seleccion }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        // 409: la franja se ocupó mientras rellenabas el formulario. Se conservan
        // los datos, se refresca la disponibilidad y se invita a elegir otra hora.
        if (res.status === 409) {
          setAviso(data?.error ?? 'Esa franja ya no está libre. Elige otra hora.');
          setSeleccion(null);
          setVersion(v => v + 1);
        } else {
          setAviso(data?.error ?? 'No se pudo crear la cita.');
        }
        return;
      }
      guardarIdLocal(data.id);
      setConfirmada({ codigo: data.codigo, fecha: dia, hora: seleccion });
    } catch {
      setAviso('No se pudo crear la cita. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setEnviando(false);
    }
  }

  function nuevaReserva() {
    setConfirmada(null);
    setNombre('');
    setTelefono('');
    setSeleccion(null);
    setAviso('');
    setVersion(v => v + 1);
  }

  if (confirmada) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 md:px-8 md:py-16">
        <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
        <h1
          ref={tituloConfirmacion}
          tabIndex={-1}
          className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]"
        >
          Cita confirmada
        </h1>
        <div className="mt-8 rounded-[28px] border-2 border-ink/15 bg-board-2 p-6">
          <p className="text-ink-soft">Tu cita es el</p>
          <p className="mt-1 font-display text-3xl font-extrabold uppercase text-ink [font-stretch:72%]">
            {formatearDia(confirmada.fecha)} · {confirmada.hora}
          </p>
          <p className="mt-6 text-ink-soft">Tu código:</p>
          <p className="mt-1 font-display text-4xl font-extrabold tracking-widest text-carton">{confirmada.codigo}</p>
          <p className="mt-6 text-sm text-ink-soft">
            Guardado en este dispositivo. Puedes consultarla o cancelarla en «Mis citas».
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/mis-citas" className="btn-signal">
              Mis citas
            </Link>
            <button type="button" onClick={nuevaReserva} className="btn-quiet">
              Reservar otra
            </button>
          </div>
        </div>
      </div>
    );
  }

  const mensajeAviso = aviso && (
    <p ref={avisoRef} role="alert" className="mt-4 text-sm font-bold text-alert">
      {aviso}
    </p>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
      <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">Citas</h1>
      <p className="mt-2 text-ink-soft">
        Asesoramiento dermofarmacéutico de 30 minutos con Paula, gratis y sin compromiso. Elige día y hora; la cita
        queda guardada en este dispositivo. ¿Ya reservaste?{' '}
        <Link href="/mis-citas" className="font-bold text-carton underline">
          Mis citas
        </Link>
        .
      </p>

      {noDisponible ? (
        <div className="mt-10 rounded-[28px] border-2 border-dashed border-ink/20 p-10 text-center">
          <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">
            Reserva no disponible
          </p>
          <p className="mt-2 text-ink-soft">
            La reserva online no está disponible ahora mismo. Puedes pasar por la farmacia o probar más tarde.
          </p>
          <Telefono />
        </div>
      ) : errorCarga ? (
        <div className="mt-10 rounded-[28px] border-2 border-dashed border-ink/20 p-10 text-center">
          <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">
            No se pudo cargar la disponibilidad
          </p>
          <p className="mt-2 text-ink-soft">
            Hubo un problema de conexión o del servidor. Esto no significa que no queden citas.
          </p>
          <div className="mt-4">
            <button type="button" onClick={() => setVersion(v => v + 1)} className="btn-quiet">
              Reintentar
            </button>
          </div>
          <Telefono />
        </div>
      ) : cargando ? (
        <p className="mt-10 font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Cargando…</p>
      ) : dias.length === 0 ? (
        <div className="mt-10 rounded-[28px] border-2 border-dashed border-ink/20 p-10 text-center">
          <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">
            No hay días disponibles
          </p>
          <p className="mt-2 text-ink-soft">
            Ahora mismo no hay días con horas libres en las próximas dos semanas. Llámanos y te ayudamos.
          </p>
          <Telefono />
        </div>
      ) : (
        <>
          <fieldset className="mt-8 min-w-0">
            <legend className="mb-3 text-sm font-bold text-ink">Día de la cita</legend>
            <div className="flex flex-wrap gap-2">
              {dias.map((d, i) => {
                const mes = new Date(`${d.fecha}T00:00:00Z`).getUTCMonth();
                const mesAnterior = i > 0 ? new Date(`${dias[i - 1].fecha}T00:00:00Z`).getUTCMonth() : null;
                return (
                  <button
                    key={d.fecha}
                    type="button"
                    onClick={() => elegirDia(d.fecha)}
                    aria-pressed={dia === d.fecha}
                    aria-label={d.fecha === hoy ? `Hoy, ${formatearDia(d.fecha)}` : formatearDia(d.fecha)}
                    className="chip text-sm"
                  >
                    {dia === d.fecha && <span aria-hidden="true">✓&nbsp;</span>}
                    {etiquetaCorta(d.fecha, hoy, mesAnterior === null || mes !== mesAnterior)}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Sin hora elegida (409) el aviso va junto a las horas; si no, junto al botón. */}
          {!seleccion && mensajeAviso}

          {dia && (
            <fieldset className="mt-6 min-w-0">
              <legend className="mb-3 text-sm font-bold text-ink">Hora</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {franjasDia.map(hora => (
                  <button
                    key={hora}
                    type="button"
                    onClick={() => elegirHora(hora)}
                    aria-pressed={seleccion === hora}
                    className="chip text-sm"
                  >
                    {seleccion === hora && <span aria-hidden="true">✓&nbsp;</span>}
                    {hora}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <form onSubmit={reservar} className="mt-8 rounded-[28px] border-2 border-ink/15 bg-board-2 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="nombre" className="block text-sm font-bold text-ink">
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  autoComplete="name"
                  className="mt-2 w-full rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 text-ink focus:border-carton focus:outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="telefono" className="block text-sm font-bold text-ink">
                  Teléfono
                </label>
                <input
                  id="telefono"
                  type="tel"
                  value={telefono}
                  onChange={e => setTelefono(e.target.value)}
                  autoComplete="tel"
                  inputMode="tel"
                  className="mt-2 w-full rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 text-ink focus:border-carton focus:outline-none"
                  required
                />
              </div>
            </div>
            {seleccion && mensajeAviso}
            <button
              type="submit"
              disabled={!seleccion || enviando || !dia}
              className="btn-signal mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando ? 'Reservando…' : seleccion ? `Reservar ${seleccion}` : 'Elige una franja horaria'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}