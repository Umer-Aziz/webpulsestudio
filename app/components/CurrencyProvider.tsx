"use client";

import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
import {CURRENCIES,CURRENCY_NAMES,activeCurrency,convertPriceText,isCurrency,sanitizeRates,suggestedCurrency,type Currency,type Rates} from "../lib/currency";

const PREFERENCE_KEY = "webpulse-currency-v1";
const RATES_KEY = "webpulse-rates-v1";
const REFRESH_MS = 3600000;
type Context = {preference:Currency; currency:Currency; suggestion:Currency; rates:Rates; loading:boolean; failed:boolean; choose:(currency:Currency)=>void; format:(text:string)=>string};
const CurrencyContext = createContext<Context>({preference:"GBP",currency:"GBP",suggestion:"GBP",rates:{},loading:true,failed:false,choose:()=>{},format:text=>text});

export function CurrencyProvider({children}:{children:ReactNode}) {
  const [preference,setPreference] = useState<Currency>("GBP");
  const [suggestion,setSuggestion] = useState<Currency>("GBP");
  const [rates,setRates] = useState<Rates>({});
  const [loading,setLoading] = useState(true);
  const [failed,setFailed] = useState(false);
  const [explicit,setExplicit] = useState(false);
  useEffect(()=>{
    let alive=true, pending=false, lastFetch=0;
    const controller=new AbortController();
    try {
      const saved=localStorage.getItem(PREFERENCE_KEY);
      if(isCurrency(saved)){setPreference(saved);setExplicit(true);}
      const cache=JSON.parse(localStorage.getItem(RATES_KEY)||"null");
      const valid=sanitizeRates(cache?.rates);
      if(Object.keys(valid).length){setRates(valid);if(typeof cache.fetchedAt==="number"&&cache.fetchedAt<=Date.now())lastFetch=cache.fetchedAt;}
    } catch {}
    setSuggestion(suggestedCurrency(navigator.language));
    const refresh=async()=>{
      if(pending||!alive)return;
      if(Date.now()-lastFetch<REFRESH_MS){setLoading(false);return;}
      pending=true;setLoading(true);
      try{
        const response=await fetch("/api/currency-rates",{signal:controller.signal});
        if(!response.ok)throw new Error("Rates unavailable");
        const data=await response.json();
        const valid=sanitizeRates(data.rates);
        if(data.base!=="GBP"||!Object.keys(valid).length)throw new Error("Invalid rates");
        if(!alive)return;
        lastFetch=Date.now();setRates(valid);setFailed(false);
        try{localStorage.setItem(RATES_KEY,JSON.stringify({rates:valid,fetchedAt:lastFetch}));}catch{}
      }catch{
        if(alive){setFailed(true);setRates(previous=>sanitizeRates(previous));}
      }finally{pending=false;if(alive)setLoading(false);}
    };
    const sync=(event:StorageEvent)=>{if(event.key===PREFERENCE_KEY&&isCurrency(event.newValue)){setPreference(event.newValue);setExplicit(true);}};
    refresh();
    const timer=window.setInterval(()=>{if(!document.hidden)refresh();},REFRESH_MS);
    window.addEventListener("focus",refresh);window.addEventListener("storage",sync);
    return()=>{alive=false;controller.abort();window.clearInterval(timer);window.removeEventListener("focus",refresh);window.removeEventListener("storage",sync);};
  },[]);
  const currency=activeCurrency(preference,rates);
  const value=useMemo<Context>(()=>({
    preference,currency,suggestion:explicit?"GBP":suggestion,rates,loading,failed,
    choose:code=>{setPreference(code);setExplicit(true);try{localStorage.setItem(PREFERENCE_KEY,code);}catch{}},
    format:text=>convertPriceText(text,currency,rates),
  }),[preference,currency,suggestion,rates,loading,failed,explicit]);
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
export function useCurrency(){return useContext(CurrencyContext);}

/** Keep canonical amounts intact; animate only the rendered label, never its parent. */
export function PriceText({text,animate=false}:{text:string;animate?:boolean}) {
  const {format,currency}=useCurrency();
  const display=format(text);
  return <span title={currency!=="GBP"&&display!==text?text+" GBP base price · converted estimate":undefined} className="wp-price-text"><span key={display} className={animate?"wp-currency-value":undefined}>{display}</span></span>;
}

export function CurrencyPicker({compact=false,dark=false}:{compact?:boolean;dark?:boolean}) {
  const {preference,currency,suggestion,rates,loading,failed,choose}=useCurrency();
  const unavailable=preference!=="GBP"&&currency==="GBP";
  const selectedDate=currency!=="GBP"?rates[currency]?.date:undefined;
  const status=unavailable?(loading?"Loading rates; showing GBP until ready.":"Rates unavailable for "+preference+"; showing GBP."):selectedDate?"Reference rate: "+selectedDate+(failed?" · cached":""):"GBP base prices.";
  return <div className={"wp-currency-picker "+(dark?"wp-currency-dark ":"")+(compact?"wp-currency-compact":"")} aria-label="Currency preferences">
    <div className="wp-currency-row">
      <label className="wp-currency-label"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg><span>Display currency</span><select aria-label="Display currency" value={preference} onChange={event=>{if(isCurrency(event.target.value))choose(event.target.value);}}>{CURRENCIES.map(code=><option key={code} value={code}>{code+" · "+CURRENCY_NAMES[code]}</option>)}</select></label>
      {suggestion!=="GBP"&&suggestion!==preference&&<button type="button" className="wp-currency-suggestion" onClick={()=>choose(suggestion)}>Suggested: {suggestion}</button>}
    </div>
    <p className="wp-currency-note" role="status">{status} {currency!=="GBP"?"Converted estimates only. ":""}Final quotes and billing in GBP. <a href="https://frankfurter.dev/" target="_blank" rel="noreferrer">Rates: Frankfurter</a></p>
  </div>;
}
