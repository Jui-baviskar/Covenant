'use client';

import { useEffect, useState } from 'react';

export function useIsMobile(breakpointPx = 767): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${String(breakpointPx)}px)`);
    const update = (): void => {
      setIsMobile(query.matches);
    };

    update();
    query.addEventListener('change', update);
    return () => {
      query.removeEventListener('change', update);
    };
  }, [breakpointPx]);

  return isMobile;
}
