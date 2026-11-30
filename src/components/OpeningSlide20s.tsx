import React from 'react';
import { motion } from 'motion/react';
import { SlideData } from '../types/presentation';

interface OpeningSlide20sProps {
  slide: SlideData;
  elapsedSeconds: number;
  isEditing: boolean;
  onSkipIntro?: () => void;
  onUpdateSlide: (updated: Partial<SlideData>) => void;
}

const FULL_NAME = 'Ishwar Pujara';
const FIRST_NAME_LEN = 'Ishwar'.length;
const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];

export const OpeningSlide20s: React.FC<OpeningSlide20sProps> = ({
  slide,
  elapsedSeconds,
  isEditing,
  onUpdateSlide: _onUpdateSlide,
}) => {
  const effectiveTime = isEditing ? 20 : elapsedSeconds;

  // Deliberate 20-second slow-motion cinematic keynote sequence:
  // 0.0–1.2s:  Blinking '>' cursor
  // 1.2–7.8s:  Monumental "Ishwar Pujara" types letter by letter (6.6s deliberate pace)
  // 7.2s+:     Right illustration begins 3.4s slow-motion fade & scale reveal
  // 10.0s+:    Grade 12 – Computer Engineering fades in (2.8s slow-motion)
  // 12.6s+:    Student Leader line + four-color accent bar fade in cleanly before 20s advance
  const typingProgress = Math.max(0, Math.min(1, (effectiveTime - 1.2) / 6.6));
  const typedChars = Math.round(typingProgress * FULL_NAME.length);
  const firstWord = FULL_NAME.slice(0, Math.min(typedChars, FIRST_NAME_LEN));
  const secondWord =
    typedChars > FIRST_NAME_LEN + 1 ? FULL_NAME.slice(FIRST_NAME_LEN + 1, typedChars) : '';
  const hasStartedSecondLine = typedChars > FIRST_NAME_LEN;

  const showCharacter = effectiveTime >= 7.2;
  const showGrade = effectiveTime >= 10.0;
  const showRoles = effectiveTime >= 12.6;

  const slowEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <div className="w-full h-full bg-white grid grid-cols-12 gap-0 items-center relative overflow-hidden">
      {/* LEFT SIDE: Monumental Dominant Typography */}
      <div className="col-span-6 pl-8 lg:pl-12 pr-0 py-6 flex flex-col justify-center bg-white relative z-10">
        <div className="space-y-3">
          {/* Monumental Keynote Name Reveal */}
          <h1 className="font-display font-black tracking-[-0.04em] text-slate-950 leading-[0.88] text-[clamp(3rem,7.6vw,8.6rem)] select-none">
            <span className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-mono text-[#4285F4] font-bold text-[0.68em]">&gt;</span>
              <span className="inline-flex">
                {firstWord.split('').map((char, i) => (
                  <motion.span
                    key={`f-${i}`}
                    initial={isEditing ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: slowEase }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              {!hasStartedSecondLine && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1.35, ease: 'easeInOut' }}
                  className="inline-block w-1.5 lg:w-2.5 h-[0.74em] bg-[#4285F4] rounded-full self-center shrink-0"
                  aria-hidden="true"
                />
              )}
            </span>

            {hasStartedSecondLine && (
              <span className="flex items-baseline gap-2.5 pl-[0.48em] whitespace-nowrap">
                <span className="inline-flex">
                  {secondWord.split('').map((char, i) => (
                    <motion.span
                      key={`s-${i}`}
                      initial={isEditing ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, ease: slowEase }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1.35, ease: 'easeInOut' }}
                  className="inline-block w-1.5 lg:w-2.5 h-[0.74em] bg-[#4285F4] rounded-full self-center shrink-0"
                  aria-hidden="true"
                />
              </span>
            )}
          </h1>

          {/* Tighter, Bold Supporting Identity */}
          <div className="space-y-2 pt-2">
            <motion.div
              initial={false}
              animate={{
                opacity: showGrade ? 1 : 0,
                y: showGrade ? 0 : 18,
              }}
              transition={{ duration: 2.8, ease: slowEase }}
              className="text-xl lg:text-[26px] font-bold text-slate-900 leading-tight"
            >
              Grade 12 – Computer Engineering
            </motion.div>

            <motion.div
              initial={false}
              animate={{
                opacity: showRoles ? 1 : 0,
                y: showRoles ? 0 : 18,
              }}
              transition={{ duration: 3.0, ease: slowEase }}
              className="text-[clamp(1.05rem,1.65vw,1.45rem)] text-slate-600 font-semibold leading-snug"
            >
              Student Leader | Technology Enthusiast | Future Entrepreneur
            </motion.div>

            {/* Subtle Keynote Four-Color Ribbon */}
            <motion.div
              initial={false}
              animate={{
                opacity: showRoles ? 1 : 0,
                scaleX: showRoles ? 1 : 0.4,
              }}
              transition={{ duration: 2.4, ease: slowEase }}
              style={{ transformOrigin: 'left center' }}
              className="flex items-center gap-1.5 pt-2 w-44"
            >
              {GOOGLE_COLORS.map((hex) => (
                <span
                  key={`open-bar-${hex}`}
                  className="h-1.5 rounded-full flex-1"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Tightly Anchored Student Illustration (Minimal Seam Gap) */}
      <div className="col-span-6 h-full bg-white flex items-center justify-start pr-4 lg:pr-8 pl-0 -ml-4 lg:-ml-8 relative">
        <motion.div
          initial={false}
          animate={{
            opacity: showCharacter ? 1 : 0,
            scale: showCharacter ? 1 : 0.94,
            x: showCharacter ? 0 : 18,
          }}
          transition={{ duration: 3.2, ease: slowEase }}
          className="relative w-full h-full flex items-center justify-start"
        >
          <motion.div
            animate={showCharacter ? { y: [0, -5, 0] } : { y: 0 }}
            transition={{
              repeat: Infinity,
              duration: 7,
              ease: 'easeInOut',
            }}
            className="relative w-full h-full flex items-center justify-start"
          >
            <img
              src={slide.image}
              alt={
                slide.imageAlt ||
                'Illustration of a student sitting at a desk with a laptop'
              }
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[88%] object-contain object-left"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
