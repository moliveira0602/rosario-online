import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type View = 'inicio' | 'misterios' | 'guia' | 'comunidade';

const Icon = ({ name, className = '' }: { name: string, className?: string }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

const playBellSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const audioCtx = new AudioContext();
    const frequencies = [523.25, 1046.50, 1569.75]; // C5, C6, G6
    frequencies.forEach((freq, index) => {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
      const decay = 1.5 - (index * 0.2);
      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.2 / (index + 1), audioCtx.currentTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + decay);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + decay);
    });
  } catch (e) {
    console.error("Audio playback failed", e);
  }
};

const AVE_MARIA_NUMBERS = ['Primeira', 'Segunda', 'Terceira', 'Quarta', 'Quinta', 'Sexta', 'Sétima', 'Oitava', 'Nona', 'Décima'];

const PRAYER_STEPS = [
  { id: 0, type: 'pai-nosso', title: 'Pai Nosso', text: '"Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu."', subtitle: 'O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
  ...AVE_MARIA_NUMBERS.map((num, i) => ({ id: i + 1, type: 'ave-maria', title: `${num} Ave Maria`, text: '"Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus."', subtitle: 'Santa Maria, Mãe de Deus, rogai por nós pecadores, agora e na hora da nossa morte. Amém.' })),
  { id: 11, type: 'gloria', title: 'Glória ao Pai', text: '"Glória ao Pai, ao Filho e ao Espírito Santo."', subtitle: 'Como era no princípio, agora e sempre. Amém. Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o Céu e socorrei principalmente as que mais precisarem.' }
];

const MYSTERIES_DATA: Record<string, { title: string, img: string }> = {
  'gozosos': { title: 'Mistérios Gozosos', img: 'https://picsum.photos/seed/gozosos/800/600?blur=2' },
  'luminosos': { title: 'Mistérios Luminosos', img: 'https://picsum.photos/seed/luminosos/800/600?blur=2' },
  'dolorosos': { title: 'Mistérios Dolorosos', img: 'https://picsum.photos/seed/dolorosos/800/600?blur=2' },
  'gloriosos': { title: 'Mistérios Gloriosos', img: 'https://picsum.photos/seed/gloriosos/800/600?blur=2' },
};

const BEAD_POSITIONS = [
  { top: '0%', left: '50%' }, { top: '7%', left: '78%' }, { top: '25%', left: '94%' },
  { top: '50%', left: '100%' }, { top: '75%', left: '94%' }, { top: '93%', left: '78%' },
  { top: '100%', left: '50%' }, { top: '93%', left: '22%' }, { top: '75%', left: '6%' },
  { top: '50%', left: '0%' }, { top: '25%', left: '6%' }, { top: '7%', left: '22%' },
];

function Header({ currentView, setCurrentView, isDarkMode, toggleDarkMode, isSoundEnabled, toggleSound, isHidden }: { currentView: View, setCurrentView: (v: View) => void, isDarkMode: boolean, toggleDarkMode: () => void, isSoundEnabled: boolean, toggleSound: () => void, isHidden: boolean }) {
  const navItems: {id: View, label: string}[] = [
    { id: 'inicio', label: 'Início' }, { id: 'misterios', label: 'Mistérios' },
    { id: 'guia', label: 'Guia' }, { id: 'comunidade', label: 'Comunidade' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border-b border-black/5 dark:border-white/5 transform-gpu transition-transform duration-300 ${currentView === 'guia' && isHidden ? '-translate-y-full' : 'translate-y-0'}`}>
      <div className="flex items-center gap-4 cursor-pointer" onClick={() => setCurrentView('inicio')}>
        <div className="size-6 text-primary">
          <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z"></path></svg>
        </div>
        <h2 className="text-elegant-blue dark:text-celestial-white text-xl font-bold tracking-tight font-display">Meu Rosário</h2>
      </div>
      <div className="flex items-center gap-8">
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setCurrentView(item.id)} className={`text-sm font-medium transition-colors tracking-wide ${currentView === item.id ? 'text-primary font-bold' : 'text-elegant-blue/60 dark:text-celestial-white/60 hover:text-primary'}`}>
              {item.label}
            </button>
          ))}
        </nav>
        
        <div onClick={toggleSound} className="hidden md:flex items-center gap-3 bg-white/40 dark:bg-slate-800/40 border border-black/5 dark:border-white/5 px-4 py-2 rounded-full cursor-pointer hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors shadow-sm">
          <Icon name={isSoundEnabled ? "notifications_active" : "notifications_off"} className="text-primary text-sm" />
          <span className="text-[10px] tracking-[0.15em] uppercase font-bold text-elegant-blue/70 dark:text-celestial-white/70">
            Som de Sino {isSoundEnabled ? 'Ativo' : 'Inativo'}
          </span>
          <div className="w-10 h-5 bg-black/5 dark:bg-white/5 rounded-full relative p-0.5 border border-primary/20 transition-colors">
            <div className={`w-3.5 h-3.5 bg-primary rounded-full absolute top-0.5 shadow-sm transition-all duration-300 ${isSoundEnabled ? 'right-0.5' : 'left-0.5'}`}></div>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={toggleDarkMode} className="flex items-center justify-center rounded-full h-10 w-10 bg-white/60 dark:bg-slate-800/60 border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-slate-800 transition-all text-primary shadow-sm">
            <Icon name={isDarkMode ? 'light_mode' : 'dark_mode'} className="text-xl" />
          </button>
          <button className="flex items-center justify-center rounded-full h-10 w-10 bg-white/60 dark:bg-slate-800/60 border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-slate-800 transition-all text-elegant-blue/60 dark:text-celestial-white/60 shadow-sm">
            <Icon name="person" className="text-xl" />
          </button>
        </div>
      </div>
    </header>
  );
}

function LandingView({ onNavigate }: { onNavigate: (v: View) => void }) {
  return (
    <div className="w-full pt-24">
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em]">
            <Icon name="church" className="text-sm" /> Espiritualidade Diária
          </div>
          <h2 className="text-6xl md:text-7xl font-display font-medium text-elegant-blue dark:text-celestial-white leading-tight">
            Oração que Transforma
          </h2>
          <p className="text-xl md:text-2xl text-elegant-blue/60 dark:text-celestial-white/60 font-display italic max-w-2xl mx-auto">
            "Onde dois ou três estiverem reunidos em meu nome, ali estou eu no meio deles."
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <button onClick={() => onNavigate('misterios')} className="flex items-center gap-3 px-10 py-5 rounded-full bg-primary text-white text-sm font-bold tracking-[0.1em] uppercase shadow-[0_15px_30px_rgba(184,134,11,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all border border-white/50">
              <span>Iniciar Rosário do Dia</span>
              <Icon name="auto_awesome" />
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 space-y-24 pb-24">
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="space-y-2">
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Mistério de Hoje</span>
              <h3 className="text-4xl font-display font-bold text-elegant-blue dark:text-celestial-white">Mistérios Gozosos</h3>
            </div>
            <p className="text-lg text-elegant-blue/70 dark:text-celestial-white/70 leading-relaxed max-w-lg">
              Hoje contemplamos o nascimento e a infância de Jesus. Através destes mistérios, renovamos nossa alegria e nossa entrega confiante aos planos de Deus.
            </p>
            <div className="grid grid-cols-1 gap-4 pt-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-black/5 dark:border-white/5 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">1</div>
                <span className="font-medium text-elegant-blue dark:text-celestial-white">A Anunciação do Anjo Gabriel</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-black/5 dark:border-white/5 shadow-sm opacity-60">
                <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center text-elegant-blue/50 dark:text-celestial-white/50 font-bold">2</div>
                <span className="font-medium text-elegant-blue dark:text-celestial-white">A Visitação de Maria a Isabel</span>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group border border-black/5 dark:border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-elegant-blue/80 via-transparent to-transparent z-10"></div>
              <div className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 absolute inset-0" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA2XIECeYbDOPmj0YfY8jvE63psYEdFMPt0eRWAg7VNlqUYKnmO0RVx5w7VqpQlvH5GHLKFvqJ6xiVyJmzxnBAAZjbE2IIhJzImc2MWSu23byH9ALqdsBISKdLr8KFypMTNrP-YW0eW5gS28VJNTllMPm2ya6EBaD6G0Qz2zw8RQ7hw1cxMRT5W2YNe-E0FSkd_35qBFD0jl6EbX391zk-fSNaWpVtVqL8NvpszKtgjzFEwwChkQnBV4VZh9tqfnNpgtXDErTHuZZWA')"}}></div>
              <div className="absolute bottom-10 left-10 text-white z-20">
                <p className="text-sm font-bold uppercase tracking-[0.2em] mb-2 opacity-80 text-primary">Meditação Atual</p>
                <p className="text-3xl font-display font-medium">A Encarnação do Verbo</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function MysteriesView({ onNavigate, onSelectMystery }: { onNavigate: (v: View) => void, onSelectMystery: (m: string) => void }) {
  const mysteries = [
    { id: 'gozosos', title: 'Mistérios Gozosos', days: 'Segunda e Sábado', img: MYSTERIES_DATA['gozosos'].img },
    { id: 'luminosos', title: 'Mistérios Luminosos', days: 'Quinta-feira', img: MYSTERIES_DATA['luminosos'].img },
    { id: 'dolorosos', title: 'Mistérios Dolorosos', days: 'Terça e Sexta', img: MYSTERIES_DATA['dolorosos'].img },
    { id: 'gloriosos', title: 'Mistérios Gloriosos', days: 'Quarta e Domingo', img: MYSTERIES_DATA['gloriosos'].img },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-5xl mx-auto w-full px-6 pt-24 pb-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-black font-display text-elegant-blue dark:text-celestial-white">Escolha o Mistério</h2>
        <p className="text-lg text-elegant-blue/60 dark:text-celestial-white/60 font-display italic">Selecione os mistérios para a meditação de hoje.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mysteries.map(m => (
          <div key={m.id} onClick={() => { onSelectMystery(m.id); onNavigate('guia'); }} className="group cursor-pointer relative overflow-hidden rounded-3xl aspect-[16/10] shadow-md hover:shadow-2xl transition-all duration-500 border border-black/5 dark:border-white/5">
            <div className="absolute inset-0 bg-elegant-blue/40 group-hover:bg-elegant-blue/20 transition-colors duration-500 z-10"></div>
            <img src={m.img} alt={m.title} referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-elegant-blue/90 via-elegant-blue/50 to-transparent">
              <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">{m.days}</p>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-white">{m.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function CommunityView() {
  const intentions = [
    { id: 1, name: 'Maria Silva', text: 'Peço orações pela recuperação da minha mãe que está no hospital.', praying: 24, time: 'Há 2 horas' },
    { id: 2, name: 'João Paulo', text: 'Por uma nova oportunidade de emprego e paz na minha família.', praying: 12, time: 'Há 5 horas' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto w-full space-y-10 px-6 py-24">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black font-display text-elegant-blue dark:text-celestial-white">Comunidade</h2>
          <p className="text-lg text-elegant-blue/60 dark:text-celestial-white/60 mt-2 font-display italic">Reze pelas intenções dos irmãos ou deixe o seu pedido.</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-[0_10px_20px_rgba(184,134,11,0.2)] hover:scale-105 transition-all flex items-center gap-2 border border-white/50">
          <Icon name="add" /> Novo Pedido
        </button>
      </div>
      <div className="space-y-6">
        {intentions.map(int => (
          <div key={int.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-black/5 dark:border-white/5 flex flex-col gap-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">{int.name.charAt(0)}</div>
              <div>
                <p className="font-bold text-elegant-blue dark:text-celestial-white text-lg">{int.name}</p>
                <p className="text-sm text-elegant-blue/50 dark:text-celestial-white/50">{int.time}</p>
              </div>
            </div>
            <p className="text-elegant-blue/80 dark:text-celestial-white/80 font-display text-2xl italic leading-relaxed">"{int.text}"</p>
            <div className="pt-6 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-elegant-blue/60 dark:text-celestial-white/60 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-full">
                <Icon name="group" className="text-base text-primary" /> {int.praying} pessoas rezando
              </div>
              <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                <Icon name="favorite" className="text-base" /> Rezar junto
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function GuideView({ mysteryId, onNavigate, isSoundEnabled }: { mysteryId: string, onNavigate: (v: View) => void, isSoundEnabled: boolean }) {
  const [currentStep, setCurrentStep] = useState(() => {
    try {
      const saved = localStorage.getItem('rosary_progress');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.mysteryId === mysteryId) return parsed.currentStep || 0;
      }
    } catch (e) { console.error('Failed to load progress', e); }
    return 0;
  });

  useEffect(() => {
    localStorage.setItem('rosary_progress', JSON.stringify({ mysteryId, currentStep }));
  }, [mysteryId, currentStep]);

  const handleStepChange = (newStep: number) => {
    if (isSoundEnabled && newStep !== currentStep) {
      playBellSound();
    }
    try {
      if (newStep !== currentStep && 'vibrate' in navigator) {
        navigator.vibrate?.(15);
      }
    } catch {}
    setCurrentStep(newStep);
  };

  const handleNext = () => handleStepChange(Math.min(currentStep + 1, PRAYER_STEPS.length));
  const handlePrev = () => handleStepChange(Math.max(currentStep - 1, 0));
  const isCompleted = currentStep >= PRAYER_STEPS.length;
  const touchStartX = useRef<number | null>(null);
  const aveProgress = currentStep <= 0 ? 0 : currentStep >= 11 ? 10 : currentStep;
  const hudLabel = isCompleted ? 'Concluído' : currentStep === 0 ? 'Pai-Nosso' : currentStep >= 1 && currentStep <= 10 ? `Ave ${currentStep}` : 'Glória';
  
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); if (!isCompleted) handleNext(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); if (!isCompleted) handlePrev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentStep, isCompleted]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 md:p-20 pt-48 md:pt-32">
      <div className="absolute top-3 left-3 z-50 pointer-events-auto">
        <button onClick={() => onNavigate('misterios')} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 dark:bg-slate-800/70 border border-black/5 dark:border-white/5 text-xs font-bold uppercase tracking-wider text-elegant-blue/70 dark:text-celestial-white/70 shadow-sm">
          <span className="material-symbols-outlined text-primary text-sm">arrow_back</span>
          Voltar
        </button>
      </div>
      <div className="absolute top-3 right-3 z-50 pointer-events-auto">
        <div className="px-3 py-1.5 rounded-full bg-white/70 dark:bg-slate-800/70 border border-black/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary shadow-sm flex items-center gap-2">
          <span className="text-elegant-blue/70 dark:text-celestial-white/70">{hudLabel}</span>
          <span className="opacity-40">•</span>
          <span>{aveProgress} / 10</span>
        </div>
      </div>
      <div className="halo-effect"></div>
      
      <div
        className="rosary-container flex items-center justify-center mt-6 md:mt-0"
        onTouchStart={(e: React.TouchEvent<HTMLDivElement>) => { touchStartX.current = e.changedTouches[0]?.clientX ?? null; }}
        onTouchEnd={(e: React.TouchEvent<HTMLDivElement>) => {
          const endX = e.changedTouches[0]?.clientX ?? null;
          if (touchStartX.current !== null && endX !== null) {
            const dx = endX - touchStartX.current;
            if (Math.abs(dx) > 30) {
              if (dx < 0) { if (!isCompleted) handleNext(); }
              else { if (!isCompleted) handlePrev(); }
            }
          }
          touchStartX.current = null;
        }}
      >
        <svg className="absolute inset-0 w-full h-full -z-10 opacity-20" viewBox="0 0 600 600">
          <path d="M300,0 C420,0 550,130 550,300 C550,470 420,600 300,600 C180,600 50,470 50,300 C50,130 180,0 300,0" fill="none" stroke="#b8860b" strokeDasharray="1 4" strokeWidth="1.5"></path>
        </svg>
        
        {BEAD_POSITIONS.map((pos, i) => {
          const isActive = currentStep === i && !isCompleted;
          const isPast = currentStep > i || isCompleted;
          return (
            <div
              key={i}
              className={`bead ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
              style={{ top: pos.top, left: pos.left }}
              onClick={() => handleStepChange(i)}
              role="button"
              tabIndex={0}
              aria-label={`Conta ${i}`}
              onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => { if (e.key === 'Enter' || e.key === ' ') handleStepChange(i); }}
              title={`Conta ${i}`}
            ></div>
          );
        })}

        <div className="z-20 text-center max-w-md px-8 relative">
          {isCompleted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center gap-6">
              <div className="bell-ripple opacity-40"></div>
              <div className="bell-ripple-large opacity-20"></div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                <div className="relative bg-white/80 dark:bg-slate-800/80 p-5 rounded-full border border-primary/20 shadow-lg backdrop-blur-sm">
                  <Icon name="notifications" className="text-primary text-4xl leading-none" />
                </div>
              </div>
              <div className="mb-2"><span className="font-sans text-primary text-3xl font-bold tracking-[0.4em] opacity-80">10 / 10</span></div>
              <h1 className="text-5xl md:text-6xl text-elegant-blue dark:text-celestial-white font-display italic mb-2 tracking-tight">Mistério Concluído</h1>
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-4 mx-auto"></div>
              <p className="text-primary text-sm tracking-[0.3em] uppercase font-bold opacity-70">A Graça do Senhor está convosco</p>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={currentStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center justify-center gap-4">
              <div className="mb-2"><span className="font-sans text-primary text-lg md:text-xl font-bold tracking-[0.2em] opacity-80 uppercase" aria-live="polite">{PRAYER_STEPS[currentStep].title}</span></div>
                <h2 className="text-2xl md:text-4xl text-elegant-blue dark:text-celestial-white font-display italic mb-2 tracking-tight leading-relaxed">{PRAYER_STEPS[currentStep].text}</h2>
                <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-2 mx-auto"></div>
                <p className="text-elegant-blue/70 dark:text-celestial-white/70 text-sm font-display italic">{PRAYER_STEPS[currentStep].subtitle}</p>
              <div className="w-48 h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden mt-3">
                <div className="h-full bg-primary/70 rounded-full" style={{ width: `${(aveProgress / 10) * 100}%` }}></div>
              </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
        <div className="watercolor-circle absolute inset-10 rounded-full -z-10"></div>
      </div>

      <div className="mt-16 z-50 flex gap-4">
        {!isCompleted ? (
          <>
            <button onClick={handlePrev} disabled={currentStep === 0} className="px-6 md:px-8 py-3 md:py-4 bg-white/60 dark:bg-slate-800/60 text-elegant-blue dark:text-celestial-white rounded-full font-sans font-bold uppercase text-xs md:text-sm hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm border border-black/5 dark:border-white/5 disabled:opacity-50">Anterior</button>
            <button onClick={handleNext} className="px-8 md:px-10 py-3 md:py-4 bg-primary text-white rounded-full font-sans font-bold tracking-[0.1em] uppercase text-xs md:text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_15px_30px_rgba(184,134,11,0.2)] flex items-center gap-2 border border-white/50">Avançar <Icon name="arrow_forward" /></button>
          </>
        ) : (
          <button onClick={() => { handleStepChange(0); onNavigate('misterios'); }} className="px-10 md:px-14 py-4 md:py-5 bg-primary text-white rounded-full font-sans font-bold tracking-[0.25em] uppercase text-xs md:text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_15px_30px_rgba(184,134,11,0.2)] flex items-center gap-3 border border-white/50">Próximo Mistério <Icon name="arrow_forward" /></button>
        )}
      </div>

      <aside className="fixed left-10 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-8">
        <div className="w-px h-64 absolute left-1/2 -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/30 to-transparent -z-10"></div>
        <div className="flex flex-col gap-12">
          {[1, 2, 3, 4, 5].map((mysteryNum) => (
            <div key={mysteryNum} className={`relative group cursor-pointer ${mysteryNum === 1 ? '' : 'opacity-30 hover:opacity-100 transition-opacity'}`}>
              <div className={`size-3 rounded-full ${mysteryNum === 1 ? 'bg-primary shadow-lg border-2 border-white scale-125' : 'bg-elegant-blue/40 dark:bg-celestial-white/40'}`}></div>
              {mysteryNum === 1 && <span className="absolute left-10 top-1/2 -translate-y-1/2 text-[11px] tracking-[0.25em] uppercase font-bold text-primary whitespace-nowrap">{mysteryNum}º Mistério</span>}
            </div>
          ))}
        </div>
      </aside>

      <footer className="fixed bottom-0 left-0 right-0 p-8 md:p-12 flex justify-between items-end pointer-events-none hidden md:flex">
        <div className="flex flex-col gap-2 pointer-events-auto">
          <span className="text-primary text-xs tracking-widest uppercase font-bold opacity-70">Meditação</span>
          <h4 className="text-xl md:text-2xl font-display text-elegant-blue dark:text-celestial-white italic">A Anunciação do Anjo Gabriel</h4>
        </div>
        <div className="text-right flex flex-col gap-2 pointer-events-auto">
          <span className="text-xs tracking-widest uppercase font-bold text-primary opacity-60">Mistério Atual</span>
          <span className="text-lg md:text-xl font-display text-elegant-blue dark:text-celestial-white tracking-widest font-medium">{MYSTERIES_DATA[mysteryId]?.title}</span>
        </div>
      </footer>
    </main>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>('inicio');
  const [selectedMystery, setSelectedMystery] = useState<string>('gozosos');
  const [hideHeader, setHideHeader] = useState(false);
  const lastScrollYRef = useRef(0);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('theme') === 'dark';
    return false;
  });

  const [isSoundEnabled, setIsSoundEnabled] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('sound') !== 'disabled';
    return true;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) { root.classList.add('dark'); root.classList.remove('light'); localStorage.setItem('theme', 'dark'); }
    else { root.classList.add('light'); root.classList.remove('dark'); localStorage.setItem('theme', 'light'); }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const toggleSound = () => {
    const newState = !isSoundEnabled;
    setIsSoundEnabled(newState);
    localStorage.setItem('sound', newState ? 'enabled' : 'disabled');
    if (newState) playBellSound(); // Play sound to confirm activation
  };

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem('rosary_progress');
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed.mysteryId) setSelectedMystery(parsed.mysteryId);
      }
    } catch (e) { console.error('Failed to load last mystery', e); }
  }, []);
  
  useEffect(() => {
    if (currentView !== 'guia') { setHideHeader(false); return; }
    setHideHeader(true);
    lastScrollYRef.current = window.scrollY || 0;
    const onScroll = () => {
      const y = window.scrollY || 0;
      if (y > lastScrollYRef.current + 8 && y > 20) setHideHeader(true);
      else if (y < lastScrollYRef.current - 8) setHideHeader(false);
      lastScrollYRef.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true } as any);
    return () => {
      window.removeEventListener('scroll', onScroll as any);
      setHideHeader(false);
    };
  }, [currentView]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="particle" style={{top: '15%', left: '10%'}}></div><div className="particle" style={{top: '25%', left: '85%'}}></div>
        <div className="particle" style={{top: '65%', left: '15%'}}></div><div className="particle" style={{top: '45%', left: '90%'}}></div>
        <div className="particle" style={{top: '10%', left: '50%'}}></div><div className="particle" style={{top: '90%', left: '20%'}}></div>
      </div>
      <Header currentView={currentView} setCurrentView={setCurrentView} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} isSoundEnabled={isSoundEnabled} toggleSound={toggleSound} isHidden={currentView === 'guia' && hideHeader} />
      <div className="flex-1 w-full flex flex-col z-10">
        {currentView === 'inicio' && <LandingView onNavigate={setCurrentView} />}
        {currentView === 'misterios' && <MysteriesView onNavigate={setCurrentView} onSelectMystery={setSelectedMystery} />}
        {currentView === 'guia' && <GuideView mysteryId={selectedMystery} onNavigate={setCurrentView} isSoundEnabled={isSoundEnabled} />}
        {currentView === 'comunidade' && <CommunityView />}
      </div>
    </div>
  );
}
