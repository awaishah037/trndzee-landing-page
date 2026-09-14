import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "What trendzee is and how the Watch Now gallery works.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="mt-8 space-y-5 text-sm leading-7 text-white/70">
      <h1 className="text-3xl font-bold tracking-tight text-white">About trendzee</h1>
      <p>
        trendzee is a branded content directory. The homepage and Watch Now page
        are part of this site. They are not a login form, payment page, or file
        download.
      </p>
      <p>
        On Watch Now, each category shows a title and image chosen by the site
        operator. Opening a category leaves trendzee and loads a third-party
        page. Those destinations are not hosted on this domain.
      </p>
      <p>
        This website is meant to be visited and shared as{" "}
        <strong className="font-semibold text-white">trendzee itself</strong>.
        It is not an open redirect or a public URL-shortening service.
      </p>
    </article>
  );
}
