import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateLabPacket} from './bundle/lab-bridge.js';
const sample={schema:'caseflow.synthetic-evidence-transfer.v1',synthetic:true,incidentId:'SUP-001',packetDigest:'a'.repeat(64),evidence:Array.from({length:5},(_,i)=>({id:`E${i+1}`,kind:'email',source:'Synthetic source',sha256:'a'.repeat(64),content:'Synthetic record only'}))};
assert.equal(validateLabPacket(sample).evidence.length,5);
for(const bad of [
 {...sample,synthetic:false},
 {...sample,schema:'not-a-known-format'},
 {...sample,evidence:[...sample.evidence,{...sample.evidence[0]}]},
 {...sample,evidence:sample.evidence.map((x,i)=>i?x:{...x,content:'Authorization: Bearer token-secret'})}
])assert.throws(()=>validateLabPacket(bad));
const html=readFileSync('./bundle/index.html','utf8');
const app=readFileSync('./bundle/app.js','utf8');
assert(html.includes('lab-import-confirm')&&html.includes('lab-import-preview'));
assert(app.includes('LAB_EVIDENCE_IMPORTED')&&app.includes('c.audit=null;c.ai=null;c.investigation=null'));
console.log('PASS: lab transfer schema bounds, secret rejection, explicit user approval, UI and storage invalidation wiring');
