export type TokenKind = "sol" | "usdc" | "bonk" | "jup";

const LABEL: Record<TokenKind, string> = { sol: "SOL", usdc: "USDC", bonk: "BONK", jup: "JUP" };

export function Token({ kind }: { kind: TokenKind }) {
  return <span className={`tok ${kind}`}>{LABEL[kind]}</span>;
}
