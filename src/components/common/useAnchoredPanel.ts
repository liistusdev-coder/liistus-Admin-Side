import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const PANEL_GAP = 6;
const VIEWPORT_MARGIN = 8;
const MOBILE_BREAKPOINT = 640;

export interface AnchoredPosition {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  maxHeight: number;
}

interface AnchoredPanelOptions {
  open: boolean;
  onDismiss: () => void;
  desiredHeight: number;
  maxHeight?: number;
  minWidth?: number;
}

export function useAnchoredPanel({
  open,
  onDismiss,
  desiredHeight,
  maxHeight = 288,
  minWidth = 0,
}: AnchoredPanelOptions) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<AnchoredPosition | null>(null);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const layoutHeight =
      document.documentElement.clientHeight || window.innerHeight || 0;
    const viewportWidth =
      document.documentElement.clientWidth || window.innerWidth || 0;
    const visualViewport = window.visualViewport;
    const viewportHeight = visualViewport?.height ?? layoutHeight;
    const viewportTop = visualViewport?.offsetTop ?? 0;

    const below =
      layoutHeight > 0
        ? Math.max(
            0,
            viewportTop +
              viewportHeight -
              rect.bottom -
              PANEL_GAP -
              VIEWPORT_MARGIN
          )
        : desiredHeight;
    const above =
      layoutHeight > 0
        ? Math.max(0, rect.top - viewportTop - PANEL_GAP - VIEWPORT_MARGIN)
        : desiredHeight;
    const flip = layoutHeight > 0 && below < desiredHeight && above > below;

    const isMobile = viewportWidth > 0 && viewportWidth < MOBILE_BREAKPOINT;
    const naturalWidth = Math.max(rect.width, minWidth);
    const maxWidth = Math.max(viewportWidth - VIEWPORT_MARGIN * 2, 0);
    const width =
      viewportWidth > 0
        ? isMobile
          ? maxWidth || naturalWidth
          : Math.min(naturalWidth, maxWidth) || naturalWidth
        : naturalWidth;

    const left =
      viewportWidth > 0
        ? isMobile
          ? VIEWPORT_MARGIN
          : Math.max(
              VIEWPORT_MARGIN,
              Math.min(rect.left, viewportWidth - width - VIEWPORT_MARGIN)
            )
        : rect.left;

    const available = layoutHeight > 0 ? (flip ? above : below) : maxHeight;
    const cramped = layoutHeight > 0 && available < 120;
    setPosition({
      top: cramped
        ? viewportTop + VIEWPORT_MARGIN
        : flip
          ? undefined
          : rect.bottom + PANEL_GAP,
      bottom: cramped
        ? undefined
        : flip
          ? layoutHeight - rect.top + PANEL_GAP
          : undefined,
      left,
      width,
      maxHeight: cramped
        ? Math.max(0, viewportHeight - VIEWPORT_MARGIN * 2)
        : Math.max(0, Math.min(maxHeight, available)),
    });
  }, [desiredHeight, maxHeight, minWidth]);

  useLayoutEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(updatePosition);
    return () => window.cancelAnimationFrame(frame);
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => updatePosition();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    window.visualViewport?.addEventListener('resize', onScroll);
    window.visualViewport?.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      window.visualViewport?.removeEventListener('resize', onScroll);
      window.visualViewport?.removeEventListener('scroll', onScroll);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }
      onDismiss();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [open, onDismiss]);

  return { triggerRef, panelRef, position };
}
