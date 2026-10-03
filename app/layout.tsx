import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import SmoothScroll from "@/components/SmoothScroll";
import Starfield from "@/components/Starfield";
import "./globals.css";

const instrument = localFont({
  src: "./fonts/InstrumentSerif-Regular.woff2",
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "FluxPay | Non-custodial payments on Solana",
  description: "Accept SOL, USDC or any SPL token. FluxPay settles in the coin you choose, straight to a wallet only you control.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060a18",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${GeistSans.variable}`}>
      <body>
        <Starfield />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
