import "./Footer.css";

function Footer() {
  return (
    <footer className="y2k-footer">
      <div className="footer-content">
        <div className="footer-copyright">
          <span>
            © 2021-{new Date().getFullYear()} LUZFIJA ✧ TODOS LOS DERECHOS
            RESERVADOS ✧ @__Sebajun
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
