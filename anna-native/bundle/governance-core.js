/* Pure CASEFLOW governance: inspect records, never authenticate documents or perform actions. */
export const hasOutcomeEvidence = c => Array.isArray(c?.evidence) && c.evidence.some(e => e.kind === 'outcome' && String(e.content||'').trim().length >= 12 && String(e.source||'').trim());
export function validateClosure(c, decision, attested) {
  if(decision.state !== 'COMPLETE') return {ok:true,reason:''};
  if(!attested) return {ok:false,reason:'Explicit human confirmation is required before marking COMPLETE.'};
  if(!hasOutcomeEvidence(c))return {ok:false,reason:'Add an Outcome / verification observation with a named source before marking COMPLETE. A prior email or AI summary alone cannot verify closure.'};
  if(!String(decision.reason||'').trim() || !String(decision.nextAction||'').trim())return {ok:false,reason:'Record a review rationale and a final follow-up or monitoring action.'};
  return {ok:true,reason:''};
}
export function assurance(c, connected=true){
 const evidence=Array.isArray(c?.evidence)?c.evidence:[],history=Array.isArray(c?.history)?c.history:[];
 const checks=[
  {name:'Anna session / storage capability',ok:!!connected,detail:connected?'Anna runtime and storage methods available in this session':'Storage capability unavailable'},
  {name:'Case record consistency',ok:!!c?.id&&!!String(c.title||'').trim()&&!!String(c.description||'').trim(),detail:'Case ID, title and situation are present'},
  {name:'Labeled supporting evidence',ok:evidence.length>0&&evidence.every(e=>!!String(e.source||'').trim()&&!!String(e.content||'').trim()),detail:`${evidence.length} labeled user-supplied evidence item(s); authenticity not checked`},
  {name:'Traceable decision history',ok:history.some(h=>h.type==='CASE_CREATED')&&history.every(h=>!!h.type&&!!h.when),detail:'Timestamped case history with a creation event'},
  {name:'Closure evidence and human review',ok:c.state!=='COMPLETE'||(hasOutcomeEvidence(c)&&history.some(h=>h.type==='HUMAN_ACCEPTED'&&String(h.detail||'').includes('→ COMPLETE'))),detail:c.state==='COMPLETE'?'Completed cases require a labeled outcome observation and human-accepted state transition':'Not complete; closure check does not assert a verified outcome'}
 ];return {checks,passed:checks.filter(x=>x.ok).length,total:checks.length,independentlyVerified:false,readOnly:true};
}
export function reviewTimeline(c){return (c.history||[]).filter(h=>/HUMAN_|CASE_UPDATED|CASE_REOPENED|EVIDENCE_|ANNA_AI/.test(h.type)).slice().reverse()}
