"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { links, services } from "./content";
import { Action, Brand } from "./shared";

function usePageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const masthead = document.querySelector("header")!;
    const track = document.querySelector<HTMLElement>(".hero-track")!;
    const quote = document.querySelector<HTMLElement>(".statement")!;
    const letters = [...quote.querySelectorAll("i")];
    const photo = document.querySelector<HTMLElement>(".feature-photo")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    function smoothStep(value: number) {
      const t = clamp(value);
      return t * t * (3 - 2 * t);
    }
    let frame = 0;
    let lastProgress = -1;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const edge = track.getBoundingClientRect().bottom;
      const top = quote.getBoundingClientRect().top;
      const rect = photo.parentElement!.getBoundingClientRect();
      const headerHeight = masthead.offsetHeight;
      // Crossfade the deck as it releases, in either scroll direction.
      const daylight = smoothStep((1 - edge / height) / 0.68);
      root.toggleAttribute("data-day", reduced.matches ? edge <= headerHeight : daylight > 0.83);
      const dawn = reduced.matches ? "0" : daylight.toFixed(3);
      if (track.style.getPropertyValue("--dawn") !== dawn) track.style.setProperty("--dawn", dawn);
      const progress = reduced.matches ? 1 : clamp((0.9 - top / height) / 0.6);
      if (progress !== lastProgress) {
        lastProgress = progress;
        const span = 0.42;
        for (let i = 0; i < letters.length; i++) {
          const start = (1 - span) * i / (letters.length - 1);
          const opacity = (0.28 + 0.72 * smoothStep((progress - start) / span)).toFixed(2);
          if (letters[i].style.opacity !== opacity) letters[i].style.opacity = opacity;
        }
      }
      const offset = smoothStep((height - rect.top) / (height + rect.height));
      const translate = reduced.matches ? "none" : "0 " + (12 * offset - 6).toFixed(3) + "%";
      if (photo.style.translate !== translate) photo.style.translate = translate;
    };
    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.removeAttribute("data-hidden");
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -3% 0px" });
    const pending = [...document.querySelectorAll("[data-rise], [data-reveal]")]
      .filter(node => node.getBoundingClientRect().top > window.innerHeight);
    for (const node of pending) {
      node.setAttribute("data-hidden", "");
      observer.observe(node);
    }
    const resize = new ResizeObserver(requestUpdate);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduced.addEventListener("change", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduced.removeEventListener("change", requestUpdate);
    };
  }, []);
}

export default function Header() {
  usePageMotion();
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [dark, setDark] = useState(false);
  const head = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const serviceToggle = useRef<HTMLButtonElement>(null);

  function close() {
    setMobile(false);
    setDropdown(false);
  }

  useEffect(() => {
    function outside(e: Event) {
      if (!head.current?.contains(e.target as Node)) close();
    }
    const desktop = matchMedia("(min-width: 1024px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      desktop.removeEventListener("change", close);
    };
  }, []);

  return <header ref={head} onClick={e => {
    if ((e.target as Element).closest("a")) close();
  }} onKeyDown={e => {
    if (e.key !== "Escape") return;
    if (dropdown) {
      setDropdown(false);
      serviceToggle.current?.focus();
    } else if (mobile) {
      close();
      opener.current?.focus();
    }
  }}>
    <div className="bar">
      <Brand />
      <button className="icon-button mobile-toggle" ref={opener} aria-expanded={mobile}
        aria-label={mobile ? "Close navigation" : "Open navigation"} aria-controls="navigation"
        onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
      <nav id="navigation" aria-label="Main" className={mobile ? "expanded" : ""}>
        <div className="service-menu" onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
        }} onPointerEnter={e => {
          if (!mobile && e.pointerType === "mouse") setDropdown(true);
        }} onPointerLeave={e => {
          if (!mobile && e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) setDropdown(false);
        }}>
          <button ref={serviceToggle} aria-expanded={dropdown} aria-controls="service-list"
            onClick={() => setDropdown(!dropdown)}>Services <ChevronDown size={14} /></button>
          <div id="service-list" hidden={!dropdown}>
            <div>
              <a href="#services">All services</a>
              {services.map(item => <a key={item.id} href={"#" + item.id}>{item.title}</a>)}
            </div>
          </div>
        </div>
        {links.map(([label, id]) => <a key={id} href={"#" + id}>{label}</a>)}
      </nav>
      <div className="tools">
        <button className="icon-button" aria-label="Dark mode" aria-pressed={dark}
          onClick={() => {
            document.documentElement.toggleAttribute("data-dark", !dark);
            setDark(!dark);
          }}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
        <Action>Partner with us</Action>
      </div>
    </div>
  </header>;
}
