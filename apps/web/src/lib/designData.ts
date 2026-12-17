export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  direction: "in" | "out" | "yield";
  status: "Confirmed" | "Pending";
  timestamp: string;
  txHash: string;
  counterparty: string;
}

export interface AssetRowItem {
  id: string;
  name: string;
  sublabel: string;
  usdValue: string;
  meta: string;
  metaTone?: "positive" | "muted";
  symbol: string;
  tint: string;
}

export interface PocketItem {
  id: string;
  name: string;
  balanceUsd: number;
  goalUsd: number;
  yieldEarnedUsd: number;
  apyPercent: number;
  tag: string;
  icon: "shield" | "plane" | "landmark";
}

export const DESIGN_ACCOUNT = {
  handle: "@alex.orbit",
  totalBalanceUsd: 12480.42,
  checkingUsd: 3370.02,
  xlmUsd: 470.40,
  savingsUsd: 8640.00,
  totalYieldEarnedUsd: 14.62,
  blendApyPercent: 4.82,
  dailyLimitUsd: 1000,
  spentTodayUsd: 250,
};

export const DESIGN_ASSETS: AssetRowItem[] = [
  {
    id: "usdc",
    name: "US Dollar",
    sublabel: "3,370.02 USDC",
    usdValue: "$3,370.02",
    meta: "$1.00",
    metaTone: "muted",
    symbol: "$",
    tint: "bg-[#2563EB]/20 text-[#60A5FA]",
  },
  {
    id: "xlm",
    name: "Stellar",
    sublabel: "4,200 XLM",
    usdValue: "$470.40",
    meta: "+1.8%",
    metaTone: "positive",
    symbol: "X",
    tint: "bg-white/10 text-white",
  },
  {
    id: "savings",
    name: "Savings",
    sublabel: "3 pockets · 4.82%",
    usdValue: "$8,640.00",
    meta: "+$14.62",
    metaTone: "positive",
    symbol: "%",
    tint: "bg-[#10B981]/15 text-[#10B981]",
  },
];

export const DESIGN_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-1",
    title: "Maya Lin",
    subtitle: "Pending · 41h",
    amount: "-$250.00",
    direction: "out",
    status: "Pending",
    timestamp: "Today, 14:22",
    txHash: "8f3c91a2e4b019d74c8f2b10c982d31e9a441102a7b4f1",
    counterparty: "Claim link (41h left)",
  },
  {
    id: "act-2",
    title: "Emergency",
    subtitle: "Saved · Yesterday",
    amount: "+$1,500.00",
    direction: "in",
    status: "Confirmed",
    timestamp: "Yesterday, 19:05",
    txHash: "4d118b7e3c5a90f2b6a12d8f7e449b1031e578c2d901a3",
    counterparty: "Emergency pocket",
  },
  {
    id: "act-3",
    title: "Tomas Rivera",
    subtitle: "Sent · Dec 15",
    amount: "-$180.00",
    direction: "out",
    status: "Confirmed",
    timestamp: "Dec 15, 11:40",
    txHash: "2b98f03d14a6c2e7810f34b98d1e72c54a9012f8e34d11",
    counterparty: "@tomas",
  },
  {
    id: "act-4",
    title: "Interest",
    subtitle: "Yield · Dec 15",
    amount: "+$1.14",
    direction: "yield",
    status: "Confirmed",
    timestamp: "Dec 15, 00:01",
    txHash: "9c742e81b3d05f41e8a290b6c71d32a8f4120b9c8e1277",
    counterparty: "Savings yield",
  },
];

export const INITIAL_POCKETS: PocketItem[] = [
  {
    id: "pkt-emergency",
    name: "Emergency",
    balanceUsd: 4500.00,
    goalUsd: 6000.00,
    yieldEarnedUsd: 8.40,
    apyPercent: 4.82,
    tag: "4.82% APY",
    icon: "shield",
  },
  {
    id: "pkt-tokyo",
    name: "Tokyo Trip",
    balanceUsd: 2440.00,
    goalUsd: 3500.00,
    yieldEarnedUsd: 4.18,
    apyPercent: 4.82,
    tag: "May 2027",
    icon: "plane",
  },
  {
    id: "pkt-tax",
    name: "Tax Reserve",
    balanceUsd: 1700.00,
    goalUsd: 2500.00,
    yieldEarnedUsd: 2.04,
    apyPercent: 4.82,
    tag: "Quarterly",
    icon: "landmark",
  },
];

export function splitUsdParts(value: number): { whole: string; cents: string } {
  const fixed = value.toFixed(2);
  const [intPart, decPart] = fixed.split(".");
  const formattedInt = Number(intPart).toLocaleString("en-US");
  return { whole: `$${formattedInt}`, cents: `.${decPart}` };
}
