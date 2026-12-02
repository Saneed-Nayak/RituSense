import {
  ArrowRight,
  Download,
  Heart,
  LockKeyhole,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useApp } from "../lib/store";
import { Brand, LanguageMenu, Modal } from "./UI";
export function Header() {
  const { t, email } = useApp();
  const [menu, sm] = useState(false);
  const loc = useLocation();
  const nav = [
    ["/", "Home", "ಮುಖಪುಟ"],
    ["/features", "Features", "ವೈಶಿಷ್ಟ್ಯಗಳು"],
    ["/how-it-works", "How It Works", "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"],
    ["/academy", "Health Academy", "ಆರೋಗ್ಯ ಅಕಾಡೆಮಿ"],
  ];
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />
        <nav
          className={"main-nav " + (menu ? "open" : "")}
          aria-label="Main navigation"
        >
          {nav.map(([to, en, kn]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => sm(false)}
            >
              {t(en, kn)}
            </NavLink>
          ))}
          <Link className="mobile-login" to="/login" onClick={() => sm(false)}>
            {t("Log in", "ಪ್ರವೇಶಿಸಿ")}
          </Link>
        </nav>
        <div className="nav-actions">
          <LanguageMenu />
          <span className="nav-divider" />
          {email ? (
            <Link to="/app" className="btn btn-primary header-cta">
              {t("My workspace", "ನನ್ನ ಕಾರ್ಯಸ್ಥಳ")}
              <ArrowRight size={14} />
            </Link>
          ) : (
            <>
              <Link to="/login" className="login-link">
                {t("Log in", "ಪ್ರವೇಶಿಸಿ")}
              </Link>
              <Link to="/register" className="btn btn-primary header-cta">
                {t("Get Started", "ಆರಂಭಿಸಿ")}
                <ArrowRight size={14} />
              </Link>
            </>
          )}
          <button
            type="button"
            className="mobile-toggle icon-button"
            onClick={() => sm(!menu)}
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
          >
            {menu ? <X size={20} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {loc.pathname === "/" && <span />}
    </header>
  );
}
let deferredInstall:
  | (Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: string }>;
    })
  | null = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstall = e as typeof deferredInstall;
});
export function InstallButton() {
  const [show, ss] = useState(false);
  const { t } = useApp();
  return (
    <>
      <button
        className="text-link"
        onClick={async () => {
          if (deferredInstall) {
            await deferredInstall.prompt();
            await deferredInstall.userChoice;
            deferredInstall = null;
          } else ss(true);
        }}
      >
        <Download size={14} />
        {t("Install app", "ಆ್ಯಪ್ ಸ್ಥಾಪಿಸಿ")}
      </button>
      {show && (
        <Modal
          title={t(
            "RituSense, on your home screen",
            "ನಿಮ್ಮ ಮುಖಪುಟದಲ್ಲಿ ರಿತುಸೆನ್ಸ್",
          )}
          onClose={() => ss(false)}
        >
          <p>
            {t(
              "On iPhone or iPad, open this site in Safari, tap Share, then Add to Home Screen. On Android or desktop, use your browser menu and choose Install app or Add to Home screen.",
              "ಐಫೋನ್‌ನಲ್ಲಿ Safari ಮೂಲಕ Share → Add to Home Screen ಆರಿಸಿ. ಆಂಡ್ರಾಯ್ಡ್ ಅಥವಾ ಡೆಸ್ಕ್‌ಟಾಪ್‌ನಲ್ಲಿ ಬ್ರೌಸರ್ ಮೆನುವಿನಲ್ಲಿ Install app ಆಯ್ಕೆಮಾಡಿ.",
            )}
          </p>
          <div className="notice soft">
            <ShieldCheck size={18} />
            {t(
              "After your first visit, your journal can be opened and updated offline.",
              "ಮೊದಲ ಭೇಟಿಯ ನಂತರ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿಯೂ ದಿನಚರಿ ಬಳಸಬಹುದು.",
            )}
          </div>
          <button className="btn btn-primary" onClick={() => ss(false)}>
            {t("Got it", "ಸರಿ")}
          </button>
        </Modal>
      )}
    </>
  );
}
export function Footer() {
  const { t } = useApp();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand small />
          <p>
            {t(
              "Your Body. Your Cycle. Your Understanding.",
              "ನಿಮ್ಮ ದೇಹ. ನಿಮ್ಮ ಚಕ್ರ. ನಿಮ್ಮ ಅರಿವು.",
            )}
          </p>
          <span className="micro inline">
            <LockKeyhole size={12} />
            {t("Privacy-first, by design", "ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ")}
          </span>
        </div>
        <div>
          <b>{t("Explore", "ಅನ್ವೇಷಿಸಿ")}</b>
          <Link to="/features">{t("Features", "ವೈಶಿಷ್ಟ್ಯಗಳು")}</Link>
          <Link to="/how-it-works">
            {t("How it works", "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ")}
          </Link>
          <Link to="/academy">{t("Health Academy", "ಆರೋಗ್ಯ ಅಕಾಡೆಮಿ")}</Link>
        </div>
        <div>
          <b>{t("RituSense", "ರಿತುಸೆನ್ಸ್")}</b>
          <Link to="/about">{t("About us", "ನಮ್ಮ ಬಗ್ಗೆ")}</Link>
          <Link to="/contact">{t("Contact", "ಸಂಪರ್ಕ")}</Link>
          <Link to="/privacy">{t("Privacy", "ಗೌಪ್ಯತೆ")}</Link>
        </div>
        <div>
          <b>{t("Your space", "ನಿಮ್ಮ ಸ್ಥಳ")}</b>
          <Link to="/app">{t("Open workspace", "ಕಾರ್ಯಸ್ಥಳ ತೆರೆಯಿರಿ")}</Link>
          <Link to="/login">{t("Log in", "ಪ್ರವೇಶಿಸಿ")}</Link>
          <InstallButton />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} RituSense</span>
        <span>
          <Heart size={12} />
          {t(
            "For education and awareness. Not medical advice.",
            "ಶಿಕ್ಷಣ ಮತ್ತು ಅರಿವಿಗಾಗಿ. ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ.",
          )}
        </span>
      </div>
    </footer>
  );
}
export default function PublicLayout() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
