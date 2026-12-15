// Deterministic, bounded command router; no model execution or external writes.
// Transcript text is untrusted and may only select the explicitly permitted intents.
const allowedViews = {workspace:'workspace', dashboard:'workspace', home:'home', assurance:'governance', governance:'governance', features:'features', about:'about', help:'how', how:'how'};
export function routeCommand(source) {
  const input=String(source??'').normalize('NFKC').trim().slice(0,400);
  const s=input.toLocaleLowerCase('en').replace(/[!?.,]/g,' ').replace(/\s+/g,' ').trim();
  if (!s) return {kind:'unknown'};
  // Deny automation of approvals, money movements, deletion or messages first.
  if (/\b(approve|activate supplier|release payment|pay invoice|delete|remove evidence|send email|send message|execute sql|transfer money|complete case|mark complete|publish)\b/.test(s))
    return {kind:'blocked',reason:'This requires a deliberate human review in the relevant interface. Voice commands cannot authorize it.'};
  if (/\b(search|find|dhundo|ढूंढो)\b/.test(s)) {
    const query=s.replace(/^(please\s+)?(search|find|dhundo|ढूंढो)(\s+(for|case|cases|the case))?\s*/,'').slice(0,80);
    return query?{kind:'search',query}:{kind:'unknown'};
  }
  if (/\b(new case|create case|naya case|नया केस)\b/.test(s)) return {kind:'newCase'};
  if (/\b(run|check|audit|chalao)\b.*\b(checklist|evidence audit|evidence check)\b/.test(s)) return {kind:'audit'};
  if (/\b(investigate|investigation|contradictions|जांच)\b/.test(s)) return {kind:'investigate'};
  if (/\b(analy[sz]e|ai suggestions|ai analysis)\b/.test(s)) return {kind:'analyze'};
  if (/\b(follow.?up|draft request|follow up)\b/.test(s)) return {kind:'followup'};
  if (/\b(check assurance|run assurance|assurance checks)\b/.test(s)) return {kind:'assurance'};
  if (/\b(case status|status of case|status batao)\b/.test(s)) return {kind:'caseStatus'};
  if (/\b(go to|open|show|dikhao|खोलो)\b/.test(s)) {
    for (const [word,view] of Object.entries(allowedViews)) if (new RegExp('\\b'+word+'\\b').test(s)) return {kind:'navigate',view};
  }
  // A bare descriptive case phrase is a search request, never permission to mutate or investigate.
  if (/^(supplier|vendor|customer|operations|incident|contract)\b/.test(s) && s.length>=8) return {kind:'search',query:s.slice(0,80)};
  return {kind:'unknown'};
}
