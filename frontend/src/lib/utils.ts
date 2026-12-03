import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display-hero',
            'display-section',
            'display-collection',
            'display-product',
            'display-strip',
            'display-detail',
            'detail-tagline',
            'display-markets',
            'display-quality',
            'display-resources',
            'body-fluid',
            'label-xs',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs));
}
