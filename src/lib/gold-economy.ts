/** GOLD Economy v0.1: hypothetical allocation of distributable surplus, not a payment system. */
export const GOLD_POLICY = { creator: 618034, development: 236068, common: 145898 } as const;
export type GoldAllocation = { creator: number; development: number; common: number };
export function allocateGold(surplusGrosze: number): GoldAllocation {
  if (!Number.isSafeInteger(surplusGrosze) || surplusGrosze < 0) throw new RangeError("Surplus must be a nonnegative integer in grosze");
  const amount = BigInt(surplusGrosze);
  const divisor = 1000000n;
  const keys = ["creator", "development", "common"] as const;
  const shares = keys.map((key, order) => ({ key, order, base: amount * BigInt(GOLD_POLICY[key]) / divisor, remainder: amount * BigInt(GOLD_POLICY[key]) % divisor }));
  let remaining = amount - shares.reduce((sum, s) => sum + s.base, 0n);
  for (const share of [...shares].sort((a,b) => a.remainder === b.remainder ? a.order-b.order : a.remainder > b.remainder ? -1 : 1)) {
    if (remaining === 0n) break;
    share.base += 1n; remaining -= 1n;
  }
  return { creator: Number(shares[0].base), development: Number(shares[1].base), common: Number(shares[2].base) };
}
/** A receipt is only eligible after costs, taxes, refunds and contractual obligations are accounted for. */
export function distributableSurplus(input: { receipts: number; obligations: number }): number {
  const { receipts, obligations } = input;
  if (![receipts, obligations].every(n => Number.isSafeInteger(n) && n >= 0)) throw new RangeError("Invalid amounts");
  return Math.max(0, receipts - obligations);
}
