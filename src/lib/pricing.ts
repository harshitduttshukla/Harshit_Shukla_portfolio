export const startingPrices = {
  starterWebsite: 30_000,
  businessWebsite: 40_000,
  webApp: 100_000,
  saas: 130_000,
  aiFeature: 50_000,
  seoAudit: 15_000,
  monthlySeo: 12_000,
} as const;

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatInr(amount: number) {
  return rupees.format(amount);
}
