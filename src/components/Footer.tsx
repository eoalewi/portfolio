import { profile } from "../content";

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
        <span className="links">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
