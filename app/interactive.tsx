"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Plus, X } from "lucide-react";
import { email, partners, questions, stages } from "./content";
import { Action, Roll } from "./shared";

export function Detail({ id, title, tag, text, children, concept = false }: {
  id: string; title: string; tag: string; text: string; children: ReactNode; concept?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button id={id} className={concept ? "project" : "service"} data-reveal=""
      aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {children}
    </button>
    <dialog ref={dialog} aria-labelledby={id + "-heading"} onClick={e => {
      if (e.target === e.currentTarget || (e.target as Element).closest("a")) dialog.current?.close();
    }}>
      <div className="detail">
        <div className="detail-top">
          <span className="mono">{tag}{concept && " · Concept"}</span>
          <button className="circle" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        <h2 id={id + "-heading"}>{title}</h2>
        <p>{text}</p>
        <Action>Start a conversation</Action>
      </div>
    </dialog>
  </>;
}

function Arrows({ label, move, start, end }: {
  label: string; move: (direction: number) => void; start?: boolean; end?: boolean;
}) {
  return <>
    <button className="circle" disabled={start} aria-label={"Previous " + label} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
    <button className="circle" disabled={end} aria-label={"Next " + label} onClick={() => move(1)}><ArrowRight size={18} /></button>
  </>;
}

export function Approach() {
  const [index, setIndex] = useState(0);
  const [Icon, title, text] = stages[index];
  return <div className="process" data-reveal="">
    <div className="frost">
      <div className="process-panel">
        <div className="process-head"><Icon size={24} /> <span>0{index + 1}<small> / 05</small></span></div>
        <div className="progress" aria-hidden>{stages.map(([, name], i) =>
          <span key={name} className={i <= index ? "filled" : ""} />)}</div>
        <div aria-live="polite" aria-atomic="true">
          <div key={index} className="stage"><h3>{title}</h3><p>{text}</p></div>
        </div>
        <div className="row"><Arrows label="stage" move={d => setIndex((index + d + stages.length) % stages.length)} /></div>
      </div>
    </div>
  </div>;
}

export function Partners() {
  const rail = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef<number | null>(null);
  useEffect(() => {
    const node = rail.current!;
    function measure() {
      const max = node.scrollWidth - node.clientWidth;
      setProgress(max ? Math.min(1, Math.max(0, node.scrollLeft / max)) : 0);
    }
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    node.addEventListener("scroll", measure);
    return () => {
      node.removeEventListener("scroll", measure);
      resize.disconnect();
    };
  }, []);
  function move(direction: number) {
    const node = rail.current!;
    const distance = (node.children[1] as HTMLElement).offsetLeft - (node.children[0] as HTMLElement).offsetLeft;
    node.scrollBy({ left: distance * direction });
  }
  return <div data-reveal="">
    <div className="rail" tabIndex={0} role="region" aria-label="Partner profiles" ref={rail}
      onPointerDown={e => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        drag.current = e.clientX + e.currentTarget.scrollLeft;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.classList.add("dragging");
      }}
      onPointerMove={e => {
        if (drag.current !== null) e.currentTarget.scrollLeft = drag.current - e.clientX;
      }}
      onLostPointerCapture={e => {
        drag.current = null;
        e.currentTarget.classList.remove("dragging");
      }}>
      {partners.map(([Icon, role, title, text]) => <article key={role}>
        <Icon size={30} /><h3>{title}</h3><p>{text}</p><div className="partner-name">{role}</div>
      </article>)}
    </div>
    <div className="row rail-controls">
      <Arrows label="partner" move={move} start={progress < 0.001} end={progress > 0.999} />
      <div className="meter"><div style={{ transform: "scaleX(" + (.25 + .75 * progress) + ")" }} /></div>
    </div>
  </div>;
}

export function FAQ() {
  const [topic, setTopic] = useState(0);
  const [open, setOpen] = useState(-1);
  return <div className="answers" data-reveal="">
    <div className="topics" role="group" aria-label="Question category">
      {questions.map(({ label }, index) =>
        <button key={label} aria-pressed={topic === index} onClick={() => {
          setTopic(index);
          setOpen(-1);
        }}>{label}</button>)}
    </div>
    {questions[topic].items.map(([question, answer], i) =>
      <div className="question" key={question}>
        <h3><button aria-expanded={open === i} aria-controls={"answer-" + i}
          onClick={() => setOpen(open === i ? -1 : i)}>{question}<Plus size={18} /></button></h3>
        <div id={"answer-" + i} className="answer" aria-hidden={open !== i}><div><p>{answer}</p></div></div>
      </div>
    )}
  </div>;
}

export function Contact() {
  const [draft, setDraft] = useState("");
  return <form onChange={() => setDraft("")} onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [data.get("message"), "", data.get("name"), data.get("email")].join("\n");
    setDraft("mailto:" + email + "?subject=" + encodeURIComponent(String(data.get("topic"))) + "&body=" + encodeURIComponent(body));
  }}>
    <div className="fields">
      <label>Name<input required name="name" autoComplete="name" placeholder="Your name" maxLength={80} /></label>
      <label>Email<input required name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={160} /></label>
    </div>
    <fieldset><legend>What are you interested in?</legend>
      <div className="chips">{["Consultancy", "Brand licensing", "Partnership", "Other"].map((subject, i) =>
        <label key={subject}><input type="radio" name="topic" value={subject} defaultChecked={i === 0} /><span>{subject}</span></label>)}
      </div>
    </fieldset>
    <label>Message<textarea name="message" required maxLength={1200} placeholder="Tell us a little about your idea…" /></label>
    {draft ? <a className="action" href={draft} autoFocus><Roll>Open draft in email app</Roll><ArrowRight size={16} /></a>
      : <button className="action" type="submit"><Roll>Prepare enquiry</Roll><ArrowRight size={16} /></button>}
    <small role="status">{draft ? "Draft ready. " : ""}Demo address only. This form does not send email.</small>
  </form>;
}

export function CopyAddress() {
  const [status, setStatus] = useState("");
  return <div className="copy-address">
    <a href={"mailto:" + email}>{email}</a>
    <button aria-label="Copy demo email address" onClick={async () => {
      try {
        await navigator.clipboard.writeText(email);
        setStatus("Copied");
      } catch {
        setStatus("Copy the address manually");
      }
    }}>{status === "Copied" ? <Check size={15} /> : <Copy size={15} />}</button>
    <small role="status">{status || "Demo address"}</small>
  </div>;
}
