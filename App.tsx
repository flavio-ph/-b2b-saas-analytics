
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import DashboardPreview from './sections/DashboardPreview';
import Features from './sections/Features';
import IntegrationsSection from './sections/IntegrationsSection';
import Pricing from './sections/Pricing';
import Footer from './sections/Footer';
import { Theme } from './types';

const App: React.FC = () => {
  // Inicializa com base na preferência do sistema ou padrão 'dark'
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme') as Theme;
      if (saved) return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen transition-colors duration-500 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <DashboardPreview theme={theme} />
        <IntegrationsSection />
        <Features />
        <Pricing />
      </main>

      <Footer />
    </div>
  );
};

export default App;
