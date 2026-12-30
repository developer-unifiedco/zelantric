"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { MathUtils, SRGBColorSpace, type Texture, TextureLoader, Vector2 } from "three";
import { advance, createMotion, entrance, prints } from "./fan";
import { prepareIntro } from "./intro";
import { createWheel } from "./wheel-scene";

export default function GlassScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const toggle = useRef<() => void>(() => {});

  for (const id of prints) {
    preload(`/hero/cards/${id}.webp`, { as: "image", crossOrigin: "anonymous" });
  }

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const main = hero.parentElement!;
    const small = matchMedia("(max-width: 800px), (max-aspect-ratio: 1/1)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const state = createMotion();
    const pointer = new Vector2();
    let pointing = false;
    let overCard = false;
    let frozen = false;
    let visible = true;
    let wheel: ReturnType<typeof createWheel> | undefined;
    let stopped = false;
    let frame = 0;
    let previous: number | undefined;
    let travel = 0;
    const intro = prepareIntro(reduced, resume);
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) {
      canvas.dataset.phase = "still";
      intro?.ready();
      return () => intro?.dispose();
    }

    function fallback() {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(frame);
      canvas.dataset.phase = "still";
      intro?.ready();
    }

    function requestDraw() {
      if (!stopped && !frame && wheel && visible && !document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    }

    function draw(now: number) {
      frame = 0;
      if (!wheel || stopped) return;
      const delta = previous === undefined ? 0 : Math.max(0, now - previous) / 1000;
      previous = now;
      const hover = pointing && !reduced.matches && !frozen ? wheel.hit(pointer) : -1;
      if (overCard !== (hover >= 0)) {
        overCard = hover >= 0;
        canvas.toggleAttribute("data-hovering", overCard);
      }
      if (reduced.matches) {
        Object.assign(state, createMotion(), { elapsed: entrance });
      } else {
        const progress = MathUtils.clamp(window.scrollY / travel, 0, 1);
        if (!frozen && !intro?.pending) advance(state, delta, progress, hover);
      }
      try {
        wheel.draw(state);
      } catch (error) {
        console.error("Unable to draw the card wheel", error);
        fallback();
        return;
      }
      if (canvas.dataset.phase !== "live") {
        canvas.dataset.phase = "live";
        intro?.ready();
      }
      if (!reduced.matches && !frozen && !intro?.pending) requestDraw();
    }

    function resize() {
      if (!wheel || stopped) return;
      travel = Math.max(1, main.offsetHeight - hero.offsetHeight);
      wheel.resize(canvas.clientWidth, canvas.clientHeight, small.matches, devicePixelRatio);
      requestDraw();
    }

    function point(event: PointerEvent) {
      pointing = event.pointerType !== "touch" && event.target instanceof Element &&
        !event.target.closest("a, button, dialog, h1, p, .brand, .wheel-caption");
      if (!pointing) return;
      const bounds = canvas.getBoundingClientRect();
      pointer.set(
        2 * (event.clientX - bounds.left) / bounds.width - 1,
        1 - 2 * (event.clientY - bounds.top) / bounds.height,
      );
    }

    function leave() {
      pointing = false;
    }

    function resume() {
      previous = undefined;
      requestDraw();
    }

    const loader = new TextureLoader();
    let loaded = 0;
    const textures = prints.map(id => {
      const texture: Texture = loader.load(`/hero/cards/${id}.webp`, () => {
        if (stopped) return;
        loaded += 1;
        intro?.progress(loaded / prints.length);
        if (loaded !== prints.length) return;
        try {
          wheel = createWheel(canvas, context, textures);
          resize();
        } catch (error) {
          console.error("Unable to render the card wheel", error);
          fallback();
        }
      }, undefined, fallback);
      texture.colorSpace = SRGBColorSpace;
      return texture;
    });

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestDraw();
      else previous = undefined;
    });
    visibility.observe(hero);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    observer.observe(main);
    canvas.addEventListener("webglcontextlost", fallback);
    hero.addEventListener("pointermove", point);
    hero.addEventListener("pointerleave", leave);
    toggle.current = () => {
      frozen = !frozen;
      setPaused(frozen);
      resume();
    };
    document.addEventListener("visibilitychange", resume);
    reduced.addEventListener("change", resume);
    small.addEventListener("change", resize);
    return () => {
      stopped = true;
      intro?.dispose();
      observer.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", fallback);
      hero.removeEventListener("pointermove", point);
      hero.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", resume);
      reduced.removeEventListener("change", resume);
      small.removeEventListener("change", resize);
      wheel?.dispose();
      textures.forEach(texture => texture.dispose());
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className="fan" data-phase="loading" aria-hidden="true" />
      <div className="wheel-caption">
        <span className="sr-only">Zelantric business development and consultancy</span>
        <button
          type="button"
          aria-label={paused ? "Resume animation" : "Pause animation"}
          onClick={() => toggle.current()}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2 14 8 4 14Z" : "M4 2h2.5v12H4zM9.5 2H12v12H9.5z"} />
          </svg>
        </button>
      </div>
    </>
  );
}
