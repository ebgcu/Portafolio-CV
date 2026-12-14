export type ThemeMode = 'light' | 'dark';

export interface ProjectHighlight {
  readonly title: string;
  readonly description: string;
}

export interface ProjectGalleryItem {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly frame: 'desktop' | 'mobile' | 'admin';
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly shortDescription: string;
  readonly coverImage: string;
  readonly detailHeroImage?: string;
  readonly detailHeroAlt?: string;
  readonly imageAlt: string;
  readonly previewScreens?: {
    readonly desktop: string;
    readonly mobile: string;
    readonly admin: string;
  };
  readonly role: string;
  readonly timeline: string;
  readonly tools: readonly string[];
  readonly liveUrl?: string;
  readonly featured?: boolean;
  readonly challenge: string;
  readonly solution: string;
  readonly highlights?: readonly ProjectHighlight[];
  readonly targetAudience?: readonly string[];
  readonly results: readonly string[];
  readonly gallery?: readonly ProjectGalleryItem[];
  readonly processImages: readonly string[];
  readonly isUpcoming?: boolean;
}

export interface ExperienceItem {
  readonly period: string;
  readonly role: string;
  readonly organization: string;
  readonly highlights: readonly string[];
  readonly stack?: readonly string[];
  readonly current?: boolean;
}

export interface PersonalProjectItem {
  readonly title: string;
  readonly description: string;
  readonly stack?: string;
  readonly url?: string;
}

export interface SkillGroup {
  readonly category: string;
  readonly level: string;
  readonly items: readonly string[];
}

export interface SocialLinkItem {
  readonly platform?: 'telegram' | 'gmail';
  readonly label: string;
  readonly ariaLabel?: string;
  readonly href: string;
}

export interface QuoteItem {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
  website: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormState, string>>;
}
