import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the StoryBuzz website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">Terms of Use</h1>
      <p>Last updated: December 6, 2026</p>
      <p>
        By using StoryBuzz you agree to these terms. If you do not agree,
        do not use the site.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">What this site is</h2>
      <p>
        StoryBuzz publishes original articles about stories, entertainment,
        lifestyle, and viral topics, supported by advertising. Content is
        general information and entertainment, not professional advice.
        This site is not a public URL shortener, open redirect, or bulk
        link-masking service.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Acceptable use</h2>
      <p>You may not use StoryBuzz to:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>send spam, phishing, malware, or deceptive messages</li>
        <li>hide a destination in order to evade filters or abuse reports</li>
        <li>violate applicable law or another person&apos;s rights</li>
      </ul>
      <h2 className="pt-2 text-lg font-semibold text-white">Advertisements and links</h2>
      <p>
        Advertisements and linked sites are not operated by StoryBuzz. We
        do not guarantee their content, safety, or availability. Follow
        those sites&apos; own terms after you leave.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Changes</h2>
      <p>
        We may update these terms or remove content at any time. Continued
        use of the site after a change means you accept the updated terms.
      </p>
    </article>
  );
}
