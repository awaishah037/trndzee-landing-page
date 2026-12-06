const videos = [
  {
    title: "Watch: 15 seconds of pure fun",
    poster: "/images/earworm-song-stuck-in-head.svg",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    title: "Watch: the joyride clip everyone shares",
    poster: "/images/octopus-three-hearts-blue-blood.svg",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
  {
    title: "Watch: a tiny escape, big laughs",
    poster: "/images/wombat-cube-poop.svg",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
];

export function VideoSection() {
  return (
    <section aria-label="Watch videos" className="py-8">
      <h2 className="text-2xl font-bold tracking-tight">▶ Watch</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <figure
            key={video.src}
            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-black shadow-sm"
          >
            <video
              controls
              preload="none"
              poster={video.poster}
              className="aspect-video w-full"
              src={video.src}
            />
            <figcaption className="bg-[var(--surface)] p-4 text-sm font-bold text-[var(--ink)]">
              {video.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
