import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { FLASHCARDS_DATA } from '../../data/slidesData';

const GOOGLE_CARD_ACCENTS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#4285F4'];

export const FlashcardsDeck: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const timersRef = useRef<number[]>([]);

  const clearPendingTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearPendingTimers();
  }, []);

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    clearPendingTimers();
    FLASHCARDS_DATA.forEach((c, idx) => {
      const timerId = window.setTimeout(() => {
        setRevealedIds((prev) => ({ ...prev, [c.id]: true }));
      }, idx * 120);
      timersRef.current.push(timerId);
    });
  };

  const resetAll = () => {
    clearPendingTimers();
    setRevealedIds({});
  };

  return (
    <div className="flex flex-col justify-between h-full gap-4">
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={revealAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Reveal All</span>
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-5 gap-4 flex-1 items-stretch min-h-[240px]">
        {FLASHCARDS_DATA.map((card, index) => {
          const isRevealed = Boolean(revealedIds[card.id]);
          const accent = GOOGLE_CARD_ACCENTS[index % GOOGLE_CARD_ACCENTS.length];
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              style={{ perspective: 1200 }}
              className="h-full min-h-[240px]"
            >
              <motion.button
                type="button"
                onClick={() => toggleCard(card.id)}
                animate={{ rotateY: isRevealed ? 180 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full text-left cursor-pointer group focus:outline-none"
              >
                {/* FRONT FACE: Image + Concept Term */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  className="absolute inset-0 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] flex flex-col justify-between"
                >
                  <div className="relative flex-1 min-h-0 bg-slate-100 overflow-hidden">
                    {card.image && (
                      <motion.img
                        src={card.image}
                        alt={card.term}
                        referrerPolicy="no-referrer"
                        initial={{ scale: 1.06 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span
                      className="absolute top-3 left-3 w-8 h-1.5 rounded-full shadow-xs"
                      style={{ backgroundColor: accent }}
                    />
                    <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-slate-700 shadow-xs">
                      <Eye className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-4 bg-white flex flex-col justify-between gap-2 shrink-0">
                    <div>
                      <div className="text-lg lg:text-xl font-bold font-display text-slate-950 leading-tight">
                        {card.term}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{card.hint}</p>
                    </div>
                    <div className="text-[11px] font-medium text-slate-400 pt-2 border-t border-slate-100">
                      Tap to flip
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Image Backdrop + Answer Definition */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 rounded-2xl overflow-hidden border border-slate-900 bg-slate-950 text-white shadow-[0_14px_34px_-12px_rgba(15,23,42,0.35)] p-5 flex flex-col justify-between"
                >
                  {card.image && (
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105 pointer-events-none"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/88 to-slate-950/95 pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span
                      className="w-8 h-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    <span className="text-slate-400">
                      <EyeOff className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="relative z-10 my-auto py-3">
                    <div
                      className="text-xs font-semibold tracking-wide uppercase mb-1.5"
                      style={{ color: accent }}
                    >
                      {card.term}
                    </div>
                    <p className="text-sm lg:text-base text-white leading-relaxed font-medium">
                      {card.answer}
                    </p>
                  </div>

                  <div className="relative z-10 text-[11px] font-medium text-slate-400 pt-2.5 border-t border-slate-800">
                    Tap to hide
                  </div>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
