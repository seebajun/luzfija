import gifCool03 from "../../assets/GIF/gif_cool03.gif";
import gifGoldensun01 from "../../assets/GIF/gif_goldensun01.gif";
import gifGoldensun02 from "../../assets/GIF/gif_goldensun02.gif";
import gifGoldensun03 from "../../assets/GIF/gif_goldensun03.gif";
import gifGoldensun04 from "../../assets/GIF/gif_goldensun04.gif";
import gifNew05 from "../../assets/GIF/gif_new05.gif";
import gifStar01 from "../../assets/GIF/gif_star01.gif";
import gifDiscografia01 from "../../assets/GIF/gif_discografia01.gif";
import gifNote01 from "../../assets/GIF/gif_note01.gif";
import gifBand01 from "../../assets/GIF/gif_band01.gif";
import gifBand02 from "../../assets/GIF/gif_band02.gif";
import gifBand03 from "../../assets/GIF/gif_band03.gif";
import gifBand05 from "../../assets/GIF/gif_band05.gif";
import gifRodo from "../../assets/GIF/gif_rodo.gif";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="news-card news-card-noticias">
        <div className="news-goldensun">
          <img src={gifGoldensun01} alt="" width={59} height={60} loading="lazy" decoding="async" />
          <img src={gifGoldensun02} alt="" width={56} height={61} loading="lazy" decoding="async" />
          <img src={gifGoldensun03} alt="" width={64} height={64} loading="lazy" decoding="async" />
          <img src={gifGoldensun04} alt="" width={64} height={64} loading="lazy" decoding="async" />
        </div>
        <h3 className="section-title cyan">
          <img
            className="news-title-gif"
            src={gifNew05}
            alt=""
            width={85}
            height={50}
            loading="lazy"
            decoding="async"
          />
          NOTICIAS
        </h3>

        <div className="news-item">
          <span className="news-date">xx.xx.2026</span>
          <p>
            <img
              className="news-star-gif"
              src={gifStar01}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
            />
            Nuevo Single "Pacto" disponible en todas las plataformas.
          </p>
        </div>

        <div className="news-item">
          <span className="news-date">xx.xx.2026</span>
          <p>
            <img
              className="news-star-gif"
              src={gifStar01}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
            />
            Lyric Video de "Vespucio" disponible en{" "}
            <a
              href="https://www.youtube.com/watch?v=t-QoXzHErFM"
              target="_blank"
              rel="noopener noreferrer"
              className="banda-item-link"
            >
              YouTube
            </a>
            .
          </p>
        </div>

        <div className="news-item">
          <span className="news-date">xx.xx.2026</span>
          <p>
            <img
              className="news-star-gif"
              src={gifStar01}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
            />
            Nuevo Single "Vespucio" disponible en todas las plataformas.
          </p>
        </div>

        <div className="news-item">
          <span className="news-date">29.12.2026</span>
          <p>
            <img
              className="news-star-gif"
              src={gifStar01}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
            />
            Tocata Lanzamiento Vespucio/Pacto con los amigos.
          </p>
        </div>

        <div className="construction-box">
          <span>UNDER CONSTRUCTION</span>
          <marquee className="y2k-marquee-small"> PRÓXIMAS FECHAS</marquee>
        </div>
      </div>

      <div className="news-card discography-card">
        <img
          className="discography-gif"
          src={gifCool03}
          alt=""
          width={39}
          height={39}
          loading="lazy"
          decoding="async"
        />
        <h3 className="section-title magenta">
          <img
            className="discografia-title-gif"
            src={gifDiscografia01}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
          />
          DISCOGRAFÍA
        </h3>
        <ul className="discography">
          <li>
            <img
              className="discografia-note-gif"
              src={gifNote01}
              alt=""
              width={20}
              height={29}
              loading="lazy"
              decoding="async"
            />
            LuzFija - Pacto (2026)
          </li>

          <li>
            <img
              className="discografia-note-gif"
              src={gifNote01}
              alt=""
              width={20}
              height={29}
              loading="lazy"
              decoding="async"
            />
            LuzFija - Vespucio (2026)
          </li>
          <li>
            <img
              className="discografia-note-gif"
              src={gifNote01}
              alt=""
              width={20}
              height={29}
              loading="lazy"
              decoding="async"
            />
            LuzFija EP 2021
          </li>
          <li>
            <img
              className="discografia-note-gif"
              src={gifNote01}
              alt=""
              width={20}
              height={29}
              loading="lazy"
              decoding="async"
            />
            Demo 2000
          </li>
        </ul>
      </div>

      <div className="news-card banda-card">
        <h3 className="section-title cyan">
          <img
            className="banda-title-gif"
            src={gifBand05}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
          />
          LA BANDA
        </h3>
        <ul className="discography">
          <li>
            <img
              className="discografia-note-gif"
              src={gifBand01}
              alt=""
              width={50}
              height={46}
              loading="lazy"
              decoding="async"
            />
            Ariel — Voz / Guitarra / Sintes / Secuencias
          </li>
          <li>
            <img
              className="discografia-note-gif"
              src={gifBand02}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
            />
            Gonzalo — Sintetizadores
          </li>
          <li>
            <img
              className="discografia-note-gif"
              src={gifBand03}
              alt=""
              width={50}
              height={46}
              loading="lazy"
              decoding="async"
            />
            Guillermo — Guitarra
          </li>
          <li className="banda-item-separator">
            <img
              className="discografia-note-gif"
              src={gifRodo}
              alt=""
              width={50}
              height={50}
              loading="lazy"
              decoding="async"
            />
            <a
              href="https://www.instagram.com/azulyblancoph"
              target="_blank"
              rel="noopener noreferrer"
              className="banda-item-link"
            >
              Rodolfo Blanco — Director de arte y otras cosas
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
