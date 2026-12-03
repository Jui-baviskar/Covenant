'use client';

import { useEffect, useRef, useState } from 'react';

const OBSERVER_ROOT_MARGIN = '-40% 0px -55% 0px';
const OBSERVER_THRESHOLDS = [0, 0.25, 0.5, 0.75, 1];
const BOUNDARY_THRESHOLD_PX = 24;

function getExistingSections(sectionIds: string[]): Array<{ id: string; element: HTMLElement }> {
  const result: Array<{ id: string; element: HTMLElement }> = [];
  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (element) {
      result.push({ id, element });
    }
  }
  return result;
}

function pickClosestToReferenceLine(
  sectionIds: string[],
  entriesMap: Map<string, IntersectionObserverEntry>
): string | null {
  const viewportHeight = window.innerHeight;
  const bandTop = viewportHeight * 0.4;
  const bandBottom = viewportHeight * 0.45;
  const referenceY = viewportHeight * 0.425;

  let bestId: string | null = null;
  let bestOverlap = -1;
  let bestDistance = Number.POSITIVE_INFINITY;

  for (const id of sectionIds) {
    const entry = entriesMap.get(id);
    if (!entry || !entry.isIntersecting) continue;

    const rect = entry.boundingClientRect;
    const overlap = Math.max(0, Math.min(rect.bottom, bandBottom) - Math.max(rect.top, bandTop));
    const center = rect.top + rect.height / 2;
    const distance = Math.abs(center - referenceY);

    if (overlap > bestOverlap || (overlap === bestOverlap && distance < bestDistance)) {
      bestOverlap = overlap;
      bestDistance = distance;
      bestId = id;
    }
  }

  return bestId;
}

export function useActiveSection(sectionIds: string[]): string {
  const fallbackId = sectionIds[0] ?? 'home';
  const [activeId, setActiveId] = useState<string>(fallbackId);
  const entriesRef = useRef<Map<string, IntersectionObserverEntry>>(new Map());
  const sectionIdsKey = sectionIds.join('|');

  useEffect(() => {
    const ids = sectionIdsKey ? sectionIdsKey.split('|') : [];
    if (ids.length === 0) return;

    let observer: IntersectionObserver | null = null;
    let existingSections = getExistingSections(ids);
    let observedSignature = existingSections.map((item) => item.id).join('|');
    const entriesMap = entriesRef.current;

    const resolveActive = (): void => {
      if (existingSections.length === 0) return;

      const firstId = existingSections[0]?.id ?? fallbackId;
      const lastId = existingSections[existingSections.length - 1]?.id ?? firstId;

      if (window.scrollY <= BOUNDARY_THRESHOLD_PX) {
        setActiveId((prev) => (prev === firstId ? prev : firstId));
        return;
      }

      const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScrollY > 0 && window.scrollY >= maxScrollY - BOUNDARY_THRESHOLD_PX) {
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const intersectedId = pickClosestToReferenceLine(ids, entriesMap);
      if (intersectedId) {
        setActiveId((prev) => (prev === intersectedId ? prev : intersectedId));
      }
    };

    const connectObserver = (): void => {
      observer?.disconnect();
      entriesMap.clear();
      existingSections = getExistingSections(ids);
      observedSignature = existingSections.map((item) => item.id).join('|');

      if (existingSections.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const targetId = entry.target.id;
            if (targetId) {
              entriesMap.set(targetId, entry);
            }
          }
          resolveActive();
        },
        {
          rootMargin: OBSERVER_ROOT_MARGIN,
          threshold: OBSERVER_THRESHOLDS,
        }
      );

      for (const { element } of existingSections) {
        observer.observe(element);
      }

      resolveActive();
    };

    connectObserver();

    // Boundary check only triggers state changes when entering or leaving top/bottom edges
    let wasAtBoundary = false;
    const handleBoundaryEdge = (): void => {
      const atTop = window.scrollY <= BOUNDARY_THRESHOLD_PX;
      const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = maxScrollY > 0 && window.scrollY >= maxScrollY - BOUNDARY_THRESHOLD_PX;
      const isAtBoundary = atTop || atBottom;

      if (isAtBoundary || wasAtBoundary) {
        wasAtBoundary = isAtBoundary;
        resolveActive();
      }
    };

    window.addEventListener('scroll', handleBoundaryEdge, { passive: true });
    window.addEventListener('resize', resolveActive, { passive: true });

    const mutationObserver = new MutationObserver(() => {
      const nextSignature = getExistingSections(ids)
        .map((item) => item.id)
        .join('|');
      if (nextSignature !== observedSignature) {
        connectObserver();
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', handleBoundaryEdge);
      window.removeEventListener('resize', resolveActive);
      entriesMap.clear();
    };
  }, [fallbackId, sectionIdsKey]);

  return activeId;
}
