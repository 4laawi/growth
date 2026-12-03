"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';

export interface SnapScrollRailProps<T> {
  items: T[];
  children: (item: T, index: number) => React.ReactNode;
  /** Initial center index (default: middle item for odd, left-of-center for even) */
  initialCenterIndex?: number;
  /** Peek amount in px for next/prev cards (default: 16) */
  peekAmount?: number;
  /** Gap between cards (default: 12) */
  gap?: number;
  /** Side padding for first/last card (default: 16) */
  sidePadding?: number;
  /** Show progress dots indicator */
  showDots?: boolean;
  /** Custom className for rail container */
  className?: string;
  /** Custom className for inner scroll container */
  innerClassName?: string;
  /** Callback when center item changes (for analytics, etc.) */
  onCenterChange?: (index: number, item: T) => void;
  /** Item width - if number, fixed px; if 'auto', use item's natural width */
  itemWidth?: number | 'auto';
  /** Minimum rail height */
  minHeight?: string;
}

function getCenterIndex<T>(items: T[], initialCenterIndex?: number): number {
  if (initialCenterIndex !== undefined) return initialCenterIndex;
  return Math.floor((items.length - 1) / 2);
}

export function SnapScrollRail<T>({
  items,
  children,
  initialCenterIndex,
  peekAmount = 16,
  gap = 12,
  sidePadding = 16,
  showDots = true,
  className = '',
  innerClassName = '',
  onCenterChange,
  itemWidth = 'auto',
  minHeight = 'auto',
}: SnapScrollRailProps<T>) {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [centerIndex, setCenterIndex] = useState(() => getCenterIndex(items, initialCenterIndex));
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll to center a specific index
  const scrollToIndex = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    const itemEl = itemRefs.current[index];
    if (!container || !itemEl) return;

    const containerRect = container.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    const offsetLeft = itemRect.left - containerRect.left - (containerRect.width - itemRect.width) / 2;

    container.scrollTo({ left: container.scrollLeft + offsetLeft, behavior: 'smooth' });
  }, []);

  // Handle dot click
  const handleDotClick = (index: number) => {
    scrollToIndex(index);
  };

  // Detect center item on scroll
  const updateCenterIndex = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container || items.length === 0) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((_, i) => {
      const itemEl = itemRefs.current[i];
      if (!itemEl) return;
      const itemCenter = itemEl.offsetLeft + itemEl.offsetWidth / 2;
      const distance = Math.abs(itemCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });

    setCenterIndex((prev) => {
      if (prev !== closestIndex) {
        onCenterChange?.(closestIndex, items[closestIndex]);
        return closestIndex;
      }
      return prev;
    });
  }, [items, onCenterChange]);

  // Scroll handler with debounce
  const handleScroll = useCallback(() => {
    if (!isScrolling) setIsScrolling(true);
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);
    updateCenterIndex();
  }, [isScrolling, updateCenterIndex]);

  // Initialize scroll position to center item
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const initScroll = () => {
      const centerItem = itemRefs.current[centerIndex];
      if (!centerItem) return;
      const offsetLeft = centerItem.offsetLeft - (container.clientWidth - centerItem.offsetWidth) / 2;
      container.scrollLeft = Math.max(0, offsetLeft);
    };

    if (container.clientWidth > 0) {
      initScroll();
    } else {
      const ro = new ResizeObserver(() => {
        initScroll();
        ro.disconnect();
      });
      ro.observe(container);
    }
  }, [centerIndex]);

  // IntersectionObserver for center detection (more performant than scroll)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const target = entry.target as HTMLElement;
            const index = parseInt(target.dataset.railIndex || '0', 10);
            setCenterIndex((prev) => {
              if (prev !== index) {
                onCenterChange?.(index, items[index]);
                return index;
              }
              return prev;
            });
          }
        });
      },
      {
        root: container,
        threshold: [0.3, 0.5, 0.7],
        rootMargin: '0px',
      }
    );

    itemRefs.current.forEach((el, i) => {
      if (el) {
        (el as HTMLElement).dataset.railIndex = String(i);
        observerRef.current?.observe(el);
      }
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [items, onCenterChange]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!railRef.current?.contains(document.activeElement)) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToIndex(Math.max(0, centerIndex - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToIndex(Math.min(items.length - 1, centerIndex + 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToIndex(items.length - 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [centerIndex, items.length, scrollToIndex]);

  return (
    <div ref={railRef} className={`w-full ${className}`}>
      <div
        ref={scrollContainerRef}
        className={`
          flex gap-${gap === 12 ? '3' : gap === 16 ? '4' : '[${gap}px]'}
          overflow-x-auto
          snap-x snap-mandatory
          pb-3
          -mx-${sidePadding === 16 ? '4' : sidePadding === 20 ? '5' : '[${sidePadding}px]'}
          px-${sidePadding === 16 ? '4' : sidePadding === 20 ? '5' : '[${sidePadding}px]'}
          scroll-smooth
          touch-pan-x
          ${innerClassName}
        `}
        onScroll={handleScroll}
        role="region"
        aria-label="Horizontal scrollable content"
        style={{ minHeight }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            ref={(el) => { itemRefs.current[index] = el; }}
            className={`
              snap-center shrink-0
              ${itemWidth === 'auto' ? '' : `w-[${itemWidth}px]`}
              ${index === centerIndex ? 'relative z-10' : ''}
              ${index === items.length - 1 ? `mr-${peekAmount === 16 ? '4' : peekAmount === 20 ? '5' : '[${peekAmount}px]'}` : ''}
            `}
            data-rail-index={index}
          >
            {children(item, index)}
          </div>
        ))}
      </div>

      {showDots && items.length > 1 && (
        <div
          className="flex items-center justify-center gap-1.5 mt-3"
          role="tablist"
          aria-label="Scroll position indicators"
        >
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === centerIndex}
              aria-label={`Go to item ${index + 1}`}
              onClick={() => handleDotClick(index)}
              className={`
                w-1.5 h-1.5 rounded-full transition-all duration-300
                ${index === centerIndex
                  ? 'bg-[#0D5FF9] scale-125 shadow-[0_0_0_4px_rgba(13,95,249,0.2)]'
                  : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400 dark:hover:bg-neutral-500'
                }
              `}
            />
          ))}
        </div>
      )}
    </div>
  );
}