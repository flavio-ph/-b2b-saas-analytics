
import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';
import { MOCK_CHART_DATA } from '../constants';
import { Theme } from '../types';

interface DashboardPreviewProps {
  theme?: Theme;
}

const DashboardPreview: React.FC<DashboardPreviewProps> = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipText = isDark ? '#f8fafc' : '#0f172a';

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative glass rounded-3xl p-4 md:p-8 shadow-2xl overflow-hidden border transition-colors duration-500"
        >
          {/* Dashboard Header Bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
            <div>
              <h3 className="text-2xl font-bold">Overview de Crescimento</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Dados em tempo real • Atualizado agora</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700">Últimos 6 meses</div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-colors">Exportar PDF</button>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { label: 'MRR Total', value: 'R$ 18.900', trend: '+12.5%', color: 'text-indigo-600' },
              { label: 'Usuários Ativos', value: '5.602', trend: '+8.2%', color: 'text-emerald-500' },
              { label: 'Churn Rate', value: '0.9%', trend: '-2.1%', color: 'text-rose-500' },
              { label: 'LTV Médio', value: 'R$ 1.450', trend: '+4.3%', color: 'text-indigo-600' },
            ].map((metric, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-2">{metric.label}</p>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-extrabold">{metric.value}</span>
                  <span className={`text-sm font-bold ${metric.color}`}>{metric.trend}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[400px]">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
               <h4 className="text-sm font-bold mb-6 text-slate-500 dark:text-slate-500 uppercase">Receita Recorrente Mensal (MRR)</h4>
               <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={MOCK_CHART_DATA}>
                  <defs>
                    <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      backgroundColor: tooltipBg,
                      color: tooltipText,
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
                    }}
                    itemStyle={{ color: '#4f46e5' }}
                  />
                  <Area type="monotone" dataKey="mrr" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorMrr)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
              <h4 className="text-sm font-bold mb-6 text-slate-500 dark:text-slate-500 uppercase">Taxa de Churn por Mês</h4>
              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={MOCK_CHART_DATA}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: 'transparent'}} 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      backgroundColor: tooltipBg,
                      color: tooltipText,
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
                    }}
                  />
                  <Bar dataKey="churn" radius={[4, 4, 0, 0]}>
                    {MOCK_CHART_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.churn > 2 ? '#f43f5e' : '#10b981'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
