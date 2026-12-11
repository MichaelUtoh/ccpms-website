import type { Metadata } from "next";
import Nav from "@/components/bnhq/Nav";
import Footer from "@/components/bnhq/Footer";
import { ModalProvider } from "@/components/bnhq/ModalProvider";
import "./qae.css";

export const metadata: Metadata = {
  title: "Quality Assurance Evaluator (QAE) | AGAF Global Systems",
  description:
    "Evaluate recorded customer calls against your own service standards. Use structured scoring and coaching recommendations to improve customer interactions.",
  alternates: { canonical: "/qae" },
};

const benefits = [
  ["◎", "Define your own quality standards", "Set evaluation criteria that reflect the service your organization promises."],
  ["▤", "Evaluate calls consistently", "Assess recorded customer conversations against clear, business-defined criteria."],
  ["↗", "Weight what matters", "Give each evaluation parameter its own weight and scoring scale."],
  ["⌕", "Find service gaps", "Use evaluation results to spot weaknesses and identify where agents need support."],
  ["♡", "Guide better coaching", "Use coaching recommendations to build active listening, communication and customer engagement."],
  ["⟳", "Improve continuously", "Keep service standards visible and use regular evaluation to improve interactions over time."],
];

const steps = [
  "Access your QAE workspace",
  "Define your evaluation criteria, weights and scoring scales",
  "Upload recorded calls in a supported audio format",
  "Listen and score agent performance against your criteria",
  "Review results and coaching recommendations",
  "Share the summarized evaluation report with frontline staff",
  "Apply the insights to improve customer service",
];

const audiences = ["Banks and financial institutions", "Telecommunications", "Insurance", "Contact centres", "Retail and e-commerce", "Hospitality and service businesses", "Healthcare support teams", "Government and public services"];

const faqs = [
  ["What is QAE?", "A tool that helps businesses assess frontline customer service calls against evaluation criteria set by the organization."],
  ["Who determines the evaluation criteria?", "Your organization defines the service standards and evaluation parameters agents should meet."],
  ["Can we customize our quality standards?", "Yes. Set custom evaluation criteria, including individual weights and scoring scales."],
  ["Do we need to record customer calls?", "QAE evaluates recorded customer conversations. Your organization should have a process for recording and securely providing calls."],
  ["Does QAE support coaching?", "QAE provides coaching recommendations to support improvement in areas such as active listening and effective communication."],
  ["How do we get started?", "Visit the QAE portal, enter your organization details and work email, and proceed to your evaluation workspace."],
];

function FreeAccessLink({ className = "" }: { className?: string }) {
  return <a className={`btn btn-gold ${className}`} href="https://qae.agafglobal.com/">Access QAE Free for One Month <span>→</span></a>;
}

export default function QaePage() {
  return <ModalProvider><>
    <Nav />
    <main className="qae-page">
      <header className="qae-hero">
        <div className="container qae-hero-inner">
          <div className="kicker">QUALITY ASSURANCE EVALUATOR</div>
          <h1>Turn every customer conversation into an <span>opportunity to improve.</span></h1>
          <p>Measure the quality of your customer service. Improve agent performance. Deliver better customer experiences.</p>
          <p className="qae-intro">QAE gives your business a structured way to assess customer service calls objectively, using evaluation criteria you define.</p>
          <FreeAccessLink />
          <small className="qae-note">No-cost access for one month. Experience a more structured way to evaluate customer calls.</small>
          <div className="qae-hero-card"><strong>Your standards. Your criteria. Your evaluation.</strong><span>Recorded calls · Structured scoring · Actionable coaching</span></div>
        </div>
      </header>

      <section className="qae-section qae-light">
        <div className="container">
          <div className="section-head"><div className="kicker">WHY MEASURE SERVICE QUALITY?</div><h2>Is your business delivering the experience you expect?</h2><p>Having customer service standards is only part of the equation. You also need a reliable way to see whether they are followed in real customer conversations.</p></div>
          <div className="qae-two-col"><article><h3>Know what happens on every call</h3><p>Frontline employees are often the first human connection customers have with your organization. How they answer, listen, explain and respond shapes how customers see your business.</p><p>QAE helps you understand whether agents consistently follow procedures, communicate well and deliver the experience your business intends.</p></article><article className="qae-question-card"><h3>Can you answer these questions?</h3><ul className="ticks"><li>Are agents following your customer service procedures?</li><li>Do supervisors assess agents against consistent standards?</li><li>Can you identify who needs coaching or training?</li><li>Does the service delivered match the experience you promise?</li></ul></article></div>
        </div>
      </section>

      <section className="qae-section"><div className="container"><div className="section-head"><div className="kicker">INTRODUCING QAE</div><h2>Make service quality measurable.</h2><p>Listen to recorded interactions and assess agent performance against the standards your organization sets, instead of relying on general impressions or occasional feedback.</p></div><div className="qae-benefits">{benefits.map(([icon,title,text]) => <article className="qae-benefit" key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="qae-access"><div className="container qae-access-inner"><div><div className="kicker">TRY QAE FOR ONE MONTH</div><h2>See what your customer conversations reveal.</h2><p>Establish your criteria, assess recorded calls and discover where your frontline team is doing well and where there is room to improve.</p></div><FreeAccessLink /></div></section>

      <section className="qae-section qae-light"><div className="container"><div className="section-head"><div className="kicker">GETTING STARTED</div><h2>From recorded call to clear next step.</h2><p>A straightforward process to evaluate performance and share useful feedback.</p></div><ol className="qae-steps">{steps.map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span><p>{step}</p></li>)}</ol></div></section>

      <section className="qae-section"><div className="container qae-two-col"><div><div className="kicker">BUILT FOR CUSTOMER CONVERSATIONS</div><h2>For any team that serves customers by phone.</h2><p>QAE supports organizations that want measurable standards for telephone customer service.</p></div><div className="qae-audiences">{audiences.map(a=><span key={a}>✓ {a}</span>)}</div></div></section>

      <section className="qae-section qae-light"><div className="container"><div className="section-head"><div className="kicker">FREQUENTLY ASKED QUESTIONS</div><h2>Questions about QAE</h2></div><div className="qae-faqs">{faqs.map(([q,a])=><article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div></div></section>

      <section className="qae-section"><div className="container qae-about"><div><div className="kicker">AGAF GLOBAL SYSTEMS</div><h2>Because every customer conversation matters.</h2></div><p>We develop technology solutions that help businesses improve how they operate, communicate and serve customers. QAE makes customer service quality more measurable, structured and actionable.</p></div></section>
      <section className="qae-final"><div className="container"><div className="kicker">EXPERIENCE QAE AT NO COST FOR ONE MONTH</div><h2>Start evaluating your customer service today.</h2><p>Free access is available for one month. Applicable usage limits or conditions will be confirmed during registration.</p><FreeAccessLink /></div></section>
    </main>
    <Footer />
  </></ModalProvider>;
}
