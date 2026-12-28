import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad">
          <div className="container narrow" style={{ display: "grid", gap: "18px" }}>
            <span className="utility-label" style={{ color: "var(--body-grey)" }}>
              404
            </span>
            <h1 className="heading-xl">Page not found.</h1>
            <p className="body-copy">
              That link may have moved or does not exist. Head back home or open the service builder.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "8px" }}>
              <Link href="/" className="pill pill-primary-dark pill-lg">
                Back to home
              </Link>
              <Link href="/plan" className="pill pill-secondary pill-lg">
                Build my plan
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
