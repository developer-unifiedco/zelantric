import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Brand() {
  return <a className="brand" href="#top" aria-label="Zelantric home">
    <Image src="/zelantric.svg" alt="" width={32} height={32} priority />Zelantric
  </a>;
}

export function Roll({ children }: { children: string }) {
  return <span className="roll"><span>{children}</span><span aria-hidden>{children}</span></span>;
}

export function Action({ children, href = "#contact", secondary = false }: {
  children: string; href?: string; secondary?: boolean;
}) {
  return <a className={secondary ? "action secondary" : "action"} href={href}>
    <Roll>{children}</Roll><ArrowRight size={16} aria-hidden />
  </a>;
}

export function Heading({ children }: { children: string }) {
  return (
    <h2 data-rise="" aria-label={children}>
      {children.split(" ").map((word, i) => <span key={i} aria-hidden>
        <span style={{ transitionDelay: i * 45 + "ms" }}>{word}</span>{" "}
      </span>)}
    </h2>
  );
}
