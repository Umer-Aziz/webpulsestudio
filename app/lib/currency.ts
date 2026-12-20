export const CURRENCIES = ["GBP","USD","EUR","CAD","AUD","AED","SAR","PKR","INR","CHF"] as const;
export type Currency = typeof CURRENCIES[number];
export type Rate = { rate: number; date: string };
export type Rates = Partial<Record<Currency, Rate>>;
export const CURRENCY_NAMES: Record<Currency,string> = {
  GBP:"British pound",USD:"US dollar",EUR:"Euro",CAD:"Canadian dollar",AUD:"Australian dollar",
  AED:"UAE dirham",SAR:"Saudi riyal",PKR:"Pakistani rupee",INR:"Indian rupee",CHF:"Swiss franc",
};
export const MAX_RATE_AGE = 7 * 86400000;
export function isCurrency(value: unknown): value is Currency {
  return typeof value === "string" && (CURRENCIES as readonly string[]).includes(value);
}
export function validRate(value: unknown, now = Date.now()): value is Rate {
  if (!value || typeof value !== "object") return false;
  const {rate,date} = value as Partial<Rate>;
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0 || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const time = Date.parse(date+"T00:00:00Z");
  return Number.isFinite(time) && time <= now+86400000 && now-time <= MAX_RATE_AGE;
}
export function sanitizeRates(value: unknown, now = Date.now()): Rates {
  const result: Rates = {};
  if (!value || typeof value !== "object") return result;
  for (const currency of CURRENCIES) {
    const entry = (value as Record<string,unknown>)[currency];
    if (currency !== "GBP" && validRate(entry,now)) result[currency] = entry;
  }
  return result;
}
export function parseProviderRates(value: unknown, now = Date.now()): Rates {
  const result: Rates = {};
  if (!Array.isArray(value)) return result;
  for (const candidate of value as unknown[]) {
    if (!candidate || typeof candidate !== "object") continue;
    const row = candidate as Record<string, unknown>;
    const quote = row.quote;
    if (row.base !== "GBP" || !isCurrency(quote) || quote === "GBP") continue;
    const entry = {rate:row.rate,date:row.date};
    if(validRate(entry,now)) result[quote] = entry;
  }
  return result;
}
export function suggestedCurrency(locale: string): Currency {
  let region: string | undefined;
  try { region = new Intl.Locale(locale).maximize().region; } catch { return "GBP"; }
  const map: Record<string,Currency> = {GB:"GBP",US:"USD",CA:"CAD",AU:"AUD",AE:"AED",SA:"SAR",PK:"PKR",IN:"INR",CH:"CHF",LI:"CHF"};
  if (region && map[region]) return map[region];
  if (region && ["AT","BE","BG","HR","CY","EE","FI","FR","DE","GR","IE","IT","LV","LT","LU","MT","NL","PT","SK","SI","ES"].includes(region)) return "EUR";
  return "GBP";
}
export function activeCurrency(preference: Currency, rates: Rates): Currency {
  return preference !== "GBP" && validRate(rates[preference]) ? preference : "GBP";
}
export function convertPriceText(text: string, currency: Currency, rates: Rates): string {
  const active = activeCurrency(currency,rates);
  if (active === "GBP") return text;
  const rate = rates[active]!.rate;
  const number = (raw:string) => new Intl.NumberFormat("en-GB",{maximumFractionDigits:0}).format(Math.round(Number(raw.replace(/,/g,""))*rate));
  return text.replace(/£(\d[\d,]*)(?:[–-]£(\d[\d,]*))?/g,(_,first:string,last?:string) =>
    "≈ "+active+" "+number(first)+(last?"–"+number(last):""));
}
