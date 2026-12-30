import type { CSSProperties } from "react";
import { LoadingScreen } from "./intro";
import RoundedPointer from "./rounded-pointer";
import GlassScene from "./glass-scene";
import Header from "./hero-controls";
import { Action } from "./shared";
import { Sections, Footer } from "./sections";

const lines = ["Crafted", "with Purpose."];

export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <LoadingScreen />
      <RoundedPointer />
      <Header />
      <main id="main">
        <div className="hero-track">
          <section className="hero" aria-labelledby="headline">
            <GlassScene />
            <div className="dawn" aria-hidden />
            <div className="grid">
              <div className="message">
                <h1 id="headline" aria-label={lines.join(" ")}>
                  {lines.map((line, row) => (
                    <span key={line} aria-hidden="true">
                      {Array.from(line, (letter, index) => (
                        <span
                          key={index}
                          style={{ "--i": index + (row ? lines[0].length + 1 : 0) } as CSSProperties}
                        >
                          {letter === " " ? "\u00a0" : letter}
                        </span>
                      ))}
                    </span>
                  ))}
                </h1>
                <p>
                  Zelantric is a UAE-based consultancy. We develop business models,
                  manage brand IP and license it to independent operators.
                </p>
                <Action href="#approach">Discover our approach</Action>
              </div>
            </div>
          </section>
        </div>
        <Sections />
      </main>
      <Footer />
    </div>
  );
}
