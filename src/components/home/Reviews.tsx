import ReviewsCarousel from '@/components/home/ReviewsCarousel';

// Reseñas reales de Google (todas de 5 estrellas). Para añadir otra, copia un objeto con el nombre, la fecha y el texto literal.
const REVIEWS = [
  {
    name: 'Lucia',
    date: '2026-05-07',
    avatar: '/resenas/lucia.png',
    text: 'Vivo por la zona de Argüelles y desde que descubrí esta farmacia no voy a otra. Jose María me ha asesorado varias veces con dudas sobre medicación y siempre con mucha paciencia y profesionalidad. Se nota que tienen experiencia y vocación de servicio.',
  },
  {
    name: 'Mani',
    date: '2026-05-05',
    avatar: '/resenas/mani.png',
    text: 'Muy buena atención y trato cercano. Fui con dudas sobre qué tomar para una contractura muscular y me explicaron todo con mucha claridad, resolviendo mis preguntas con calma y profesionalidad.',
  },
  {
    name: 'sebas cañadilla gallego',
    date: '2026-04-27',
    avatar: '/resenas/sebas.png',
    text: 'Para mí es la mejor farmacia en Argüelles sin duda. Llevo tiempo yendo y siempre recibo una atención muy cercana. Lucía suele atenderme y se toma el tiempo necesario para explicarte todo con calma, algo que se agradece muchísimo. No es la típica farmacia donde te despachan rápido, aquí realmente se preocupan por ayudarte.',
  },
  {
    name: 'Lidia Lopez Segovia',
    date: '2026-04-16',
    avatar: '/resenas/lidia.png',
    text: 'Destaco la amabilidad del personal y la confianza que transmiten. Tenía dudas sobre qué producto era más adecuado para una irritación ocular y me aconsejaron muy bien, explicándomelo todo de forma clara y con mucho criterio.',
  },
  {
    name: 'L',
    date: '2025-08-22',
    avatar: '/resenas/l.png',
    text: 'Desde que ha cambiado de dueños funciona muy bien.',
  },
];

const relative = new Intl.RelativeTimeFormat('es');

function timeAgo(date: string) {
  const days = Math.floor((Date.now() - Date.parse(date)) / 86_400_000);
  if (days >= 365) return relative.format(-Math.floor(days / 365), 'year');
  if (days >= 30) return relative.format(-Math.min(11, Math.round(days / 30)), 'month');
  return relative.format(-days, 'day');
}

export default function Reviews() {
  return (
    <section id="resenas" aria-labelledby="resenas-title" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[76rem] px-4 md:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-carton">Testimonios</p>
          <h2
            id="resenas-title"
            className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] normal-case leading-tight text-ink [font-stretch:normal]"
          >
            Lo que dicen nuestros pacientes
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">Esto es lo que más valoran quienes nos eligen.</p>
        </div>
        <ReviewsCarousel reviews={REVIEWS.map(({ date, ...r }) => ({ ...r, when: timeAgo(date) }))} />
      </div>
    </section>
  );
}
