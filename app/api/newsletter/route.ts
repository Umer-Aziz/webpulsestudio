import { NextResponse } from "next/server";
import { createHash } from "node:crypto";

// Atomic shared limits across serverless instances. Fail closed if unavailable.
async function allowRequest(ip: string, email: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Rate limiter not configured");
  const hash = (value: string) => createHash("sha256").update(value).digest("hex");
  const script = "local a=redis.call('INCR',KEYS[1]); if a==1 then redis.call('EXPIRE',KEYS[1],3600) end; local b=redis.call('INCR',KEYS[2]); if b==1 then redis.call('EXPIRE',KEYS[2],3600) end; return (a<=10 and b<=3) and 1 or 0";
  const response = await fetch(url, {
    method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL",script,2,"newsletter:ip:"+hash(ip),"newsletter:email:"+hash(email)]),
    cache: "no-store", signal: AbortSignal.timeout(3000)
  });
  if (!response.ok) throw new Error("Rate limiter unavailable");
  const data = await response.json();
  if (data.result !== 0 && data.result !== 1) throw new Error("Rate limiter invalid response");
  return data.result === 1;
}


export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) return NextResponse.json({error:"Invalid origin."},{status:403});
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.consent !== true) return NextResponse.json({error:"Enter a valid email and agree to receive updates."},{status:400});
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ok:true});
    try {
      const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
      if (!(await allowRequest(ip,email))) return NextResponse.json({error:"Too many requests. Please try again in an hour."},{status:429,headers:{"Retry-After":"3600"}});
    } catch {
      return NextResponse.json({error:"Newsletter signup is temporarily unavailable."},{status:503});
    }
    const key = process.env.BREVO_API_KEY;
    const listId = Number(process.env.BREVO_LIST_ID);
    const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
    if (!key || !Number.isSafeInteger(listId) || listId < 1 || !Number.isSafeInteger(templateId) || templateId < 1) return NextResponse.json({error:"Newsletter signup is temporarily unavailable."},{status:503});
    const response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method:"POST", headers:{"api-key":key,"Content-Type":"application/json",accept:"application/json"},
      body:JSON.stringify({email,includeListIds:[listId],templateId,redirectionUrl:"https://www.webpulsestudio.co.uk/newsletter/confirmed"}),
      signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) {
      console.error("Newsletter provider status",response.status);
      return NextResponse.json({error:"Unable to request confirmation right now. Please try again later."},{status:502});
    }
    return NextResponse.json({ok:true});
  } catch {
    return NextResponse.json({error:"Unable to process your request. Please try again."},{status:400});
  }
}
