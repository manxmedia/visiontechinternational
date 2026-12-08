 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <>
    <div className="topbar">
      <div className="site-container topbar-inner">
        <div className="topbar-contact">
          <a href="tel:+27619858045"><span aria-hidden="true">☎</span> +27 61 985 8045</a>
          <a href="mailto:admin@visiontechinternational.co.za"><span aria-hidden="true">✉</span> admin@visiontechinternational.co.za</a>
        </div>
        <span className="topbar-note">Engineering a connected future</span>
      </div>
    </div>
    <header className="site-header">
      <div className="site-container nav-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Vision Tech International home">
          <img src="/assets/images/logo.png" alt="Vision Tech International" />
          <span><strong>VISION TECH</strong><small>INTERNATIONAL</small></span>
        </Link>
        <button className={`menu-toggle ${open ? "is-open" : ""}`} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </button>
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={pathname === link.href ? "active" : ""}>{link.label}</Link>)}
          <Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Get a quote <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  </>;
}
