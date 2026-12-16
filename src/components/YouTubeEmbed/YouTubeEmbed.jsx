import { useState } from "react";
import { trackEvent } from "../../utils/analytics";
import "./YouTubeEmbed.css";

function YouTubeEmbed({ videoId, title }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
  );

  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

  const handleThumbFallback = () => {
    const fallback = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    if (thumbSrc !== fallback) {
      setThumbSrc(fallback);
    }
  };

  const handleThumbLoad = (e) => {
    if (e.currentTarget.naturalWidth <= 120) {
      handleThumbFallback();
    }
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    window.dispatchEvent(new Event("luzfija:pause-audio"));
    trackEvent("play_youtube", {
      video_id: videoId,
      video_title: title,
    });
    setIsLoaded(true);
  };

  return (
    <div
      className="yt-embed-box"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="yt-embed-frame">
        {isLoaded ? (
          <iframe
            className="yt-embed-iframe"
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="yt-embed-facade"
            onClick={handlePlay}
            aria-label={`PLAY // YOUTUBE — ${title}`}
          >
            <img
              className="yt-embed-thumb"
              src={thumbSrc}
              alt={title}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              onLoad={handleThumbLoad}
              onError={handleThumbFallback}
            />
            <span className="yt-embed-scanlines" aria-hidden="true" />
            <span className="yt-embed-play" aria-hidden="true">
              <span className="yt-embed-play-icon">▶</span>
              <span className="yt-embed-play-label">PLAY // YOUTUBE</span>
            </span>
          </button>
        )}
      </div>

      <div className="yt-embed-bar">
        <span className="yt-embed-caption">REC ● {title}</span>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="yt-embed-external"
        >
          VER EN YOUTUBE ↗
        </a>
      </div>
    </div>
  );
}

export default YouTubeEmbed;
