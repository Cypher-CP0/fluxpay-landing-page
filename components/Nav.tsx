import Link from "next/link";
import LogoMark from "./Logo";

export default function Nav() {
  return (
    <header className="nav">
      <Link className="wordmark" href="/" aria-label="FluxPay home">
        <LogoMark />
        FluxPay
      </Link>
      <nav className="nav-links" aria-label="Main">
        <Link className="pill hide-sm" href="/docs">Docs</Link>
        <a className="pill" href="#login">Log in</a>
        <a className="pill solid" href="#start">Get started</a>
      </nav>
    </header>
  );
}
