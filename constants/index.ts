import type {
  CodeSample,
  Faq,
  Feature,
  NavLink,
  PricingTier,
  Sdk,
  SecurityItem,
  SocialLink,
  Step,
  Testimonial,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Developers", href: "#developers" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const PARTNERS: string[] = [
  "Nebula Labs",
  "Orbit Commerce",
  "Hexaform",
  "Solstice",
  "Vantage Systems",
  "Kitsune Games",
  "Driftline",
  "Polaris HQ",
];

export const HERO_STATS = [
  { value: "<1s", label: "Settlement finality" },
  { value: "0.5%", label: "Flat fee per payment" },
  { value: "99.99%", label: "Gateway uptime" },
] as const;

export const FEATURES: Feature[] = [
  {
    icon: "vault",
    title: "Non-custodial settlement",
    description:
      "Funds move from your customer's wallet to yours in a single on-chain transaction. FluxPay routes and verifies the payment but never holds a balance — there is nothing to freeze, seize, or lose.",
    span: "md:col-span-2",
  },
  {
    icon: "stablecoin",
    title: "Stablecoin-native",
    description:
      "USDC and USDT are first-class citizens. Customers can pay in volatile tokens and you still settle in stablecoins, with swaps routed at checkout for the best available price.",
  },
  {
    icon: "bolt",
    title: "Sub-second finality",
    description:
      "Payments confirm at the speed of the chain. Order status updates the moment the transaction lands — no waiting on batch settlement windows.",
  },
  {
    icon: "webhook",
    title: "Webhooks that don't miss",
    description:
      "Every event is signed, delivered with automatic retries, and safe to replay thanks to idempotency keys. A full delivery log shows exactly what your endpoint received and when.",
    span: "md:col-span-2",
  },
  {
    icon: "address",
    title: "One address per invoice",
    description:
      "Each payment gets its own derived deposit address, so matching an on-chain transfer to an order is exact — reconciliation stops being guesswork.",
  },
  {
    icon: "chains",
    title: "Multi-chain ready",
    description:
      "Solana today, with additional chains landing on the same unified API. Integrate once and switch networks with a parameter, not a rewrite.",
  },
];

export const STEPS: Step[] = [
  {
    title: "Create a checkout",
    description: "One API call returns a hosted payment page or an embeddable widget.",
    detail: "POST /v1/checkouts",
  },
  {
    title: "Customer pays",
    description: "They scan a QR code or approve in their wallet — any supported token.",
    detail: "Wallet signs transaction",
  },
  {
    title: "Chain confirms",
    description: "FluxPay watches the transaction and verifies token, amount, and address.",
    detail: "Finality in under a second",
  },
  {
    title: "You get paid",
    description: "Funds settle straight to your wallet and a signed webhook updates your system.",
    detail: "payment.confirmed",
  },
];

export const SDKS: Sdk[] = [
  { name: "TypeScript", language: "Node & edge runtimes", install: "npm i @fluxpay/node", status: "stable" },
  { name: "Go", language: "Backend services", install: "go get fluxpay.dev/go", status: "stable" },
  { name: "Rust", language: "High-throughput systems", install: "cargo add fluxpay", status: "stable" },
  { name: "Python", language: "Scripts & data tooling", install: "pip install fluxpay", status: "beta" },
  { name: "React", language: "Drop-in checkout UI", install: "npm i @fluxpay/react", status: "stable" },
  { name: "CLI", language: "Tail webhooks locally", install: "npm i -g @fluxpay/cli", status: "stable" },
];

export const SECURITY_ITEMS: SecurityItem[] = [
  {
    icon: "vault",
    title: "No custody, no honeypot",
    description:
      "FluxPay never takes possession of funds, so there is no pooled balance for an attacker to target.",
  },
  {
    icon: "contract",
    title: "Audited on-chain program",
    description:
      "Escrow flows run through a program-derived-address design that has been independently reviewed.",
  },
  {
    icon: "signature",
    title: "Signed webhooks",
    description:
      "Every event carries an HMAC signature and timestamp so your server can reject anything forged or replayed.",
  },
  {
    icon: "key",
    title: "Scoped API keys",
    description:
      "Separate sandbox and live keys with per-key permissions, instant revocation, and rotation without downtime.",
  },
  {
    icon: "address",
    title: "Address isolation",
    description:
      "Derived addresses keep each payment cryptographically separated — one invoice can never collide with another.",
  },
  {
    icon: "opensource",
    title: "Open-source core",
    description:
      "The verification engine is public. Review the exact code that confirms your payments before you trust it.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: "Free",
    unit: "on devnet",
    description: "Everything you need to build and test the integration end to end.",
    features: [
      "Unlimited sandbox payments",
      "Hosted checkout & widget",
      "Webhook delivery log",
      "Community support",
    ],
    cta: "Start building",
  },
  {
    name: "Growth",
    price: "0.5%",
    unit: "per transaction",
    description: "Production payments with no monthly fee and no minimum volume.",
    features: [
      "Unlimited live volume",
      "Auto-swap to stablecoins",
      "Signed webhooks with retries",
      "Email support, 24h response",
    ],
    cta: "Go live",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    unit: "annual agreement",
    description: "For platforms settling serious volume with compliance requirements.",
    features: [
      "Volume-based pricing",
      "Dedicated infrastructure",
      "Accounting & compliance exports",
      "Private support channel",
    ],
    cta: "Talk to us",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We replaced a custodial provider in a weekend. Payments hit our treasury wallet directly and reconciliation went from a spreadsheet ritual to a webhook.",
    name: "Maya Iversen",
    role: "CTO",
    company: "Orbit Commerce",
  },
  {
    quote:
      "The per-invoice addresses are the killer feature. Every transfer maps to exactly one order — our finance team stopped asking engineering for help.",
    name: "Daniel Okafor",
    role: "Head of Payments",
    company: "Vantage Systems",
  },
  {
    quote:
      "Idempotent APIs, typed SDK, sandbox that behaves like production. It's the first crypto tool that feels like it was built by people who ship software.",
    name: "Sofia Reyes",
    role: "Staff Engineer",
    company: "Nebula Labs",
  },
  {
    quote:
      "Our players pay in whatever token they hold and we settle in USDC without thinking about it. Swap routing at checkout just works.",
    name: "Kenji Watanabe",
    role: "Founder",
    company: "Kitsune Games",
  },
  {
    quote:
      "Webhook deliveries are signed, logged, and replayable. When something looks off, I can see exactly what was sent — that transparency bought my trust.",
    name: "Amara Chen",
    role: "Platform Lead",
    company: "Driftline",
  },
  {
    quote:
      "Sub-second confirmation changed our checkout UX completely. Customers see 'paid' before they've put their phone down.",
    name: "Lucas Meyer",
    role: "Product Engineer",
    company: "Solstice",
  },
];

export const FAQS: Faq[] = [
  {
    question: "Does FluxPay ever hold my funds?",
    answer:
      "No. FluxPay is non-custodial by design. Payments settle directly from your customer's wallet to a wallet you control. We verify the transaction on-chain and notify your systems, but we never take possession of the money.",
  },
  {
    question: "Which tokens and chains are supported?",
    answer:
      "SOL, USDC, and USDT on Solana are supported today, with automatic swaps so you can settle in stablecoins even when customers pay in something else. Additional chains are being added behind the same API, so your integration won't change.",
  },
  {
    question: "How fast do payments settle?",
    answer:
      "Settlement happens at chain speed — typically under a second on Solana. Your webhook fires as soon as the transaction reaches finality, so order status updates in real time.",
  },
  {
    question: "What does it cost?",
    answer:
      "0.5% per successful transaction on the Growth plan, with no monthly fee, no setup fee, and no minimum volume. Sandbox usage is free forever. High-volume platforms can move to custom pricing.",
  },
  {
    question: "How do refunds work?",
    answer:
      "Because settlement is direct to your wallet, refunds are initiated by you. The API and dashboard let you issue a refund to the payer's address in one call, and the original payment record links to the refund transaction for clean bookkeeping.",
  },
  {
    question: "Do my customers need anything special?",
    answer:
      "Just a wallet with a supported token. The hosted checkout handles QR codes, deep links into mobile wallets, amount verification, and expiry — your customer scans, approves, and is done.",
  },
];

export const CODE_SAMPLES: CodeSample[] = [
  {
    label: "cURL",
    language: "bash",
    code: `curl https://api.fluxpay.dev/v1/checkouts \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Idempotency-Key: order_8412" \\
  -d amount=49.00 \\
  -d currency=USDC \\
  -d success_url="https://yourstore.com/thanks"

# => { "id": "co_9f2k...", "url": "https://pay.fluxpay.dev/co_9f2k..." }`,
  },
  {
    label: "TypeScript",
    language: "typescript",
    code: `import { FluxPay } from "@fluxpay/node";

const fluxpay = new FluxPay(process.env.FLUXPAY_SECRET_KEY);

const checkout = await fluxpay.checkouts.create(
  {
    amount: "49.00",
    currency: "USDC",
    successUrl: "https://yourstore.com/thanks",
  },
  { idempotencyKey: "order_8412" },
);

redirect(checkout.url); // customer pays, you get a webhook`,
  },
  {
    label: "Go",
    language: "go",
    code: `client := fluxpay.New(os.Getenv("FLUXPAY_SECRET_KEY"))

checkout, err := client.Checkouts.Create(ctx, &fluxpay.CheckoutParams{
    Amount:         "49.00",
    Currency:       fluxpay.USDC,
    SuccessURL:     "https://yourstore.com/thanks",
    IdempotencyKey: "order_8412",
})
if err != nil {
    log.Fatal(err)
}

http.Redirect(w, r, checkout.URL, http.StatusSeeOther)`,
  },
];

export const WEBHOOK_SAMPLE = `{
  "id": "evt_7d31c9",
  "type": "payment.confirmed",
  "created": "2026-07-03T09:41:22Z",
  "data": {
    "checkout_id": "co_9f2k",
    "amount": "49.00",
    "currency": "USDC",
    "network": "solana-mainnet",
    "signature": "5Kq3...xY7w",
    "settled_to": "9xQe...FluX",
    "finalized_in_ms": 412
  }
}`;

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/fluxpay", icon: "github" },
  { label: "X (Twitter)", href: "https://x.com/fluxpay", icon: "x" },
  { label: "Discord", href: "https://discord.gg/fluxpay", icon: "discord" },
  { label: "Contact", href: "mailto:hello@fluxpay.dev", icon: "mail" },
];
