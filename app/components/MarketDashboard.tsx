"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  Search,
} from "lucide-react";

const CONTRACT = "0x1f5972b9D1DFD1306680d67D05c86C97eC2DE4Dc";

const CHART_URL =
  `https://www.geckoterminal.com/bsc/tokens/${CONTRACT}` +
  "?embed=1&info=0&swaps=0&light_chart=0&chart_type=price&resolution=1m&bg_color=07182d";

type MarketData = {
  available: boolean;
  message?: string;
  error?: string;
  priceUsd?: string | null;
  marketCap?: number | null;
  fdv?: number | null;
  liquidity?: number | null;
  volume24h?: number | null;
  priceChange24h?: number | null;
  buys24h?: number | null;
  sells24h?: number | null;
  dex?: string | null;
  pairUrl?: string | null;
  updatedAt?: string;
};

type SecurityData = {
  available: boolean;
  error?: string;
  checkedAt?: string;
  checks?: Record<string, string | null | undefined>;
};

function money(value?: number | string | null) {
  if (value === null || value === undefined || value === "") return "—";

  const number = Number(value);

  if (!Number.isFinite(number)) return "—";
  if (number < 0.000001 && number > 0) return "$" + number.toExponential(3);
  if (number < 0.01 && number > 0) return "$" + number.toFixed(8);
  if (number < 1) return "$" + number.toFixed(6);

  return "$" + number.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
}

function compactMoney(value?: number | null) {
  if (value === null || value === undefined) return "—";

  return "$" + new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function statusFor(
  value: string | null | undefined,
  positive: string,
  safeValue: string
) {
  if (value === safeValue) {
    return { label: positive, good: true, known: true };
  }

  if (value === "0" || value === "1") {
    return { label: "Flagged", good: false, known: true };
  }

  return { label: "Not reported", good: false, known: false };
}

const securityLabels = [
  {
    key: "sourceVerified",
    label: "Contract source verified",
    positive: "Verified",
    safeValue: "1",
  },
  {
    key: "honeypot",
    safeValue: "0",
    label: "Honeypot detection",
    positive: "Not detected",
  },
  {
    key: "mintable",
    safeValue: "0",
    label: "Additional minting ability",
    positive: "Not detected",
  },
  {
    key: "blacklist",
    safeValue: "0",
    label: "Blacklist function",
    positive: "Not detected",
  },
  {
    key: "proxy",
    safeValue: "0",
    label: "Proxy contract",
    positive: "Not detected",
  },
  {
    key: "hiddenOwner",
    safeValue: "0",
    label: "Hidden owner",
    positive: "Not detected",
  },
  {
    key: "ownerCanTakeBack",
    safeValue: "0",
    label: "Ownership recovery ability",
    positive: "Not detected",
  },
  {
    key: "ownerCanChangeBalance",
    safeValue: "0",
    label: "Owner balance modification",
    positive: "Not detected",
  },
  {
    key: "tradingPausable",
    safeValue: "0",
    label: "Transfer pausing ability",
    positive: "Not detected",
  },
  {
    key: "taxModifiable",
    safeValue: "0",
    label: "Tax modification ability",
    positive: "Not detected",
  },
];

export default function MarketDashboard() {
  const [market, setMarket] = useState<MarketData | null>(null);
  const [marketLoading, setMarketLoading] = useState(true);
  const [scan, setScan] = useState<SecurityData | null>(null);
  const [scanning, setScanning] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadMarket = useCallback(async () => {
    try {
      const response = await fetch("/api/market", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Market request failed");
      }

      const data = await response.json();
      setMarket(data);
    } catch {
      setMarket({
        available: false,
        message: "Market data is temporarily unavailable.",
      });
    } finally {
      setMarketLoading(false);
    }
  }, []);

  const runScan = async () => {
    setScanning(true);
    setScan(null);

    try {
      const response = await fetch("/api/security", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Security request failed");
      }

      const data = await response.json();
      setScan(data);
    } catch {
      setScan({
        available: false,
        error: "Unable to connect to the security provider.",
      });
    } finally {
      setScanning(false);
    }
  };

  useEffect(() => {
    void loadMarket();

    const timer = window.setInterval(() => {
      void loadMarket();
    }, 30000);

    return () => window.clearInterval(timer);
  }, [loadMarket]);

  const copyContract = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const change = market?.priceChange24h;
  const changePositive = typeof change === "number" && change >= 0;

  return (
    <section
      className="mx-auto w-full max-w-[1120px] px-5 py-20 md:px-8"
      id="market"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-black tracking-[3px] text-[#68dfa7]">
            <Activity size={16} />
            LIVE MARKET INTELLIGENCE
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
            THE <span className="text-[#f5b927]">MARKET.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
            Follow $1000XMAS market activity, live price movement,
            trading volume and liquidity on BNB Smart Chain.
          </p>
        </div>

        <button
          onClick={() => {
            setMarketLoading(true);
            void loadMarket();
          }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold text-white transition hover:border-[#f5b927] hover:text-[#f5b927]"
        >
          <RefreshCw
            size={14}
            className={marketLoading ? "animate-spin" : ""}
          />
          Refresh data
        </button>
      </div>

      {/* LIVE GECKOTERMINAL CHART */}
      <div className="mb-10 overflow-hidden rounded-xl border border-[#f5b927]/20 bg-[#07182d] shadow-[0_20px_70px_rgba(0,0,0,0.3)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <div className="text-sm font-black tracking-wide text-white">
              $1000XMAS <span className="text-[#f5b927]">/ USD</span>
            </div>
            <div className="mt-1 text-[10px] font-bold tracking-[2px] text-white/40">
              LIVE PRICE CHART · BNB SMART CHAIN
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-[#68dfa7]">
            <span className="h-2 w-2 rounded-full bg-[#68dfa7] shadow-[0_0_10px_#68dfa7]" />
            GECKOTERMINAL
          </div>
        </div>

        <div className="live-chart-frame">
          <iframe
            src={CHART_URL}
            title="Live $1000XMAS price chart on GeckoTerminal"
            loading="lazy"
            allow="clipboard-write"
            allowFullScreen
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
          <span className="text-[10px] text-white/40">
            Interactive chart powered by GeckoTerminal.
          </span>

          <a
            href={`https://www.geckoterminal.com/bsc/tokens/${CONTRACT}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[10px] font-black tracking-wider text-[#f5b927] transition hover:text-white"
          >
            OPEN FULL CHART <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* LIVE PRICE */}
      <div className="border-y border-white/15 py-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-xs font-bold tracking-[2px] text-white/50">
              $1000XMAS / USD
            </div>

            <div className="mt-3 text-4xl font-black tracking-tight text-white md:text-6xl">
              {marketLoading && !market
                ? "Loading..."
                : market?.available
                  ? money(market.priceUsd)
                  : "Not available"}
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm font-bold">
              {market?.available && typeof change === "number" ? (
                <>
                  {changePositive ? (
                    <ArrowUpRight size={17} className="text-[#68dfa7]" />
                  ) : (
                    <ArrowDownRight size={17} className="text-[#ff7184]" />
                  )}

                  <span
                    className={
                      changePositive
                        ? "text-[#68dfa7]"
                        : "text-[#ff7184]"
                    }
                  >
                    {changePositive ? "+" : ""}
                    {change.toFixed(2)}% (24h)
                  </span>
                </>
              ) : (
                <span className="text-white/45">
                  24-hour movement unavailable
                </span>
              )}
            </div>
          </div>

          <div className="text-xs text-white/45">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#68dfa7]" />

            {market?.available
              ? "Market feed connected"
              : "Waiting for market data"}

            {market?.updatedAt && (
              <div className="mt-2">
                Updated {new Date(market.updatedAt).toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>

        {!marketLoading && !market?.available && (
          <p className="mt-5 text-sm text-[#f5b927]">
            {market?.message ||
              market?.error ||
              "No indexed trading pair was found. Market figures will appear when data becomes available."}
          </p>
        )}
      </div>

      {/* MARKET STATISTICS */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-7 border-b border-white/15 py-8 md:grid-cols-4">
        <div>
          <div className="text-xs font-bold tracking-wider text-white/45">
            MARKET CAP
          </div>
          <div className="mt-2 text-xl font-black text-white">
            {compactMoney(market?.marketCap)}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-wider text-white/45">
            LIQUIDITY
          </div>
          <div className="mt-2 text-xl font-black text-white">
            {compactMoney(market?.liquidity)}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-wider text-white/45">
            24H VOLUME
          </div>
          <div className="mt-2 text-xl font-black text-white">
            {compactMoney(market?.volume24h)}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-wider text-white/45">
            FULLY DILUTED VALUE
          </div>
          <div className="mt-2 text-xl font-black text-white">
            {compactMoney(market?.fdv)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 border-b border-white/15 py-7 md:grid-cols-3">
        <div>
          <div className="text-xs font-bold tracking-wider text-white/45">
            24H BUYS
          </div>
          <div className="mt-2 text-2xl font-black text-[#68dfa7]">
            {market?.buys24h ?? "—"}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-wider text-white/45">
            24H SELLS
          </div>
          <div className="mt-2 text-2xl font-black text-[#ff7184]">
            {market?.sells24h ?? "—"}
          </div>
        </div>

        <div className="col-span-2 md:col-span-1">
          <div className="text-xs font-bold tracking-wider text-white/45">
            TRADING VENUE
          </div>
          <div className="mt-2 text-2xl font-black text-[#f5b927]">
            {market?.dex || "—"}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 py-8">
        <a
          href={`https://www.geckoterminal.com/bsc/tokens/${CONTRACT}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#f5b927] px-6 py-3 text-xs font-black text-[#07182d] transition hover:-translate-y-1"
        >
          GeckoTerminal <ExternalLink size={14} />
        </a>

        <a
          href={
            market?.pairUrl ||
            `https://dexscreener.com/bsc/${CONTRACT}`
          }
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#d90820] px-6 py-3 text-xs font-black text-white transition hover:-translate-y-1"
        >
          DEX Screener <ExternalLink size={14} />
        </a>

        <a
          href={`https://bscscan.com/token/${CONTRACT}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-black text-white transition hover:border-[#f5b927] hover:text-[#f5b927]"
        >
          BscScan <ExternalLink size={14} />
        </a>
      </div>

      {/* CONTRACT SECURITY SCANNER */}
      <div className="mt-12 border-t border-white/15 pt-10" id="scanner">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-black tracking-[3px] text-[#68dfa7]">
              <ShieldCheck size={16} />
              WEB3 SECURITY
            </div>

            <h3 className="text-3xl font-black text-white md:text-4xl">
              CONTRACT <span className="text-[#f5b927]">SCANNER.</span>
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">
              Check available automated security signals for the official
              token contract.
            </p>
          </div>

          <button
            onClick={runScan}
            disabled={scanning}
            className="inline-flex items-center gap-2 rounded-full bg-[#68dfa7] px-6 py-3 text-xs font-black text-[#07182d] transition hover:-translate-y-1 disabled:opacity-50"
          >
            {scanning ? (
              <RefreshCw size={15} className="animate-spin" />
            ) : (
              <Search size={15} />
            )}

            {scanning ? "SCANNING..." : "SCAN CONTRACT"}
          </button>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-5">
          <div className="min-w-0">
            <div className="text-[10px] font-bold tracking-[2px] text-white/40">
              OFFICIAL BNB CHAIN CONTRACT
            </div>

            <div className="mt-2 break-all font-mono text-xs text-[#f5b927]">
              {CONTRACT}
            </div>
          </div>

          <button
            onClick={copyContract}
            className="shrink-0 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white hover:border-[#f5b927] hover:text-[#f5b927]"
          >
            {copied ? "COPIED" : "COPY ADDRESS"}
          </button>
        </div>

        {scan && (
          <div className="mt-7">
            {!scan.available ? (
              <p className="text-sm text-[#f5b927]">
                {scan.error ||
                  "The security report is currently unavailable. Please try again."}
              </p>
            ) : (
              <>
                <div className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
                  <ShieldAlert size={17} className="text-[#f5b927]" />
                  Automated security findings
                </div>

                <div className="divide-y divide-white/10">
                  {securityLabels.map((item) => {
                    const status = statusFor(
                      scan.checks?.[item.key],
                      item.positive,
                      item.safeValue
                    );

                    return (
                      <div
                        key={item.key}
                        className="flex flex-wrap items-center justify-between gap-3 py-4"
                      >
                        <span className="text-sm text-white/75">
                          {item.label}
                        </span>

                        <span
                          className={`text-xs font-black ${
                            !status.known
                              ? "text-white/40"
                              : status.good
                                ? "text-[#68dfa7]"
                                : "text-[#ff7184]"
                          }`}
                        >
                          {status.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
                  <div>
                    <div className="text-xs font-bold text-white/45">
                      BUY TAX REPORTED
                    </div>
                    <div className="mt-2 text-lg font-black text-white">
                      {scan.checks?.buyTax != null
                        ? `${Number(scan.checks.buyTax).toFixed(2)}%`
                        : "—"}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-white/45">
                      SELL TAX REPORTED
                    </div>
                    <div className="mt-2 text-lg font-black text-white">
                      {scan.checks?.sellTax != null
                        ? `${Number(scan.checks.sellTax).toFixed(2)}%`
                        : "—"}
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-xs leading-6 text-white/40">
                  Automated third-party screening only. Results may be
                  incomplete or change over time. This is not a formal
                  smart-contract audit or investment recommendation.
                  {scan.checkedAt &&
                    ` Checked ${new Date(scan.checkedAt).toLocaleString()}.`}
                </p>
              </>
            )}
          </div>
        )}

        {!scan && (
          <p className="mt-5 text-xs leading-6 text-white/40">
            Run a scan to request the latest available security information.
            No security status is assumed before a report is returned.
          </p>
        )}
      </div>
    </section>
  );
}
