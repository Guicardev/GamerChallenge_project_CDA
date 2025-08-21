import { FaTwitter, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__socials">
        <a href="#">
          <FaTwitter />
        </a>
        <a href="#">
          <FaInstagram />
        </a>
        <a href="mailto:contact@example.com">
          <MdEmail />
        </a>
      </div>
      <p className="footer__copy">Copyright et mentions légales</p>
    </footer>
  );
}

export default Footer;
