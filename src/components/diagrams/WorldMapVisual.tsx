import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Building2, ExternalLink, Layers, Play, TrendingUp } from 'lucide-react';
import { COUNTRY_CASE_STUDIES } from '../../data/slidesData';

const GOOGLE_PIN_COLORS: Record<string, string> = {
  usa: '#4285F4',
  uk: '#EA4335',
  japan: '#FBBC04',
  estonia: '#34A853',
  india: '#EA4335',
  nepal: '#4285F4',
};

export const WorldMapVisual: React.FC = () => {
  const [revealedCount, setRevealedCount] = useState<number>(6);
  const [selectedId, setSelectedId] = useState<string>('usa');

  const active =
    COUNTRY_CASE_STUDIES.find((c) => c.id === selectedId) ?? COUNTRY_CASE_STUDIES[0];
  const activeColor = GOOGLE_PIN_COLORS[active.id] || '#4285F4';

  const handleStepReveal = () => {
    if (revealedCount >= COUNTRY_CASE_STUDIES.length) {
      setRevealedCount(1);
      setSelectedId(COUNTRY_CASE_STUDIES[0].id);
    } else {
      const next = revealedCount + 1;
      setRevealedCount(next);
      setSelectedId(COUNTRY_CASE_STUDIES[next - 1].id);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-5 items-stretch h-full">
      {/* Left: 6 Countries — What They Build & Flagship Companies */}
      <div className="col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/40 p-4 min-h-0">
        <div className="flex items-center justify-between px-1 mb-2.5 shrink-0">
          <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={handleStepReveal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3" />
              <span>{revealedCount >= 6 ? 'Step Through' : 'Next Country'}</span>
            </button>
            <span className="text-slate-500">Click any country to see what they built</span>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-400">
            {revealedCount} / 6
          </span>
        </div>

        <div className="grid grid-cols-2 grid-rows-3 gap-3 flex-1 min-h-0">
          {COUNTRY_CASE_STUDIES.map((country, idx) => {
            const isSelected = country.id === selectedId;
            const isRevealed = idx < revealedCount;
            const accent = GOOGLE_PIN_COLORS[country.id] || '#4285F4';
            return (
              <motion.button
                key={country.id}
                type="button"
                onClick={() => {
                  if (!isRevealed) setRevealedCount(idx + 1);
                  setSelectedId(country.id);
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: isRevealed ? 1 : 0.22,
                  scale: isSelected ? 1.015 : 1,
                  y: 0,
                }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                style={{ borderColor: isSelected ? accent : undefined }}
                className={`relative rounded-xl overflow-hidden border-2 text-left bg-slate-900 cursor-pointer transition-shadow group ${
                  isSelected ? 'shadow-md' : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <img
                  src={country.secondaryImage || country.image}
                  alt={`${country.country} flagship innovation`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/45 to-slate-950/10" />
                <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between">
                  <span className="text-[10px] font-medium text-white/80">
                    {country.regionLabel}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-white/40"
                    style={{ backgroundColor: accent }}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <div className="font-display text-base font-extrabold text-white leading-tight">
                    {country.country}
                  </div>
                  <div className="text-[11px] font-semibold text-white/95 truncate mt-0.5">
                    {country.flagshipCompanies}
                  </div>
                  <div
                    className="text-[10px] font-bold mt-0.5 truncate"
                    style={{ color: accent === '#EA4335' ? '#FCA5A5' : accent === '#4285F4' ? '#93C5FD' : accent === '#FBBC04' ? '#FDE68A' : '#86EFAC' }}
                  >
                    {country.scaleMetric}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Right: Dual-Photo Spotlight (Classroom + Flagship Builders) & Scale Breakdown */}
      <div className="col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden min-h-0">
        <div className="grid grid-cols-2 gap-2 p-2.5 pb-0 shrink-0 h-44 lg:h-48">
          {/* Photo 1: Where It Starts (Education) */}
          <div className="relative rounded-xl overflow-hidden bg-slate-100">
            <AnimatePresence mode="wait">
              <motion.img
                key={`edu-${active.id}`}
                src={active.image}
                alt={`${active.country} students`}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 text-white">
              <div className="text-[10px] font-medium text-white/75">Where It Starts</div>
              <div className="font-display text-sm font-bold leading-tight truncate">
                {active.country} Classrooms
              </div>
            </div>
          </div>

          {/* Photo 2: What They Build (Companies & Products) */}
          <div className="relative rounded-xl overflow-hidden bg-slate-100">
            <AnimatePresence mode="wait">
              <motion.img
                key={`built-${active.id}`}
                src={active.secondaryImage || active.image}
                alt={`${active.country} companies and innovation`}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 text-white flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-medium text-white/75">What They Built</div>
                <div className="font-display text-sm font-bold leading-tight truncate">
                  {active.scaleMetric}
                </div>
              </div>
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 mb-0.5"
                style={{ backgroundColor: activeColor }}
              />
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`info-${active.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="p-4 lg:p-5 flex-1 flex flex-col justify-between min-h-0"
          >
            <div className="space-y-3">
              {/* Famous Companies Like OpenAI */}
              <div className="flex items-start gap-2.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-white"
                  style={{ backgroundColor: activeColor }}
                >
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-400">
                    Companies Built Here
                  </div>
                  <p className="font-display text-base lg:text-lg font-extrabold text-slate-950 leading-snug">
                    {active.flagshipCompanies}
                  </p>
                </div>
              </div>

              {/* What They Make */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-400">
                    What They Make
                  </div>
                  <p className="text-xs lg:text-sm font-medium text-slate-800 leading-snug">
                    {active.whatTheyMake}
                  </p>
                </div>
              </div>

              {/* How Big */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center shrink-0 mt-0.5">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-400">
                    How Big
                  </div>
                  <p className="text-xs lg:text-sm font-semibold text-slate-900 leading-snug">
                    {active.scaleHighlight}
                  </p>
                </div>
              </div>

              {/* Takeaway for Student Leaders */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
                <div className="text-[11px] font-semibold text-slate-400">
                  Lesson for Our School
                </div>
                <p
                  className="text-xs lg:text-sm font-bold mt-0.5 leading-snug"
                  style={{ color: activeColor }}
                >
                  {active.lesson} · {active.schoolApplication}
                </p>
              </div>
            </div>

            <div className="pt-2.5 mt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
              <span className="truncate max-w-[240px]">{active.sourceLabel}</span>
              <a
                href={active.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-900 hover:text-[#4285F4] font-medium shrink-0"
              >
                <span>Source</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
