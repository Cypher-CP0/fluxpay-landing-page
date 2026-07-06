import { cn } from "@/lib/utils";

/**
 * Coin marks for the crypto ecosystem animations.
 * Each renders as a circular coin with the network's brand colors.
 */

interface CoinProps {
  className?: string;
  size?: number;
}

function Coin({
  className,
  size = 40,
  bg,
  children,
  ring,
}: CoinProps & { bg: string; ring: string; children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, background: bg }}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full shadow-[0_10px_28px_-8px_rgba(0,0,0,0.65)]",
        className,
      )}
    >
      <span
        className="absolute inset-0 rounded-full"
        style={{ boxShadow: `inset 0 0 0 1px ${ring}, inset 0 6px 12px rgba(255,255,255,0.14), inset 0 -6px 12px rgba(0,0,0,0.3)` }}
      />
      {children}
    </span>
  );
}

export function SolanaCoin(props: CoinProps) {
  const s = (props.size ?? 40) * 0.46;
  return (
    <Coin {...props} bg="#0B0E17" ring="rgba(153,69,255,0.55)">
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="solg" x1="0" y1="24" x2="24" y2="0">
            <stop offset="0" stopColor="#9945FF" />
            <stop offset="1" stopColor="#14F195" />
          </linearGradient>
        </defs>
        <path d="M5.2 15.9c.15-.15.36-.24.58-.24h13.4c.37 0 .55.44.29.7l-2.67 2.71a.82.82 0 0 1-.58.24H2.82a.41.41 0 0 1-.29-.7l2.67-2.71Z" fill="url(#solg)" />
        <path d="M5.2 4.94c.15-.15.36-.24.58-.24h13.4c.37 0 .55.45.29.71L16.8 8.12a.82.82 0 0 1-.58.24H2.82a.41.41 0 0 1-.29-.7L5.2 4.94Z" fill="url(#solg)" />
        <path d="M16.8 10.39a.82.82 0 0 0-.58-.24H2.82a.41.41 0 0 0-.29.7l2.67 2.71c.15.16.36.24.58.24h13.4c.37 0 .55-.44.29-.7l-2.67-2.71Z" fill="url(#solg)" />
      </svg>
    </Coin>
  );
}

export function BitcoinCoin(props: CoinProps) {
  const s = (props.size ?? 40) * 0.52;
  return (
    <Coin {...props} bg="#F7931A" ring="rgba(255,255,255,0.35)">
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M15.9 10.4c.9-.46 1.45-1.27 1.32-2.6C17.05 6 15.5 5.4 13.6 5.24V2.8h-1.5v2.38c-.4 0-.8 0-1.2.02V2.8H9.4v2.44l-3.04.01v1.6s1.1-.02 1.09 0c.6 0 .8.35.86.65v6.68c-.03.2-.15.5-.6.5.02.02-1.1 0-1.1 0l-.3 1.8h3.05v2.48h1.5v-2.44c.41.01.81.02 1.2.02v2.42h1.5v-2.47c2.52-.15 4.28-.78 4.5-3.15.18-1.9-.72-2.75-2.16-3.1ZM10.95 7.05c.85 0 3.5-.27 3.5 1.5 0 1.69-2.65 1.49-3.5 1.49v-3Zm0 9.16V12.9c1.02 0 4.2-.29 4.2 1.65 0 1.87-3.18 1.66-4.2 1.66Z"
          fill="#fff"
        />
      </svg>
    </Coin>
  );
}

export function EthereumCoin(props: CoinProps) {
  const s = (props.size ?? 40) * 0.5;
  return (
    <Coin {...props} bg="#627EEA" ring="rgba(255,255,255,0.35)">
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2v7.4l6 2.7L12 2Z" fill="#fff" fillOpacity="0.6" />
        <path d="M12 2 6 12.1l6-2.7V2Z" fill="#fff" />
        <path d="M12 16.4V22l6-8.3-6 2.7Z" fill="#fff" fillOpacity="0.6" />
        <path d="M12 22v-5.6l-6-2.7L12 22Z" fill="#fff" />
        <path d="m12 15.3 6-3.2-6-2.7v5.9Z" fill="#fff" fillOpacity="0.25" />
        <path d="m6 12.1 6 3.2V9.4l-6 2.7Z" fill="#fff" fillOpacity="0.6" />
      </svg>
    </Coin>
  );
}

export function UsdcCoin(props: CoinProps) {
  const s = (props.size ?? 40) * 0.56;
  return (
    <Coin {...props} bg="#2775CA" ring="rgba(255,255,255,0.35)">
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9.4 20.2a8.6 8.6 0 0 1 0-16.3.7.7 0 0 0 .47-.68c0-.5-.5-.85-.97-.68a10.1 10.1 0 0 0 0 19.03c.47.16.97-.19.97-.69a.7.7 0 0 0-.47-.68Zm5.2-17.66c-.47-.17-.97.18-.97.68 0 .3.19.58.47.68a8.6 8.6 0 0 1 0 16.3.72.72 0 0 0-.47.68c0 .5.5.85.97.69a10.1 10.1 0 0 0 0-19.03Z"
          fill="#fff"
        />
        <path
          d="M12.68 11.3c-1.6-.23-2.1-.53-2.1-1.24 0-.75.62-1.22 1.66-1.22.92 0 1.5.36 1.72 1.02.05.14.18.24.33.24h.72c.23 0 .4-.22.34-.44a2.86 2.86 0 0 0-2.3-2.06v-1c0-.2-.16-.35-.35-.35h-.67c-.2 0-.35.16-.35.35v.98c-1.44.22-2.4 1.16-2.4 2.43 0 1.62 1.22 2.14 2.86 2.38 1.5.24 1.96.58 1.96 1.35 0 .78-.7 1.31-1.75 1.31-1.18 0-1.7-.5-1.9-1.14a.36.36 0 0 0-.34-.25h-.75c-.23 0-.4.22-.34.44.3 1.15 1.1 1.93 2.66 2.13v1c0 .2.16.36.35.36h.67c.2 0 .35-.16.35-.35v-1c1.53-.22 2.5-1.24 2.5-2.55 0-1.7-1.28-2.16-2.87-2.4Z"
          fill="#fff"
        />
      </svg>
    </Coin>
  );
}

export function UsdtCoin(props: CoinProps) {
  const s = (props.size ?? 40) * 0.52;
  return (
    <Coin {...props} bg="#26A17B" ring="rgba(255,255,255,0.35)">
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13.4 10.06V8.1h4.5V5.1H6.13v3h4.5v1.96c-3.66.17-6.4.9-6.4 1.76 0 .87 2.74 1.6 6.4 1.77v6.3h2.77v-6.3c3.65-.17 6.38-.9 6.38-1.77 0-.86-2.73-1.59-6.38-1.76Zm0 3.07v-.01c-.1 0-.57.04-1.36.04-.64 0-1.09-.02-1.4-.04-4.02-.18-5.02-.84-5.02-1.16 0-.44 1.53-.99 4.01-1.14v1.82c.32.02.78.05 1.43.05.78 0 1.24-.03 1.34-.05V10.8c2.47.15 4 .7 4 1.15 0 .32-1 .98-5 1.17Z"
          fill="#fff"
        />
      </svg>
    </Coin>
  );
}

export type CoinName = "sol" | "btc" | "eth" | "usdc" | "usdt";

export const COIN_COMPONENTS: Record<CoinName, (props: CoinProps) => JSX.Element> = {
  sol: SolanaCoin,
  btc: BitcoinCoin,
  eth: EthereumCoin,
  usdc: UsdcCoin,
  usdt: UsdtCoin,
};
