import type { FormEvent, ReactNode } from "react";

const EMAIL = "bookkeeping@mpfinancialservice.com";

const NAVY = "#001F3F";
const GOLD = "#C9A961";
const CREAM = "#FAFAF8";
const SAND = "#F5F3F0";
const BORDER = "#E5E7EB";

const services = [
  {
    title: "Monthly Bookkeeping & Bank Reconciliation",
    text: "Accurate, up-to-date books every month across every account.",
  },
  {
    title: "QuickBooks Setup, Cleanup & Migration",
    text: "Online or Desktop, built right from day one, or fixed if it isn't.",
  },
  {
    title: "Financial Statement Preparation",
    text: "Clear monthly P&L and balance sheet reporting you can act on.",
  },
  {
    title: "Accounts Payable & Receivable",
    text: "Bills paid on time, invoices tracked, cash flow kept visible.",
  },
  {
    title: "Payroll Coordination",
    text: "Support alongside ADP, Gusto, or QuickBooks Payroll.",
  },
  {
    title: "Tax-Ready, Year-Round",
    text: "Books kept clean and current so tax season holds no surprises.",
  },
];

const team = [
  { name: "Nathan L. Palfreyman", photo: "/images/founder-nathan.png" },
  { name: "Zane J. Miller", photo: "/images/founder-zane.png" },
];

const certifications = [
  { src: "/images/cert-qbo.png", alt: "Intuit QuickBooks Online Certified ProAdvisor" },
  { src: "/images/cert-advanced-qbo.png", alt: "Intuit Advanced QuickBooks Online Certified ProAdvisor" },
  { src: "/images/cert-payroll.png", alt: "Intuit QuickBooks Payroll Certified ProAdvisor" },
];

const needs = [
  "Monthly bookkeeping",
  "QuickBooks setup, cleanup or migration",
  "Financial statements",
  "Accounts payable and receivable",
  "Payroll coordination",
  "Getting tax-ready",
  "Not sure yet",
];

/** Full-width sections: side padding grows with the screen, capped only on very wide monitors. */
const wide = "mx-auto w-full max-w-[2000px] px-6 sm:px-10 lg:px-[5vw]";

const focusRing = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#C9A961]";
const goldButton = `bg-[#C9A961] hover:bg-[#DBC07F] active:bg-[#B8964B] text-[#001F3F] font-bold transition-colors ${focusRing}`;
const field = `block w-full rounded border border-[#6B7A8A] bg-white px-3.5 text-[17px] text-[#001F3F] ${focusRing}`;
const label = "mb-1.5 block font-bold";

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-[32px] font-bold leading-tight" style={{ color: NAVY }}>
        {children}
      </h2>
      <div className="mx-auto mt-3.5 h-[3px] w-14 rounded-full" style={{ backgroundColor: GOLD }} />
    </div>
  );
}

/** Opens the visitor's email app with their answers filled in. */
function sendRequest(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = ["Name", "Business", "Email", "Service", "Best times to talk"]
    .map(key => `${key}: ${data.get(key) || "(blank)"}`)
    .join("\r\n");
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Free consultation request",
  )}&body=${encodeURIComponent(body)}`;
}

export default function Home() {
  return (
    <div className="min-h-screen text-[17px] leading-relaxed" style={{ backgroundColor: CREAM, color: "#374151" }}>
      {/* ===== HEADER ===== */}
      <header className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 ${wide}`}>
        <a href="/" className={`flex items-center gap-3.5 ${focusRing}`} style={{ color: NAVY }}>
          <img src="/images/mp-logo.png" alt="" className="h-[53px] w-[52px]" />
          <span className="font-serif text-lg font-bold leading-tight">M&amp;P Financial Services, LLC</span>
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-[26px] text-base font-bold" style={{ color: NAVY }}>
          {[
            ["Services", "#services"],
            ["Team", "#team"],
            ["Pricing", "#pricing"],
            ["Contact us", "#contact"],
          ].map(([text, href]) => (
            <a key={href} href={href} className={`py-2.5 hover:text-[#7A5E1E] ${focusRing}`}>
              {text}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* ===== HERO ===== */}
        <section className="relative overflow-hidden">
          <img
            src="/images/hero-bg.jpeg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[50%_78%]"
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(250, 250, 248, 0.55)" }} />
          <div className="relative mx-auto max-w-3xl px-6 pb-32 pt-26 text-center">
            <p className="mb-3 font-serif text-2xl font-bold leading-tight" style={{ color: "#6B5118" }}>
              Grow Your Business.
            </p>
            <h1
              className="mb-[30px] font-serif text-[32px] font-bold leading-tight sm:text-[44px]"
              style={{ color: NAVY }}
            >
              Your Books. Clear.
              <br />
              Accurate. Simple.
            </h1>
            <a
              href="#contact"
              className={`inline-block rounded-lg px-[26px] py-[15px] text-base leading-tight ${goldButton}`}
            >
              Schedule a Free Consultation
            </a>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section id="services" className={`py-18 ${wide}`}>
          <SectionTitle>Our Services</SectionTitle>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {services.map(({ title, text }) => (
              <div key={title} className="rounded-xl border bg-white p-6 lg:p-8" style={{ borderColor: BORDER }}>
                <h3 className="mb-2.5 font-serif text-lg font-bold leading-snug" style={{ color: NAVY }}>
                  {title}
                </h3>
                <p className="text-base">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== TEAM ===== */}
        <section id="team" style={{ backgroundColor: SAND }}>
          <div className={`py-18 ${wide}`}>
            <SectionTitle>Meet Us</SectionTitle>
            <p className="mb-8 mt-4 text-center">Two accounting graduates dedicated to your success</p>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[4vw]">
              <div className="flex justify-center gap-5 sm:gap-7">
                {team.map(({ name, photo }) => (
                  <figure key={name} className="min-w-0 max-w-[460px] flex-1">
                    <img
                      src={photo}
                      alt={name}
                      loading="lazy"
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                    <figcaption className="mt-3 text-center font-serif font-bold leading-snug" style={{ color: NAVY }}>
                      {name}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div
                className="space-y-3.5 rounded-xl border bg-white px-7 py-8 text-base lg:p-10"
                style={{ borderColor: BORDER }}
              >
                <h3 className="text-center font-serif text-[22px] font-bold" style={{ color: NAVY }}>
                  Our Mission Statement
                </h3>
                <p>
                  At M&amp;P Financial Services, our mission is to provide small business owners with accurate,
                  organized, and affordable bookkeeping, without the high rates.
                </p>
                <p>
                  We started M&amp;P after seeing owners struggle with scattered spreadsheets, mismatched records, and
                  tax-time stress. With our accounting education, professional experience, and two sets of eyes
                  reviewing your books, we bring clarity and precision to your finances.
                </p>
                <p>
                  We treat your business like our own, giving you clean records, clear financial insights, and peace of
                  mind so you can focus on what you do best: running your business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PRICING ===== */}
        <section id="pricing" className="text-white" style={{ backgroundColor: NAVY }}>
          <div className={`grid items-center gap-8 py-18 text-center lg:grid-cols-2 lg:gap-[4vw] lg:text-left ${wide}`}>
            <div>
              <h2 className="font-serif text-[32px] font-bold leading-tight">Pricing</h2>
              <div className="mx-auto mt-3.5 h-[3px] w-14 rounded-full lg:mx-0" style={{ backgroundColor: GOLD }} />
              <p className="mt-4">Transparent pricing based on your needs</p>
              <p className="mt-3 text-base" style={{ color: "#D5DDE6" }}>
                Pricing varies based on the services you request and the complexity of your needs. Contact us for a
                personalized quote.
              </p>
            </div>
            <p className="rounded-xl border-2 px-6 py-9 text-center font-serif font-bold" style={{ borderColor: GOLD }}>
              <span className="block text-xl leading-snug">Our services start as low as</span>{" "}
              <span className="mt-1 block whitespace-nowrap text-[28px] leading-tight sm:text-[44px] xl:text-[54px]" style={{ color: GOLD }}>
                $149 per month.
              </span>
            </p>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact" style={{ backgroundColor: SAND }}>
          <div className={`grid items-center gap-8 py-18 lg:grid-cols-2 lg:gap-[4vw] ${wide}`}>
            <div>
              <SectionTitle>Ready to Get Started?</SectionTitle>
              <p className="mx-auto mb-5 mt-4 max-w-[520px] text-center">
                Let's talk about your bookkeeping and how we can help. Schedule a free consultation with us.
              </p>
              <div className="flex flex-wrap justify-center gap-x-12 gap-y-3 text-center">
                <div>
                  <span className="block text-[15px] leading-snug">Call</span>
                  <a
                    href="tel:+12085146971"
                    className={`inline-block py-2 font-bold underline underline-offset-4 ${focusRing}`}
                    style={{ color: NAVY }}
                  >
                    (208) 514-6971
                  </a>
                </div>
                <div>
                  <span className="block text-[15px] leading-snug">Email</span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className={`inline-block break-all py-2 font-bold underline underline-offset-4 ${focusRing}`}
                    style={{ color: NAVY }}
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <form
              onSubmit={sendRequest}
              className="space-y-[18px] rounded-xl border bg-white p-7 text-base lg:p-9"
              style={{ borderColor: BORDER, color: NAVY }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="f-name" className={label}>
                    Your name
                  </label>
                  <input id="f-name" name="Name" type="text" autoComplete="name" required className={`h-12 ${field}`} />
                </div>
                <div>
                  <label htmlFor="f-business" className={label}>
                    Business name
                  </label>
                  <input
                    id="f-business"
                    name="Business"
                    type="text"
                    autoComplete="organization"
                    className={`h-12 ${field}`}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="f-email" className={label}>
                  Email
                </label>
                <input
                  id="f-email"
                  name="Email"
                  type="email"
                  autoComplete="email"
                  required
                  className={`h-12 ${field}`}
                />
              </div>
              <div>
                <label htmlFor="f-service" className={label}>
                  What do you need?
                </label>
                <select id="f-service" name="Service" className={`h-12 ${field}`}>
                  {needs.map(need => (
                    <option key={need}>{need}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="f-times" className={label}>
                  Best times to talk
                </label>
                <textarea id="f-times" name="Best times to talk" rows={2} className={`py-3 ${field}`} />
              </div>
              <button
                type="submit"
                className={`min-h-[54px] w-full cursor-pointer rounded px-7 py-3.5 leading-tight ${goldButton}`}
              >
                Email my request
              </button>
              <p className="text-sm" style={{ color: "#4B5B6C" }}>
                Opens in your email app. Please leave out account numbers and passwords.
              </p>
            </form>
          </div>
        </section>

        {/* ===== CERTIFICATIONS ===== */}
        <section aria-label="Certifications" className="flex justify-center gap-[22px] px-6 py-11">
          {certifications.map(({ src, alt }) => (
            <img key={src} src={src} alt={alt} loading="lazy" className="h-[100px] w-[92px]" />
          ))}
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="text-sm" style={{ backgroundColor: NAVY, color: "#D5DDE6" }}>
        <p className={`py-5 ${wide}`}>&copy; 2026 M &amp; P Financial Services. All rights reserved.</p>
      </footer>
    </div>
  );
}
