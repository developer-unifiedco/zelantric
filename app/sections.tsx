import Image from "next/image";
import { ArrowUp, ArrowUpRight, Flower, Gem, House, Plane, Shell, Wheat } from "lucide-react";
import { concepts, links, principles, services, stages } from "./content";
import { Approach, Contact, CopyAddress, Detail, FAQ, Partners } from "./interactive";
import { Action, Brand, Heading } from "./shared";

const sectors = [
  [Shell, "Hospitality"], [Wheat, "Retail"], [Plane, "Aviation"],
  [House, "Real estate"], [Flower, "Wellness"], [Gem, "Design"],
] as const;
const statement = "We turn ideas into businesses that independent partners can run and grow. We develop the brand, define how the business works and agree with each partner on how to bring it to market.";

function Introduction() {
  return <>
    <section aria-label="Sectors" className="sectors">
      <p>Sectors we explore</p>
      <div className="mask">
        <div className="marquee">
          {[0, 1, 2].map(i => <div key={i} aria-hidden={i !== 0}>
            {sectors.map(([Icon, sector]) => <span key={sector}><Icon />{sector}</span>)}
          </div>)}
        </div>
      </div>
    </section>
    <section id="about" aria-label="About Zelantric">
      <p className="statement" aria-label={statement}>
        {statement.split(" ").map((word, index) => <span key={index} aria-hidden>
          <span>{Array.from(word, (letter, i) => <i key={i}>{letter}</i>)}</span>{" "}
        </span>)}
      </p>
      <div className="signature" data-reveal="">
        <Image src="/studies/property.webp" width={56} height={56} unoptimized alt="" />
        <Image src="/zelantric.svg" width={56} height={56} alt="" />
        <div>Zelantric<span className="mono">United Arab Emirates</span></div>
      </div>
    </section>
  </>;
}

function Services() {
  return <section id="services" className="band shade">
    <div className="wrap">
      <div className="intro">
        <span className="eyebrow" data-reveal="">Our services</span>
        <Heading>What we do</Heading>
        <p data-reveal="">We help founders plan a business, protect its identity and find partners to take it into new markets.</p>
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

function Concepts() {
  return <section id="concepts" className="band wrap">
    <div className="split">
      <Heading>Business concepts</Heading>
      <p data-reveal="">Four examples of how a brand and its operating model could work across different industries. These are illustrative concepts.</p>
    </div>
    <div className="project-grid">
      {concepts.map(item => <Detail key={item.id} {...item} concept>
        <span className="cover"><Image fill unoptimized src={"/studies/" + item.id + ".webp"} alt="" /></span>
        <span className="caption">
          <span><span className="mono">{item.tag}<span>Concept</span></span>
          <span className="project-title">{item.title}</span></span>
          <span className="circle"><ArrowUpRight size={18} /></span>
        </span>
      </Detail>)}
    </div>
    <div className="center" data-reveal=""><Action>Discuss a concept</Action></div>
  </section>;
}

export function Sections() {
  return <>
    <Introduction />
    <Services />
    <Concepts />
    <section className="band shade">
      <div className="wrap">
        <div className="intro">
          <Heading>What makes a business repeatable?</Heading>
          <p data-reveal="">A second location raises new questions. What stays consistent, and what should the local team decide?</p>
        </div>
        <div className="values">
          {principles.map(([Icon, title, text]) =>
            <article key={title} data-reveal="">
              <span><Icon size={24} /></span><div><h3>{title}</h3><p>{text}</p></div>
            </article>)}
        </div>
      </div>
    </section>
    <section id="approach" className="band wrap">
      <div>
        <Heading>From concept to launch in five steps</Heading>
        <p data-reveal="">We start with the people who will use the product or service. Each step brings the idea closer to a business an independent partner can operate.</p>
        <div className="row" data-reveal=""><Action>Partner with us</Action><Action secondary href="#partners">Who we work with</Action></div>
      </div>
      <Approach />
    </section>
    <section id="partners" className="band shade">
      <div className="intro">
        <Heading>Who we work with</Heading>
        <p data-reveal="">Different partners bring different expertise to a venture.</p>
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
      <picture data-reveal="">
        <source media="(max-width: 767px)" srcSet="/studies/contact-wide.webp" />
        <Image fill unoptimized src="/studies/contact.webp" alt="" />
      </picture>
      <div>
        <Heading>Start a conversation</Heading>
        <p data-reveal="">Tell us about your business idea or the partnership you have in mind.</p>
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
      <div className="copyright"><span>© {new Date().getFullYear()} Zelantric</span><a href="#top">Back to top <ArrowUp size={14} /></a></div>
    </div>
  </footer>;
}
