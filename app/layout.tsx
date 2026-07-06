import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import SmoothScroll from "@/components/animations/SmoothScroll";

export const metadata: Metadata = {
  title: "FluxPay — Non-custodial Crypto Payment Gateway",
  description:
    "Accept SOL, USDC, and USDT with settlement straight to your own wallet. Developer-first APIs, sub-second finality, signed webhooks, and stablecoin auto-swap.",
  openGraph: {
    title: "FluxPay — Non-custodial Crypto Payment Gateway",
    description:
      "Accept SOL, USDC, and USDT with settlement straight to your own wallet. Developer-first APIs, sub-second finality, and signed webhooks.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060B",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
