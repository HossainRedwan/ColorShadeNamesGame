import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle,
  Info,
  Search,
  Palette,
  LayoutGrid,
  List
} from 'lucide-react';
import { COLOR_SHADES, COLOR_GROUPS } from './constants';
import { ColorShade, AppSection } from './types';

// Helper to determine if text should be black or white based on background color
const getContrastColor = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 128 ? 'text-stone-900' : 'text-white';
};

const QuickGuideView = () => {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {COLOR_GROUPS.map(group => (
        <div key={group} className="space-y-4">
          <h3 className="font-display text-lg font-bold border-b border-stone-200 pb-2 text-stone-900">
            {group} colors
          </h3>
          <div className="flex flex-col gap-1">
            {COLOR_SHADES.filter(s => s.group === group).map(shade => (
              <div 
                key={shade.name} 
                className="flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-stone-100"
              >
                <div 
                  className="h-8 w-12 shrink-0 rounded-md shadow-sm ring-1 ring-black/5" 
                  style={{ backgroundColor: shade.hex }}
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-stone-800">{shade.name}</span>
                  <span className="font-mono text-[9px] text-stone-400 uppercase">{shade.hex}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const LearnSection = () => {
  const [search, setSearch] = useState('');
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'guide'>('grid');

  const filteredShades = useMemo(() => {
    return COLOR_SHADES.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
      const matchesGroup = activeGroup ? s.group === activeGroup : true;
      return matchesSearch && matchesGroup;
    });
  }, [search, activeGroup]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search color names..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border-none bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm ring-1 ring-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2 rounded-xl bg-stone-200/50 p-1 self-start sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === 'grid' 
                  ? 'bg-white text-stone-900 shadow-sm' 
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              onClick={() => setViewMode('guide')}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                viewMode === 'guide' 
                  ? 'bg-white text-stone-900 shadow-sm' 
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Quick Guide
            </button>
          </div>
        </div>

        {viewMode === 'grid' && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveGroup(null)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                activeGroup === null 
                  ? 'bg-stone-900 text-white' 
                  : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50'
              }`}
            >
              All
            </button>
            {COLOR_GROUPS.map(group => (
              <button
                key={group}
                onClick={() => setActiveGroup(group)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  activeGroup === group 
                    ? 'bg-stone-900 text-white' 
                    : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              <AnimatePresence mode="popLayout">
                {filteredShades.map(shade => (
                  <motion.div
                    key={shade.name}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -4 }}
                    className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition-all hover:shadow-md"
                  >
                    <div 
                      className="h-24 w-full sm:h-32" 
                      style={{ backgroundColor: shade.hex }}
                    />
                    <div className="flex flex-col p-3 sm:p-4">
                      <span className="font-display text-sm font-bold tracking-tight sm:text-base">
                        {shade.name}
                      </span>
                      <span className="font-mono text-[10px] text-stone-400 uppercase tracking-wider sm:text-xs">
                        {shade.hex}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {filteredShades.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-stone-400">
                  <Palette className="mb-4 h-12 w-12 opacity-20" />
                  <p className="font-display text-lg">No colors found matching your search.</p>
                </div>
              )}
            </div>
          ) : (
            <QuickGuideView />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const PlaySection = () => {
  const [currentQuestion, setCurrentQuestion] = useState<{
    target: ColorShade;
    options: ColorShade[];
  } | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const generateQuestion = () => {
    // Pick a random color
    const target = COLOR_SHADES[Math.floor(Math.random() * COLOR_SHADES.length)];
    
    // Pick 3 other colors from the same group for "confusion"
    const sameGroup = COLOR_SHADES.filter(s => s.group === target.group && s.name !== target.name);
    
    // If not enough in same group, pick from others
    let options = [];
    if (sameGroup.length >= 3) {
      options = [...sameGroup].sort(() => 0.5 - Math.random()).slice(0, 3);
    } else {
      const others = COLOR_SHADES.filter(s => s.name !== target.name);
      options = [...others].sort(() => 0.5 - Math.random()).slice(0, 3);
    }
    
    options.push(target);
    options.sort(() => 0.5 - Math.random());

    setCurrentQuestion({ target, options });
    setSelectedId(null);
    setIsCorrect(null);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswer = (shade: ColorShade) => {
    if (selectedId !== null) return;
    
    setSelectedId(shade.name);
    const correct = shade.name === currentQuestion?.target.name;
    setIsCorrect(correct);
    setTotal(prev => prev + 1);
    if (correct) setScore(prev => prev + 1);
  };

  if (!currentQuestion) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Current Score</p>
          <p className="font-display text-3xl font-black text-stone-900">
            {score} <span className="text-stone-300">/</span> {total}
          </p>
        </div>
        <button 
          onClick={() => { setScore(0); setTotal(0); generateQuestion(); }}
          className="flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-bold text-stone-600 transition-colors hover:bg-stone-200"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>

      <div className="space-y-6 text-center">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Which one is <span className="text-emerald-600 underline decoration-emerald-200 underline-offset-8">{currentQuestion.target.name}</span>?
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedId === option.name;
            const isTarget = option.name === currentQuestion.target.name;
            
            let stateClasses = "ring-1 ring-stone-200 hover:ring-stone-400";
            if (selectedId) {
              if (isTarget) stateClasses = "ring-4 ring-emerald-500 shadow-lg shadow-emerald-100";
              else if (isSelected) stateClasses = "ring-4 ring-red-500 opacity-50";
              else stateClasses = "ring-1 ring-stone-100 opacity-30";
            }

            return (
              <button
                key={option.name}
                disabled={selectedId !== null}
                onClick={() => handleAnswer(option)}
                className={`group relative aspect-square overflow-hidden rounded-3xl transition-all duration-300 ${stateClasses}`}
                style={{ backgroundColor: option.hex }}
              >
                <div className={`absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/5`}>
                  {selectedId && isTarget && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <CheckCircle2 className={`h-12 w-12 ${getContrastColor(option.hex)}`} />
                    </motion.div>
                  )}
                  {selectedId && isSelected && !isTarget && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <XCircle className={`h-12 w-12 ${getContrastColor(option.hex)}`} />
                    </motion.div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <div className={`flex items-center gap-3 rounded-2xl px-6 py-4 font-display font-bold ${
              isCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
            }`}>
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-6 w-6" />
                  Perfect! That's {currentQuestion.target.name}.
                </>
              ) : (
                <>
                  <XCircle className="h-6 w-6" />
                  Not quite. The correct one is highlighted.
                </>
              )}
            </div>
            <button
              onClick={generateQuestion}
              className="flex items-center gap-2 rounded-full bg-stone-900 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-stone-200 transition-all hover:scale-105 active:scale-95"
            >
              Next Color
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [section, setSection] = useState<AppSection>('learn');

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-100">
              <Palette className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-black tracking-tight text-stone-900">ChromaLearn</h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Color Shade Master</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 rounded-full bg-stone-200/50 p-1">
            <button
              onClick={() => setSection('learn')}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all ${
                section === 'learn' 
                  ? 'bg-white text-stone-900 shadow-sm' 
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Learn</span>
            </button>
            <button
              onClick={() => setSection('play')}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all ${
                section === 'play' 
                  ? 'bg-white text-stone-900 shadow-sm' 
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
              <span className="hidden sm:inline">Play</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="font-display text-4xl font-black tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            {section === 'learn' ? 'Explore the Spectrum' : 'Test Your Vision'}
          </h2>
          <p className="dyslexic-friendly mx-auto max-w-2xl text-lg text-stone-500">
            {section === 'learn' 
              ? 'Discover hundreds of unique color shades and their specific names. Perfect for expanding your vocabulary and visual recognition.'
              : 'Challenge yourself to identify specific shades among similar colors. A fun way to sharpen your color perception.'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {section === 'learn' ? <LearnSection /> : <PlaySection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl bg-emerald-900 p-8 text-white sm:p-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-emerald-400">
                <Info className="h-6 w-6" />
              </div>
              <h3 className="font-display text-3xl font-bold">Accessibility First</h3>
              <p className="text-lg text-emerald-100/80 dyslexic-friendly">
                ChromaLearn is designed with accessibility in mind. We use high-contrast text, 
                dyslexia-friendly spacing, and clear visual cues to help everyone learn 
                the beautiful language of colors.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Dyslexia Friendly</h4>
                <p className="text-sm text-emerald-100/60">Increased letter spacing and clear sans-serif fonts.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Color Blindness</h4>
                <p className="text-sm text-emerald-100/60">Using names and hex codes alongside visual swatches.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Interactive Quiz</h4>
                <p className="text-sm text-emerald-100/60">Reinforce learning through active recall and comparison.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-400">Full Spectrum</h4>
                <p className="text-sm text-emerald-100/60">Covering all major color groups with detailed shades.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
