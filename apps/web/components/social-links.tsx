import { siteConfig } from "@/lib/site-config";

export function SocialLinks() {
  return <div className="mt-5 flex flex-wrap gap-3">
    {siteConfig.socials.map(social => <a key={social.name} href={social.href}
      aria-label={`Följ IW Nära på ${social.name}`}
      className="inline-flex min-h-12 items-center gap-3 rounded-md border border-white/25 px-4 py-3 text-sm text-foreground transition-colors hover:bg-white/10">
      <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" className="shrink-0">
        {social.name === "Instagram" ? <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </g> : <path fill="currentColor" d="M22 12a10 10 0 1 0-11.563 9.879v-6.988H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.772-1.63 1.563V12h2.773l-.443 2.89h-2.33v6.989A10.003 10.003 0 0 0 22 12Z" />}
      </svg>{social.name}
    </a>)}
  </div>;
}
