import { useState, useRef, useEffect } from "react";
import vespucioMp3 from "../../assets/mp3/01 Vespucio.mp3";
import pactoMp3 from "../../assets/mp3/04 Pacto.mp3";
import gifReproductor01 from "../../assets/GIF/gif_reproductor01.gif";
import gifReproductor02 from "../../assets/GIF/gif_reproductor02.gif";
import gifReproductor03 from "../../assets/GIF/gif_reproductor03.gif";
import gifReproductor04 from "../../assets/GIF/gif_reproductor04.gif";
import gifReproductor05 from "../../assets/GIF/gif_reproductor05.gif";
import { trackEvent } from "../../utils/analytics";
import "./MusicPlayer.css";

const TRACKS = [
  {
    id: "vespucio",
    label: "VESPUCIO",
    title: "LUZFIJA — VESPUCIO",
    src: vespucioMp3,
  },
  {
    id: "otra-ciudad",
    label: "OTRA CIUDAD",
    title: "LUZFIJA — OTRA CIUDAD",
    disabled: true,
  },
  {
    id: "serotonina",
    label: "SEROTONINA",
    title: "LUZFIJA — SEROTONINA",
    disabled: true,
  },
  {
    id: "pacto",
    label: "PACTO",
    title: "LUZFIJA — PACTO",
    src: pactoMp3,
  },
  {
    id: "morir-tan-lento",
    label: "MORIR TAN LENTO",
    title: "LUZFIJA — MORIR TAN LENTO",
    disabled: true,
  },
];

const DEFAULT_TRACK_INDEX = TRACKS.findIndex(
  (t) => t.id === "pacto" && !t.disabled,
);

function MusicPlayer() {
  const [trackIndex, setTrackIndex] = useState(
    DEFAULT_TRACK_INDEX === -1 ? 0 : DEFAULT_TRACK_INDEX,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(null);
  const keepPlayingRef = useRef(false);
  const volumeRef = useRef(0.7);
  const isFirstRun = useRef(true);
  const track = TRACKS[trackIndex];

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (keepPlayingRef.current) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(false);
    }
  }, [trackIndex]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volumeRef.current;
  }, []);

  useEffect(() => {
    const handleExternalPause = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener("luzfija:pause-audio", handleExternalPause);
    return () =>
      window.removeEventListener("luzfija:pause-audio", handleExternalPause);
  }, []);

  const selectTrack = (nextIndex) => {
    const next = (nextIndex + TRACKS.length) % TRACKS.length;
    if (TRACKS[next]?.disabled || next === trackIndex) return;
    keepPlayingRef.current = isPlaying;
    setCurrentTime(0);
    setDuration(0);
    setTrackIndex(next);
  };

  const stepTrack = (direction) => {
    for (let offset = 1; offset < TRACKS.length; offset += 1) {
      const candidate =
        (trackIndex + direction * offset + TRACKS.length) % TRACKS.length;
      if (!TRACKS[candidate].disabled) {
        selectTrack(candidate);
        return;
      }
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = volumeRef.current;
      audioRef.current.play();
      trackEvent("play_track", {
        track_id: track.id,
        track_name: track.label,
        player: "bottom_bar",
      });
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolChange = (e) => {
    const val = parseFloat(e.target.value);
    volumeRef.current = val;
    setVolume(val);
    audioRef.current.volume = val;
    if (val > 0) audioRef.current.muted = false;
  };

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  const handleProgressClick = (e) => {
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const clickPosition = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickPosition / width) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={track.src}
        preload="none"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      <div className="winamp-player">
        <img className="winamp-gif winamp-gif-left" src={gifReproductor01} alt="" width={45} height={50} />
        <img className="winamp-gif winamp-gif-left-center" src={gifReproductor02} alt="" width={70} height={54} />
        <img className="winamp-gif winamp-gif-center" src={gifReproductor03} alt="" width={84} height={70} />
        <img className="winamp-gif winamp-gif-right-center" src={gifReproductor04} alt="" width={50} height={44} />
        <img className="winamp-gif winamp-gif-right" src={gifReproductor05} alt="" width={75} height={50} />
        <div className="wa-playlist">
          {TRACKS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`wa-track${i === trackIndex ? " active" : ""}${t.disabled ? " locked" : ""}`}
              onClick={() => selectTrack(i)}
              disabled={Boolean(t.disabled)}
              aria-pressed={t.disabled ? undefined : i === trackIndex}
              title={t.disabled ? "Próximamente" : undefined}
            >
              {String(i + 1).padStart(2, "0")} {t.label}
            </button>
          ))}
        </div>
        <div className="wa-led">
          <div className="wa-eq">
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
            <div className="eq-bar"></div>
          </div>
          <span className="wa-led-track">{track.title}</span>
          <span className="wa-led-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="wa-row">
          <div className="wa-btns">
            <button
              className="wa-btn"
              onClick={() => stepTrack(-1)}
              aria-label="Canción anterior"
            >
              ⏮
            </button>
            <button
              className="wa-btn wa-play"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
            >
              {isPlaying ? "⏸" : "▶"}
            </button>
            <button
              className="wa-btn"
              onClick={() => stepTrack(1)}
              aria-label="Canción siguiente"
            >
              ⏭
            </button>
            <span className="wa-vol-icon">{volume === 0 ? "🔇" : "🔊"}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolChange}
              aria-label="Volumen"
              className="wa-volume-slider"
            />
          </div>
          <div className="wa-progress-wrap">
            <div className="wa-progress-bar" onClick={handleProgressClick}>
              <div
                className="wa-progress"
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MusicPlayer;
