import Image from "next/image";

const reviewUrl = "https://g.page/r/CTA9kbm2AFFxEAE/review";
const mapsUrl = "https://www.google.com/maps/place//@62.5127827,17.3759939,17z/data=!3m1!4b1!4m3!3m2!1s0x4664f52094888fb7:0x715100b6b9913d30!12e1?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D";

export function SorbergeReviews() {
  return (
    <section id="recensioner" aria-labelledby="review-heading" className="page-width pb-16 sm:pb-20">
      <div className="grid items-center gap-8 rounded-lg border border-line bg-surface p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-10">
        <div>
          <p className="eyebrow text-muted">IW Nära · Sörberge</p>
          <h2 id="review-heading" className="mt-4 text-3xl font-semibold tracking-tight">Hur trivs du hos oss?</h2>
          <p className="body-copy mt-4 max-w-xl">
            Har du tränat hos oss i Sörberge? Berätta gärna hur du upplevde gymmet. Din recension hjälper andra att hitta hit och hjälper oss att förstå vad vi gör bra och vad vi kan göra bättre.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a className="button button-lime" href={reviewUrl}>Skriv en recension på Google</a>
            <a className="nav-link text-sm" href={mapsUrl}>Hitta oss på Google Maps ↗</a>
          </div>
        </div>
        <a href={reviewUrl} className="flex w-fit flex-col items-center gap-3 text-center text-sm text-muted" aria-label="Öppna Google-recensioner för IW Nära Sörberge">
          <span className="rounded-lg bg-white p-3">
            <Image src="/facilities/sorberge-review-qr.png" alt="QR-kod till IW Nära Sörberges Google-recensioner" width={132} height={132} unoptimized className="block h-[132px] w-[132px]" />
          </span>
          <span>Skanna med mobilkameran</span>
        </a>
      </div>
    </section>
  );
}
