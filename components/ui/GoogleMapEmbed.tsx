import { getSiteContent } from "@/lib/content";
import { getMapEmbedUrl } from "@/lib/site";

type GoogleMapEmbedProps = {
  className?: string;
};

export function GoogleMapEmbed({ className = "" }: GoogleMapEmbedProps) {
  const site = getSiteContent();

  return (
    <div className={`map-embed-frame ${className}`.trim()}>
      <iframe
        src={getMapEmbedUrl()}
        title={site.location.mapTitle}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="fullscreen"
        allowFullScreen
        className="map-embed-iframe"
      />
    </div>
  );
}
