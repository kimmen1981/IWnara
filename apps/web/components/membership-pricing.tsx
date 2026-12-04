import { skonsmonOpeningAnnouncement } from "@/lib/skonsmon-opening";
import Link from "next/link";
import { membershipUrl, prepaidMemberships, primaryMemberships, trialUrl } from "@/lib/membership";

export function MembershipPricing({ mainHeading = false }: { mainHeading?: boolean }) {
  const Heading = mainHeading ? "h1" : "h2";
  const CardHeading = mainHeading ? "h2" : "h3";
  const ProductHeading = mainHeading ? "h3" : "h4";
  return <section id="medlemskap" className="membership-pricing border-y border-line bg-surface py-16 sm:py-20" aria-labelledby="membership-heading">
    <div className="page-width">
      <p className="eyebrow text-muted">Medlemskap · Sörberge</p>
      <Heading id="membership-heading" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Välj medlemskapet som passar dig</Heading>
      <p className="body-copy mt-5">Träna från 299 kr/mån med autogiro. Enkelt, tydligt och utan krångel.</p>
      <div className="pricing-primary mt-10 grid gap-5 lg:grid-cols-3">
        {primaryMemberships.map(m => <article key={m.id} className={`membership-card pricing-card ${m.featured ? "pricing-featured" : ""}`}>
          <p className={`pricing-label ${m.featured ? "pricing-badge" : "text-muted"}`}>{m.label}</p>
          <CardHeading className="mt-6 text-xl font-semibold">{m.name}</CardHeading>
          <p className="mt-6"><strong className="text-4xl font-semibold tracking-tight">{m.price.split(" ")[0]}</strong><span className="ml-2 text-muted">kr/mån</span></p>
          <p className="mt-5 text-sm leading-6 text-muted">{m.description}</p>
          <ul className="my-7 space-y-3 text-sm leading-6">{m.details.map(detail => <li key={detail} className={`flex gap-3 ${detail.includes("bindningstid") ? "text-muted" : ""}`}><span aria-hidden="true" className="text-muted">✓</span>{detail}</li>)}</ul>
          <a href={membershipUrl(m.id)} className={`button ${m.featured ? "button-lime" : "button-light"} mt-auto w-full`} aria-label={`Bli medlem – ${m.id === "discount" ? m.label : m.name}, ${m.price}`}>Bli medlem</a>
        </article>)}
      </div>
      <p className="mt-6 text-sm leading-6 text-muted">Du kommer direkt till valt medlemskap i GymControl. Kontrollera villkoren och slutför köpet där.</p>
      <section className="mt-14 border-t border-line pt-10" aria-labelledby="prepaid-heading">
        <CardHeading id="prepaid-heading" className="text-2xl font-semibold">Vill du hellre betala hela perioden direkt?</CardHeading>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{prepaidMemberships.map(m => <article key={m.id} className="membership-card flex min-w-0 flex-col">
          <ProductHeading className="text-base font-medium">{m.name}</ProductHeading><p className="mt-5 text-2xl font-semibold">{m.price}</p><p className="mt-2 mb-6 text-sm leading-6 text-muted">{m.detail}</p><a className="button mt-auto w-full" href={membershipUrl(m.id)} aria-label={`${m.button} – ${m.name}, ${m.price}`}>{m.button}</a>
        </article>)}</div>
      </section>
      <div className="pricing-trial mt-10 rounded-lg border border-line p-6 sm:p-8"><div><CardHeading className="text-xl font-semibold">Prova på IW Nära</CardHeading><p className="mt-3 text-sm leading-6 text-muted">Första passet bjuder vi på. Registrera din provträning i Sörberge direkt i GymControl.</p></div><a className="button button-light shrink-0" href={trialUrl}>Prova på IW Nära</a></div>
      <p className="mt-6 text-sm leading-6 text-muted">{skonsmonOpeningAnnouncement} <Link prefetch={false} className="underline underline-offset-4" href="/skonsmon#forboka">Förboka Skönsmon för 299 kr/mån.</Link></p>
    </div>
  </section>;
}
