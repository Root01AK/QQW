export const products = [
  "Listed Securities",
  "Fixed Income",
  "Mutual Funds/ CIS",
  "Money Market Instruments",
  "Commodities / Metals",
  "Structured Products",
  "Private Funds",
  "Alternative Funds",
  "Capital Raising Solutions",
];

export const segments = ["Individual/Families", "Corporate Investors", "Institutional Investors"];

// ✅ ✅ | ⚠️ | ❌
export const availability = [
  ["✅", "✅", "✅"], // Listed Securities
  ["✅", "✅", "✅"], // Fixed Income
  ["✅", "✅", "✅"], // Mutual Funds
  ["✅", "✅", "✅"], // Money Market
  ["✅", "✅", "✅"], // Commodities
  ["⚠️", "⚠️", "✅"], // Structured
  ["❌", "⚠️", "✅"], // Private
  ["❌", "⚠️", "✅"], // Alternative
  ["❌", "✅", "✅"], // Capital Raising
];
