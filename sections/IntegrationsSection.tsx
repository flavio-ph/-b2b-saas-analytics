
import React from 'react';
import { motion } from 'framer-motion';
import { INTEGRATIONS } from '../constants';

const IntegrationsSection: React.FC = () => {
  return (
    <section id="integrations" className="py-24 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Integra com o que você já usa</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Sincronize seus dados em segundos. Sem código, sem dor de cabeça.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {INTEGRATIONS.map((integration, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <img 
                  src={integration.logo} 
                  alt={integration.name} 
                  className="max-w-full max-h-full opacity-70 hover:opacity-100 transition-all dark:invert dark:brightness-200"
                  onError={(e) => {
                    // Fallback visual caso a imagem falhe
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${integration.name}&background=6366f1&color=fff&bold=true`;
                  }}
                />
              </div>
              <span className="font-semibold text-sm text-slate-600 dark:text-slate-400">{integration.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center justify-center gap-2 mx-auto transition-all group">
            Ver todas as 50+ integrações
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
