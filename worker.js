// KAIRO AI backend for Cloudflare Workers.
// Add GEMINI_API_KEY as a Worker Secret. Never expose it in the website or GitHub.
export default {
 async fetch(request, env) {
  const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
  if(request.method==="OPTIONS") return new Response(null,{headers});
  if(new URL(request.url).pathname!=="/api/chat") return new Response("Not found",{status:404,headers});
  if(request.method!=="POST") return new Response("Method not allowed",{status:405,headers});
  if(!env.GEMINI_API_KEY) return Response.json({error:"Missing GEMINI_API_KEY"},{status:500,headers});
  try {
   const body=await request.json();
   const contents=(Array.isArray(body.messages)?body.messages:[]).slice(-20).map(m=>({role:m.role==="model"?"model":"user",parts:[{text:String(m.parts?.[0]?.text||"").slice(0,8000)}]}));
   const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+encodeURIComponent(env.GEMINI_API_KEY),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({system_instruction:{parts:[{text:"تو Kian AI، دستیار فارسی‌زبان KAIRO هستی. دقیق، روشن و دوستانه جواب بده."}]},contents,generationConfig:{temperature:0.7,maxOutputTokens:1200}})});
   const data=await response.json();
   if(!response.ok) return Response.json({error:data.error?.message||"Gemini error"},{status:response.status,headers});
   const reply=data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"پاسخی دریافت نشد.";
   return Response.json({reply},{headers:{...headers,"Cache-Control":"no-store"}});
  } catch(e) { return Response.json({error:"Invalid request"},{status:400,headers}); }
 }
};