import { skonsmonOpeningAnnouncement } from "@/lib/skonsmon-opening";
import Image from "next/image";
import { facilities } from "@/lib/site-config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MembershipPricing } from "@/components/membership-pricing";
import { MembershipFlow } from "@/components/membership-flow";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/medlemskap", "Medlemskap & priser – gym från 299 kr/mån | IW Nära", `Träna i Sörberge, Timrå, från 299 kr/mån. Välj autogiro, obundet medlemskap eller direktbetalning. ${skonsmonOpeningAnnouncement}`);
export default async function MembershipPage({ searchParams }: { searchParams: Promise<{ start?: string }> }) {
  const { start } = await searchParams;
  return <><a className="skip-link" href="#main">Hoppa till innehållet</a><SiteHeader /><main id="main" tabIndex={-1} className="membership-page"><MembershipPricing mainHeading /><div className="page-width py-8 sm:py-14"><div className="booking-layout"><section className="booking-intro"><div className="relative z-10"><p className="eyebrow">Din träning börjar här</p><h2 className="booking-heading">Vi gör plats<br />för <em>dig.</em></h2><p className="body-copy mt-6">Din första träning. Din nästa vana. Vi hjälper dig att hitta en start som känns rätt.</p><p className="mt-8 text-sm leading-7 text-muted">Registrera dig själv i GymControl eller få personlig hjälp av oss. Du väljer.</p><p className="mt-6 text-sm leading-7 text-muted">Sörberge är öppet alla dagar 06–23. {skonsmonOpeningAnnouncement} När Skönsmon har öppnat kan du träna dygnet runt.</p></div><Image src="/brand/sorberge.jpg" alt="Träningsmiljön i Sörberge" width={1200} height={900} className="booking-image" sizes="(min-width: 900px) 45vw, 100vw" /></section><MembershipFlow gymChoices={facilities.map(({ slug, name }) => ({ slug, name }))} key={start || "self"} initialIntent={start === "trial" ? "intro" : "self"} emailEnabled={Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM)} /></div></div></main><SiteFooter /></>;
}
