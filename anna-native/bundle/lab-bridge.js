/* Strictly validates the offline CASEFLOW synthetic evidence transfer format. */
const HEX=/^[a-f0-9]{64}$/;
const validText=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
export function validateLabPacket(p){
 if(!p||typeof p!=='object'||Array.isArray(p)||p.schema!=='caseflow.synthetic-evidence-transfer.v1'||p.synthetic!==true)throw Error('Only versioned synthetic evidence packets are supported');
 if(!validText(p.incidentId,100)||!HEX.test(p.packetDigest||''))throw Error('Invalid incident identity/digest');
 if(!Array.isArray(p.evidence)||p.evidence.length!==5)throw Error('Expected exactly five synthetic source descriptions');
 const seen=new Set();
 for(const e of p.evidence){
  if(!e||typeof e!=='object'||!/^E[1-5]$/.test(e.id)||seen.has(e.id)||!validText(e.source,140)||!validText(e.kind,40)||!validText(e.content,2900)||!HEX.test(e.sha256||''))throw Error('Invalid evidence item');
  if(/(?:authorization\s*:\s*bearer|sk-proj-|sk-[a-z0-9]{20,})/i.test(e.content))throw Error('Possible secret detected; sanitize before import');
  seen.add(e.id);
 }
 if(seen.size!==5)throw Error('Missing evidence ID');
 return p;
}
