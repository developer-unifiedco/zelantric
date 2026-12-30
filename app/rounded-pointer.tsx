"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";

export default function RoundedPointer() {
  const pointer = useRef<HTMLDivElement>(null);
  const follower = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = pointer.current!;
    const ring = follower.current!;
    const root = document.documentElement;
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let x = 0, y = 0, left = 0, top = 0;
    let frame = 0;
    let lastTime = 0;

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      delete root.dataset.pointer;
      dot.removeAttribute("data-down");
    }

    function follow(now: number) {
      const delta = Math.max(0, Math.min((now - lastTime) / 1000, 0.08));
      lastTime = now;
      const amount = 1 - Math.exp(-22 * delta);
      left += (x - left) * amount;
      top += (y - top) * amount;
      // Keep the arrow close to the hit point even during a fast sweep.
      const limit = root.dataset.pointer === "default" ? 42 : 10;
      const lag = Math.hypot(x - left, y - top);
      if (lag > limit) {
        left = x - (x - left) * limit / lag;
        top = y - (y - top) * limit / lag;
      }
      const dx = x - left, dy = y - top;
      const distance = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const stretch = 1 + Math.min(distance / 180, 0.24);
      ring.style.transform = `translate3d(${-dx}px,${-dy}px,0) rotate(${angle}rad) scale(${stretch},${1 / stretch}) rotate(${-angle}rad)`;
      frame = distance > 0.1 ? requestAnimationFrame(follow) : 0;
    }

    function move(event: PointerEvent) {
      const target = event.target;
      if (!enabled.matches || event.pointerType !== "mouse" || !(target instanceof Element) ||
        !target.closest("#top") || target.closest("form, dialog, input, textarea, [contenteditable], :disabled")) {
        hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      const mode = target.closest(".rail") ? "drag" :
        target.closest(".cover, #strategy") ? "open" :
        target.closest("a, button") ? "link" : "default";
      if (!root.dataset.pointer) {
        left = x;
        top = y;
        ring.style.transform = "none";
      }
      if (root.dataset.pointer !== mode) root.dataset.pointer = mode;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(follow);
      }
    }

    function press(event: PointerEvent) {
      move(event);
      if (root.dataset.pointer) {
        left = x;
        top = y;
        ring.style.transform = "none";
        dot.setAttribute("data-down", "");
      }
    }
    function release() { dot.removeAttribute("data-down"); }

    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerover", move, options);
    window.addEventListener("pointerdown", press, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", hide, options);
    window.addEventListener("blur", hide, options);
    window.addEventListener("keydown", hide, options);
    root.addEventListener("pointerleave", hide, options);
    enabled.addEventListener("change", hide, options);
    return () => {
      events.abort();
      hide();
    };
  }, []);

  return (
    <div className="pointer" aria-hidden="true" ref={pointer}>
      <div ref={follower}>
        <div className="pointer-ring">
          <ArrowUpRight size={20} />
          <MoveHorizontal size={22} />
        </div>
      </div>
    </div>
  );
}
