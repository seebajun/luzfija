import photoPacto03Hero1080 from "../../assets/hero/photo_pacto03_hero_1080.webp";
import photoPacto03Hero664 from "../../assets/hero/photo_pacto03_hero_664.webp";
import photoPacto03Hero480 from "../../assets/hero/photo_pacto03_hero_480.webp";
import gifNav01 from "../../assets/GIF/gif_nav01.gif";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-image-wrapper">
        <img
          src={photoPacto03Hero1080}
          srcSet={`${photoPacto03Hero480} 480w, ${photoPacto03Hero664} 664w, ${photoPacto03Hero1080} 1080w`}
          sizes="(min-width: 1200px) 1080px, 100vw"
          alt="LuzFija - Pacto"
          width={1080}
          height={608}
          className="hero-image"
          fetchPriority="high"
        />
        <div className="hero-glitch-overlay"></div>
        <img
          className="hero-gif"
          src={gifNav01}
          alt=""
          width={604}
          height={32}
        />
      </div>
    </section>
  );
}

export default Hero;
