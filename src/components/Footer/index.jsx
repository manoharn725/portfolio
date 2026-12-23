import { socialIcons } from "../../utils/socialIconsInfo";
import "./index.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer__wrap">
      <div className="container footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <span className="footer__name">Manohar N</span>
            <span className="footer__role">Frontend Developer</span>
          </div>
          <a className="footer__contact" href="mailto:manoharmanu725@gmail.com">
            Let&apos;s build something together
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} Manohar N. All rights reserved.
          </p>
          <nav className="footer__socials" aria-label="Social profiles">
            {socialIcons.map(({ icon, url }) => (
              <a
                key={icon}
                href={url}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{ backgroundImage: `var(--${icon}-img)` }}
                aria-label={
                  icon === "gmail" ? "Email Manohar" : `Manohar on ${icon}`
                }
              />
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
