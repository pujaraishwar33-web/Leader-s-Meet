import React from 'react';
import { BookOpen, ExternalLink, HelpCircle, MessageSquare, ArrowRightCircle, Lightbulb } from 'lucide-react';
import { SlideData } from '../types/presentation';

interface SpeakerNotesPanelProps {
  slide: SlideData;
  isEditing: boolean;
  onUpdateNote: (field: keyof SlideData['speakerNote'], value: string) => void;
}

export const SpeakerNotesPanel: React.FC<SpeakerNotesPanelProps> = ({
  slide,
  isEditing,
  onUpdateNote,
}) => {
  const { speakerNote } = slide;

  const renderField = (
    field: 'explanation' | 'script' | 'example' | 'question' | 'transition',
    label: string,
    icon: React.ReactNode,
    value: string,
    highlight = false
  ) => (
    <div
      className={`rounded-xl border p-3.5 space-y-1.5 ${
        highlight ? 'bg-sky-50/70 border-sky-200/80' : 'bg-white border-slate-200/90'
      }`}
    >
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
        {icon}
        <span>{label}</span>
      </div>
      {isEditing ? (
        <textarea
          value={value}
          onChange={(e) => onUpdateNote(field, e.target.value)}
          rows={3}
          className="w-full text-xs text-slate-800 bg-white border border-sky-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      ) : (
        <p className="text-xs lg:text-[13px] text-slate-700 leading-relaxed">{value}</p>
      )}
    </div>
  );

  return (
    <aside
      aria-label="Presenter Speaker Notes"
      className="h-full flex flex-col bg-slate-50/70 border-l border-slate-200 overflow-hidden"
    >
      <div className="px-4 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold text-slate-900 font-display">
            Presenter Guidance
          </div>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">
            Slide {String(slide.id).padStart(2, '0')} · {slide.kicker}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto clean-scroll p-4 space-y-3">
        {renderField(
          'explanation',
          'Slide Purpose',
          <BookOpen className="w-3.5 h-3.5 text-slate-500" />,
          speakerNote.explanation
        )}
        {renderField(
          'script',
          'What to Say',
          <MessageSquare className="w-3.5 h-3.5 text-sky-600" />,
          speakerNote.script,
          true
        )}
        {renderField(
          'example',
          'Practical Example',
          <Lightbulb className="w-3.5 h-3.5 text-amber-600" />,
          speakerNote.example
        )}
        {renderField(
          'question',
          'Ask the Captains',
          <HelpCircle className="w-3.5 h-3.5 text-violet-600" />,
          speakerNote.question
        )}
        {renderField(
          'transition',
          'Smooth Transition',
          <ArrowRightCircle className="w-3.5 h-3.5 text-slate-600" />,
          speakerNote.transition
        )}

        {speakerNote.sources && speakerNote.sources.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">Verified Sources</div>
            <ul className="space-y-1.5">
              {speakerNote.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-sky-700 hover:text-sky-900 hover:underline"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    <span>{src.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
};
