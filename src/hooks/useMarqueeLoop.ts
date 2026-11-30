"use client";

import { useRef, useEffect, useCallback } from "react";

interface UseMarqueeLoopOptions {
  /** 'left' = direita para a esquerda | 'right' = esquerda para a direita */
  direction?: "left" | "right";
  /** Velocidade em pixels por segundo */
  speed?: number;
  /** Pausa externa (ex: seleção fixada pelo usuário ou modal aberto) */
  isPaused?: boolean;
}

/**
 * Hook para esteira horizontal infinita a 60fps via GPU (translate3d).
 * Pausa apenas ao posicionar o mouse sobre um card no desktop ou ao clicar / pressionar continuamente no mobile.
 */
export function useMarqueeLoop({
  direction = "left",
  speed = 55,
  isPaused = false,
}: UseMarqueeLoopOptions = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const posXRef = useRef<number>(0);
  const initializedRightRef = useRef<boolean>(false);
  const targetXRef = useRef<number | null>(null);
  const isHoveringCardRef = useRef<boolean>(false);
  const isHoldingTouchRef = useRef<boolean>(false);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPausedRef = useRef<boolean>(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (halfWidth > 0) {
        if (direction === "right" && !initializedRightRef.current) {
          posXRef.current = -halfWidth;
          initializedRightRef.current = true;
        }

        if (targetXRef.current !== null) {
          const diff = targetXRef.current - posXRef.current;
          posXRef.current += diff * Math.min(1, dt * 8);
          if (Math.abs(diff) < 0.8) {
            posXRef.current = targetXRef.current;
            targetXRef.current = null;
          }
        } else if (
          !isPausedRef.current &&
          !isHoveringCardRef.current &&
          !isHoldingTouchRef.current
        ) {
          if (direction === "left") {
            posXRef.current -= speed * dt;
          } else {
            posXRef.current += speed * dt;
          }
        }

        // Mantém a posição sempre dentro do intervalo infinito [-halfWidth, 0)
        if (posXRef.current <= -halfWidth) {
          posXRef.current += halfWidth;
          if (targetXRef.current !== null) targetXRef.current += halfWidth;
        } else if (posXRef.current >= 0) {
          posXRef.current -= halfWidth;
          if (targetXRef.current !== null) targetXRef.current -= halfWidth;
        }

        track.style.transform = `translate3d(${posXRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    };
  }, [direction, speed]);

  const scrollToElementIndex = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track || !track.parentElement) return;

    const card = track.children[idx] as HTMLElement | undefined;
    if (!card) return;

    const viewportW = track.parentElement.clientWidth;
    const centerOffset = (viewportW - card.offsetWidth) / 2;
    targetXRef.current = -(card.offsetLeft - centerOffset);
  }, []);

  const stepByPixels = useCallback((deltaPx: number) => {
    const base = targetXRef.current ?? posXRef.current;
    targetXRef.current = base + deltaPx;
  }, []);

  const clearTarget = useCallback(() => {
    targetXRef.current = null;
  }, []);

  // Handlers para aplicar em CADA CARD (mouse hover no desktop; long-press no mobile)
  const cardInteractionProps = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") {
        isHoveringCardRef.current = true;
      }
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") {
        isHoveringCardRef.current = false;
      }
    },
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") {
        if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        holdTimerRef.current = setTimeout(() => {
          isHoldingTouchRef.current = true;
        }, 160);
      }
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") {
        if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        isHoldingTouchRef.current = false;
      }
    },
    onPointerCancel: () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      isHoldingTouchRef.current = false;
    },
  };

  return {
    trackRef,
    scrollToElementIndex,
    stepByPixels,
    clearTarget,
    cardInteractionProps,
  };
}
