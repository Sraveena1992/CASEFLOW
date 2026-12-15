import assert from 'node:assert/strict';
import {parseAnnaResponse} from './bundle/agent-core.js';
const report={summary:'Certificate not received',findings:[{claim:'Certificate missing',status:'SUPPORTED_BY_SUBMITTED_TEXT',evidenceIds:['E1','E999']}],recommendedActions:['Request certificate'],humanReviewQuestion:'Keep blocked?'};
const json=JSON.stringify(report);
const formats=[{text:json},{content:{type:'text',text:json}},{result:{content:[{type:'text',text:json}]}},{message:{content:[{type:'text',text:'```json\n'+json+'\n```'}]}},{output:[{content:[{type:'output_text',text:json}]}]},report];
for(const example of formats){const got=parseAnnaResponse(example,['E1']);assert.equal(got.summary,report.summary);assert.deepEqual(got.findings[0].evidenceIds,['E1']);assert.equal(got.independentlyVerified,false)}
assert.throws(()=>parseAnnaResponse({content:{type:'text',text:'Here is your recommendation'}},['E1']),/JSON report/);
assert.throws(()=>parseAnnaResponse({content:{type:'text',text:'{}'}},['E1']),/required/);
const ungrounded=parseAnnaResponse({content:{type:'text',text:JSON.stringify({...report,findings:[{claim:'Unsupported',status:'SUPPORTED_BY_SUBMITTED_TEXT',evidenceIds:['E999']}]})}},['E1']);assert.equal(ungrounded.findings[0].status,'UNKNOWN');
console.log('PASS: 6 Anna LLM envelope formats; evidence-ID guard; malformed output rejected');
