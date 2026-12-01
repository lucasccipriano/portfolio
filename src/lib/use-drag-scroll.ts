"use client";

import { useRef, useState, type PointerEvent } from "react";

/** Distância (px) a partir da qual o gesto conta como arrastar, não como clique. */
const DRAG_THRESHOLD = 5;

/**
 * Rolar um contêiner arrastando com o mouse (toque e trackpad já rolam sozinhos).
 * `consumeDrag()` diz se o último gesto foi um arraste, para o clique que vem em seguida ser ignorado.
 */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const wasDragged = useRef(false);
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (event: PointerEvent<T>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !ref.current) return;
    drag.current = { x: event.clientX, y: event.clientY, left: ref.current.scrollLeft, top: ref.current.scrollTop, moved: false };
    wasDragged.current = false;
  };

  const onPointerMove = (event: PointerEvent<T>) => {
    const state = drag.current;
    const element = ref.current;
    if (!state || !element) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    if (!state.moved) {
      state.moved = true;
      setDragging(true);
      element.setPointerCapture(event.pointerId);
    }
    element.scrollLeft = state.left - dx;
    element.scrollTop = state.top - dy;
  };

  const endDrag = () => {
    if (drag.current?.moved) wasDragged.current = true;
    drag.current = null;
    setDragging(false);
  };

  const consumeDrag = () => {
    const dragged = wasDragged.current;
    wasDragged.current = false;
    return dragged;
  };

  return {
    ref,
    dragging,
    consumeDrag,
    handlers: { onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag },
  };
}
