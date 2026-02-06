"use client";

import { useEffect, useRef, useCallback } from "react";

export function useInfiniteScroll(
  callback: () => void,
  options?: {
    threshold?: number;
    enabled?: boolean;
  }
) {
  const { threshold = 0.1, enabled = true } = options ?? {};
  const observerRef = useRef<IntersectionObserver | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);

  const setTarget = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (!enabled || !node) {
        targetRef.current = null;
        return;
      }

      targetRef.current = node;

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            callback();
          }
        },
        { threshold }
      );

      observerRef.current.observe(node);
    },
    [callback, threshold, enabled]
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return { ref: setTarget };
}
