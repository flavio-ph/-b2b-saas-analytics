
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">MetricFlow</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              Ajudando startups de todo o mundo a entender seus usuários e crescer de forma sustentável através de dados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-colors">
                 {/* Social Icon Placeholder */}
                 <span className="font-bold text-xs">X</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-colors">
                 <span className="font-bold text-xs">LN</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-colors">
                 <span className="font-bold text-xs">GH</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Produto</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Funcionalidades</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Integrações</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Empresa</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Termos</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-200 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 MetricFlow Analytics. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Feito com <span className="text-rose-500">❤</span> para o ecossistema de startups.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
