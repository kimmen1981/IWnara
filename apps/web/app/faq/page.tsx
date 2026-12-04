import { skonsmonOpeningAnnouncement } from "@/lib/skonsmon-opening";
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { FacilityFaq } from '@/components/facility-faq';
import { facilities } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata("/faq", "Vanliga frågor om gym och medlemskap | IW Nära", "Priser, öppettider och medlemskap på IW Nära i Sörberge och Skönsmon. Läs om provträning, appaccess och vår öppning i Sundsvall.");
export default function FaqPage() {
  return <><a className="skip-link" href="#main">Hoppa till innehållet</a><SiteHeader /><main id="main" tabIndex={-1}><div className="page-width pt-12"><h1 className="metal-text text-4xl font-semibold sm:text-5xl">Vanliga frågor</h1><p className="body-copy mt-5">Här svarar vi på frågor om Sörberge och våra medlemskap. {skonsmonOpeningAnnouncement} Vi har samlat svar om förbokning och den nya anläggningen på Skönsmons egen sida.</p><Link prefetch={false} className="button button-lime mt-6" href="/skonsmon#faq">Frågor om Skönsmon</Link></div><FacilityFaq facility={facilities[0]} /></main><SiteFooter /></>;
}
