import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Docs | FluxPay",
  description: "FluxPay API reference, integration guides and SDKs.",
};

export default function DocsPage() {
  return (
    <>
      <Nav />
      <main className="docs">
        <div>
          <h1>Docs are on the way</h1>
          <p className="lede">The API reference, integration guides and SDKs for FluxPay are being written. The source is already public on GitHub.</p>
          <div className="ctas">
            <Link className="btn primary" href="/">Back to home</Link>
            <a className="btn" href="https://github.com/Cypher-CP0">View on GitHub</a>
          </div>
        </div>
      </main>
    </>
  );
}
