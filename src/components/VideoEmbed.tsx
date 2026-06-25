import type { Film } from "@/lib/data/films";

export function VideoEmbed({ film }: { film: Pick<Film, "provider" | "videoId" | "title"> }) {
  const src =
    film.provider === "youtube"
      ? `https://www.youtube.com/embed/${film.videoId}?rel=0`
      : `https://player.vimeo.com/video/${film.videoId}`;
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-ink">
      <iframe
        src={src}
        title={film.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
