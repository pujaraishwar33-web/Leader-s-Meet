import React from 'react';
import { ExternalLink, PlayCircle, X } from 'lucide-react';
import { VideoClip } from '../types/presentation';

interface VideoModalProps {
  video: VideoClip | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span>{video.sourceName}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#4285F4] font-semibold">{video.durationCue}</span>
            </div>
            <h3 id="video-modal-title" className="text-lg font-bold text-slate-900 font-display mt-0.5">
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close video dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {video.embedUrl ? (
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
              <iframe
                src={`${video.embedUrl}&autoplay=1`}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="aspect-video w-full rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center p-8">
              <PlayCircle className="w-12 h-12 text-[#4285F4] mb-3" />
              <div className="text-base font-semibold text-slate-900">{video.title}</div>
              <p className="text-sm text-slate-600 max-w-md mt-1.5">{video.caption}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-600 leading-relaxed max-w-xl">{video.caption}</p>
            <a
              href={video.backupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4285F4] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open Video Directly</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
