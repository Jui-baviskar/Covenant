export interface ApiValidationError {
  field: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ApiValidationError[];
}

export interface HealthStatus {
  status: string;
  timestamp: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface NumberedItem {
  number: string;
  title: string;
  description: string;
}

export interface MarketPillar {
  number: string;
  label: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  meta: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FooterLinkItem {
  id: string;
  label: string;
  shortLabel?: string;
  sectionId?: string;
  href: string;
  focusTargetId?: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
  };
  navigation: {
    links: NavLinkItem[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    label: string;
    headlineLines: [string, string, string];
    subtext: string;
    shortText?: string;
    ctaLabel: string;
    ctaHref: string;
    imageSrc: string;
    imageAlt: string;
  };
  about: {
    label: string;
    headlineLines: [string, string];
    description: string;
    shortText?: string;
    imageSrc: string;
    imageAlt: string;
    pillars: NumberedItem[];
  };
  collectionDetail: {
    eyebrow: string;
    defaultDetailNote: string;
    backButtonLabel: string;
  };
  markets: {
    label: string;
    headlineLines: [string, string];
    description: string;
    shortText?: string;
    items: MarketPillar[];
    imageSrc: string;
    imageAlt: string;
    bgSrc: string;
  };
  quality: {
    label: string;
    headlineLines: [string, string];
    description: string;
    shortText?: string;
    pillars: NumberedItem[];
    imageSrc: string;
    imageAlt: string;
    bgSrc: string;
    evidenceCard: {
      title: string;
      description: string;
    };
  };
  resources: {
    label: string;
    headlineLines: [string, string];
    description: string;
    shortText?: string;
    items: ResourceItem[];
    faqs: FaqItem[];
  };
  contact: {
    label: string;
    headlineLines: [string, string];
    description: string;
    shortText?: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    locationLabel: string;
    locationLines: [string, string];
    bgSrc: string;
    form: {
      heading: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      privacyPrefix: string;
      privacyLinkLabel: string;
      privacyHref: string;
      privacySuffix: string;
      submitLabel: string;
      submittingLabel: string;
      errorBanner: string;
      rateLimitError: string;
      successHeading: string;
      successBody: string;
      resetLabel: string;
    };
  };
  footer: {
    brandWordmark: string;
    statementLines: [string, string];
    shortStatement?: string;
    mobilePrimaryIds: string[];
    moreLabel: string;
    lessLabel: string;
    companyNavLabel: string;
    companyLinks: FooterLinkItem[];
    resourcesNavLabel: string;
    resourcesLinks: FooterLinkItem[];
    copyrightTemplate: string;
    legalNavLabel: string;
    legalLinks: FooterLinkItem[];
    backToTopLabel: string;
    backToTopAriaLabel: string;
  };
  mobileEnquiry: {
    regionAriaLabel: string;
    defaultLabel: string;
    productPrefix: string;
    messageTemplate: string;
    topBarCtaLabel: string;
  };
}
