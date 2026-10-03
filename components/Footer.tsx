import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <Link className="wordmark" href="/">FluxPay</Link>
      <nav aria-label="Footer">
        <Link href="/docs">Docs</Link>
        <Link href="/docs">API reference</Link>
        <a href="https://github.com/Cypher-CP0/fluxpay-landing-page">GitHub</a>
        <a href="#status">Status</a>
      </nav>
      <small>© {new Date().getFullYear()} FluxPay. Non-custodial: FluxPay never holds your funds.</small>
    </footer>
  );
}
