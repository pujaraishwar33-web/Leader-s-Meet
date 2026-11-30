import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface IkigaiGalleryItem {
  src: string;
  label: string;
}

interface IkigaiDiagramProps {
  imageSrc?: string;
  imageAlt?: string;
  galleryImages?: IkigaiGalleryItem[];
}

const CIRCLES = [
  {
    id: 'love',
    shortLabel: 'What you love',
    lines: ['What you', 'love'],
    cx: 220,
    cy: 132,
    fill: '#E4C2C0',
    accent: '#D97772',
    tx: 220,
    ty: 76,
  },
  {
    id: 'good',
    shortLabel: "What you're good at",
    lines: ["What you're", 'good at'],
    cx: 132,
    cy: 220,
    fill: '#CFE1C0',
    accent: '#58A55C',
    tx: 76,
    ty: 214,
  },
  {
    id: 'need',
    shortLabel: 'What the world needs',
    lines: ['What the world', 'needs'],
    cx: 308,
    cy: 220,
    fill: '#F2E5A2',
    accent: '#E3B324',
    tx: 364,
    ty: 214,
  },
  {
    id: 'paid',
    shortLabel: 'What you can be paid for',
    lines: ['What you can', 'be paid for'],
    cx: 220,
    cy: 308,
    fill: '#CFD8DC',
    accent: '#64748B',
    tx: 220,
    ty: 358,
  },
];

const INTERSECTIONS = [
  { label: 'passion', x: 162, y: 164 },
  { label: 'mission', x: 278, y: 164 },
  { label: 'profession', x: 162, y: 280 },
  { label: 'vocation', x: 278, y: 280 },
];

export const IkigaiDiagram: React.FC<IkigaiDiagramProps> = ({
  imageSrc,
  imageAlt,
  galleryImages,
}) => {
  const [step, setStep] = useState<number>(1);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    setStep(1);
    const t1 = window.setTimeout(() => setStep(2), 450);
    const t2 = window.setTimeout(() => setStep(3), 900);
    const t3 = window.setTimeout(() => setStep(4), 1350);
    const t4 = window.setTimeout(() => setStep(5), 1850);
    return () => {
      [t1, t2, t3, t4].forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Gentle auto-spotlight across the 4 Ikigai pillars & images
  useEffect(() => {
    const cycle = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CIRCLES.length);
    }, 3200);
    return () => window.clearInterval(cycle);
  }, []);

  const cards =
    galleryImages && galleryImages.length === 4
      ? galleryImages
      : [
          { src: imageSrc || '', label: 'What you love' },
          { src: imageSrc || '', label: "What you're good at" },
          { src: imageSrc || '', label: 'What the world needs' },
          { src: imageSrc || '', label: 'What you can be paid for' },
        ];

  return (
    <div className="grid grid-cols-12 gap-6 items-stretch h-full">
      {/* Left: Classic Pastel Venn Diagram Matching Reference */}
      <div className="col-span-6 flex items-center justify-center rounded-2xl bg-[#FCF9F2] p-3 lg:p-4">
        <svg viewBox="0 0 440 440" className="w-full h-full max-h-[420px] select-none">
          {/* Translucent Pastel Circle Fills */}
          {CIRCLES.map((c, idx) => {
            const visible = step > idx;
            const isHighlighted = activeIndex === idx && step >= 5;
            return (
              <motion.g
                key={`fill-${c.id}`}
                initial={false}
                animate={{
                  opacity: visible ? (isHighlighted ? 0.85 : 0.66) : 0,
                  scale: visible ? (isHighlighted ? 1.02 : 1) : 0.78,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: `${c.cx}px ${c.cy}px` }}
                onClick={() => setActiveIndex(idx)}
                className="cursor-pointer"
              >
                <circle cx={c.cx} cy={c.cy} r="110" fill={c.fill} />
              </motion.g>
            );
          })}

          {/* Crisp White Intersecting Outlines on Top */}
          {CIRCLES.map((c, idx) => {
            const visible = step > idx;
            const isHighlighted = activeIndex === idx && step >= 5;
            return (
              <motion.circle
                key={`ring-${c.id}`}
                cx={c.cx}
                cy={c.cy}
                r="110"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={isHighlighted ? '4' : '3'}
                initial={false}
                animate={{
                  opacity: visible ? 1 : 0,
                  scale: visible ? (isHighlighted ? 1.02 : 1) : 0.78,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: `${c.cx}px ${c.cy}px` }}
                className="pointer-events-none"
              />
            );
          })}

          {/* Main Circle Labels */}
          {CIRCLES.map((c, idx) => {
            const visible = step > idx;
            return (
              <motion.text
                key={`label-${c.id}`}
                x={c.tx}
                y={c.ty}
                textAnchor="middle"
                initial={false}
                animate={{ opacity: visible ? 1 : 0 }}
                transition={{ duration: 0.45 }}
                onClick={() => setActiveIndex(idx)}
                className="fill-[#57534E] text-[15px] font-bold font-display cursor-pointer"
              >
                {c.lines.map((line, lineIdx) => (
                  <tspan key={line} x={c.tx} dy={lineIdx === 0 ? 0 : 18}>
                    {line}
                  </tspan>
                ))}
              </motion.text>
            );
          })}

          {/* Intersection Labels: passion, mission, profession, vocation */}
          {INTERSECTIONS.map((item) => (
            <motion.text
              key={item.label}
              x={item.x}
              y={item.y}
              textAnchor="middle"
              initial={false}
              animate={{ opacity: step >= 5 ? 0.92 : 0 }}
              transition={{ duration: 0.5 }}
              className="fill-[#57534E] text-[14px] font-medium pointer-events-none"
            >
              {item.label}
            </motion.text>
          ))}

          {/* Center IKIGAI Label */}
          <motion.text
            x="220"
            y="226"
            textAnchor="middle"
            initial={false}
            animate={{
              opacity: step >= 5 ? 1 : 0,
              scale: step >= 5 ? [1, 1.04, 1] : 0.8,
            }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { repeat: Infinity, duration: 3.6, ease: 'easeInOut' },
            }}
            style={{ transformOrigin: '220px 220px' }}
            className="fill-[#44403C] text-[22px] font-black font-display tracking-[0.14em] pointer-events-none"
          >
            IKIGAI
          </motion.text>
        </svg>
      </div>

      {/* Right: 4 Beautiful Animated Ikigai Photographs */}
      <div className="col-span-6 grid grid-cols-2 grid-rows-2 gap-4 min-h-0">
        {cards.map((card, idx) => {
          const circle = CIRCLES[idx % CIRCLES.length];
          const isActive = activeIndex === idx;
          return (
            <motion.button
              key={card.label}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{
                opacity: step > idx ? 1 : 0.2,
                scale: isActive ? 1.02 : 1,
                y: 0,
              }}
              transition={{
                duration: 0.65,
                delay: idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                borderColor: isActive ? circle.accent : undefined,
              }}
              className={`relative rounded-2xl overflow-hidden border-2 text-left bg-slate-100 cursor-pointer transition-shadow ${
                isActive ? 'shadow-lg' : 'border-slate-200/80 shadow-xs'
              }`}
            >
              {card.src && (
                <motion.img
                  src={card.src}
                  alt={imageAlt || card.label}
                  referrerPolicy="no-referrer"
                  animate={{
                    scale: isActive ? [1.03, 1.09, 1.03] : 1,
                  }}
                  transition={{
                    repeat: isActive ? Infinity : 0,
                    duration: 6,
                    ease: 'easeInOut',
                  }}
                  className="w-full h-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                <div>
                  <div className="font-display text-sm lg:text-base font-bold text-white leading-tight">
                    {circle.shortLabel}
                  </div>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 mb-0.5"
                  style={{ backgroundColor: circle.accent }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
