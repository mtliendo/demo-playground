function videoSource(value?: string) {
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const path = url.pathname.split("/").filter(Boolean);
  const host = url.hostname.replace(/^www\./, "");
  if (host === "youtube.com" || host === "youtu.be" || host === "youtube-nocookie.com") {
    const id = host === "youtu.be" ? path[0] : path[0] === "watch" ? url.searchParams.get("v") : path[1];
    return id && /^[\w-]{11}$/.test(id)
      ? { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${id}` }
      : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = path[0] === "video" ? path[1] : path[0];
    if (!id || !/^\d+$/.test(id)) return null;
    const hash = url.searchParams.get("h") ?? (path[0] === "video" ? undefined : path[1]);
    const suffix = hash && /^[a-z\d]+$/i.test(hash) ? `?h=${hash}` : "";
    return { kind: "embed", src: `https://player.vimeo.com/video/${id}${suffix}` };
  }
  return /\.mp4$/i.test(url.pathname) ? { kind: "file", src: url.href } : null;
}

export function DemoWalkthrough({ title, video }: { title: string; video?: string }) {
  const source = videoSource(video);

  return (
    <section className="mt-12" aria-labelledby="walkthrough-heading">
      <h2 id="walkthrough-heading" className="h2">Walkthrough</h2>
      <div className="mt-4 aspect-video overflow-hidden rounded-[12px] border border-line bg-bg-card">
        {source?.kind === "embed" ? (
          <iframe
            className="size-full"
            src={source.src}
            title={`${title} walkthrough`}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : source?.kind === "file" ? (
          <video className="size-full bg-black" controls playsInline preload="metadata" aria-label={`${title} walkthrough`}>
            <source src={source.src} type="video/mp4" />
            <a href={source.src}>Open the walkthrough video</a>
          </video>
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 p-4 text-center">
            <span aria-hidden className="grid size-10 place-items-center rounded-full border border-line text-accent-ink sm:size-12">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="m9 5 11 7-11 7z" />
              </svg>
            </span>
            <p className="font-medium text-ink">Walkthrough video coming soon</p>
            <p className="text-[14px] leading-5 text-ink-muted">
              See the app in action and learn how to get started in about two minutes.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
