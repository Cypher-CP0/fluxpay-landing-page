import type { SVGProps } from "react";

export type IconName =
  | "vault"
  | "stablecoin"
  | "bolt"
  | "webhook"
  | "address"
  | "chains"
  | "contract"
  | "signature"
  | "key"
  | "opensource"
  | "github"
  | "x"
  | "discord"
  | "mail"
  | "arrow"
  | "check"
  | "copy";

type Props = SVGProps<SVGSVGElement>;

const base: Props = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const Icons: Record<IconName, (props: Props) => JSX.Element> = {
  vault: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 8.5v-1M12 16.5v-1M15.5 12h1M7.5 12h1" />
    </svg>
  ),
  stablecoin: (p) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15 9.2c-.6-.9-1.7-1.4-3-1.4-1.8 0-3 .9-3 2.2 0 2.9 6 1.4 6 4.2 0 1.3-1.2 2.2-3 2.2-1.3 0-2.4-.5-3-1.4M12 6v1.8M12 16.4V18" />
    </svg>
  ),
  bolt: (p) => (
    <svg {...base} {...p}>
      <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8Z" />
    </svg>
  ),
  webhook: (p) => (
    <svg {...base} {...p}>
      <circle cx="6" cy="17" r="3" />
      <circle cx="18" cy="17" r="3" />
      <circle cx="12" cy="7" r="3" />
      <path d="M12 10v0c0 2.5-1.8 4.2-3.4 5M13.6 8.6 16.5 14M9 17h6" />
    </svg>
  ),
  address: (p) => (
    <svg {...base} {...p}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M3.5 10h17M7 14.5h4" />
      <circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  chains: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <path d="M10 6.5h4M17.5 10v4M6.5 10v4a3.5 3.5 0 0 0 3.5 3.5h4" />
    </svg>
  ),
  contract: (p) => (
    <svg {...base} {...p}>
      <path d="M6 3.5h9l3 3v14H6Z" />
      <path d="M15 3.5v3h3M9 12l2 2 4-4.5" />
    </svg>
  ),
  signature: (p) => (
    <svg {...base} {...p}>
      <path d="M3.5 20.5c3-1 4.5-6.5 5.5-12l1.5 9 2.5-5 1.5 4 2-2h4" />
    </svg>
  ),
  key: (p) => (
    <svg {...base} {...p}>
      <circle cx="8" cy="14" r="4.5" />
      <path d="M11.5 10.5 20 2M16 6l2.5 2.5M13.5 8.5 16 11" />
    </svg>
  ),
  opensource: (p) => (
    <svg {...base} {...p}>
      <path d="M8 5 3.5 12 8 19M16 5l4.5 7L16 19M13.5 4.5l-3 15" />
    </svg>
  ),
  github: (p) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.99 1.03-2.7-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.4.1 2.64.64.7 1.03 1.6 1.03 2.7 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  ),
  x: (p) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.46 21H2.38l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.16h1.7L7.4 4.74H5.58l11.1 14.42Z" />
    </svg>
  ),
  discord: (p) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M19.27 5.33A16.4 16.4 0 0 0 15.06 4c-.2.36-.42.85-.58 1.23a15.2 15.2 0 0 0-4.96 0A11.7 11.7 0 0 0 8.94 4a16.4 16.4 0 0 0-4.22 1.33C2.05 9.36 1.33 13.28 1.7 17.15A16.6 16.6 0 0 0 6.87 20c.41-.58.78-1.2 1.1-1.85-.6-.23-1.19-.51-1.74-.85.15-.11.29-.22.43-.33 3.35 1.58 6.98 1.58 10.28 0 .14.11.29.22.43.33-.55.34-1.14.62-1.75.85.32.65.69 1.27 1.1 1.85a16.6 16.6 0 0 0 5.17-2.85c.43-4.49-.73-8.37-3.62-11.82ZM8.68 14.77c-1 0-1.83-.95-1.83-2.1 0-1.16.81-2.1 1.83-2.1s1.85.94 1.83 2.1c0 1.15-.81 2.1-1.83 2.1Zm6.64 0c-1 0-1.83-.95-1.83-2.1 0-1.16.81-2.1 1.83-2.1s1.85.94 1.83 2.1c0 1.15-.8 2.1-1.83 2.1Z" />
    </svg>
  ),
  mail: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  ),
  arrow: (p) => (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  check: (p) => (
    <svg {...base} {...p}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  ),
  copy: (p) => (
    <svg {...base} {...p}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
};

export function Icon({ name, ...props }: { name: IconName } & Props) {
  const Component = Icons[name];
  return <Component {...props} />;
}
