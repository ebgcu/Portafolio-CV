export type ThemeMode = 'light' | 'dark';
export type Language = 'es' | 'en';

export interface ProjectHighlight {
  readonly title: string;
  readonly description: string;
}

export interface ProjectMetric {
  readonly value: string;
  readonly label: string;
}

export interface DesignDecision {
  readonly discarded: string;
  readonly chosen: string;
  readonly rationale: string;
}

export interface UserFlowStep {
  readonly step: string;
  readonly detail: string;
}

export interface ProjectGalleryItem {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly frame: 'desktop' | 'mobile' | 'admin' | 'wide';
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly shortDescription: string;
  readonly coverImage?: string;
  readonly detailHeroImage?: string;
  readonly detailHeroAlt?: string;
  readonly imageAlt: string;
  readonly previewScreens?: {
    readonly desktop: string;
    readonly mobile: string;
    readonly admin: string;
  };
  readonly heroDesktopCaption?: string;
  readonly heroMobileCaption?: string;
  readonly designArtifactsKey?: 'encuentra' | 'nova';
  readonly visualCard?: {
    readonly badge: string;
    readonly headline: string;
    readonly items: readonly { readonly name: string; readonly scope: string }[];
  };
  readonly role: string;
  readonly timeline: string;
  readonly tools: readonly string[];
  readonly liveUrl?: string;
  readonly demoRoute?: string;
  readonly previewVariant?: 'saas' | 'analytics' | 'booking';
  readonly isConcept?: boolean;
  readonly featured?: boolean;
  readonly status?: 'live' | 'upcoming';
  readonly context?: string;
  readonly challenge: string;
  readonly objectives?: readonly string[];
  readonly contribution?: {
    readonly scopeLabel: string;
    readonly personal: readonly string[];
    readonly productScope: readonly string[];
  };
  readonly solution: string;
  readonly uxProcess?: readonly {
    readonly phase: string;
    readonly title: string;
    readonly detail: string;
  }[];
  readonly informationArchitecture?: readonly {
    readonly layer: string;
    readonly items: readonly string[];
  }[];
  readonly userFlow?: readonly UserFlowStep[];
  readonly designDecisions?: readonly DesignDecision[];
  readonly technicalImplementation?: readonly string[];
  readonly metrics?: readonly ProjectMetric[];
  readonly highlights?: readonly ProjectHighlight[];
  readonly targetAudience?: readonly string[];
  readonly results: readonly string[];
  readonly resultsNote?: string;
  readonly gallery?: readonly ProjectGalleryItem[];
  readonly processImages: readonly string[];
}

export interface ExperienceItem {
  readonly period: string;
  readonly role: string;
  readonly organization: string;
  readonly highlights: readonly string[];
  readonly stack?: readonly string[];
  readonly current?: boolean;
}

export interface PlatformExperienceItem {
  readonly id: 'ticket' | 'enzona';
  readonly name: string;
  readonly scopeLabel: string;
  readonly period: string;
  readonly organization: string;
  readonly coverImage?: string;
  readonly imageAlt?: string;
  readonly mobileImage?: string;
  readonly mobileImageAlt?: string;
  readonly mediaLayout?: 'web-mobile' | 'mobile-pair';
  readonly imageCaption?: string;
  readonly platformUrl?: string;
  readonly platformUrlLabel?: string;
  readonly context: string;
  readonly role: string;
  readonly responsibilities: readonly string[];
  readonly designAndFrontend: string;
  readonly decisions: readonly string[];
  readonly confirmedTech: readonly string[];
  readonly teamAndOwnership: string;
  readonly platformContextNote?: string;
  readonly screenshotNote: string;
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

export interface ServiceItem {
  readonly number: string;
  readonly title: string;
  readonly audience: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export interface LanguageProficiency {
  readonly name: string;
  readonly reading: string;
  readonly writing: string;
  readonly speaking: string;
}
