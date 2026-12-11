import type { Metadata } from "next";
import Nav from "@/components/bnhq/Nav";
import Footer from "@/components/bnhq/Footer";
import { ModalProvider } from "@/components/bnhq/ModalProvider";
import "./development.css";

export const metadata: Metadata = {
  title: "Website & App Development | AGAF Global Systems",
  description: "Business-focused website, web application and mobile application development from AGAF Global Systems.",
  alternates: { canonical: "/website-app-development" },
};

const services = [
  ["01", "Business website development", "Build a professional online presence that introduces your business, showcases your services and helps customers reach you."],
  ["02", "E-commerce website development", "Take your products and services online with a digital storefront designed to support customer orders and online sales."],
  ["03", "Custom web applications", "Create a dedicated platform for your business operations, workflows or customer requirements."],
  ["04", "Mobile applications", "Bring customer-facing or business-support app ideas to life around your services and objectives."],
  ["05", "Business process automation", "Explore technology that can reduce repetitive manual work and improve workflows, information management and service delivery."],
  ["06", "Website redesign and modernization", "Improve the presentation, structure, usability and digital experience of an existing website."],
  ["07", "Maintenance and support", "Keep your website or application functional and relevant with updates, improvements and technical support."],
];

const process = [
  ["Discovery and consultation", "Discuss your business, requirements and the objectives your website or application should achieve."],
  ["Planning and solution design", "Define project scope, key features, user requirements and a proposed development approach."],
  ["Design and development", "Turn agreed requirements into a usable digital solution focused on functionality and business goals."],
  ["Testing and review", "Review the solution, test its functionality and make agreed adjustments before deployment."],
  ["Deployment and handover", "Make the completed website or application available to its intended users and provide the agreed handover."],
  ["Support and improvements", "Where required, provide ongoing maintenance and support as your business evolves."],
];

const faqs = [
  ["Do I need a complete project plan before contacting AGAF?", "No. Bring an initial idea or a clearly defined project. We can discuss your objectives and help establish the requirements."],
  ["Can you develop a website for a new business?", "Yes. We can discuss the pages, content and functionality needed to establish your online presence."],
  ["Do you develop mobile applications?", "Yes. We discuss the proposed features, platform requirements and project scope during consultation."],
  ["Can you develop a custom application or redesign an existing website?", "Yes. We can assess your needs and discuss a custom web or mobile application, or improvements to an existing website’s design, structure and functionality."],
  ["Do you provide maintenance after development?", "Maintenance and technical support can be included in the project discussion, based on the agreed scope and support requirements."],
  ["How much does development cost?", "Costs depend on the solution, features, complexity and delivery scope. Contact us to discuss your project and request a quotation."],
];

export default function DevelopmentPage() {
  return <ModalProvider><>
    <Nav />
    <main className="dev-page">
      <header className="dev-hero"><div className="container"><div className="kicker">WEBSITE & APPLICATION DEVELOPMENT</div><h1>We turn your business ideas into <span>digital solutions.</span></h1><p>Build your business. Strengthen your online presence. Connect with your customers.</p><p className="dev-hero-copy">Your website or mobile application can showcase your business, reach more customers, improve service delivery and create new possibilities for growth. We shape development services around your business objectives.</p><a className="btn btn-gold" href="#project-enquiry">Request a Project Consultation <span>→</span></a><div className="dev-hero-tagline">Your ideas. Our technology. Your digital growth.</div></div></header>

      <section className="dev-section dev-light"><div className="container dev-intro"><div><div className="kicker">YOUR BUSINESS IN A DIGITAL WORLD</div><h2>Is your business making the most of digital?</h2></div><div><p>Customers increasingly rely on digital platforms to discover businesses, compare services, make enquiries and interact with organizations. A professional website or application can make your business accessible beyond your physical location and traditional operating hours.</p><p>Whether you are starting out, expanding, showcasing products or automating operations, the right solution can help you serve customers more effectively.</p></div></div></section>

      <section className="dev-section"><div className="container"><div className="section-head"><div className="kicker">WHAT WE CAN BUILD</div><h2>Development services for your next stage.</h2><p>We work with you to understand your objectives and develop a solution for your business needs.</p></div><div className="dev-services">{services.map(([num,title,text])=><article key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="dev-section dev-light"><div className="container"><div className="section-head"><div className="kicker">OUR DEVELOPMENT APPROACH</div><h2>Start with the business behind the idea.</h2><p>We structure each project around your objectives, requirements and intended users.</p></div><ol className="dev-process">{process.map(([title,text],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></div></section>

      <section className="dev-section"><div className="container dev-fit"><div><div className="kicker">WHO WE WORK WITH</div><h2>From an early idea to an established business.</h2><p>Our services can support startups and entrepreneurs, small and medium-sized businesses, established companies modernizing their websites, retailers exploring e-commerce, and organizations that need custom platforms or more efficient processes.</p></div><div className="dev-quote"><strong>Technology built around your business needs.</strong><p>We begin with your goals, shape a solution for your requirements, consider the people who will use it and focus on practical functionality.</p></div></div></section>

      <section className="dev-cta"><div className="container"><div className="kicker">HAVE A BUSINESS IDEA?</div><h2>Let’s build something that moves your business forward.</h2><p>You do not need every technical detail figured out. Tell us what you want to achieve, the challenge you want to solve and the platform you have in mind.</p><a className="btn btn-gold" href="#project-enquiry">Discuss your requirements <span>→</span></a></div></section>

      <section className="dev-section dev-light"><div className="container"><div className="section-head"><div className="kicker">FREQUENTLY ASKED QUESTIONS</div><h2>Planning a website or application?</h2></div><div className="dev-faqs">{faqs.map(([q,a])=><article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div></div></section>

      <section className="dev-section" id="project-enquiry"><div className="container dev-form-layout"><div><div className="kicker">START A PROJECT ENQUIRY</div><h2>Tell us what you want to build.</h2><p>Share a few details to start a project conversation. Your email app will open with the information ready to send.</p><p>Project cost depends on the requirements, features, complexity and delivery scope.</p></div><form className="dev-form" action="mailto:hello@example.com" method="post" encType="text/plain"><label htmlFor="dev-service">What service are you interested in?</label><select id="dev-service" name="Service"><option>Business Website Development</option><option>E-commerce Website Development</option><option>Custom Web Application</option><option>Mobile Application</option><option>Business Process Automation</option><option>Website Redesign and Modernization</option><option>Website and Application Maintenance</option><option>Not sure yet</option></select><label htmlFor="dev-budget">Estimated project budget</label><select id="dev-budget" name="Estimated budget"><option>Not yet determined</option><option>Below ₦500,000</option><option>₦500,000–₦2,000,000</option><option>₦2,000,000–₦5,000,000</option><option>Above ₦5,000,000</option></select><label htmlFor="dev-description">Briefly describe your project</label><textarea id="dev-description" name="Project description" rows={5} required placeholder="What would you like your website or application to do?"/><button type="submit" className="btn btn-gold">Prepare project enquiry <span>→</span></button><small>This opens your email app. Replace the placeholder contact address before launch.</small></form></div></section>
    </main>
    <Footer />
  </></ModalProvider>;
}
