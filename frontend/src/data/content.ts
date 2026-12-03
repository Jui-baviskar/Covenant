import type { SiteContent } from '@/types';
import { navigationItems } from '@/data/navigation';

const navHrefById = (sectionId: string): `#${string}` =>
  navigationItems.find((item) => item.sectionId === sectionId)?.href ?? `#${sectionId}`;

export const siteContent: SiteContent = {
  brand: {
    name: 'COVENANT',
    tagline: 'TRADE BEYOND BORDERS',
  },
  navigation: {
    links: [
      { label: 'Home', href: '#home', isActive: true },
      { label: 'About Us', href: '#about' },
      { label: 'Products', href: '#products' },
      { label: 'Markets', href: '#markets' },
      { label: 'Quality', href: '#quality' },
      { label: 'Resources', href: '#resources' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'INQUIRE',
    ctaHref: '#contact',
  },
  hero: {
    label: 'GLOBAL TRADING',
    headlineLines: ['A world of trade.', 'A covenant', 'of trust.'],
    subtext: 'Connecting markets, delivering quality, and building lasting global partnerships.',
    shortText: 'Indian spices and commodities, sourced with care for global buyers.',
    ctaLabel: 'Explore Products',
    ctaHref: '#products',
    imageSrc: '/images/hero-ship.webp',
    imageAlt: 'Aerial view of an ocean cargo container ship sailing across deep dark blue waters',
  },
  about: {
    label: 'ABOUT COVENANT',
    headlineLines: ['Built on clarity.', 'Made for the long term.'],
    description:
      'International trade is more than moving goods. It is understanding what matters to your business, asking the right questions and bringing care to every stage of sourcing and export.',
    shortText: 'Clear specifications, careful sourcing and dependable export from India.',
    imageSrc: '/images/about-warehouse.webp',
    imageAlt:
      'COVENANT logistics specialist inspecting neatly stacked export pallets inside a sunlit warehouse',
    pillars: [
      {
        number: '01',
        title: 'Clarity from the outset',
        description:
          'Specifications, packaging and commercial terms aligned before an order moves forward.',
      },
      {
        number: '02',
        title: 'A considered supply process',
        description: 'Supplier information and product documentation reviewed against your brief.',
      },
      {
        number: '03',
        title: 'Proper documentation',
        description:
          'Certification status and supporting records confirmed for each product and destination.',
      },
    ],
  },
  collectionDetail: {
    eyebrow: 'OUR COLLECTION / PRODUCT DETAILS',
    defaultDetailNote:
      'Origin, grade, processing and export packaging — aligned with your requirements.',
    backButtonLabel: 'Back to collection',
  },
  markets: {
    label: 'GLOBAL MARKETS',
    headlineLines: ['Rooted in India.', 'Open to the world.'],
    description:
      'Every market has its own expectations. Tell us where your goods need to go, and we can shape a sourcing and export enquiry around the requirements of your destination.',
    shortText: 'Tell us your destination and we tailor sourcing and export to your market.',
    items: [
      { number: '01', label: 'Global reach' },
      { number: '02', label: 'Quality-first sourcing' },
      { number: '03', label: 'Fast, efficient coordination' },
    ],
    imageSrc: '/images/markets/markets-ship.webp',
    imageAlt:
      'Large container ship sailing on the open sea off a tropical coast with palm trees in the foreground',
    bgSrc: '/images/markets/markets-bg.webp',
  },
  quality: {
    label: 'QUALITY & COMPLIANCE',
    headlineLines: ['Confidence is', 'in the detail.'],
    description:
      'A practical, product-specific approach to quality. The right questions and the right records, before a commitment is made.',
    shortText: 'Practical, product-specific quality checks and records before commitment.',
    pillars: [
      {
        number: '01',
        title: 'Define the specification',
        description: 'Align on grade, composition, tolerances and packaging before sourcing.',
      },
      {
        number: '02',
        title: 'Review the evidence',
        description:
          'Request relevant supplier declarations, test reports and product records, where available.',
      },
      {
        number: '03',
        title: 'Prepare for the destination',
        description:
          'Confirm required export documents and buyer responsibilities for the receiving market.',
      },
    ],
    imageSrc: '/images/quality/quality-inspection.webp',
    imageAlt:
      'Technician in work gloves measuring a metal component with a calliper on a workshop bench',
    bgSrc: '/images/quality/quality-bg.webp',
    evidenceCard: {
      title: 'Evidence, on request',
      description:
        'Ask for the documents relevant to your product. Availability and certification status are confirmed case by case.',
    },
  },
  resources: {
    label: 'FAQ & RESOURCES',
    headlineLines: ['A clearer way', 'to get started.'],
    description:
      'A few useful answers before we talk. For product-specific guidance, share your requirements with our team.',
    shortText: 'Useful answers and checklists before sharing your brief.',
    items: [
      {
        id: 'sourcing-brief',
        title: 'Preparing your sourcing brief',
        // TODO: client to confirm read time
        meta: 'ENQUIRY CHECKLIST · 6 MIN READ',
        // TODO: client to provide guide or PDF
        href: '#',
      },
      {
        id: 'trade-terms',
        title: 'Understanding trade terms',
        // TODO: client to confirm read time
        meta: 'BUYER GUIDE · 6 MIN READ',
        // TODO: client to provide guide or PDF
        href: '#',
      },
    ],
    faqs: [
      {
        id: 'first-enquiry',
        question: 'What should I include in my first enquiry?',
        answer:
          'Start with the product, specification, quantity and destination. Packaging preferences, delivery timing and any import documentation requirements help us understand your brief.',
      },
      {
        id: 'moq',
        question: 'Are minimum order quantities fixed?',
        // TODO: client to confirm answer
        answer:
          'Quantities depend on the product, processing format and destination. Share your requirements and we will confirm what works best for your enquiry.',
      },
      {
        id: 'samples',
        question: 'Can I request a sample before ordering?',
        // TODO: client to confirm answer
        answer:
          'Sample availability depends on the product and destination requirements. Mention your evaluation needs in your enquiry and our team will advise on next steps.',
      },
      {
        id: 'compliance-docs',
        question: 'Which compliance documents are available?',
        // TODO: client to confirm answer
        answer:
          'Supporting product and export records depend on the item and receiving market. Share your destination requirements and we will confirm what documentation is available.',
      },
      {
        id: 'freight-payment',
        question: 'How are freight and payment terms agreed?',
        // TODO: client to confirm answer
        answer:
          'Shipping and commercial terms are aligned with your order brief and destination logistics. Our team confirms the proposed structure before an order moves forward.',
      },
    ],
  },
  contact: {
    label: 'CONTACT US',
    headlineLines: ['Good partnerships', 'begin here.'],
    description:
      'Have a question before sending a brief? Talk to us about products, sourcing or the practicalities of your next shipment.',
    shortText: 'Talk to us about products, sourcing or your next shipment.',
    whatsappLabel: 'WHATSAPP',
    // TODO: client to provide number
    whatsappPlaceholder: '+91 XXXXX XXXXX',
    locationLabel: 'BASED IN INDIA',
    locationLines: ['International enquiries welcome.', 'Meetings by prior arrangement.'],
    bgSrc: '/images/contact/contact-bg.jpg',
    form: {
      heading: 'Send a message',
      nameLabel: 'Your name *',
      namePlaceholder: 'Full name',
      emailLabel: 'Email address *',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'How can we help? *',
      messagePlaceholder: 'Tell us a little about your enquiry...',
      privacyPrefix:
        'By sending this form, you agree that we may use your details to reply. Read our ',
      privacyLinkLabel: 'Privacy Policy',
      // TODO: client to provide privacy policy
      privacyHref: '/privacy',
      privacySuffix: ' for more information.',
      submitLabel: 'Send message',
      submittingLabel: 'Sending...',
      errorBanner: 'Something went wrong. Please try again or contact us on WhatsApp.',
      rateLimitError: 'Too many attempts. Please wait a moment and try again.',
      successHeading: 'Thank you.',
      successBody: 'Your message has been received. We will reply by email soon.',
      resetLabel: 'Send another message',
    },
  },
  footer: {
    brandWordmark: 'Covenant',
    statementLines: [
      'Considered sourcing. Clear communication.',
      'A shared commitment to better trade.',
    ],
    shortStatement: 'Considered sourcing. Better trade.',
    mobilePrimaryIds: ['products', 'markets', 'quality', 'contact'],
    moreLabel: 'More',
    lessLabel: 'Fewer links',
    companyNavLabel: 'Footer navigation, company',
    companyLinks: [
      { id: 'home', label: 'Home', sectionId: 'home', href: navHrefById('home') },
      { id: 'about', label: 'About us', sectionId: 'about', href: navHrefById('about') },
      { id: 'products', label: 'Products', sectionId: 'products', href: navHrefById('products') },
      {
        id: 'markets',
        label: 'Global markets',
        shortLabel: 'Markets',
        sectionId: 'markets',
        href: navHrefById('markets'),
      },
    ],
    resourcesNavLabel: 'Footer navigation, resources',
    resourcesLinks: [
      {
        id: 'quality',
        label: 'Quality & compliance',
        shortLabel: 'Quality',
        sectionId: 'quality',
        href: navHrefById('quality'),
      },
      {
        id: 'quote',
        label: 'Request a quote',
        sectionId: 'contact',
        href: navHrefById('contact'),
        focusTargetId: 'contact-name',
      },
      {
        id: 'contact',
        label: 'Contact us',
        shortLabel: 'Contact',
        sectionId: 'contact',
        href: navHrefById('contact'),
      },
      {
        id: 'resources',
        label: 'FAQ & resources',
        sectionId: 'resources',
        href: navHrefById('resources'),
      },
    ],
    copyrightTemplate: '© {year} Covenant. All rights reserved.',
    legalNavLabel: 'Legal',
    legalLinks: [
      { id: 'privacy', label: 'Privacy Policy', href: '/privacy' },
      { id: 'terms', label: 'Terms of Use', href: '/terms' },
    ],
    backToTopLabel: 'Back to top',
    backToTopAriaLabel: 'Back to top of page',
  },
  mobileEnquiry: {
    regionAriaLabel: 'Quick enquiry',
    defaultLabel: 'Send enquiry',
    productPrefix: 'Enquire about ',
    messageTemplate: 'Hello, I would like to enquire about {product}.',
    topBarCtaLabel: 'Inquire',
  },
};
