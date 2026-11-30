export interface SpeakerNote {
  explanation: string;
  script: string;
  example: string;
  question: string;
  transition: string;
  sources?: { label: string; url: string }[];
}

export interface VideoClip {
  id: string;
  title: string;
  sourceName: string;
  durationCue: string;
  caption: string;
  embedUrl?: string;
  backupUrl: string;
}

export interface FlashcardItem {
  id: string;
  term: string;
  answer: string;
  hint: string;
  image?: string;
}

export interface CountryCaseStudy {
  id: string;
  country: string;
  regionLabel: string;
  focus: string;
  practice: string;
  lesson: string;
  schoolApplication: string;
  flagshipCompanies: string;
  whatTheyMake: string;
  scaleHighlight: string;
  scaleMetric: string;
  coordinates: { x: number; y: number };
  image: string;
  secondaryImage?: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface SlideData {
  id: number;
  kicker: string;
  headline: string;
  subheadline?: string;
  closingPrompt?: string;
  layout:
    | 'opening-animated'
    | 'welcome-simple'
    | 'perspective-contrast'
    | 'ecosystem-backbone'
    | 'entrepreneurship-pipeline'
    | 'startups-impact'
    | 'world-map'
    | 'critical-thinking'
    | 'ikigai-diagram'
    | 'real-world-exposure'
    | 'startup-timeline-6'
    | 'ai-multimodal'
    | 'digital-trust'
    | 'nepal-opportunities'
    | 'team-leadership'
    | 'community-activity'
    | 'flashcard-challenge'
    | 'captains-four-week'
    | 'closing-finale';
  points?: string[];
  secondaryPoints?: string[];
  image?: string;
  imageAlt?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  galleryImages?: { src: string; label: string }[];
  video?: VideoClip;
  hasAmbientMusic?: boolean;
  speakerNote: SpeakerNote;
}
