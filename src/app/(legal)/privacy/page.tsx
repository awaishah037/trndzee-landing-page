import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How StoryBuzz handles information on this site.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">Privacy Policy</h1>
      <p>Last updated: December 6, 2026</p>
      <p>
        StoryBuzz is a public article website publishing stories,
        entertainment, lifestyle, and viral content. This policy explains
        what information is processed when you visit.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Information we process</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Standard server and hosting logs (such as IP address, browser, and
          the page requested) may be collected by our host to operate and
          secure the site.
        </li>
        <li>
          The admin panel uses an authenticated session. That login is only
          for the site operator, not for public visitors.
        </li>
      </ul>
      <h2 className="pt-2 text-lg font-semibold text-white">Advertising</h2>
      <p>
        This site shows advertising provided by third-party ad networks.
        Those networks may use cookies and similar technologies to serve
        and measure ads, including based on your visits to this and other
        websites. You can control cookies through your browser settings.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Third-party sites</h2>
      <p>
        Links and advertisements may lead to other sites. Their privacy
        practices apply after you leave StoryBuzz. We do not control those
        pages.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Contact</h2>
      <p>
        For privacy questions, contact the operator of this website through
        the channel published with the live domain.
      </p>
    </article>
  );
}
