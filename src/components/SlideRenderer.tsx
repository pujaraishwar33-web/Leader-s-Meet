import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { SlideData, VideoClip } from '../types/presentation';
import { WorldMapVisual } from './diagrams/WorldMapVisual';
import { IkigaiDiagram } from './diagrams/IkigaiDiagram';
import { FlashcardsDeck } from './diagrams/FlashcardsDeck';
import { OpeningSlide20s } from './OpeningSlide20s';

interface SlideRendererProps {
  slide: SlideData;
  totalSlides: number;
  isEditing: boolean;
  isMuted: boolean;
  openingElapsed: number;
  onSkipOpening: () => void;
  onOpenVideoModal: (video: VideoClip) => void;
  onUpdateSlide: (updated: Partial<SlideData>) => void;
}

const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];

const SlideImage: React.FC<{
  src?: string;
  alt?: string;
  className?: string;
}> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-200 text-slate-500 p-6 text-center ${className}`}
      >
        <ImageIcon className="w-8 h-8 mb-2 text-slate-400" />
        <span className="text-xs font-medium max-w-xs">{alt || 'Keynote photograph'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ''}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
};

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  totalSlides,
  isEditing,
  isMuted,
  openingElapsed,
  onSkipOpening,
  onOpenVideoModal,
  onUpdateSlide,
}) => {
  const [questionStep, setQuestionStep] = useState<number>(1);
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState<number>(0);
  const [timelineStep, setTimelineStep] = useState<number>(6);
  const [selectedPipelineStage, setSelectedPipelineStage] = useState<string>('Problem');
  const [selectedNepalSector, setSelectedNepalSector] = useState<string>('Agriculture');
  const [selectedSector, setSelectedSector] = useState<string>('Education');
  const [selectedModality, setSelectedModality] = useState<string>('Text');
  const [trustTab, setTrustTab] = useState<'both' | 'synthid' | 'c2pa'>('both');
  const [selectedBackbonePillar, setSelectedBackbonePillar] = useState<string>('Jobs & Careers');
  const [selectedTeamRole, setSelectedTeamRole] = useState<string>('Vision');
  const [selectedCaptainStep, setSelectedCaptainStep] = useState<string>('Find a problem');

  // Reset per-slide interactive defaults when slide changes
  useEffect(() => {
    if (slide.layout === 'ecosystem-backbone') {
      setSelectedBackbonePillar('Jobs & Careers');
    }
    if (slide.layout === 'team-leadership') {
      setSelectedTeamRole('Vision');
    }
    if (slide.layout === 'critical-thinking') {
      setQuestionStep(1);
      setSelectedQuestionIdx(0);
    }
    if (slide.layout === 'entrepreneurship-pipeline') {
      setSelectedPipelineStage('Problem');
    }
    if (slide.layout === 'startup-timeline-6') setTimelineStep(6);
    if (slide.layout === 'digital-trust') setTrustTab('both');
    if (slide.layout === 'nepal-opportunities') setSelectedNepalSector('Agriculture');
    if (slide.layout === 'captains-four-week') setSelectedCaptainStep('Find a problem');
  }, [slide.id, slide.layout]);

  if (slide.layout === 'opening-animated') {
    return (
      <OpeningSlide20s
        slide={slide}
        elapsedSeconds={openingElapsed}
        isEditing={isEditing}
        onSkipIntro={onSkipOpening}
        onUpdateSlide={onUpdateSlide}
      />
    );
  }

  const renderEditable = (
    value: string,
    field: 'kicker' | 'headline' | 'subheadline' | 'closingPrompt',
    className: string,
    multiline = false
  ) => {
    if (!isEditing) {
      return <span className={className}>{value}</span>;
    }
    if (multiline) {
      return (
        <textarea
          value={value}
          onChange={(e) => onUpdateSlide({ [field]: e.target.value })}
          rows={2}
          className={`${className} w-full bg-sky-50/70 border border-sky-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none`}
        />
      );
    }
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onUpdateSlide({ [field]: e.target.value })}
        className={`${className} w-full bg-sky-50/70 border border-sky-300 rounded-lg px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-sky-500`}
      />
    );
  };

  const renderHeader = (compact = false) => (
    <div className={`flex items-start justify-between gap-6 ${compact ? 'mb-3' : 'mb-5'}`}>
      <div className="max-w-4xl">
        <h2
          className={`font-display font-extrabold tracking-tight text-slate-950 leading-[1.08] [text-wrap:balance] ${
            compact ? 'text-[26px] lg:text-[32px]' : 'text-[32px] lg:text-[40px]'
          }`}
        >
          {renderEditable(slide.headline, 'headline', 'block', true)}
        </h2>
      </div>
    </div>
  );

  // Slide 2: Welcome! Leaders' Meet (10s Repeating Four-Color Keynote Animation)
  if (slide.layout === 'welcome-simple') {
    return (
      <div className="w-full h-full bg-white p-10 lg:p-16 pb-20 flex flex-col items-center justify-center text-center relative overflow-hidden">
        {/* Subtle 10-Second Repeating Four-Color Ambient Halos */}
        {GOOGLE_COLORS.map((hex, i) => {
          const positions = [
            'top-[-12%] left-[-6%]',
            'top-[-10%] right-[-6%]',
            'bottom-[-14%] left-[-4%]',
            'bottom-[-12%] right-[-6%]',
          ];
          return (
            <motion.div
              key={`halo-${hex}`}
              aria-hidden="true"
              animate={{
                scale: [1, 1.22, 0.95, 1.15, 1],
                opacity: [0.09, 0.17, 0.08, 0.16, 0.09],
                x: [0, i % 2 === 0 ? 28 : -28, 0],
                y: [0, i < 2 ? 22 : -22, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.6,
              }}
              style={{ backgroundColor: hex }}
              className={`absolute ${positions[i]} w-72 h-72 lg:w-96 lg:h-96 rounded-full blur-3xl pointer-events-none`}
            />
          );
        })}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-4xl space-y-6 flex flex-col items-center"
        >
          {/* Animated Four-Color Leaders Emblem Logo (10s Repeating Loop) */}
          <div className="flex items-center justify-center">
            <motion.svg
              viewBox="0 0 120 120"
              className="w-24 h-24 lg:w-28 lg:h-28 select-none"
              role="img"
              aria-label="Animated Student Leaders Emblem"
            >
              {/* Subtle Rotating Four-Color Unity Ring */}
              <motion.g
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '60px 60px' }}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#4285F4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="68 260"
                  strokeDashoffset="0"
                  opacity="0.75"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#EA4335"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="68 260"
                  strokeDashoffset="-82"
                  opacity="0.75"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#FBBC04"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="68 260"
                  strokeDashoffset="-164"
                  opacity="0.85"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#34A853"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="68 260"
                  strokeDashoffset="-246"
                  opacity="0.75"
                />
              </motion.g>

              {/* Soft Inner Crest Circle */}
              <circle cx="60" cy="60" r="42" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />

              {/* Four Stylized Ascending Leader Pillars / Figures */}
              {/* Left Outer Leader (Blue) */}
              <motion.g
                animate={{ y: [0, -3, 0], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
              >
                <circle cx="34" cy="54" r="4.5" fill="#4285F4" />
                <path
                  d="M27 76 C27 65, 41 65, 41 76"
                  fill="none"
                  stroke="#4285F4"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Right Outer Leader (Green) */}
              <motion.g
                animate={{ y: [0, -3, 0], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <circle cx="86" cy="54" r="4.5" fill="#34A853" />
                <path
                  d="M79 76 C79 65, 93 65, 93 76"
                  fill="none"
                  stroke="#34A853"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Center-Left Leader Torch Arc (Red) */}
              <motion.g
                animate={{ y: [0, -4, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                style={{ transformOrigin: '48px 62px' }}
              >
                <circle cx="48" cy="45" r="5" fill="#EA4335" />
                <path
                  d="M39 78 C39 60, 57 60, 57 78"
                  fill="none"
                  stroke="#EA4335"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Center-Right Leader Torch Arc (Yellow) */}
              <motion.g
                animate={{ y: [0, -4, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
                style={{ transformOrigin: '72px 62px' }}
              >
                <circle cx="72" cy="45" r="5" fill="#FBBC04" />
                <path
                  d="M63 78 C63 60, 81 60, 81 78"
                  fill="none"
                  stroke="#FBBC04"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Central Apex Guiding Star / Leadership Crown Beacon */}
              <motion.path
                d="M60 22 L63.5 31.5 L73 35 L63.5 38.5 L60 48 L56.5 38.5 L47 35 L56.5 31.5 Z"
                fill="#0F172A"
                animate={{
                  scale: [0.92, 1.12, 0.92],
                  rotate: [0, 12, 0, -12, 0],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '60px 35px' }}
              />

              {/* Unifying Laurel Base Arc */}
              <path
                d="M32 82 Q60 94 88 82"
                fill="none"
                stroke="#0F172A"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
            </motion.svg>
          </div>

          <h2 className="font-display text-7xl sm:text-8xl lg:text-[112px] font-black tracking-tight text-slate-950 leading-[0.95]">
            {renderEditable(slide.headline, 'headline', 'block')}
          </h2>

          {slide.subheadline && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                color: ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#4285F4'],
              }}
              transition={{
                opacity: { duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
                color: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight"
            >
              {renderEditable(slide.subheadline, 'subheadline', 'block')}
            </motion.p>
          )}

          {/* 10s Repeating Four-Color Kinetic Accent Ribbon */}
          <div className="flex items-center justify-center gap-2 pt-3 w-56">
            {GOOGLE_COLORS.map((hex, i) => (
              <motion.span
                key={`bar-${hex}`}
                animate={{
                  flexGrow: [1, 2.4, 1, 1.6, 1],
                  opacity: [0.65, 1, 0.7, 0.95, 0.65],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 2.5,
                }}
                className="h-1.5 rounded-full flex-1"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Slide 4: Education and the Future
  if (slide.layout === 'perspective-contrast') {
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="relative flex-1 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-0">
          <SlideImage src={slide.image} alt={slide.imageAlt} className="w-full h-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent flex items-end justify-between px-8 pb-5 text-white">
            <div>
              <div className="text-xs text-slate-300">Traditional Exams</div>
              <div className="text-lg lg:text-xl font-bold font-display">Memorising Textbooks</div>
            </div>
            <div className="text-center hidden sm:block">
              <div className="text-sm lg:text-base font-semibold text-[#8AB4F8]">
                {slide.closingPrompt}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-[#8AB4F8]">Innovation Lab</div>
              <div className="text-lg lg:text-xl font-bold font-display">Building &amp; Collaborating</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 7: Entrepreneurship & Startup Ecosystem — Backbone of National Economy
  if (slide.layout === 'ecosystem-backbone') {
    const pillars = slide.points || [];
    const pillarCaptions: Record<string, string> = {
      'Jobs & Careers':
        'Startups create skilled careers and turn young graduates from job seekers into job creators.',
      'New Innovation':
        'Founders build practical technology, software, and AI tools that solve real everyday problems.',
      'Global Exports':
        'Digital products and local brands bring international revenue and recognition back home.',
      'National Growth':
        'Strong startup ecosystems power local markets, digital payments, and lasting economic resilience.',
    };
    const matchedPillar = slide.galleryImages?.find((g) => g.label === selectedBackbonePillar);
    const activeSrc = matchedPillar?.src || slide.image;
    const activeIdx = Math.max(0, pillars.indexOf(selectedBackbonePillar));

    return (
      <div className="w-full h-full bg-white p-7 lg:p-9 pb-16 flex flex-col justify-between relative overflow-hidden">
        {/* Subtle Kinetic Four-Color Halos */}
        {GOOGLE_COLORS.map((hex, i) => {
          const corners = [
            'top-[-16%] left-[-8%]',
            'top-[-14%] right-[-8%]',
            'bottom-[-18%] left-[12%]',
            'bottom-[-16%] right-[-6%]',
          ];
          return (
            <motion.div
              key={`eco-halo-${hex}`}
              aria-hidden="true"
              animate={{
                scale: [1, 1.18, 0.96, 1.12, 1],
                opacity: [0.06, 0.13, 0.06, 0.12, 0.06],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.8,
              }}
              style={{ backgroundColor: hex }}
              className={`absolute ${corners[i]} w-72 h-72 rounded-full blur-3xl pointer-events-none`}
            />
          );
        })}

        {/* Hero Animated Typography Band */}
        <div className="relative z-10 flex items-center justify-between gap-6 mb-4 shrink-0">
          <div className="min-w-0">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-slate-950 leading-[1.02]"
            >
              {renderEditable(slide.headline, 'headline', 'block')}
            </motion.h2>

            {slide.subheadline && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1.5 flex items-center gap-4 flex-wrap"
              >
                <motion.p
                  animate={{
                    color: ['#4285F4', '#EA4335', '#34A853', '#4285F4'],
                  }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-display text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-none uppercase"
                >
                  {renderEditable(slide.subheadline, 'subheadline', 'block')}
                </motion.p>
              </motion.div>
            )}

            {/* Animated 4-Color Backbone Pulse Ribbon */}
            <div className="flex items-center gap-2 mt-3 w-72 sm:w-96">
              {GOOGLE_COLORS.map((hex, i) => (
                <motion.span
                  key={`backbone-bar-${hex}`}
                  animate={{
                    flexGrow: [1, 2.6, 1, 1.5, 1],
                    opacity: [0.65, 1, 0.75, 1, 0.65],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 1.6,
                  }}
                  className="h-1.5 rounded-full flex-1"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          {/* Animated SVG Economic Backbone Spine Visual */}
          <div className="hidden lg:flex items-center justify-center shrink-0">
            <motion.svg
              viewBox="0 0 180 100"
              className="w-44 h-24 select-none"
              role="img"
              aria-label="Animated startup ecosystem backbone diagram"
            >
              <motion.line
                x1="18"
                y1="50"
                x2="162"
                y2="50"
                stroke="#0F172A"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
              {GOOGLE_COLORS.map((hex, idx) => {
                const cx = 30 + idx * 40;
                const isActive = idx === activeIdx;
                return (
                  <g key={`spine-node-${hex}`}>
                    <motion.line
                      x1={cx}
                      y1="50"
                      x2={cx}
                      y2={idx % 2 === 0 ? 20 : 80}
                      stroke={hex}
                      strokeWidth="3"
                      strokeLinecap="round"
                      animate={{ opacity: [0.55, 1, 0.55] }}
                      transition={{ duration: 3, repeat: Infinity, delay: idx * 0.4 }}
                    />
                    <motion.circle
                      cx={cx}
                      cy="50"
                      r={isActive ? 8.5 : 6.5}
                      fill={hex}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      animate={{
                        scale: isActive ? [1, 1.25, 1] : [0.95, 1.08, 0.95],
                      }}
                      transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.3 }}
                      style={{ transformOrigin: `${cx}px 50px` }}
                    />
                    <circle cx={cx} cy={idx % 2 === 0 ? 18 : 82} r="4.5" fill={hex} />
                  </g>
                );
              })}
            </motion.svg>
          </div>
        </div>

        {/* Interactive Economic Pillars + Context Photography */}
        <div className="relative z-10 grid grid-cols-12 gap-5 flex-1 items-stretch min-h-0">
          <div className="col-span-5 flex flex-col justify-between gap-2.5">
            {pillars.map((pillar, idx) => {
              const isSelected = selectedBackbonePillar === pillar;
              const accent = GOOGLE_COLORS[idx % 4];
              return (
                <motion.button
                  key={pillar}
                  type="button"
                  onClick={() => setSelectedBackbonePillar(pillar)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 + idx * 0.09 }}
                  className={`flex-1 flex items-center justify-between px-5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950 shadow-sm'
                      : 'bg-slate-50/80 text-slate-950 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div
                      className="text-[11px] font-mono font-bold"
                      style={{ color: isSelected ? '#93C5FD' : accent }}
                    >
                      0{idx + 1} · PILLAR
                    </div>
                    <div className="font-display text-xl lg:text-2xl font-extrabold leading-tight">
                      {pillar}
                    </div>
                  </div>
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || selectedBackbonePillar}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${selectedBackbonePillar} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm lg:text-base font-medium text-white leading-snug">
                <strong className="font-display font-bold">{selectedBackbonePillar}</strong> —{' '}
                {pillarCaptions[selectedBackbonePillar] || ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 9: Entrepreneurship ("Problem -> Idea -> Solution")
  if (slide.layout === 'entrepreneurship-pipeline') {
    const steps = slide.points || [];
    const stageCaptions: Record<string, string> = {
      Problem: 'Spot an everyday problem students and neighbors face.',
      Idea: 'Sketch a clear, practical concept before spending money.',
      Solution: 'Build and test a working first prototype.',
    };
    const matchedStage = slide.galleryImages?.find((g) => g.label === selectedPipelineStage);
    const activeSrc = matchedStage?.src || slide.image;

    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || selectedPipelineStage}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${selectedPipelineStage} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                <strong>{selectedPipelineStage}</strong> — {stageCaptions[selectedPipelineStage] || ''}
              </span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between bg-slate-50/70 rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-semibold text-slate-500">Core Path</div>
            <div className="space-y-3.5 my-auto">
              {steps.map((step, idx) => {
                const isSelected = selectedPipelineStage === step;
                return (
                  <motion.button
                    key={step}
                    type="button"
                    onClick={() => setSelectedPipelineStage(step)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.1 }}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-slate-950 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: GOOGLE_COLORS[idx % 4] }}
                      />
                      <span className="font-display text-xl font-bold">{step}</span>
                    </div>
                    {idx < steps.length - 1 && (
                      <ArrowRight
                        className={`w-4 h-4 ${isSelected ? 'text-white/75' : 'text-slate-400'}`}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
            <div className="text-xs text-slate-500">Starts with observation, not capital.</div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 10: Why Startups Matter (4 Unique Photographs)
  if (slide.layout === 'startups-impact') {
    const gallery = slide.galleryImages || [];
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-4 gap-4 flex-1 items-stretch min-h-0">
          {gallery.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl overflow-hidden border border-slate-200 bg-white"
            >
              <div className="flex-1 min-h-0 bg-slate-100">
                <SlideImage src={item.src} alt={item.label} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 flex items-center justify-between bg-white border-t border-slate-100">
                <div>
                  <div className="text-xs text-slate-500">{item.label}</div>
                  <div className="font-display text-lg font-bold text-slate-950">
                    {(slide.points || [])[idx]}
                  </div>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: GOOGLE_COLORS[idx % 4] }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Slide 6: Global Education & Innovation
  if (slide.layout === 'world-map') {
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="flex-1 min-h-0">
          <WorldMapVisual />
        </div>
      </div>
    );
  }

  // Slide 7: Critical Thinking — 4 Interactive Question Tabs + Context Images
  if (slide.layout === 'critical-thinking') {
    const questions = slide.points || [];
    const activeQuestion = questions[selectedQuestionIdx] || questions[0];
    const matchedQuestion = slide.galleryImages?.find((g) => g.label === activeQuestion);
    const activeSrc = matchedQuestion?.src || slide.image;
    const questionCaptions: Record<string, string> = {
      'WHY?': 'Look closely at root causes before jumping to conclusions.',
      'WHO IS AFFECTED?': 'Listen directly to the students experiencing the challenge.',
      'WHAT IS THE EVIDENCE?': 'Check facts, measurements, and real observations first.',
      'WHAT CAN WE CHANGE?': 'Turn clear findings into practical action with your team.',
    };

    const handleNextQuestion = () => {
      if (questionStep >= questions.length) {
        setQuestionStep(1);
        setSelectedQuestionIdx(0);
      } else {
        const nextStep = questionStep + 1;
        setQuestionStep(nextStep);
        setSelectedQuestionIdx(nextStep - 1);
      }
    };

    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || activeQuestion}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${activeQuestion} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                <strong>{activeQuestion}</strong> — {questionCaptions[activeQuestion] || ''}
              </span>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Investigation Sequence ({questionStep} / {questions.length})
              </span>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="px-3.5 py-1.5 rounded-lg bg-slate-950 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                {questionStep >= questions.length ? 'Restart' : 'Next Question →'}
              </button>
            </div>

            <div className="space-y-3 my-auto">
              {questions.map((q, idx) => {
                const revealed = idx < questionStep;
                const isSelected = idx === selectedQuestionIdx;
                return (
                  <motion.button
                    key={q}
                    type="button"
                    onClick={() => {
                      if (idx + 1 > questionStep) setQuestionStep(idx + 1);
                      setSelectedQuestionIdx(idx);
                    }}
                    initial={false}
                    animate={{
                      opacity: revealed ? 1 : 0.35,
                      x: revealed ? 0 : 8,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`w-full p-4 rounded-xl border flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-slate-950 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="font-display text-xl lg:text-2xl font-extrabold">
                      {q}
                    </span>
                    <span
                      className="font-display text-2xl font-black"
                      style={{ color: GOOGLE_COLORS[idx % 4] }}
                    >
                      ?
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 3: Ikigai
  if (slide.layout === 'ikigai-diagram') {
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="flex-1 min-h-0">
          <IkigaiDiagram
            imageSrc={slide.image}
            imageAlt={slide.imageAlt}
            galleryImages={slide.galleryImages}
          />
        </div>
      </div>
    );
  }

  // Slide 5: Real-World Exposure Sequence
  if (slide.layout === 'real-world-exposure') {
    const gallery = slide.galleryImages || [];
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-3 gap-5 flex-1 items-stretch min-h-0">
          {gallery.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.1 }}
              className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100"
            >
              <SlideImage src={item.src} alt={item.label} className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 flex items-end">
                <span className="font-display text-lg font-bold text-white">{item.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Slide 11: 6-Stage Startup Timeline with 6 Unique Images
  if (slide.layout === 'startup-timeline-6') {
    const gallery = slide.galleryImages || [];
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="flex-1 flex flex-col justify-between min-h-0 gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Six stages from observation to improvement (MVP = simplest usable version)
            </span>
            <button
              type="button"
              onClick={() => setTimelineStep((t) => (t >= 6 ? 1 : t + 1))}
              className="px-3 py-1 rounded-lg bg-slate-950 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {timelineStep >= 6 ? 'Replay Timeline' : 'Next Stage →'}
            </button>
          </div>

          <div className="grid grid-cols-6 gap-3 flex-1 items-stretch min-h-0">
            {gallery.map((stage, idx) => {
              const active = idx < timelineStep;
              return (
                <motion.button
                  key={stage.label}
                  type="button"
                  onClick={() => setTimelineStep(idx + 1)}
                  initial={false}
                  animate={{ opacity: active ? 1 : 0.25, y: active ? 0 : 8 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col rounded-2xl overflow-hidden border border-slate-200 bg-white text-left cursor-pointer hover:border-slate-300"
                >
                  <div className="flex-1 min-h-0 bg-slate-100 w-full">
                    <SlideImage src={stage.src} alt={stage.label} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3.5 border-t border-slate-100 w-full">
                    <div
                      className="text-[11px] font-mono font-semibold"
                      style={{ color: GOOGLE_COLORS[idx % 4] }}
                    >
                      0{idx + 1}
                    </div>
                    <div className="font-display text-base font-bold text-slate-950 mt-0.5">
                      {stage.label}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Slide 12: Gemini Omni & Multimodal AI
  if (slide.layout === 'ai-multimodal') {
    const modalities = slide.points || [];
    const matchedModality = slide.galleryImages?.find((g) => g.label === selectedModality);
    const activeSrc = matchedModality?.src || slide.image;
    const modalityCaptions: Record<string, string> = {
      Text: 'Bilingual translation, structured notes, and clean code',
      Images: 'From hand-drawn sketches to visual posters and diagrams',
      Audio: 'Voice narration, podcasts, and spoken study helpers',
      Video: 'Storyboards, short documentaries, and visual storytelling',
      Spatial: '3D physics, ecosystems, and scientific structure',
    };
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-9 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || selectedModality}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${selectedModality} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                <strong>{selectedModality}</strong> — {modalityCaptions[selectedModality] || slide.subheadline}
              </span>
            </div>
          </div>

          <div className="col-span-3 flex flex-col justify-between gap-2">
            {modalities.map((mod, idx) => {
              const isSelected = selectedModality === mod;
              return (
                <button
                  key={mod}
                  type="button"
                  onClick={() => setSelectedModality(mod)}
                  className={`flex-1 flex items-center justify-between px-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-slate-50/70 text-slate-900 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-display text-lg font-bold">{mod}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: GOOGLE_COLORS[idx % 4] }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Slide 13: AI, Creativity & Digital Trust (SynthID + C2PA)
  if (slide.layout === 'digital-trust') {
    const matchedTrust = slide.galleryImages?.find((g) => g.label === trustTab);
    const activeSrc = matchedTrust?.src || slide.image;
    const trustCaptions: Record<'both' | 'synthid' | 'c2pa', string> = {
      both: 'Compare pixel-level AI watermarks with signed capture credentials.',
      synthid: 'SynthID embeds imperceptible watermarks directly inside AI pixels and audio.',
      c2pa: 'C2PA Content Credentials attach signed capture and edit history.',
    };

    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}

        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || trustTab}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${trustTab} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                {trustCaptions[trustTab]}
              </span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {(['both', 'synthid', 'c2pa'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTrustTab(tab)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    trustTab === tab
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab === 'both' ? 'Compare' : tab === 'synthid' ? 'SynthID' : 'C2PA'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTrustTab('synthid')}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                trustTab === 'c2pa' ? 'opacity-45 border-slate-200' : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
              }`}
            >
              <div className="text-xs font-semibold text-[#4285F4]">SynthID Watermark</div>
              <div className="font-display text-lg font-bold text-slate-950 mt-0.5">
                Embedded inside AI pixels &amp; audio
              </div>
              <div className="text-xs text-slate-600 mt-1">Survives screenshots and resizing.</div>
            </button>

            <button
              type="button"
              onClick={() => setTrustTab('c2pa')}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                trustTab === 'synthid' ? 'opacity-45 border-slate-200' : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
              }`}
            >
              <div className="text-xs font-semibold text-[#34A853]">C2PA Content Credentials</div>
              <div className="font-display text-lg font-bold text-slate-950 mt-0.5">
                Signed capture &amp; edit history
              </div>
              <div className="text-xs text-slate-600 mt-1">Open standard verifying origin.</div>
            </button>

            <div className="rounded-xl bg-slate-950 text-white px-4 py-3 flex items-center gap-2.5 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#FBBC04] shrink-0" />
              <span>Not everything we see online is real.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 14: What Can We Build in Nepal? (6 Sector Tabs + Dynamic Dual Imagery)
  if (slide.layout === 'nepal-opportunities') {
    const sectors = slide.points || [];
    const gallery = slide.galleryImages || [];
    const matchedIdx = gallery.findIndex((g) => g.label === selectedNepalSector);
    const activeItem = matchedIdx >= 0 ? gallery[matchedIdx] : gallery[0];
    const nextItem = gallery.length > 1 ? gallery[(Math.max(matchedIdx, 0) + 1) % gallery.length] : null;
    const nepalCaptions: Record<string, string> = {
      Agriculture: 'Smart soil sensors, drip irrigation, and fair farm-to-market links.',
      Tourism: 'Digital homestay bookings, eco-trails, and community storytelling.',
      'Local Business': 'QR payments, clean packaging, and neighborhood online reach.',
      Education: 'Peer study libraries, bilingual resources, and student labs.',
      Technology: 'Youth-built local apps, hardware prototypes, and civic tools.',
      Community: 'Campus solar, waste sorting, and student-led neighborhood action.',
    };

    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-12 gap-5 flex-1 items-stretch min-h-0">
          <div className="col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem?.src || selectedNepalSector}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeItem?.src || slide.image}
                  alt={`${selectedNepalSector} in Nepal`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                <strong>{selectedNepalSector}</strong> — {nepalCaptions[selectedNepalSector] || ''}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => nextItem && setSelectedNepalSector(nextItem.label)}
            className="col-span-3 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative text-left cursor-pointer group"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={nextItem?.src || 'secondary-nepal'}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full"
              >
                <SlideImage
                  src={nextItem?.src || slide.secondaryImage}
                  alt={nextItem?.label || slide.secondaryImageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-4 flex items-end justify-between">
              <div>
                <div className="text-[11px] text-white/75">Next Sector</div>
                <div className="font-display text-base font-bold text-white">
                  {nextItem?.label || 'Builders'}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/80" />
            </div>
          </button>

          <div className="col-span-3 flex flex-col justify-between gap-2">
            {sectors.map((sector, idx) => {
              const isSelected = selectedNepalSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => setSelectedNepalSector(sector)}
                  className={`flex-1 flex items-center justify-between px-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-slate-50/70 text-slate-950 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-display text-base font-bold">{sector}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: GOOGLE_COLORS[idx % 4] }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Slide 15: Teamwork & Leadership ("NO LEADER BUILDS ALONE.")
  if (slide.layout === 'team-leadership') {
    const roles = slide.points || [];
    const roleDescriptions: Record<string, string> = {
      Vision: 'Sees the problem clearly and reminds the team why the goal matters.',
      Builder: 'Turns ideas into real code, hardware prototypes, and working demos.',
      Communicator: 'Listens to classmates, gathers feedback, and presents the story clearly.',
      Organizer: 'Coordinates tasks, timelines, and resources so nothing slips through.',
    };
    const matchedRole = slide.galleryImages?.find((g) => g.label === selectedTeamRole);
    const activeSrc = matchedRole?.src || slide.image;

    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-5 flex flex-col justify-between gap-2.5">
            {roles.map((role, idx) => {
              const isSelected = selectedTeamRole === role;
              const accent = GOOGLE_COLORS[idx % 4];
              return (
                <motion.button
                  key={role}
                  type="button"
                  onClick={() => setSelectedTeamRole(role)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.08 }}
                  className={`flex-1 flex items-center justify-between px-5 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-slate-50/70 text-slate-950 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div
                      className="text-[11px] font-mono font-bold"
                      style={{ color: isSelected ? '#93C5FD' : accent }}
                    >
                      0{idx + 1} · TEAM ROLE
                    </div>
                    <div className="font-display text-xl lg:text-2xl font-extrabold">{role}</div>
                  </div>
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || selectedTeamRole}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${selectedTeamRole} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm lg:text-base font-medium text-white">
                <strong className="font-display font-bold">{selectedTeamRole}</strong> —{' '}
                {roleDescriptions[selectedTeamRole] || ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 16: Innovation Challenge
  if (slide.layout === 'community-activity') {
    const matchedSector = slide.galleryImages?.find((g) => g.label === selectedSector);
    const activeSrc = matchedSector?.src || slide.image;
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}

        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || selectedSector}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${selectedSector} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-5 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                Chosen focus: <strong>{selectedSector}</strong> — Name 1 local problem &amp; 1 practical solution.
              </span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between gap-2">
            {(slide.points || []).map((area, idx) => {
              const isSelected = selectedSector === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setSelectedSector(area)}
                  className={`flex-1 flex items-center justify-between px-5 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-slate-50/70 text-slate-900 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-display text-lg font-bold">{area}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: GOOGLE_COLORS[idx % 4] }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Slide 16: Interactive Flashcard Challenge
  if (slide.layout === 'flashcard-challenge') {
    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}
        <div className="flex-1 min-h-0">
          <FlashcardsDeck />
        </div>
      </div>
    );
  }

  // Slide 17: Captains Responsibility + Interactive Context Images
  if (slide.layout === 'captains-four-week') {
    const stepCaptions: Record<string, string> = {
      'Find a problem': 'Observe what students face around campus every day.',
      'Build a team': 'Bring classmates together across different strengths.',
      'Create a prototype': 'Turn your sketch into a small, testable first version.',
      'Present and improve': 'Demo openly, gather honest feedback, and refine.',
    };
    const matchedStep = slide.galleryImages?.find((g) => g.label === selectedCaptainStep);
    const activeSrc = matchedStep?.src || slide.image;

    return (
      <div className="w-full h-full bg-white p-8 lg:p-10 flex flex-col justify-between pb-16">
        {renderHeader(true)}

        <div className="grid grid-cols-12 gap-6 flex-1 items-stretch min-h-0">
          <div className="col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSrc || selectedCaptainStep}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SlideImage
                  src={activeSrc}
                  alt={`${selectedCaptainStep} — ${slide.imageAlt || ''}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-6 pb-4 flex items-end pointer-events-none">
              <span className="text-sm font-medium text-white">
                <strong>{selectedCaptainStep}</strong> — {stepCaptions[selectedCaptainStep] || 'Think. Build. Collaborate. Empower.'}
              </span>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-2.5">
            {(slide.secondaryPoints || []).map((step, idx) => {
              const isSelected = selectedCaptainStep === step;
              return (
                <motion.button
                  key={step}
                  type="button"
                  onClick={() => setSelectedCaptainStep(step)}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.08 }}
                  className={`flex-1 rounded-2xl border px-5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-slate-50/70 text-slate-950 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="font-display text-base lg:text-lg font-bold">
                    {step}
                  </span>
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: GOOGLE_COLORS[idx % 4] }}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Slide 18: Simple Goodbye & Make Together Finale
  return (
    <div className="w-full h-full bg-white p-10 lg:p-14 pb-20 flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Subtle 10-Second Repeating Four-Color Ambient Corner Halos */}
      {GOOGLE_COLORS.map((hex, i) => {
        const positions = [
          'top-[-12%] left-[-6%]',
          'top-[-10%] right-[-6%]',
          'bottom-[-14%] left-[-4%]',
          'bottom-[-12%] right-[-6%]',
        ];
        return (
          <motion.div
            key={`closing-halo-${hex}`}
            aria-hidden="true"
            animate={{
              scale: [1, 1.2, 0.96, 1.14, 1],
              opacity: [0.08, 0.16, 0.08, 0.15, 0.08],
              x: [0, i % 2 === 0 ? 24 : -24, 0],
              y: [0, i < 2 ? 20 : -20, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.6,
            }}
            style={{ backgroundColor: hex }}
            className={`absolute ${positions[i]} w-72 h-72 lg:w-96 lg:h-96 rounded-full blur-3xl pointer-events-none`}
          />
        );
      })}

      {/* Center Animated Illustration: Waving Bye Hand + 4 Blocks Coming Together */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl flex flex-col items-center space-y-5"
      >
        <div className="flex items-center justify-center gap-6 lg:gap-10">
          {/* Waving Goodbye Hand Emblem */}
          <motion.svg
            viewBox="0 0 96 96"
            className="w-20 h-20 lg:w-24 lg:h-24 select-none"
            role="img"
            aria-label="Friendly waving hand saying goodbye"
          >
            <circle cx="48" cy="48" r="42" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Wave motion arcs */}
            <motion.path
              d="M22 30 Q16 38 20 46"
              fill="none"
              stroke="#4285F4"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '20px 38px' }}
            />
            <motion.path
              d="M74 28 Q80 36 76 44"
              fill="none"
              stroke="#FBBC04"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
              style={{ transformOrigin: '76px 36px' }}
            />
            {/* Stylized Waving Hand */}
            <motion.g
              animate={{ rotate: [0, 16, -12, 14, -8, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
              style={{ transformOrigin: '48px 66px' }}
            >
              <rect x="36" y="42" width="22" height="24" rx="9" fill="#FBBC04" stroke="#0F172A" strokeWidth="2.4" />
              <rect x="33" y="29" width="5.5" height="17" rx="2.75" fill="#FBBC04" stroke="#0F172A" strokeWidth="2.2" />
              <rect x="40.5" y="24" width="5.5" height="20" rx="2.75" fill="#FBBC04" stroke="#0F172A" strokeWidth="2.2" />
              <rect x="48" y="26" width="5.5" height="18" rx="2.75" fill="#FBBC04" stroke="#0F172A" strokeWidth="2.2" />
              <rect x="55" y="32" width="5" height="15" rx="2.5" fill="#FBBC04" stroke="#0F172A" strokeWidth="2.2" />
              <path
                d="M36 56 C29 52, 27 45, 31 43 C34 42, 37 46, 38 51"
                fill="#FBBC04"
                stroke="#0F172A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.svg>

          {/* Animated Four-Color "Make Together" Interlocking Emblem */}
          <motion.svg
            viewBox="0 0 110 96"
            className="w-24 h-20 lg:w-28 lg:h-24 select-none"
            role="img"
            aria-label="Four blocks coming together to build as one team"
          >
            <circle cx="55" cy="48" r="42" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Blue Top-Left Builder Block */}
            <motion.rect
              x="29"
              y="22"
              width="22"
              height="22"
              rx="6"
              fill="#4285F4"
              animate={{ x: [-8, 0, 0, -8], y: [-8, 0, 0, -8], opacity: [0.7, 1, 1, 0.7] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Red Top-Right Builder Block */}
            <motion.rect
              x="59"
              y="22"
              width="22"
              height="22"
              rx="6"
              fill="#EA4335"
              animate={{ x: [8, 0, 0, 8], y: [-8, 0, 0, -8], opacity: [0.7, 1, 1, 0.7] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            />
            {/* Yellow Bottom-Left Builder Block */}
            <motion.rect
              x="29"
              y="52"
              width="22"
              height="22"
              rx="6"
              fill="#FBBC04"
              animate={{ x: [-8, 0, 0, -8], y: [8, 0, 0, 8], opacity: [0.7, 1, 1, 0.7] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />
            {/* Green Bottom-Right Builder Block */}
            <motion.rect
              x="59"
              y="52"
              width="22"
              height="22"
              rx="6"
              fill="#34A853"
              animate={{ x: [8, 0, 0, 8], y: [8, 0, 0, 8], opacity: [0.7, 1, 1, 0.7] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
            />
            {/* Center Unity Sparkle when blocks meet */}
            <motion.path
              d="M55 37 L58 45 L66 48 L58 51 L55 59 L52 51 L44 48 L52 45 Z"
              fill="#0F172A"
              animate={{ scale: [0.5, 1.15, 1.15, 0.5], rotate: [0, 90, 90, 0], opacity: [0.3, 1, 1, 0.3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '55px 48px' }}
            />
          </motion.svg>
        </div>

        {/* Bold Simple Farewell Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl sm:text-7xl lg:text-[104px] font-black tracking-tight text-slate-950 leading-[0.95]"
        >
          {renderEditable(slide.headline, 'headline', 'block')}
        </motion.h2>

        {/* Make Together Color-Cycling Subtitle */}
        {slide.subheadline && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{
              opacity: 1,
              y: 0,
              color: ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#4285F4'],
            }}
            transition={{
              opacity: { duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
              color: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="font-display text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight"
          >
            {renderEditable(slide.subheadline, 'subheadline', 'block')}
          </motion.p>
        )}

        {/* 10s Repeating Four-Color Accent Ribbon */}
        <div className="flex items-center justify-center gap-2 pt-2 w-56">
          {GOOGLE_COLORS.map((hex, i) => (
            <motion.span
              key={`closing-bar-${hex}`}
              animate={{
                flexGrow: [1, 2.4, 1, 1.6, 1],
                opacity: [0.65, 1, 0.7, 0.95, 0.65],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 2.5,
              }}
              className="h-1.5 rounded-full flex-1"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
