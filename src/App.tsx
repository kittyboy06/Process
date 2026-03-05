import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import TitleSlide from './components/TitleSlide';
import ProcessStatesSlide from './components/ProcessStatesSlide';
import PCBSlide from './components/PCBSlide';
import ProcessQueuesSlide from './components/ProcessQueuesSlide';
import ContextSwitchingSlide from './components/ContextSwitchingSlide';
import SummarySlide from './components/SummarySlide';

const slides = [
  TitleSlide,
  ProcessStatesSlide,
  PCBSlide,
  ProcessQueuesSlide,
  ContextSwitchingSlide,
  SummarySlide
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    const nextSlide = currentSlide + newDirection;
    if (nextSlide >= 0 && nextSlide < slides.length) {
      setDirection(newDirection);
      setCurrentSlide(nextSlide);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        paginate(1);
      } else if (e.key === 'ArrowLeft') {
        paginate(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="relative w-full h-screen bg-slate-900 overflow-hidden text-slate-50 flex items-center justify-center font-sans tracking-wide">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-blue-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40"></div>
        <div className="absolute bottom-0 right-1/4 w-[35rem] h-[35rem] bg-indigo-600 rounded-full mix-blend-screen filter blur-[128px] opacity-40"></div>
        <div className="absolute -bottom-32 left-1/3 w-[30rem] h-[30rem] bg-cyan-500 rounded-full mix-blend-screen filter blur-[128px] opacity-30"></div>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction < 0 ? 50 : -50 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full flex flex-col items-center justify-center z-10 px-12"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex gap-4 z-20 items-center">
        <button
          onClick={() => paginate(-1)}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700/50 backdrop-blur-md disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 text-slate-300" />
        </button>
        <span className="flex items-center text-slate-400 font-mono text-sm tracking-widest font-medium">
          {currentSlide + 1} / {slides.length}
        </span>
        <button
          onClick={() => paginate(1)}
          disabled={currentSlide === slides.length - 1}
          className="p-3 rounded-full bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700/50 backdrop-blur-md disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </button>
      </div>
    </div>
  );
}

export default App;
