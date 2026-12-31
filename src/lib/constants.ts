export const PHONE_NUMBER    = '+919029467352';
export const WHATSAPP_NUMBER = '919029467352';

export const glass      = 'bg-white border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)]';
export const glassHover = 'hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_18px_40px_-16px_rgba(15,23,42,0.22)] hover:-translate-y-1 transition-all duration-300';
export const tealBtn    = 'bg-gradient-to-r from-teal-500 via-orange-400 to-cyan-500 text-white font-bold shadow-[0_10px_30px_-10px_rgba(233,67,110,0.55)] hover:shadow-[0_16px_36px_-10px_rgba(233,67,110,0.6)] hover:-translate-y-0.5 transition-all duration-200';
export const inputCls   = 'w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed';

export type Lang = 'en' | 'hi' | 'mr';

export interface FormData {
  first_name: string;
  last_name: string;
  company_name: string;
  email: string;
  phone: string;
  website_url: string;
  // Stored as 'yes' | 'no' | '' in form state (radio-driven, so native `required`
  // validation works); converted to real booleans right before the API call.
  runs_paid_ads: string;
  sends_newsletters: string;
  posts_social_regularly: string;
  main_marketing_channel: string;
  has_customer_database: string;
  uses_data_for_winback: string;
}
export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';
