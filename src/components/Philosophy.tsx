import { glass, glassHover } from '../lib/constants';
import type { Lang } from '../lib/constants';
import { getContent } from '../getContent';

export function Philosophy({ lang = 'en', as = 'h2' }: { lang?: Lang; as?: 'h1' | 'h2' }) {
  const t = getContent(lang).philosophy;
  const Heading = as;

  return (
    <section data-reveal className="py-16 lg:py-24" aria-labelledby="philosophy-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading id="philosophy-heading" className="text-3xl lg:text-4xl font-black text-center mb-14 tracking-tight">{t.title}</Heading>
        <div className="grid md:grid-cols-3 gap-6">
          {t.principles.map((p, idx) => (
            <article key={idx} className={`rounded-2xl p-7 relative overflow-hidden ${glass} ${glassHover}`}>
              <div className="absolute top-4 right-5 text-7xl font-black text-slate-900/4 leading-none select-none" aria-hidden="true">{p.number}</div>
              <div className="relative z-10">
                <span className="inline-block text-xs font-bold tracking-widest uppercase text-teal-600 mb-3">{p.number}</span>
                <h3 className="text-lg font-black text-slate-900 mb-3">{p.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
