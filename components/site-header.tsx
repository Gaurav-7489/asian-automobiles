"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import { serviceCatalog } from "@/lib/service-catalog";
import { businessFacts, directionsHref, phoneTel } from "@/lib/business-facts";

const pages = [
  ["About", "/about/"],
  ["Contact", "/contact/"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenu(false); setServices(false); }, [pathname]);

  useEffect(() => {
    if (!menu && !services) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (menu) toggle.current?.focus();
        else header.current?.querySelector<HTMLButtonElement>(".nav-services > button")?.focus();
        setMenu(false);
        setServices(false);
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      // Keep focus inside the header while the full-screen menu is open.
      const items = [...header.current!.querySelectorAll<HTMLElement>("a[href], button")].filter((el) => el.getClientRects().length > 0);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const onOutside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setServices(false); };
    const wide = matchMedia("(min-width: 900px)");
    const onWide = () => { if (wide.matches) setMenu(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [menu, services]);

  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);
  const close = () => { setMenu(false); setServices(false); };

  return (
    <header ref={header} className={`site-header${scrolled ? " is-scrolled" : ""}${menu ? " is-open" : ""}`}>
      <div className="header-bar shell">
        <Link href="/" className="brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true">AA</span>
          <span><b>Asian Automobiles</b><small>Anna Nagar West · {businessFacts.address.city}</small></span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          <div
            className="nav-services"
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setServices(false); }}
          >
            <button type="button" aria-expanded={services} aria-controls="services-menu" onClick={() => setServices((open) => !open)}>
              Services <ChevronDown size={15} aria-hidden="true" />
            </button>
            <ul id="services-menu" hidden={!services}>
              {serviceCatalog.map((service) => (
                <li key={service.id}><Link href={service.href} aria-current={current(service.href)} onClick={close}>{service.title}</Link></li>
              ))}
              <li><Link href="/services/" aria-current={current("/services/")} onClick={close}>All services</Link></li>
            </ul>
          </div>
          {pages.map(([label, href]) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
        </nav>

        <div className="header-actions">
          <a className="button button-small" href={phoneTel} aria-label={`Call ${businessFacts.phone.display}`}><Phone size={15} aria-hidden="true" /><span>Call</span></a>
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!menu}>
        <ul>
          {serviceCatalog.map((service) => (
            <li key={service.id}><Link href={service.href} aria-current={current(service.href)} onClick={close}>{service.title}</Link></li>
          ))}
        </ul>
        <ul className="mobile-menu-pages">
          <li><Link href="/" aria-current={current("/")} onClick={close}>Home</Link></li>
          <li><Link href="/services/" aria-current={current("/services/")} onClick={close}>All services</Link></li>
          {pages.map(([label, href]) => <li key={href}><Link href={href} aria-current={current(href)} onClick={close}>{label}</Link></li>)}
        </ul>
        <a className="button button-ghost" href={directionsHref} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> Directions</a>
        <p>{businessFacts.hoursShort}</p>
      </nav>
    </header>
  );
}
