import { NextResponse } from "next/server";

const CONTRACT = "0x1f5972b9D1DFD1306680d67D05c86C97eC2DE4Dc";

export async function GET() {
  try {
    const response = await fetch(
      `https://api.gopluslabs.io/api/v1/token_security/56?contract_addresses=${CONTRACT}`,
      {
        headers: { Accept: "application/json" },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { available: false, error: "Security provider unavailable." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const result = data?.result?.[CONTRACT.toLowerCase()];

    if (data?.code !== 1 || !result) {
      return NextResponse.json({
        available: false,
        error: data?.message || "No security report is available.",
      });
    }

    return NextResponse.json({
      available: true,
      checkedAt: new Date().toISOString(),
      checks: {
        sourceVerified: result.is_open_source,
        honeypot: result.is_honeypot,
        mintable: result.is_mintable,
        blacklist: result.is_blacklisted,
        proxy: result.is_proxy,
        hiddenOwner: result.hidden_owner,
        ownerCanTakeBack: result.can_take_back_ownership,
        ownerCanChangeBalance: result.owner_change_balance,
        tradingPausable: result.transfer_pausable,
        taxModifiable: result.slippage_modifiable,
        buyTax: result.buy_tax,
        sellTax: result.sell_tax,
      },
    });
  } catch {
    return NextResponse.json(
      { available: false, error: "Unable to complete the security scan." },
      { status: 500 }
    );
  }
}
