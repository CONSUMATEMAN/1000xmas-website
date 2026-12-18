import { NextResponse } from "next/server";

const CONTRACT = "0x1f5972b9D1DFD1306680d67D05c86C97eC2DE4Dc";

type Pair = {
  chainId?: string;
  dexId?: string;
  url?: string;
  pairAddress?: string;
  baseToken?: { address?: string; name?: string; symbol?: string };
  quoteToken?: { address?: string; name?: string; symbol?: string };
  priceUsd?: string | null;
  priceChange?: Record<string, number>;
  volume?: Record<string, number>;
  txns?: Record<string, { buys?: number; sells?: number }>;
  liquidity?: { usd?: number };
  fdv?: number;
  marketCap?: number;
  pairCreatedAt?: number;
};

export async function GET() {
  try {
    const response = await fetch(
      `https://api.dexscreener.com/token-pairs/v1/bsc/${CONTRACT}`,
      {
        headers: { Accept: "application/json" },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { available: false, error: "Market data provider unavailable." },
        { status: 502 }
      );
    }

    const pairs: Pair[] = await response.json();

    const matchingPairs = Array.isArray(pairs)
      ? pairs.filter(
          (pair) =>
            pair.chainId?.toLowerCase() === "bsc" &&
            pair.baseToken?.address?.toLowerCase() === CONTRACT.toLowerCase()
        )
      : [];

    const pair = matchingPairs.sort(
      (a, b) => (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0)
    )[0];

    if (!pair) {
      return NextResponse.json({
        available: false,
        message: "No indexed BNB Chain trading pair was found yet.",
      });
    }

    return NextResponse.json({
      available: true,
      token: pair.baseToken,
      priceUsd: pair.priceUsd ?? null,
      marketCap: pair.marketCap ?? null,
      fdv: pair.fdv ?? null,
      liquidity: pair.liquidity?.usd ?? null,
      volume24h: pair.volume?.h24 ?? null,
      priceChange24h: pair.priceChange?.h24 ?? null,
      buys24h: pair.txns?.h24?.buys ?? null,
      sells24h: pair.txns?.h24?.sells ?? null,
      pairAddress: pair.pairAddress ?? null,
      dex: pair.dexId ?? null,
      pairUrl: pair.url ?? null,
      pairCreatedAt: pair.pairCreatedAt ?? null,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { available: false, error: "Unable to retrieve market data." },
      { status: 500 }
    );
  }
}
