import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How trendzee handles information on this site.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">Privacy Policy</h1>
      <p>Last updated: August 20, 2026</p>
      <p>
        trendzee is a public content directory. The homepage and Watch Now gallery
        are marketing pages. When you choose a category, you leave this site and
        open a destination published by the site operator.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Information we process</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Standard server and hosting logs (such as IP address, browser, and the
          page requested) may be collected by our host to operate and secure the
          site.
        </li>
        <li>
          The admin panel uses an authenticated session. That login is only for
          the site operator, not for public visitors.
        </li>
        <li>
          Images and titles shown in the gallery are uploaded by the operator and
          stored with our database and file host.
        </li>
      </ul>
      <h2 className="pt-2 text-lg font-semibold text-white">Third-party sites</h2>
      <p>
        Destination links are owned by other sites. Their privacy practices apply
        after you leave trendzee. We do not control those pages.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-white">Contact</h2>
      <p>
        For privacy questions, contact the operator of this website through the
        channel published with the live domain.
      </p>
    </article>
  );
}
