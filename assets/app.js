
const WORKER_URL = "https://calm-hat-bf75school-sahayak-ai-api.rdhand123.workers.dev";
async function generateTool(){
 const form=document.querySelector('#toolForm'); if(!form)return;
 const fd=new FormData(form), prompt=fd.get('prompt')||'', subject=fd.get('subject')||'', level=fd.get('level')||'';
 if(!String(prompt).trim()&&!String(subject).trim()){alert('कृपया विषय या निर्देश लिखें।');return;}
 const btn=document.querySelector('#generate'), out=document.querySelector('#output'), status=document.querySelector('#status');
 btn.disabled=true;btn.textContent='कृपया प्रतीक्षा करें…';status.textContent='AI सामग्री तैयार कर रहा है…';out.textContent='कृपया प्रतीक्षा करें…';
 const state=document.querySelector('#state')?.value||'सामान्य';
 const system=document.querySelector('#guide')?.value||'स्पष्ट, उपयोगी और व्यवस्थित हिंदी सामग्री दें।';
 const toolTitle=document.querySelector('h2')?.textContent||'स्कूल सहायता टूल';
 const full=`आप हिंदी भाषी भारतीय राज्यों के स्कूल कर्मचारियों के सहायक हैं। चुना गया राज्य: ${state}। टूल: ${toolTitle}। स्तर/कक्षा: ${level}। विषय: ${subject}। निर्देश: ${prompt}। विशेष निर्देश: ${system}। साफ शीर्षक, क्रमांक और जरूरत पर तालिका दें। सरकारी नियम, आदेश, तिथियाँ या आँकड़े न गढ़ें। आधिकारिक जानकारी सत्यापित करने की सलाह दें। सामग्री कॉपी/प्रिंट करने योग्य हो।`;
 try{
  const r=await fetch(WORKER_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:full})});
  let data;try{data=await r.json()}catch{throw new Error('सर्वर से सही उत्तर नहीं मिला।')}
  if(!r.ok)throw new Error(data.error||data.message||'AI सेवा उपलब्ध नहीं है।');
  if(!data.text||!String(data.text).trim())throw new Error('AI से खाली उत्तर मिला।');
  out.textContent=data.text;status.textContent='सामग्री तैयार है। उपयोग से पहले जाँचें।';
 }catch(e){out.textContent='अभी सामग्री तैयार नहीं हो पाई। समस्या: '+e.message;status.textContent='AI सेवा से संपर्क नहीं हो पाया।'}
 finally{btn.disabled=false;btn.textContent='✨ AI से सामग्री तैयार करें'}
}
function copyOutput(){const t=document.querySelector('#output')?.innerText||'';if(!t.trim())return;navigator.clipboard?.writeText(t).then(()=>alert('कॉपी हो गया।')).catch(()=>alert('टेक्स्ट को चुनकर कॉपी करें।'));}
function downloadText(){const t=document.querySelector('#output')?.innerText||'';if(!t.trim())return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='school-sahayak-output.txt';a.click();URL.revokeObjectURL(a.href);}
