import fs from "node:fs/promises";
import path from "node:path";
import ContactForm from "./ContactForm";

export default async function LegacyPage({ file, contact = false, home = false }: { file: string; contact?: boolean; home?: boolean }) {
  const html = await fs.readFile(path.join(process.cwd(), "content", file), "utf8");
  if (home) {
    const marker = "<!-- HOME_CONTACT_FORM_SLOT -->";
    const [before, after = ""] = html.split(marker);
    if (!html.includes(marker)) return <main className="legacy-content" dangerouslySetInnerHTML={{ __html: html }} />;
    return <main className="legacy-content">
      <div dangerouslySetInnerHTML={{ __html: before }} />
      <section className="ftco-appointment ftco-section img" style={{ backgroundImage: "url(/assets/images/bg_2.jpg)" }}>
        <div className="overlay" />
        <div className="container">
          <div className="row">
            <div className="col-md-6 half ftco-animate">
              <h2 className="mb-4">Don't hesitate to contact us</h2>
              <div className="home-contact-panel"><ContactForm /></div>
            </div>
          </div>
        </div>
      </section>
      <div dangerouslySetInnerHTML={{ __html: after }} />
    </main>;
  }
  if (!contact) return <main className="legacy-content" dangerouslySetInnerHTML={{ __html: html }} />;
  const marker = "<!-- CONTACT_SECTION_SLOT -->";
  const [before, after = ""] = html.split(marker);
  return <main className="legacy-content">
    <div dangerouslySetInnerHTML={{ __html: before }} />
    <section className="contact-section">
      <div className="site-container">
        <div className="section-intro">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2>Have a project in mind?</h2>
          <p>Tell us what you are looking to achieve. Our team will get back to you to discuss the right solution.</p>
        </div>
        <div className="contact-layout">
          <aside className="contact-sidebar">
            <div className="contact-sidebar-head"><span className="eyebrow">CONTACT DETAILS</span><h3>We’re here to help.</h3><p>Reach out to our team for enquiries, partnerships or project discussions.</p></div>
            <a className="contact-detail" href="tel:+27619858045"><span className="detail-icon">☎</span><span><small>Call us</small><strong>+27 61 985 8045</strong></span><b>↗</b></a>
            <a className="contact-detail" href="mailto:admin@visiontechinternational.co.za"><span className="detail-icon">✉</span><span><small>Email us</small><strong>admin@visiontechinternational.co.za</strong></span><b>↗</b></a>
            <div className="contact-detail"><span className="detail-icon">⌖</span><span><small>Visit us</small><strong>50 Mulder Street, The Reeds,<br/>Centurion, Pretoria, 0061</strong></span></div>
            <div className="contact-promise"><span>●</span> We aim to respond to all enquiries as soon as possible.</div>
          </aside>
          <div className="contact-form-panel">
            <div className="form-heading"><div><span className="eyebrow">SEND AN ENQUIRY</span><h3>Let’s talk about your project</h3></div><span className="form-step">01 <i>/</i> 01</span></div>
            <ContactForm />
            <p className="privacy-note">Your information is only used to respond to your enquiry.</p>
          </div>
        </div>
      </div>
    </section>
    <div dangerouslySetInnerHTML={{ __html: after }} />
  </main>;
}
