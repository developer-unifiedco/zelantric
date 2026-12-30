export function LoadingScreen() {
  return (
    <div className="splash" role="status">
      <span className="sr-only">Loading Zelantric…</span>
      <div className="splash-brand" aria-hidden="true">
        <svg viewBox="0 0 384 384" width="84" height="84" fill="none">
          <circle cx="192" cy="192" r="180" stroke="currentColor" strokeWidth="5" opacity=".18" />
          <circle className="splash-progress" cx="192" cy="192" r="180" pathLength="1"
            stroke="currentColor" strokeWidth="9" strokeLinecap="round" transform="rotate(-90 192 192)" />
          <path fill="currentColor" fillRule="evenodd"
            d="M111 132l6-36h157l-1 4-119 178h70c27 0 42-7 48-28h6l-8 38H107l1-5 120-178h-65c-30 0-42 7-46 27Zm129-27L126 278h15l115-173Z" />
        </svg>
        <span>Zelantric</span>
      </div>
    </div>
  );
}

// Hold the first rendered frame until the mark clears, so the entrance stays visible.
export function prepareIntro(reduced: MediaQueryList, onReveal: () => void) {
  const screen = document.querySelector<HTMLElement>(".splash");
  if (!screen) return;
  const start = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? performance.now();
  const elapsed = () => performance.now() - start;
  let pending = true;
  let finishTimer: number | undefined;

  function dispose() {
    window.clearTimeout(finishTimer);
    window.clearTimeout(deadline);
    window.removeEventListener("keydown", skip);
    window.removeEventListener("pointerdown", skip);
    window.removeEventListener("wheel", skip);
    reduced.removeEventListener("change", skip);
  }

  const revealPage = () => {
    if (!pending) return;
    pending = false;
    dispose();
    screen.setAttribute("data-revealed", "");
    onReveal();
  };

  const skip = () => {
    screen.hidden = true;
    revealPage();
  };

  const deadline = window.setTimeout(revealPage, Math.max(0, 3500 - elapsed()));
  if (reduced.matches || window.location.hash || window.scrollY > 0 || screen.hidden) {
    skip();
    return;
  }

  screen.removeAttribute("data-revealed");
  window.addEventListener("keydown", skip);
  window.addEventListener("pointerdown", skip);
  window.addEventListener("wheel", skip, { passive: true });
  reduced.addEventListener("change", skip);

  return {
    get pending() { return pending; },
    progress(fraction: number) {
      if (pending) screen.style.setProperty("--progress", String(fraction * 0.92));
    },
    ready() {
      if (!pending || finishTimer !== undefined) return;
      screen.style.setProperty("--progress", "1");
      finishTimer = window.setTimeout(revealPage, Math.max(320, 950 - elapsed()));
    },
    dispose,
  };
}
