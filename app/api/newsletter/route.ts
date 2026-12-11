import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) return NextResponse.json({error:"Invalid origin."},{status:403});
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.consent !== true) return NextResponse.json({error:"Enter a valid email and agree to receive updates."},{status:400});
    const key = process.env.BREVO_API_KEY;
    const listId = Number(process.env.BREVO_LIST_ID);
    const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
    if (!key || !Number.isSafeInteger(listId) || listId < 1 || !Number.isSafeInteger(templateId) || templateId < 1) return NextResponse.json({error:"Newsletter signup is temporarily unavailable."},{status:503});
    const response = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method:"POST", headers:{"api-key":key,"Content-Type":"application/json",accept:"application/json"},
      body:JSON.stringify({email,includeListIds:[listId],templateId,redirectionUrl:"https://webpulsestudio.co.uk/#newsletter"}),
      signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Newsletter provider error", response.status, detail);
      return NextResponse.json({error:"Unable to request confirmation right now. Please try again later."},{status:502});
    }
    return NextResponse.json({ok:true});
  } catch {
    return NextResponse.json({error:"Unable to process your request. Please try again."},{status:400});
  }
}
