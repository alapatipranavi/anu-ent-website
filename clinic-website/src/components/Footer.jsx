import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div>
          <h3>Anu ENT & General Hospital</h3>
          <p>Your hearing, breathing and voice — cared with precision.</p>
          
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/appointment">Appointment</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        <div>
          <h4>Location</h4>
          <a
            href="https://maps.app.goo.gl/vBpUyWPnCNXnHkcH9?g_st=aw-address"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google Maps
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Anu ENT & General Hospital. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
