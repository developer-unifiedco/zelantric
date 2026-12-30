import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { areas, licensing, links, services, stages } from "./content";
import { Approach, Contact, CopyAddress, Detail, FAQ, Partners } from "./interactive";
import { Action, Brand, Heading } from "./shared";

const statement = "Building business frameworks. Enabling sustainable growth.";

function Introduction() {
  return <>
    <section id="about" className="band wrap">
      <div className="intro">
        <span className="eyebrow" data-reveal="">About Zelantric</span>
        <Heading>Our areas of work</Heading>
      </div>
      <div className="area-grid">
        {areas.map(({ title, text, photo, href }) => (
          <a className="area" key={href} href={href} data-reveal="">
            <span className="cover">
              <Image fill unoptimized src={"/studies/" + photo + ".webp"} alt="" />
            </span>
            <div className="caption">
              <h3 className="project-title">{title}</h3>
              <span className="circle"><ArrowUpRight size={18} aria-hidden /></span>
            </div>
            <p>{text}</p>
          </a>
        ))}
      </div>
    </section>
    <section className="purpose" aria-label="Our purpose">
      <p className="statement" aria-label={statement}>
        {statement.split(" ").map((word, index) => <span key={index} aria-hidden>
          <span>{Array.from(word, (letter, i) => <i key={i}>{letter}</i>)}</span>{" "}
        </span>)}
      </p>
      <p data-reveal="">Our mission is to turn ideas into business opportunities through strategic advice, project development and partnerships with independent operators.</p>
    </section>
  </>;
}

function Services() {
  return <section id="services" className="band shade">
    <div className="wrap">
      <div className="intro">
        <span className="eyebrow" data-reveal="">Our services</span>
        <Heading>What we do</Heading>
        <p data-reveal="">We bring together business strategy, project development and operating systems to help partners launch and grow a business.</p>
      </div>
      <div className="service-grid">
        {services.map(({ icon: Icon, ...item }, i) => (
          <Detail key={item.id} {...item}>
            {i === 0 && <Image className="feature-photo" src="/studies/advisory.webp" alt="" fill unoptimized />}
            <span className="tile-title">{i !== 0 && <Icon size={23} />}{item.title}</span>
            <span className="tag">{item.tag}</span>
            <ArrowUpRight className="tile-arrow" size={20} />
          </Detail>
        ))}
      </div>
    </div>
  </section>;
}

function Licensing() {
  return <section id="licensing" className="band wrap">
    <div className="split">
      <Heading>How licensing works</Heading>
      <p data-reveal="">Zelantric owns and manages the brand IP. Each independent operator runs the business in its own market. We agree on four questions together.</p>
    </div>
    <div className="project-grid">
      {licensing.map(({ photo, ...item }) => <Detail key={item.id} {...item} featured>
        <span className="cover"><Image fill unoptimized src={"/studies/" + photo + ".webp"} alt="" /></span>
        <span className="caption">
          <span><span className="mono">{item.tag}</span>
          <span className="project-title">{item.title}</span></span>
          <span className="circle"><ArrowUpRight size={18} /></span>
        </span>
      </Detail>)}
    </div>
    <div className="center" data-reveal=""><Action>Discuss licensing</Action></div>
  </section>;
}

export function Sections() {
  return <>
    <Introduction />
    <Services />
    <Licensing />
    <section id="approach" className="band wrap">
      <div>
        <Heading>From idea to opportunity</Heading>
        <p data-reveal="">Our five-step approach starts with a market need. We build a plan, set out how the business will operate and bring the right partners together.</p>
        <div className="row" data-reveal=""><Action>Partner with us</Action><Action secondary href="#partners">Who we work with</Action></div>
      </div>
      <Approach />
    </section>
    <section id="partners" className="band shade">
      <div className="intro">
        <Heading>Who we work with</Heading>
        <p data-reveal="">We build partnerships around transparency, clear responsibilities and shared long-term value.</p>
      </div>
      <Partners />
    </section>
    <section id="faq" className="band wrap pair">
      <div>
        <Heading>Frequently asked questions</Heading>
        <p data-reveal="">Have a question about your market or the terms of a partnership?</p>
        <Action>Ask a question</Action>
      </div>
      <FAQ />
    </section>
    <section id="contact" className="band wrap pair">
      <picture className="contact-photo" data-reveal="">
        <source media="(max-width: 767px)" srcSet="/studies/contact-wide.webp" />
        <Image fill unoptimized src="/studies/contact.webp" alt="" />
      </picture>
      <div>
        <Heading>Start a conversation</Heading>
        <p data-reveal="">Whether you’re exploring a business opportunity, seeking strategic advice or interested in a partnership, we welcome the opportunity to connect.</p>
        <Contact />
      </div>
    </section>
  </>;
}

export function Footer() {
  return <footer>
    <div className="footer-inner">
      <div className="watermark" aria-hidden>zelantric</div>
      <div className="foot-stages">
        {stages.map(([Icon, title]) => <a key={title} href="#approach"><Icon size={26} /><span className="mono">{title}</span></a>)}
      </div>
      <div className="directory">
        <div><Brand /><p>Business development, brand IP and structured licensing in the United Arab Emirates.</p></div>
        <div>
          <h3>Explore</h3>
          {links.slice(0, 3).map(([label, id]) => <a key={id} href={"#" + id}>{label}</a>)}
          <a href="#partners">Partnerships</a><a href="#faq">FAQ</a>
        </div>
        <div>
          <h3>Services</h3>
          {services.map(item => <a key={item.id} href={"#" + item.id}>{item.title}</a>)}
        </div>
        <div>
          <h3>Contact</h3>
          <CopyAddress />
          <a href="#contact">Partner with us <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="copyright"><span>© 2026 Zelantric</span><a href="#top">Back to top <ArrowUp size={14} /></a></div>
    </div>
  </footer>;
}
