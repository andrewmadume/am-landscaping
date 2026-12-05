const required = ['name','email','phone','propertyType','service','location','description','contactMethod'];
const serviceIds=['landscaping','lawn-care','garden-care','trees-hedges','irrigation','paving','planting','commercial'];
export function validate(data, now=Date.now()) {
 if(!data || typeof data!=='object'||Array.isArray(data))return 'Invalid request.';
 if(data.website)return 'Unable to process this request.';
 for(const key of required)if(typeof data[key]!=='string'||!data[key].trim())return `Please complete ${key}.`;
 for(const [key,value] of Object.entries(data))if(key!=='startedAt'&&(typeof value!=='string'||value.length>(key==='description'?5000:2048)))return 'Invalid field length or type.';
 if(data.name.length>100||data.location.length>200||data.email.length>254)return 'A field exceeds its maximum length.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return 'Enter a valid email address.';
 if(!/^[+0-9 ()-]{7,30}$/.test(data.phone))return 'Enter a valid phone number.';
 if(data.description.trim().length<20)return 'Please describe your project in at least 20 characters.';
 if(!serviceIds.includes(data.service))return 'Select a valid service.';
 if(!['Residential','Commercial','Industrial','Institutional','Estate / complex','Other'].includes(data.propertyType))return 'Select a valid property type.';
 if(!['Email','Telephone','WhatsApp'].includes(data.contactMethod))return 'Select a valid contact method.';
 if(data.consent!=='yes')return 'Consent is required.';
 if(!Number.isFinite(data.startedAt)||now-data.startedAt<3000||now-data.startedAt>86400000)return 'Please refresh the page and complete the form.';
 return null;
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed.'})}
 if(!req.headers['content-type']?.includes('application/json'))return res.status(415).json({error:'JSON is required.'});
 if(Number(req.headers['content-length']||0)>20000)return res.status(413).json({error:'Request is too large.'});
 const origin=req.headers.origin;const host=req.headers.host;
 try { if(!origin||new URL(origin).host!==host)return res.status(403).json({error:'Invalid request origin.'}); } catch { return res.status(403).json({error:'Invalid request origin.'}); }
 const data=req.body;const error=validate(data);if(error)return res.status(400).json({error});
 if(!process.env.ENQUIRY_WEBHOOK_URL||!process.env.TURNSTILE_SECRET_KEY)return res.status(503).json({error:'Online enquiries are not configured. Your request has not been submitted.'});
 try{
  const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY,response:data.token||''}),signal:AbortSignal.timeout(5000)});
  const result=await verification.json();if(!result.success||result.hostname!==host.split(':')[0])return res.status(400).json({error:'Spam verification failed. Please try again.'});
  const endpoint=new URL(process.env.ENQUIRY_WEBHOOK_URL);if(endpoint.protocol!=='https:')throw new Error('Configuration');
  const payload=Object.fromEntries(['name','company','email','phone','propertyType','service','location','size','date','budget','description','contactMethod','consent'].map(key=>[key,data[key]||'']));
  const delivery=await fetch(endpoint,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json',...(process.env.ENQUIRY_WEBHOOK_SECRET?{Authorization:`Bearer ${process.env.ENQUIRY_WEBHOOK_SECRET}`}:{})},body:JSON.stringify({...payload,receivedAt:new Date().toISOString(),source:'DEE website'}),signal:AbortSignal.timeout(8000)});
  if(!delivery.ok)throw new Error('Delivery');
  return res.status(200).json({received:true});
 }catch{return res.status(502).json({error:'We could not confirm delivery. Please try again or use a configured contact method.'})}
}
