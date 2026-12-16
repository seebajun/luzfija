import { useState, useCallback, useEffect } from "react";
import { SKINS, DEFAULT_SKIN_ID } from "../../data/skins";
import WebampPlayer from "./WebampPlayer";
import { trackEvent } from "../../utils/analytics";
import "./ReproductorPage.css";

const STORAGE_KEY = "luzfija-winamp-skin";

function ReproductorPage() {
  const [activeSkinId, setActiveSkinId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SKINS.some((s) => s.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SKIN_ID;
  });
  const [skinFeedback, setSkinFeedback] = useState("");

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const activeSkin =
    SKINS.find((s) => s.id === activeSkinId) || SKINS[0];

  const handleSelectSkin = (skin) => {
    setSkinFeedback("");
    setActiveSkinId(skin.id);
    trackEvent("select_winamp_skin", {
      skin_id: skin.id,
      skin_name: skin.name,
    });
    try {
      localStorage.setItem(STORAGE_KEY, skin.id);
    } catch {
      // ignore
    }
  };

  const handleWebampError = useCallback((msg) => {
    setSkinFeedback(`Error cargando skin: ${msg}`);
  }, []);

  return (
    <div className="y2k-container reproductor-page">
      <div className="winamp-stage">
        <WebampPlayer
          skinUrl={activeSkin.url}
          onSkinError={handleWebampError}
        />
      </div>

      <section className="skin-bar" aria-label="Selector de skins de Winamp">
        <div className="skin-bar-header">
          <span className="skin-bar-title">✦ WINAMP SKINS</span>
        </div>

        <div className="skin-pills">
          {SKINS.map((skin) => (
            <button
              key={skin.id}
              type="button"
              className={`skin-pill${activeSkinId === skin.id ? " active" : ""}`}
              onClick={() => handleSelectSkin(skin)}
              aria-pressed={activeSkinId === skin.id}
            >
              {skin.name}
            </button>
          ))}
        </div>

        {skinFeedback && <p className="skin-feedback">{skinFeedback}</p>}
      </section>
    </div>
  );
}

export default ReproductorPage;
