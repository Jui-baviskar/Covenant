import type { CollectionContent, Product } from '@/types/product';

export const collectionContent: CollectionContent = {
  label: 'THE COLLECTION',
  heading: 'Our collection',
  gridAriaLabel: 'COVENANT export product collection',
  featuredPlaceholderLabel: 'Featured image',
  moreDetailsLabel: 'More details',
  fewerDetailsLabel: 'Fewer details',
  viewDetailsLabel: 'View details',
  footerStrip: {
    label: 'SOURCED TO YOUR BRIEF',
    headingLines: ['Distinctive origins.', 'Dependable partnerships.'],
    helperText: 'Select a product to explore its details and photograph above.',
    leadParagraph:
      'Premium Indian spices, tea & coffee. Selected for their character. Prepared for the world.',
    highlightLine: 'Quality-tested at NABL-accredited laboratories · Traceable · Export-ready.',
    supportingLine:
      'Origin, grade, processing and export packaging — aligned with your requirements.',
    readMoreLabel: 'Read more',
    readLessLabel: 'Read less',
  },
};

// Note: To swap in a separate high-resolution photo for the FeaturedImage panel later,
// update only that product's `featuredImage` path below.
export const products: Product[] = [
  {
    id: 'turmeric',
    name: 'Turmeric',
    shortName: 'Turmeric',
    tagline: 'Golden colour. Exceptional character.',
    description:
      'Earthy and gently bitter, turmeric brings a golden colour to curries, rice and spice blends. Use dried turmeric fingers or ground powder.',
    image: '/images/collection/turmeric.webp',
    featuredImage: '/images/collection/turmeric.webp',
    imageAlt: 'Dried turmeric fingers and turmeric powder in a ceramic bowl',
    details: {
      flavour: 'Earthy flavour; dried fingers or ground powder.',
      origin: 'Salem, Erode, Nizamabad & Lakadong.',
      packaging: '25 / 50 kg bags.',
    },
  },
  {
    id: 'red-chillies',
    name: 'Red Chillies & Chilli Powder',
    shortName: 'Red Chillies',
    tagline: 'A bold spark of flavour.',
    description:
      'Red chillies bring heat and colour to sauces, curries and seasoning blends. Use whole dried chillies or ground powder to suit your recipe.',
    image: '/images/collection/red-chillies.webp',
    featuredImage: '/images/collection/red-chillies.webp',
    detailImage: '/images/collection/red-chillies-detail.webp',
    detailImageAlt:
      'Whole dried red chillies on a stone slab beside a bowl of ground chilli powder',
    detailImagePosition: 'center left',
    imageAlt: 'Whole sun-dried Indian red chillies beside a ceramic bowl of chilli powder',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Pungent heat profile; whole stemless or fine ground powder (placeholder).',
      origin: 'Guntur, Byadgi & Teja growing regions (to be confirmed).',
      packaging: '25 kg PP / kraft multi-wall bags (to be confirmed).',
    },
  },
  {
    id: 'black-pepper',
    name: 'Black Pepper',
    shortName: 'Black Pepper',
    tagline: 'A timeless classic with a fiery kick.',
    description:
      'Bold, woody and pungent, black pepper adds depth to savoury dishes. Use whole peppercorns for freshly cracked flavour or grind for seasoning.',
    image: '/images/collection/black-pepper.webp',
    featuredImage: '/images/collection/black-pepper.webp',
    detailImage: '/images/collection/black-pepper-detail.webp',
    detailImageAlt:
      'Black peppercorns in a hammered brass bowl, with more scattered on a stone surface',
    detailImagePosition: 'center',
    imageAlt: 'Whole sun-dried black peppercorns in a speckled stoneware bowl',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Sharp piperine bite; whole bold grades or cracked mesh (placeholder).',
      origin: 'Malabar Coast, Kerala & Karnataka estates (to be confirmed).',
      packaging: '25 / 50 kg jute or laminated PP bags (to be confirmed).',
    },
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon Sticks',
    shortName: 'Cinnamon',
    tagline: 'Warmth in every stick.',
    description:
      'Sweet, woody and warming, cinnamon sticks are ideal for infusing tea, rice dishes, desserts and slow-cooked recipes.',
    image: '/images/collection/cinnamon.webp',
    featuredImage: '/images/collection/cinnamon.webp',
    detailImage: '/images/collection/cinnamon-detail.webp',
    detailImageAlt: 'A twine-tied bundle of cinnamon sticks on a stone slab with linen cloth',
    detailImagePosition: 'center',
    imageAlt: 'Twine-tied bundle of rolled cinnamon sticks beside ground cinnamon',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Sweet aromatic warmth; rolled quills or ground bark (placeholder).',
      origin: 'Selected spice-growing estates (to be confirmed).',
      packaging: '10 / 25 kg export cartons (to be confirmed).',
    },
  },
  {
    id: 'tea-coffee',
    name: 'Tea & Coffee',
    shortName: 'Tea & Coffee',
    tagline: 'From leaf to blend, distinctly Indian.',
    // TODO: client to confirm final tagline
    detailTagline: 'From leaf to bean, distinctly Indian.',
    description:
      'Discover Indian tea and coffee for everyday brewing and blends. Explore leaf and bean options, with processing and packaging aligned to your brief.',
    image: '/images/collection/tea-coffee.webp',
    featuredImage: '/images/collection/tea-coffee.webp',
    detailImage: '/images/collection/tea-coffee-detail.webp',
    detailImageAlt:
      'Three stoneware bowls holding loose tea leaves, tea powder and green coffee beans on a stone slab',
    detailImagePosition: 'center',
    imageAlt: 'Three stoneware bowls of loose black tea leaves, roasted coffee beans, and cardamom',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Brisk orthodox & CTC teas; single-origin Arabica & Robusta (placeholder).',
      origin: 'Assam, Darjeeling, Nilgiris & Chikmagalur (to be confirmed).',
      packaging: 'Paper sacks & vacuum-sealed export lots (to be confirmed).',
    },
  },
  {
    id: 'kesar',
    name: 'Kesar (Saffron)',
    shortName: 'Kesar',
    tagline: 'The jewel of Indian spices.',
    description:
      'Delicate saffron threads lend floral aroma and a golden hue to rice, sweets and drinks. Steep in a little warm liquid before adding to your recipe.',
    image: '/images/collection/kesar.webp',
    featuredImage: '/images/collection/kesar.webp',
    detailImage: '/images/collection/kesar-detail.webp',
    detailImageAlt:
      'Red saffron threads in a hammered brass bowl beside a purple saffron crocus flower on a stone slab',
    detailImagePosition: 'center',
    imageAlt: 'Deep crimson saffron threads in a ceramic bowl beside a purple crocus blossom',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Floral honeyed aroma; Grade A1 crimson stigmas (placeholder).',
      origin: 'Pampore valley, Kashmir (to be confirmed).',
      packaging: 'Airtight food-grade export tins & jars (to be confirmed).',
    },
  },
  {
    id: 'green-chillies',
    name: 'Green Chillies',
    shortName: 'Green Chillies',
    tagline: 'Freshly harvested, vividly green.',
    description:
      'Fresh green chillies add bright heat to curries, chutneys and stir-fries. Use sliced, chopped or whole to suit the flavour of your dish.',
    image: '/images/collection/green-chillies.webp',
    featuredImage: '/images/collection/green-chillies.webp',
    detailImage: '/images/collection/green-chillies-detail.webp',
    detailImageAlt:
      'Fresh green chillies scattered on a stone slab with a mortar and pestle in the background',
    detailImagePosition: 'center',
    imageAlt: 'Fresh bright green chillies and sliced rings arranged on a stone surface',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Crisp, bright heat; graded by length and pungency (placeholder).',
      origin: 'Selected Indian horticultural belts (to be confirmed).',
      packaging: 'Ventilated 5 / 10 kg export corrugated cartons (to be confirmed).',
    },
  },
  {
    id: 'cardamom',
    name: 'Cardamom',
    shortName: 'Cardamom',
    tagline: 'An intensely aromatic Indian classic.',
    description:
      'Intensely aromatic green pods with sweet, citrusy notes. Use whole to infuse chai and rice, or grind the seeds for desserts and spice blends.',
    image: '/images/collection/cardamom.webp',
    featuredImage: '/images/collection/cardamom.webp',
    detailImage: '/images/collection/cardamom-detail.webp',
    detailImageAlt: 'Green cardamom pods and split pods showing black seeds on a pale stone slab',
    detailImagePosition: 'center',
    imageAlt: 'Whole green cardamom pods in a speckled ceramic bowl with open seeds beside it',
    // TODO: client to confirm final flavour, origin, and packaging specs
    details: {
      flavour: 'Sweet eucalyptus-citrus spice; bold green pods (placeholder).',
      origin: 'Idukki Cardamom Hills, Kerala (to be confirmed).',
      packaging: '5 / 10 / 25 kg moisture-barrier cartons (to be confirmed).',
    },
  },
];
