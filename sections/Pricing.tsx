
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Planos que crescem com você</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10">Escolha o plano perfeito para o estágio atual da sua startup.</p>
          
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Mensal</span>
            <button 
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-8 bg-slate-200 dark:bg-slate-800 rounded-full relative p-1 transition-colors"
            >
              <motion.div 
                animate={{ x: billingCycle === 'monthly' ? 0 : 24 }}
                className="w-6 h-6 bg-indigo-600 rounded-full shadow-lg"
              />
            </button>
            <span className={`text-sm font-bold ${billingCycle === 'yearly' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Anual (2 meses grátis)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <div 
              key={i} 
              className={`relative p-8 rounded-3xl flex flex-col transition-all duration-300 ${
                plan.highlighted 
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-2xl scale-105 z-10 border-4 border-indigo-600' 
                : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-amber-400 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Popular</span>
              )}
              <h3 className="text-xl font-extrabold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-8 ${plan.highlighted ? 'text-indigo-100' : 'text-slate-500'}`}>{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-black">
                  R$ {billingCycle === 'monthly' ? plan.price : Math.floor(plan.price * 0.8)}
                </span>
                <span className={`text-sm ${plan.highlighted ? 'text-indigo-100' : 'text-slate-500'}`}>/mês</span>
              </div>

              <div className="flex-grow space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <svg className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? 'text-amber-400' : 'text-indigo-600'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all active:scale-95 ${
                plan.highlighted 
                ? 'bg-white text-indigo-600 dark:text-indigo-600 hover:bg-slate-50' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}>
                Escolher {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
