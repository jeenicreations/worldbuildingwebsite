import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { FOOTER_GROUPS, siteConfig } from "@/data/site";

export function SiteFooter() {
  const hasEmail = Boolean(siteConfig.email.trim());
  const hasPhone = Boolean(siteConfig.phone.trim());
  const hasWhatsapp = Boolean(siteConfig.whatsappNumber.replace(/\D/g, ""));
  const hasSocial = siteConfig.socialLinks.length > 0;
  const hasAnyChannel = hasEmail || hasPhone || hasWhatsapp || hasSocial;

  return (
    <footer className="site-footer" id="contact-footer">
      <div className="container">
        <div style={{ maxWidth: "680px" }}>
          <h2 className="heading-xl" style={{ color: "var(--cream)" }}>
            What would you like to build?
          </h2>
          <div style={{ marginTop: "28px" }}>
            <Link href="/contact" className="pill pill-primary-cream pill-lg">
              <span>Start a project</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <BrandMark tone="cream" size={28} />
            <p
              style={{
                marginTop: "16px",
                maxWidth: "34ch",
                color: "rgba(243, 238, 220, 0.74)",
                fontSize: "15px",
                lineHeight: 1.5,
              }}
            >
              Websites, apps, software and marketing for business owners. Built for India and global clients.
            </p>

            {hasAnyChannel && (
              <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {hasEmail && (
                  <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--cream)" }}>
                    {siteConfig.email}
                  </a>
                )}
                {hasPhone && (
                  <a href={`tel:${siteConfig.phone}`} style={{ color: "var(--cream)" }}>
                    {siteConfig.phone}
                  </a>
                )}
                {hasWhatsapp && (
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "var(--cream)" }}
                  >
                    WhatsApp
                  </a>
                )}
                {hasSocial && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                    {siteConfig.socialLinks.map((social) => (
                      <a
                        key={social.url}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "var(--cream)" }}
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h3
                className="utility-label"
                style={{ color: "rgba(243, 238, 220, 0.6)", margin: 0 }}
              >
                {group.title}
              </h3>
              <ul className="footer-link-list">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginTop: "40px",
            paddingTop: "20px",
            borderTop: "1px solid var(--border-light)",
            fontSize: "13px",
            color: "rgba(243, 238, 220, 0.68)",
          }}
        >
          <span>WORLDBUILDING</span>
          <a
            href="#top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "44px",
              color: "var(--cream)",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
