import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';
import { glass, glassHover, tealBtn, WHATSAPP_NUMBER } from '../lib/constants';
import type { Lang } from '../lib/constants';
import { getContent } from '../getContent';

// The Web Application plan is the second card in every language's plan list.
const WEB_APP_PLAN_INDEX = 1;

// Project-based plans (by card position, same in every language) open WhatsApp
// with a ready message instead of the marketing-audit form, which asks
// ad/newsletter questions that don't suit someone buying a website or app.
// The message is always in English so it reads the same in the owner's inbox.
const WHATSAPP_PLAN_NAMES: Record<number, string> = {
  0: 'the Website Package',
  1: 'Web Application development',
};
const waLinkFor = (what: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in ${what}. Can we talk?`)}`;

export function Pricing({ lang = 'en', as = 'h2' }: { lang?: Lang; as?: 'h1' | 'h2' }) {
  const content = getContent(lang);
  const t = content.pricing;
  const { mostPopular, getStarted } = content.ui;
  const Heading = as;

  return (
    <section data-reveal id="pricing" className="py-16 lg:py-24" aria-labelledby="pricing-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Heading id="pricing-heading" className="text-3xl lg:text-4xl font-black tracking-tight mb-4">{t.title}</Heading>
          <p className="text-slate-600 text-base leading-relaxed">{t.description}</p>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto items-start">
          {t.plans.map((plan, idx) => (
            <article
              key={idx}
              className={`rounded-2xl p-7 relative overflow-hidden transition-all duration-300 flex flex-col ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-teal-500/20 to-cyan-500/10 border border-teal-500/40 shadow-xl shadow-teal-500/10 scale-[1.02]'
                  : `${glass} ${glassHover}`
              }`}
            >
              {plan.highlighted && (
                <>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/60 to-transparent" aria-hidden="true" />
                  <div className="inline-flex items-center gap-1.5 bg-teal-500/20 border border-teal-500/30 text-teal-600 px-3 py-1 rounded-full text-xs font-bold mb-5">
                    <Star className="w-3 h-3" aria-hidden="true" /> {mostPopular}
                  </div>
                </>
              )}
              <h3 className="text-lg font-black text-slate-900 mb-1">{plan.name}</h3>
              <p className="text-slate-600 text-sm mb-6">{plan.description}</p>
              <div className="mb-7">
                <span className="text-4xl font-black text-slate-900">{plan.currency}{plan.price}</span>
                {plan.period && <span className="text-slate-600 text-sm ml-1">/{plan.period}</span>}
              </div>
              <ul className="space-y-3 mb-6 flex-1" aria-label="Plan features">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              {plan.note && (
                <p className="text-xs text-slate-600 leading-relaxed bg-white border border-slate-200 rounded-xl px-4 py-3 mb-6">
                  {plan.note}
                </p>
              )}
              {idx === WEB_APP_PLAN_INDEX && (
                <Link
                  to="/services/web-app-development"
                  className="block text-center text-xs text-teal-600 hover:text-teal-600 underline underline-offset-2 mb-4"
                >
                  Learn more about web app development
                </Link>
              )}
              {(() => {
                const btnClass = `block w-full text-center py-3 rounded-xl text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-950 ${
                  plan.highlighted ? tealBtn : 'border border-slate-200 text-slate-900 hover:bg-slate-50 hover:border-slate-200'
                }`;
                const waPlan = WHATSAPP_PLAN_NAMES[idx];
                return waPlan ? (
                  <a href={waLinkFor(waPlan)} target="_blank" rel="noopener noreferrer" className={btnClass}>
                    {getStarted}
                  </a>
                ) : (
                  <Link to="/contact" className={btnClass}>
                    {getStarted}
                  </Link>
                );
              })()}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
