export interface ProductDetails {
  flavour: string;
  origin: string;
  packaging: string;
}

export type DetailImagePosition = 'center' | 'center left' | 'center right' | 'top' | 'bottom';

export interface Product {
  id: string;
  name: string;
  shortName?: string;
  tagline: string;
  detailTagline?: string;
  description: string;
  detailNote?: string;
  image: string;
  imageAlt: string;
  details: ProductDetails;
  featuredImage?: string;
  detailImage?: string;
  detailImageAlt?: string;
  detailImagePosition?: DetailImagePosition;
}

export interface CollectionContent {
  label: string;
  heading: string;
  gridAriaLabel: string;
  featuredPlaceholderLabel: string;
  moreDetailsLabel: string;
  fewerDetailsLabel: string;
  viewDetailsLabel: string;
  footerStrip: {
    label: string;
    headingLines: [string, string];
    helperText: string;
    leadParagraph: string;
    highlightLine: string;
    supportingLine: string;
    readMoreLabel: string;
    readLessLabel: string;
  };
}
