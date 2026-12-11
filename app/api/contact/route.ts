import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
const company = "hello@webpulsestudio.co.uk";
const escape = (s: string) => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c] || c));
export async function POST(request: Request) {
  try {
    if (request.headers.get("origin") !== new URL(request.url).origin) return NextResponse.json({success:false},{status:403});
    const raw = await request.text();
    if(raw.length > 16000) return NextResponse.json({success:false},{status:413});
    const body = JSON.parse(raw);
    const get = (k:string) => typeof body[k] === "string" ? body[k].trim() : "";
    if(get("website")) return NextResponse.json({success:true});
    const email=get("email"), name=get("name"), message=get("message");
    if(!name || name.length>150 || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length>5000 || !get("businessType")) return NextResponse.json({success:false},{status:400});
    const fields = [["Name",name],["Email",email],["Phone",get("phone")],["Industry",get("businessType")],["Service",get("service")],["Budget",get("budget")],["Package",get("plan")],["Project details",message]];
    if(fields.some(([label,value])=>label!=="Project details" && value.length>254)) return NextResponse.json({success:false},{status:400});
    const url=process.env.UPSTASH_REDIS_REST_URL, token=process.env.UPSTASH_REDIS_REST_TOKEN, key=process.env.BREVO_API_KEY;
    if(!url||!token||!key) return NextResponse.json({success:false},{status:503});
    const hash=(v:string)=>createHash("sha256").update(v).digest("hex");
    const ip=request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||"unknown";
    const script="local a=redis.call('INCR',KEYS[1]); if a==1 then redis.call('EXPIRE',KEYS[1],3600) end; local b=redis.call('INCR',KEYS[2]); if b==1 then redis.call('EXPIRE',KEYS[2],3600) end; return (a<=10 and b<=3) and 1 or 0";
    const limit=await fetch(url,{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(["EVAL",script,2,"contact:ip:"+hash(ip),"contact:email:"+hash(email.toLowerCase())]),cache:"no-store",signal:AbortSignal.timeout(3000)});
    if(!limit.ok) return NextResponse.json({success:false},{status:503});
    const result=(await limit.json()).result;
    if(result!==1) return NextResponse.json({success:false},{status:result===0?429:503});
    const rows=fields.map(([label,value])=>'<tr><td style="padding:12px;border-bottom:1px solid #334155;color:#93c5fd;font-weight:bold;vertical-align:top">'+escape(label)+'</td><td style="padding:12px;border-bottom:1px solid #334155;color:#e2e8f0;overflow-wrap:anywhere">'+escape(value||"Not provided").replace(/\r?\n/g,"<br>")+'</td></tr>').join("");
    const htmlContent='<div style="background:#0b1220;padding:24px 12px;font-family:Arial,sans-serif"><div style="max-width:600px;margin:auto;background:#111e30;border:1px solid #334155;border-radius:16px;padding:24px;color:white"><p style="color:#60a5fa;font-weight:bold">WebPulse Studio</p><h1 style="font-size:26px">New project enquiry</h1><p style="color:#cbd5e1">A visitor has requested a free quote. Reply directly to this email to contact them.</p><table style="width:100%;border-collapse:collapse">'+rows+'</table><p style="font-size:12px;color:#94a3b8">Website enquiry notification · WebPulse Studio</p></div></div>';
    const response=await fetch("https://api.brevo.com/v3/smtp/email",{method:"POST",headers:{"api-key":key,"Content-Type":"application/json",accept:"application/json"},body:JSON.stringify({sender:{name:"WebPulse Studio",email:company},to:[{email:company}],bcc:[{email:"umeraziz682@gmail.com"},{email:"umairaziz682@gmail.com"}],replyTo:{email},subject:"New WebPulse project enquiry",htmlContent,textContent:fields.map(([k,v])=>k+": "+v).join("\n")}),signal:AbortSignal.timeout(10000)});
    if(!response.ok){console.error("Contact provider status",response.status);return NextResponse.json({success:false},{status:502});}
    return NextResponse.json({success:true});
  } catch {return NextResponse.json({success:false},{status:503});}
}
