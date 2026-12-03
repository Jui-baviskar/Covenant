export interface NavItem {
  label: string;
  href: `#${string}`;
  sectionId: string;
}

export const NAVBAR_HEIGHT = 80;

export const navigationItems: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About Us', href: '#about', sectionId: 'about' },
  { label: 'Products', href: '#products', sectionId: 'products' },
  { label: 'Markets', href: '#markets', sectionId: 'markets' },
  { label: 'Quality', href: '#quality', sectionId: 'quality' },
  { label: 'Resources', href: '#resources', sectionId: 'resources' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const NAV_SECTION_IDS: string[] = navigationItems.map((item) => item.sectionId);
