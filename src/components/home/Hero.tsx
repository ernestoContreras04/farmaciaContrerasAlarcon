import Image from 'next/image';
import Link from 'next/link';
import Picto from '@/components/ui/Picto';
import FoilPointer from './FoilPointer';

// Decorative blister sheet: rows of capsule pockets, some still holding a tablet.
const ROWS = 4;
const COLS = 10;
const EMPTY = new Set(['1-3', '2-6', '0-8', '3-1']);

// Torn foil left at the rim of the opened pocket: [edge, position %, size px]
const PETALS: [string, number, number][] = [
  ['top', 14, 26], ['top', 41, 18], ['top', 72, 30], ['top', 90, 16],
  ['bottom', 22, 22], ['bottom', 58, 28], ['bottom', 84, 18],
  ['left', 30, 20], ['left', 68, 26], ['right', 24, 22], ['right', 62, 18],
];

const PETAL_CLIP: Record<string, string> = {
  top: 'polygon(0 0, 100% 0, 45% 100%)',
  bottom: 'polygon(0 100%, 100% 100%, 60% 0)',
  left: 'polygon(0 0, 0 100%, 100% 40%)',
  right: 'polygon(100% 0, 100% 100%, 0 55%)',
};

const SHARDS = [
  { dx: '-170px', dy: '-120px', rot: '-140deg', w: 26 },
  { dx: '190px', dy: '-90px', rot: '120deg', w: 20 },
  { dx: '-210px', dy: '60px', rot: '200deg', w: 18 },
  { dx: '230px', dy: '110px', rot: '-90deg', w: 24 },
  { dx: '-40px', dy: '-190px', rot: '80deg', w: 16 },
  { dx: '60px', dy: '200px', rot: '-210deg', w: 22 },
  { dx: '-120px', dy: '180px', rot: '160deg', w: 14 },
];

function BlisterSheet() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[68%] top-[24%] w-[1000px] -translate-x-1/2 -translate-y-1/2 md:left-[74%] md:top-[70%] md:w-[110vw] md:min-w-[1100px] lg:top-[68%]"
    >
      <div className="hero-sheet foil rounded-[44px] p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] md:p-9">
        <div className="grid gap-x-0 gap-y-6" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {Array.from({ length: ROWS * COLS }, (_, i) => {
            const r = Math.floor(i / COLS);
            const c = i % COLS;
            const empty = EMPTY.has(`${r}-${c}`);
            return (
              <div
                key={i}
                className={`flex items-center justify-center px-3 ${c % 2 === 1 && c < COLS - 1 ? 'border-r-2 border-dashed border-foil-lo/50' : ''}`}
              >
                <div className={`pocket flex aspect-[2.3/1] w-full items-center justify-center ${empty ? 'pocket-empty' : ''}`}>
                  {!empty && (
                    <span className="block h-[46%] w-[72%] rounded-full bg-board shadow-[inset_0_-4px_6px_rgb(16_35_26/0.16),0_2px_3px_rgb(16_35_26/0.2)]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <FoilPointer className="carton on-carton relative isolate overflow-hidden">
      <section aria-labelledby="hero-title" className="relative flex min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-4.5rem)]">
        {/* Real photo of the shelves under a green wash, so the pharmacy reads as a place */}
        <Image
          src="/farmacia-en-arguelles.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgb(7 63 38 / 0.9) 0%, rgb(11 93 55 / 0.66) 52%, rgb(11 93 55 / 0.5) 100%)',
          }}
        />
        <BlisterSheet />

        <div className="relative mx-auto grid w-full max-w-[90rem] grid-cols-1 content-end gap-6 px-4 pb-6 pt-10 md:px-8 md:pb-12 lg:grid-cols-12 lg:content-center lg:items-end lg:py-16">
          {/* The popped pocket */}
          <div className="foil relative rounded-[40px] p-2.5 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.6)] lg:col-span-6 md:rounded-[52px] md:p-3.5">
            <div className="board relative overflow-hidden rounded-[32px] px-6 pb-6 pt-8 shadow-[inset_0_4px_14px_rgb(16_35_26/0.14)] md:rounded-[40px] md:px-12 md:pb-12 md:pt-14">
              <h1
                id="hero-title"
                className="rise-in text-[clamp(3rem,11vw,6rem)] text-ink lg:text-[clamp(3rem,6.4vw,6rem)]"
                style={{ '--d': '900ms' } as React.CSSProperties}
              >
                Farmacia
                <span className="block text-carton">Contreras Alarcón</span>
              </h1>
              <p
                className="rise-in mt-5 max-w-[34ch] text-lg leading-snug text-ink-soft md:text-xl"
                style={{ '--d': '1000ms' } as React.CSSProperties}
              >
                Elige en el catálogo, envíanos el pedido por WhatsApp y recógelo en la farmacia, en Argüelles.
              </p>
              <div
                className="rise-in mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6"
                style={{ '--d': '1100ms' } as React.CSSProperties}
              >
                <Link href="/catalogo" className="btn-signal w-full text-xl sm:w-auto">
                  Haz tu pedido
                  <Picto name="flecha" className="h-6 w-6" strokeWidth={2.25} />
                </Link>
                <Link href="#pedido" className="inline-flex min-h-11 items-center self-center font-bold text-carton sm:self-auto">
                  <span className="link-draw">Cómo funciona</span>
                </Link>
              </div>
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-2.5 overflow-hidden rounded-[32px] md:inset-3.5 md:rounded-[40px]">
              {PETALS.map(([edge, pos, size], i) => {
                const along = edge === 'top' || edge === 'bottom' ? { left: `${pos}%` } : { top: `${pos}%` };
                return (
                  <span
                    key={i}
                    className="foil absolute block"
                    style={{
                      [edge]: 0,
                      ...along,
                      width: size,
                      height: Math.round(size * 0.8),
                      clipPath: PETAL_CLIP[edge],
                    }}
                  />
                );
              })}
            </div>

            {/* Foil that bursts open on load (motion only) */}
            <div aria-hidden="true" className="burst-cover pointer-events-none absolute inset-2.5 md:inset-3.5">
              <div className="foil burst-mask h-full w-full rounded-[32px] md:rounded-[40px]" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[55%]">
              {SHARDS.map((s, i) => (
                <span
                  key={i}
                  className="shard foil absolute left-0 top-0"
                  style={
                    {
                      '--dx': s.dx,
                      '--dy': s.dy,
                      '--rot': s.rot,
                      width: s.w,
                      height: s.w,
                      clipPath: 'polygon(0 0, 100% 30%, 40% 100%)',
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>

          {/* Hours stamped like a lot code */}
          <div className="stamp-hit -rotate-3 order-first justify-self-start lg:order-none lg:col-span-4 lg:col-start-9 lg:mb-8 lg:justify-self-end">
            <p className="sr-only">Horario: de lunes a viernes, de 9:00 a 21:00. Sábados, de 9:30 a 14:00.</p>
            <div
              aria-hidden="true"
              className="stamp rounded-xl border-2 border-foil-hi/80 bg-carton-deep/85 px-4 py-3 text-[1.05rem] text-foil-hi md:px-5 md:py-4 md:text-[1.35rem]"
            >
              <div className="flex gap-4">
                <span className="text-mint">Lote</span>
                <span>Argüelles</span>
              </div>
              <div>L–V 09:00–21:00</div>
              <div>Sáb 09:30–14:00</div>
            </div>
          </div>
        </div>
      </section>
    </FoilPointer>
  );
}
