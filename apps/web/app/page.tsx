import { skonsmonOpeningAnnouncement, skonsmonOpeningShort, skonsmonOpeningTime } from "@/lib/skonsmon-opening";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SocialLinks } from "@/components/social-links";
import { facilities, siteConfig } from "@/lib/site-config";
export const metadata = pageMetadata("/", siteConfig.title, siteConfig.description);
export default function Home() {
 return <><a className="skip-link" href="#main">Hoppa till innehållet</a><SiteHeader />
 <main id="main" tabIndex={-1}><div className="selector-main">
 <div className="selector-background" aria-hidden="true">
  <div className="selector-image selector-image-left"><Image src="/brand/hero-gym-left.jpeg" alt="" fill loading="eager" fetchPriority="high" sizes="(min-width: 640px) 58vw, 100vw" /></div>
  <div className="selector-image selector-image-right"><Image src="/brand/hero-gym-right.jpeg" alt="" fill sizes="(min-width: 640px) 58vw, 100vw" /></div>
 </div>
 <div className="selector-shade" />
 <div className="page-width relative z-10 py-14 sm:py-20">
 <div className="mx-auto max-w-4xl text-center"><p className="eyebrow">Ditt lokala gym</p><h1 className="selector-heading metal-text">Träna på dina villkor.<br/><span className="metal-secondary">Nära dig.</span></h1><p className="mt-6 text-base leading-7 text-white/75 sm:text-lg">Personliga gym i Timrå och Sundsvall. Träna i Sörberge idag. {skonsmonOpeningAnnouncement}</p><Link prefetch={false} href="/medlemskap" className="button button-light mt-8">Bli medlem</Link></div>
 <div id="valj-anlaggning" className="mx-auto mt-12 max-w-4xl scroll-mt-6"><div className="mb-4 flex items-center gap-4"><span className="h-px flex-1 bg-white/20"/><h2 className="eyebrow text-xs">Välj anläggning</h2><span className="h-px flex-1 bg-white/20"/></div>
 <div className="grid gap-4 md:grid-cols-2">{facilities.map((f,i)=><Link prefetch={false} key={f.slug} href={`/${f.slug}`} className="facility-choice group"><div className="flex items-center justify-between"><span className="eyebrow text-white/60">{f.area}</span><span className="text-sm text-white/65">0{i+1}</span></div><h3 className="metal-text mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{f.name}</h3><p className="mt-4 text-sm leading-6 text-white/75">{f.slug === "skonsmon" ? `Öppnar ${skonsmonOpeningShort} kl. ${skonsmonOpeningTime} · Besök utan bokning` : "Öppet 06–23 · Prova ett pass gratis"}</p><div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5"><span className="text-sm font-medium">Utforska {f.name}</span><span className="choice-arrow" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M6 18 18 6M6 6h12v12" /></svg></span></div></Link>)}</div>
 </div><p className="mt-8 text-center text-xs leading-5 text-white/70">Bildmontage av IW nära.</p>
 </div></div><section className="page-width py-14" aria-labelledby="home-about"><h2 id="home-about" className="text-2xl font-semibold">Ditt lokala gym i Sörberge och Skönsmon</h2><p className="body-copy mt-5 max-w-3xl">På IW nära kombinerar vi friheten i ett obemannat gym med personlig hjälp. Du låser upp med din app och får stöd av utbildade personliga tränare inom träning och kost. Vi handplockar utrustningen och skapar rena, mysiga gym där du ska känna dig hemma.</p><p className="body-copy mt-4 max-w-3xl">I Sörberge är du välkommen att prova ett gratis träningspass och få hjälp att komma igång. {siteConfig.openingUpdates}</p><SocialLinks /><div className="mt-7 flex flex-wrap gap-3"><Link prefetch={false} className="button button-light" href="/medlemskap">Välj medlemskap</Link><Link prefetch={false} className="button" href="/butik">Till butiken</Link><Link prefetch={false} className="button" href="/faq">Alla vanliga frågor</Link></div></section></main><SiteFooter /></>;
}
