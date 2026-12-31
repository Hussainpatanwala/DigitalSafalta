import { glass } from '../lib/constants';
import type { Lang } from '../lib/constants';
import { getContent } from '../getContent';

export function PlatformMetrics({ lang = 'en' }: { lang?: Lang }) {
  const metrics = getContent(lang).platformMetrics;
  return (
    <section data-reveal className="py-14" aria-label="Platform metrics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-2xl py-10 px-8 ${glass}`}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" role="list">
            {metrics.map((metric, idx) => (
              <div key={idx} className="text-center" role="listitem">
                <div className="text-4xl lg:text-5xl font-black text-slate-900 mb-2">{metric.value}</div>
                <div className="text-slate-600 text-sm font-medium">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
