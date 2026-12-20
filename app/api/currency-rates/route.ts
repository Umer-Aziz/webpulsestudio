import { NextResponse } from "next/server";
import { CURRENCIES, parseProviderRates } from "../../lib/currency";

export async function GET() {
  const quotes = CURRENCIES.filter(code=>code!=="GBP").join(",");
  try {
    const response = await fetch("https://api.frankfurter.dev/v2/rates?base=GBP&quotes="+quotes,{
      next:{revalidate:3600}, signal:AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Exchange rate provider unavailable");
    const rates = parseProviderRates(await response.json());
    if (!Object.keys(rates).length) throw new Error("No current reference rates");
    return NextResponse.json({base:"GBP",rates,source:"Frankfurter"},{
      headers:{"Cache-Control":"public, s-maxage=3600, stale-while-revalidate=3600"},
    });
  } catch {
    return NextResponse.json({base:"GBP",rates:{},error:"Exchange rates temporarily unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
