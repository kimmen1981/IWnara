// Product links supplied by IW Nära, checked on 2026-10-08.
// Never include a session ID: each visitor must start their own checkout session.
const gymControlUrl = "https://www.gymcontrol.se/global/webshop/index.php?uid=9452&action=membership";
export const gymControlCardIds = {
  annual: 14,
  flex: 1,
  // Intentionally retained as requested: ID 9 currently shows the prepaid year,
  // not the monthly discount plan. Owner must confirm the correct ID before release.
  discount: 9,
  "year-adult": 2,
  "year-discount": 9,
  "half-year": 6,
  month: 15,
  "ten-visits": 5,
  single: 4,
  trial: 10,
} as const;
export type MembershipId = keyof typeof gymControlCardIds;
export function membershipUrl(id: MembershipId) {
  return `${gymControlUrl}&membershipid=${gymControlCardIds[id]}&linkcart=y&unique=yes`;
}
export const trialUrl = membershipUrl("trial");

export const primaryMemberships = [
  { id: "annual", label: "Mest populärt", name: "Vuxen – 12 månader", price: "299 kr/mån", description: "Vårt bästa pris för dig som tränar regelbundet.", details: ["Tillgång till gymmet", "Betalas med autogiro", "12 månaders bindningstid"], featured: true },
  { id: "flex", label: "Flexibelt", name: "Vuxen – obundet", price: "349 kr/mån", description: "För dig som vill ha full flexibilitet.", details: ["Ingen bindningstid", "1 månads uppsägningstid", "Betalas med autogiro"], featured: false },
  { id: "discount", label: "Student · Ungdom · Pensionär", name: "Obundet medlemskap", price: "299 kr/mån", description: "Ett förmånligare medlemskap för student, ungdom och pensionär.", details: ["Ingen bindningstid", "1 månads uppsägningstid", "Gäller mot uppvisande av giltigt underlag"], featured: false },
] as const;
export const prepaidMemberships = [
  { id: "year-adult", name: "Helår vuxen", price: "3 500 kr", detail: "Ordinarie helårskort. Motsvarar cirka 292 kr/mån", button: "Köp helårskort" },
  { id: "year-discount", name: "Helår student / ungdom / pensionär", price: "2 500 kr", detail: "Rabatterat helårskort mot giltigt underlag. Motsvarar cirka 208 kr/mån", button: "Köp helårskort" },
  { id: "half-year", name: "Halvår vuxen", price: "2 000 kr", detail: "Motsvarar cirka 333 kr/mån", button: "Köp halvårskort" },
  { id: "month", name: "Månadskort – direktbetalning", price: "449 kr", detail: "En enskild månad utan löpande autogiro", button: "Köp månadskort" },
  { id: "ten-visits", name: "10-kort", price: "699 kr", detail: "10 träningstillfällen – giltigt i 1 år. 69,90 kr per träning.", button: "Köp 10-kort" },
  { id: "single", name: "Engångsträning", price: "99 kr", detail: "Ett träningsbesök", button: "Köp engångsträning" },
] as const;
export const membershipOptions = [
  ...primaryMemberships.map(m => ({ id: m.id, name: m.id === "discount" ? "Student / Ungdom / Pensionär – obundet" : m.name, price: m.price, detail: m.details.join(" · ") })),
  ...prepaidMemberships,
];
export const bookingSubject = "bokning av medlemskap i Skönsmon";
export const bookingConfirmation = "Tack! Vi har tagit emot din intresseanmälan. Vi kontaktar dig inför öppningen av IW Nära Skönsmon.";
