import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  RotateCcw,
} from 'lucide-react';
import { INITIAL_SLIDES } from './data/slidesData';
import { SlideData, VideoClip } from './types/presentation';
import { SlideRenderer } from './components/SlideRenderer';
import { VideoModal } from './components/VideoModal';
import { ControlBar } from './components/ControlBar';
import { ambientAudio } from './utils/ambientAudio';

const STORAGE_KEY = 'ishwar_io26_smartboard_v15';
const OPENING_DURATION_SEC = 20;

export default function App() {
  const [slides, setSlides] = useState<SlideData[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SlideData[];
        if (Array.isArray(parsed) && parsed.length === INITIAL_SLIDES.length) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial slides
    }
    return INITIAL_SLIDES;
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isPresenting, setIsPresenting] = useState<boolean>(false);
  const [activeVideo, setActiveVideo] = useState<VideoClip | null>(null);

  // Playback & timing state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted] = useState<boolean>(true);
  const [openingElapsed, setOpeningElapsed] = useState<number>(0);
  const [slideElapsed, setSlideElapsed] = useState<number>(0);

  // Guard against accidental double-click / rapid key bounce
  const lastNavTimeRef = useRef<number>(0);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const currentSlide = slides[currentIndex] || slides[0];

  // Persist edits locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
    } catch {
      // Ignore quota errors
    }
  }, [slides]);

  // Ambient music plays only on Opening (Slide 1) and Closing (Slide 17) when unmuted
  useEffect(() => {
    if (!isMuted && currentSlide.hasAmbientMusic) {
      ambientAudio.start();
    } else {
      ambientAudio.stop();
    }
  }, [isMuted, currentSlide.hasAmbientMusic]);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  // 20-second opening timer + slide elapsed timer
  useEffect(() => {
    if (!isPlaying || isEditing || activeVideo) return;

    const interval = window.setInterval(() => {
      if (currentIndex === 0) {
        setOpeningElapsed((prev) => {
          const next = prev + 0.1;
          if (next >= OPENING_DURATION_SEC) {
            setDirection(1);
            setCurrentIndex(1);
            setSlideElapsed(0);
            return OPENING_DURATION_SEC;
          }
          return next;
        });
      } else {
        setSlideElapsed((prev) => prev + 0.1);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [isPlaying, isEditing, activeVideo, currentIndex]);

  const canNavigateNow = () => {
    const now = Date.now();
    if (now - lastNavTimeRef.current < 240) return false;
    lastNavTimeRef.current = now;
    return true;
  };

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (!canNavigateNow()) return;
      const bounded = Math.max(0, Math.min(slides.length - 1, nextIdx));
      if (bounded === currentIndex) return;
      setDirection(bounded > currentIndex ? 1 : -1);
      setCurrentIndex(bounded);
      setSlideElapsed(0);
      if (bounded === 0) {
        setOpeningElapsed(0);
      }
    },
    [currentIndex, slides.length]
  );

  const goNext = useCallback(() => {
    if (!canNavigateNow()) return;
    if (currentIndex < slides.length - 1) {
      setDirection(1);
      setCurrentIndex((i) => i + 1);
      setSlideElapsed(0);
    }
  }, [currentIndex, slides.length]);

  const goPrev = useCallback(() => {
    if (!canNavigateNow()) return;
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((i) => i - 1);
      setSlideElapsed(0);
      if (currentIndex - 1 === 0) {
        setOpeningElapsed(0);
      }
    }
  }, [currentIndex]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const enteredNativeFullscreenRef = useRef<boolean>(false);

  const handleStartKeynote = async () => {
    setIsEditing(false);
    setIsPresenting(true);
    setCurrentIndex(0);
    setOpeningElapsed(0);
    setSlideElapsed(0);
    setIsPlaying(true);

    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        enteredNativeFullscreenRef.current = true;
      }
    } catch {
      enteredNativeFullscreenRef.current = false;
      // Fullscreen may be restricted inside preview iframe; theater mode still activates
    }
  };

  const handleExitPresent = async () => {
    enteredNativeFullscreenRef.current = false;
    setIsPresenting(false);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore exit fullscreen error
    }
  };

  const handleToggleFullscreen = async () => {
    if (isPresenting) {
      await handleExitPresent();
      return;
    }
    setIsEditing(false);
    setIsPresenting(true);
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        enteredNativeFullscreenRef.current = true;
      }
    } catch {
      enteredNativeFullscreenRef.current = false;
    }
  };

  // Sync native fullscreen exit (e.g. browser Esc) with presentation state
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && enteredNativeFullscreenRef.current) {
        enteredNativeFullscreenRef.current = false;
        setIsPresenting(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard shortcuts: Space (Play/Pause), Right/Left Arrows, Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (activeVideo) {
          setActiveVideo(null);
        } else if (isPresenting) {
          void handleExitPresent();
        }
        return;
      }

      if (isInputFocused || activeVideo) return;

      if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (isPresenting) {
          void handleExitPresent();
        } else {
          void handleStartKeynote();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVideo, goNext, goPrev, handleTogglePlay, isPresenting]);

  const handleUpdateSlide = (updated: Partial<SlideData>) => {
    setSlides((prev) =>
      prev.map((s, idx) => (idx === currentIndex ? { ...s, ...updated } : s))
    );
  };

  const handleResetEdits = () => {
    setSlides(INITIAL_SLIDES);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <>
      <div
        ref={stageRef}
        className="no-print min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 pb-12"
      >
        {/* Main Workspace / Fullscreen Smartboard Stage */}
        <main
          className={`flex-1 flex min-h-0 ${
            isPresenting ? 'bg-white fixed inset-0 z-40 flex-col justify-center p-2 pb-10' : ''
          }`}
        >
          <div className="flex-1 flex min-h-0 items-stretch">
            {/* 16:9 Stage (Expanded full-width stage) */}
            <div
              className={`flex-1 flex flex-col items-center justify-center min-w-0 ${
                isPresenting ? 'h-full' : 'p-3 lg:p-5'
              }`}
            >
              {isEditing && !isPresenting && (
                <div className="w-full max-w-[1440px] mb-3 px-4 py-2 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-between text-xs text-sky-900">
                  <span>Edit Mode active — click any headline or subtitle to edit.</span>
                  <button
                    type="button"
                    onClick={handleResetEdits}
                    className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-950 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Slides</span>
                  </button>
                </div>
              )}

              <div
                className={`w-full aspect-video bg-white overflow-hidden relative ${
                  isPresenting
                    ? 'max-w-[min(1760px,calc((100vh-52px)*16/9))]'
                    : 'max-w-[min(1440px,calc((100vh-84px)*16/9))] rounded-2xl border border-slate-200/90 shadow-[0_14px_44px_-16px_rgba(15,23,42,0.12)]'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, x: direction * 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -28 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <SlideRenderer
                      slide={currentSlide}
                      totalSlides={slides.length}
                      isEditing={isEditing && !isPresenting}
                      isMuted={isMuted}
                      openingElapsed={openingElapsed}
                      onSkipOpening={goNext}
                      onOpenVideoModal={(video) => setActiveVideo(video)}
                      onUpdateSlide={handleUpdateSlide}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>

        {/* Persistent Floating Bottom-Center Smartboard Control Panel */}
        <ControlBar
          currentIndex={currentIndex}
          totalSlides={slides.length}
          isPlaying={isPlaying}
          isFullscreen={isPresenting}
          onPrev={goPrev}
          onNext={goNext}
          onTogglePlay={handleTogglePlay}
          onToggleFullscreen={() => void handleToggleFullscreen()}
        />

        {/* Video Modal */}
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      </div>

      {/* Print-only 16:9 Full 17-Slide PDF View */}
      <div className="hidden print-deck">
        {slides.map((s) => (
          <div key={`print-${s.id}`} className="print-slide-page">
            <SlideRenderer
              slide={s}
              totalSlides={slides.length}
              isEditing={false}
              isMuted={true}
              openingElapsed={20}
              onSkipOpening={() => {}}
              onOpenVideoModal={() => {}}
              onUpdateSlide={() => {}}
            />
          </div>
        ))}
      </div>
    </>
  );
}
