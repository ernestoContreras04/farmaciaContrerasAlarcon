'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { borrarIdLocal, leerIdsLocales } from '@/lib/misCitas';
import type { CitaResumen } from '@/lib/gcalendar';

const formatearDia = (fecha: string) =>
  new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${fecha}T00:00:00Z`));

export default function MisCitasPage() {
  const [citas, setCitas] = useState<CitaResumen[] | null>(null);
  const [cancelando, setCancelando] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    const ids = leerIdsLocales();
    const resultados = await Promise.allSettled(
      ids.map(id =>
        fetch(`/api/citas/${id}`).then(async r => (r.ok ? ((await r.json()).cita as CitaResumen) : null))
      )
    );
    // Las citas que ya no existen en el calendario (canceladas o movidas) se descartan en silencio.
    setCitas(
      resultados
        .filter((r): r is PromiseFulfilledResult<CitaResumen | null> => r.status === 'fulfilled')
        .map(r => r.value)
        .filter((c): c is CitaResumen => c !== null)
        .sort((a, b) => `${a.fecha}T${a.hora}`.localeCompare(`${b.fecha}T${b.hora}`))
    );
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  async function cancelar(id: string) {
    if (!window.confirm('¿Cancelar esta cita?')) return;
    setCancelando(id);
    await fetch(`/api/citas/${id}`, { method: 'DELETE' }).catch(() => null);
    borrarIdLocal(id);
    setCancelando(null);
    await cargar();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
      <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">Mis citas</h1>
      <p className="mt-2 text-ink-soft">
        Las citas de este dispositivo. Si borras los datos del navegador o cambias de dispositivo, no aparecerán aquí.
      </p>

      {citas === null ? (
        <p className="mt-10 font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Cargando…</p>
      ) : citas.length === 0 ? (
        <div className="mt-10 rounded-[28px] border-2 border-dashed border-ink/20 p-10 text-center">
          <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Aún no hay citas</p>
          <p className="mt-2 text-ink-soft">Cuando reserves un asesoramiento, aparecerá aquí.</p>
          <Link href="/citas" className="btn-signal mt-6">
            Pedir cita
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {citas.map(c => (
            <li
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border-2 border-ink/15 bg-board-2 p-5"
            >
              <div className="min-w-0">
                <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">
                  {formatearDia(c.fecha)} · {c.hora}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {c.nombre}
                  {c.telefono && <> · {c.telefono}</>}
                  {c.codigo && <> · código {c.codigo}</>}
                </p>
              </div>
              <button
                type="button"
                onClick={() => cancelar(c.id)}
                disabled={cancelando === c.id}
                className="btn-quiet btn-sm shrink-0 text-alert disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cancelando === c.id ? 'Cancelando…' : 'Cancelar'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}