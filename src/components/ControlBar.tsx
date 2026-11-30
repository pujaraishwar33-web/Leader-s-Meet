import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';

interface ControlBarProps {
  currentIndex: number;
  totalSlides: number;
  isPlaying: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onToggleFullscreen: () => void;
}

export const ControlBar: React.FC<ControlBarProps> = ({
  currentIndex,
  totalSlides,
  isPlaying,
  isFullscreen,
  onPrev,
  onNext,
  onTogglePlay,
  onToggleFullscreen,
}) => {
  return (
    <div
      className="fixed bottom-2.5 left-1/2 -translate-x-1/2 z-50"
      role="region"
      aria-label="Presentation Controls"
    >
      <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-white/85 hover:bg-white/95 backdrop-blur-sm border border-slate-200/70 shadow-xs transition-colors">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          aria-label="Previous slide"
          title="Previous slide (Left Arrow)"
          className="w-7 h-7 inline-flex items-center justify-center rounded-full text-slate-600 hover:text-slate-950 hover:bg-slate-100 active:scale-95 disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer"
        >
          <ChevronLeft className="w-3 h-3" />
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          title={isPlaying ? 'Pause (Spacebar)' : 'Play (Spacebar)'}
          className="w-7 h-7 inline-flex items-center justify-center rounded-full text-slate-800 hover:text-slate-950 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-3 h-3" />
          ) : (
            <Play className="w-3 h-3 translate-x-[0.5px]" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          aria-label="Next slide"
          title="Next slide (Right Arrow)"
          className="w-7 h-7 inline-flex items-center justify-center rounded-full text-slate-600 hover:text-slate-950 hover:bg-slate-100 active:scale-95 disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer"
        >
          <ChevronRight className="w-3 h-3" />
        </button>

        <span className="px-1.5 text-[10px] font-mono tabular-nums text-slate-400 whitespace-nowrap select-none">
          {String(currentIndex + 1).padStart(2, '0')}/{String(totalSlides).padStart(2, '0')}
        </span>

        {!isFullscreen && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label="Enter fullscreen"
            title="Fullscreen (F)"
            className="w-7 h-7 inline-flex items-center justify-center rounded-full text-slate-600 hover:text-slate-950 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
