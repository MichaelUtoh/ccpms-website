import type { Metadata } from "next";
import Nav from "@/components/bnhq/Nav";
import Footer from "@/components/bnhq/Footer";
import { ModalProvider } from "@/components/bnhq/ModalProvider";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us | AGAF Global Systems",
  description:
    "Learn about AGAF Global Systems, our mission and vision, and how to contact our team.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Innovation", "We embrace new ideas and technology to solve business challenges."],
  ["Customer focus", "We listen, understand and build around real customer needs."],
  ["Integrity", "We work with honesty, transparency and accountability."],
  ["Excellence", "We aim for quality and keep improving our solutions and work."],
  ["Reliability", "We strive to provide technology and support businesses can depend on."],
  ["Collaboration", "We believe the best results come from teamwork and shared commitment."],
];

export default function AboutPage() {
  return (
    <ModalProvider>
      <Nav />
      <main className="about-page">
        <header className="about-hero">
          <div className="container about-hero-inner">
            <div className="kicker">AGAF GLOBAL SYSTEMS</div>
            <h1>Connecting possibilities. <span>Powering the future.</span></h1>
            <p className="about-lead">Technology that moves businesses forward.</p>
            <p>We develop practical digital solutions that help businesses communicate better, serve customers more effectively and operate more efficiently.</p>
            <a className="btn btn-gold" href="#contact">Contact our team <span>→</span></a>
          </div>
        </header>

        <section className="about-section">
          <div className="container about-intro">
            <div>
              <div className="kicker">WHO WE ARE</div>
              <h2>Technology with a purpose.</h2>
            </div>
            <div className="about-copy">
              <p>At AGAF Global Systems Ltd., we believe technology should do more than support business operations. It should create opportunities, simplify processes, strengthen relationships and empower organisations to achieve more.</p>
              <p>Our approach combines technology, innovation and an understanding of real business needs. From business communication and contact centre management to customer service quality and digital development, we build solutions for everyday challenges and changing business needs.</p>
            </div>
          </div>
        </section>

        <section className="about-section about-light">
          <div className="container about-purpose">
            <article className="about-purpose-card">
              <div className="kicker">OUR VISION</div>
              <h2>Connecting businesses to a more capable future.</h2>
              <p>To become a trusted technology solutions provider, connecting businesses to innovative digital possibilities that drive growth, improve efficiency and shape the future.</p>
            </article>
            <article className="about-purpose-card about-mission">
              <div className="kicker">OUR MISSION</div>
              <h2>Useful technology. Meaningful progress.</h2>
              <p>To develop and deliver accessible, reliable and business-focused technology solutions that empower organisations to communicate effectively, improve customer experiences, optimise operations and achieve sustainable growth.</p>
            </article>
          </div>
        </section>

        <section className="about-section">
          <div className="container">
            <div className="section-head about-values-head">
              <div className="kicker">OUR CORE VALUES</div>
              <h2>The principles that guide our work.</h2>
              <p>Our values shape how we build solutions, work with customers and keep delivering value.</p>
            </div>
            <div className="about-values">
              {values.map(([title, text], i) => (
                <article className="about-value" key={title}>
                  {/* <span>{String(i + 1).padStart(2, "0")}</span> */}
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section about-light" id="contact">
          <div className="container">
            <div className="section-head about-values-head">
              <div className="kicker">CONTACT US</div>
              <h2>Let’s start a conversation.</h2>
              <p>Whether you are interested in our solutions, need assistance or want to discuss a business opportunity, our team would be glad to hear from you.</p>
            </div>
            <div className="about-contact-grid">
              <article className="about-contact-card">
                <span className="about-contact-label">VISIT OUR OFFICE</span>
                <h3>AGAF Global Systems Ltd.</h3>
                <p>House 2, Phase 3, Tpumpy Estate,<br />Lugbe, Abuja, Nigeria.</p>
                <a href="https://maps.google.com/?q=House+2+Phase+3+Tpumpy+Estate+Lugbe+Abuja+Nigeria" target="_blank" rel="noreferrer">View on map <span>↗</span></a>
              </article>
              <article className="about-contact-card">
                <span className="about-contact-label">EMAIL</span>
                <h3>Write to our team</h3>
                <p>General enquiries</p>
                <a href="mailto:agafglobal99@gmail.com">agafglobal99@gmail.com</a>
                <p className="about-contact-spaced">Sales and business enquiries</p>
                <a href="mailto:sales@agafglobalsystem.com.ng">sales@agafglobalsystem.com.ng</a>
              </article>
              <article className="about-contact-card">
                <span className="about-contact-label">TELEPHONE</span>
                <h3>Call AGAF</h3>
                <p>Speak with our team about our services and business enquiries.</p>
                <a href="tel:+2347084548263">+234 708 454 8263</a>
                <a href="tel:+2348061329799">+234 806 132 9799</a>
              </article>
            </div>
          </div>
        </section>

        <section className="about-final">
          <div className="container">
            <div className="kicker">AGAF GLOBAL SYSTEMS</div>
            <h2>Technology solutions for better communication, customer experience and digital growth.</h2>
            <a className="btn btn-gold" href="mailto:agafglobal99@gmail.com">Get in touch <span>→</span></a>
          </div>
        </section>
      </main>
      <Footer />
    </ModalProvider>
  );
}
