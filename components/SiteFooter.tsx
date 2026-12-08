import Link from "next/link";
export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-container footer-grid">
      <div className="footer-brand">
        <a className="footer-logo" href="/"><img src="/assets/images/logo.png" alt="" /><span>VISION TECH<br/><small>INTERNATIONAL</small></span></a>
        <p>Engineering a connected, intelligent and sustainable digital future through innovative ICT, telecommunications and technology solutions.</p>
      </div>
      <div><h3>Explore</h3><Link href="/about">About us</Link><Link href="/services">Our services</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link></div>
      <div><h3>Get in touch</h3><a href="tel:+27619858045">+27 61 985 8045</a><a href="mailto:admin@visiontechinternational.co.za">admin@visiontechinternational.co.za</a><p>50 Mulder Street, The Reeds,<br/>Centurion, Pretoria, 0061,<br/>South Africa</p></div>
    </div>
    <div className="footer-bottom"><div className="site-container">© {new Date().getFullYear()} Vision Tech International. All rights reserved.</div></div>
  </footer>;
}
