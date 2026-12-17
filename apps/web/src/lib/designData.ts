export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  asset: "USDC" | "XLM";
  direction: "in" | "out" | "yield";
  timestamp: string;
  status: "Confirmed" | "Pending";
  txHash: string;
  counterparty: string;
}

export interface PocketItem {
  id: string;
  name: string;
  balanceUsd: number;
  goalUsd: number;
  yieldEarnedUsd: number;
  apyPercent: number;
  tag: string;
}

export const DESIGN_ACCOUNT = {
  handle: "@alex.orbit",
  totalBalanceUsd: 12480.42,
  checkingUsd: 3840.42,
  savingsUsd: 8640.00,
  totalYieldEarnedUsd: 14.62,
  blendApyPercent: 4.82,
  dailyLimitUsd: 1000,
  spentTodayUsd: 250,
};

export const DESIGN_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-1",
    title: "Maya Lin",
    subtitle: "Claim link · Earning 4.82% · 41h left",
    amount: "-$250.00",
    asset: "USDC",
    direction: "out",
    timestamp: "Today, 14:22",
    status: "Pending",
    txHash: "8f3c91a2e4b019d74c8f2b10c982d31e9a441102a7b4f1",
    counterparty: "Link #k94x... (Blend TestnetV2)",
  },
  {
    id: "act-2",
    title: "Emergency Pocket",
    subtitle: "Deposit · Blend Yield",
    amount: "+$1,500.00",
    asset: "USDC",
    direction: "in",
    timestamp: "Yesterday, 19:05",
    status: "Confirmed",
    txHash: "4d118b7e3c5a90f2b6a12d8f7e449b1031e578c2d901a3",
    counterparty: "Pocket W...7Q4M",
  },
  {
    id: "act-3",
    title: "Tomas Rivera",
    subtitle: "Sent to @tomas · Path Payment",
    amount: "-$180.00",
    asset: "USDC",
    direction: "out",
    timestamp: "Dec 15, 11:40",
    status: "Confirmed",
    txHash: "2b98f03d14a6c2e7810f34b98d1e72c54a9012f8e34d11",
    counterparty: "@tomas",
  },
  {
    id: "act-4",
    title: "Blend Yield Credit",
    subtitle: "Daily pool interest",
    amount: "+$1.14",
    asset: "USDC",
    direction: "yield",
    timestamp: "Dec 15, 00:01",
    status: "Confirmed",
    txHash: "9c742e81b3d05f41e8a290b6c71d32a8f4120b9c8e1277",
    counterparty: "Blend TestnetV2",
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
    tag: "Liquid anytime",
  },
  {
    id: "pkt-tokyo",
    name: "Tokyo Trip",
    balanceUsd: 2440.00,
    goalUsd: 3500.00,
    yieldEarnedUsd: 4.18,
    apyPercent: 4.82,
    tag: "Target May 2027",
  },
  {
    id: "pkt-tax",
    name: "Tax Reserve",
    balanceUsd: 1700.00,
    goalUsd: 2500.00,
    yieldEarnedUsd: 2.04,
    apyPercent: 4.82,
    tag: "Quarterly reserve",
  },
];

export function splitUsdParts(value: number): { whole: string; cents: string } {
  const fixed = value.toFixed(2);
  const [intPart, decPart] = fixed.split(".");
  const formattedInt = Number(intPart).toLocaleString("en-US");
  return { whole: `$${formattedInt}`, cents: `.${decPart}` };
}
