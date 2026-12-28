import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How WORLDBUILDING handles local session storage and project brief sharing.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad">
          <div className="container narrow" style={{ display: "grid", gap: "20px" }}>
            <h1 className="heading-xl">Privacy</h1>
            <p className="body-copy">
              WORLDBUILDING keeps this website simple and under your control.
            </p>

            <div>
              <h2 className="heading-md">What is stored in your browser</h2>
              <p className="body-copy" style={{ marginTop: "8px" }}>
                Only the IDs of the services you choose in the plan builder are stored in your browser&apos;s{" "}
                <code>sessionStorage</code> so your selections stay with you as you move between pages. They clear automatically when your browser tab session ends.
              </p>
            </div>

            <div>
              <h2 className="heading-md">Project brief handoff</h2>
              <p className="body-copy" style={{ marginTop: "8px" }}>
                Details entered on the Contact page stay inside your browser while you prepare your brief. This site does not send your entries to a hidden backend, analytics tracker or third-party database. You choose whether to copy, download or share the prepared brief.
              </p>
            </div>

            <div>
              <h2 className="heading-md">Interactive demos</h2>
              <p className="body-copy" style={{ marginTop: "8px" }}>
                The examples on service pages use mock data only. They do not collect live customer records, staff location data or browser permissions.
              </p>
            </div>

            <div style={{ marginTop: "12px" }}>
              <Link href="/" className="pill pill-primary-dark">
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
