"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { NAV_LINKS } from "@/data/site";

interface SiteHeaderProps {
  variant?: "solid" | "overlay";
  tone?: "cream" | "ink";
}

export function SiteHeader({ variant = "solid", tone = "ink" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const container = dialogRef.current;
    const focusables = container
      ? Array.from(
          container.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];
    focusables[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  const isOverlay = variant === "overlay";
  const effectiveTone = isOverlay ? tone : "ink";
  const contactClass =
    effectiveTone === "cream" ? "pill pill-primary-cream header-contact-pill" : "pill pill-primary-dark header-contact-pill";
  const menuClass =
    effectiveTone === "cream"
      ? "menu-circle menu-circle--light site-header__menu-btn"
      : "menu-circle menu-circle--dark site-header__menu-btn";

  return (
    <>
      <header
        className={isOverlay ? "site-header site-header--overlay" : "site-header"}
        style={{ color: effectiveTone === "cream" ? "var(--cream)" : "var(--ink)" }}
      >
        <div className="site-header__inner">
          <BrandMark tone={effectiveTone} size={22} />

          <nav className="site-header__desktop-nav" aria-label="Main navigation">
            {NAV_LINKS.filter((l) => l.href !== "/contact").map((link) => (
              <Link key={link.href} href={link.href} className="site-header__nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link href="/contact" className={contactClass}>
              Contact
            </Link>
            <button
              ref={triggerRef}
              type="button"
              className={menuClass}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <span className="menu-circle__line" aria-hidden="true" />
              <span className="menu-circle__line" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-overlay"
        >
          <div className="menu-overlay__top">
            <BrandMark tone="cream" size={24} />
            <button
              type="button"
              className="menu-overlay__close"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              ×
            </button>
          </div>

          <nav aria-label="Mobile menu">
            <ul className="menu-overlay__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="menu-overlay__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-overlay__footer">
            <Link href="/privacy" onClick={() => setMenuOpen(false)}>
              Privacy
            </Link>
            <span>India and global clients</span>
          </div>
        </div>
      )}
    </>
  );
}
