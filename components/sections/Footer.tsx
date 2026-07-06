import Logo from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icons";
import { SOCIALS } from "@/constants";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-14">
      <div className="container-page flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-body">
            The non-custodial payment gateway for the open web. Accept SOL,
            USDC, and USDT with settlement straight to your own wallet.
          </p>
        </div>

        <nav aria-label="Social links">
          <ul className="flex items-center gap-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="glass flex h-10 w-10 items-center justify-center rounded-lg text-body transition-all duration-300 hover:border-flux-cyan/40 hover:text-flux-cyan"
                >
                  <Icon name={social.icon} width={17} height={17} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-page mt-10 border-t border-white/[0.05] pt-6">
        <p className="text-center font-mono text-xs text-body/60 sm:text-left">
          © {new Date().getFullYear()} FluxPay. Built for the open web.
        </p>
      </div>
    </footer>
  );
}
