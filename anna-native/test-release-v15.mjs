import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {analyzeCase} from './bundle/agent-core.js';
import {buildInvestigationPrompt} from './bundle/investigation-core.js';
const record={id:'supplier-qa',workflow:'vendor',title:'Supplier Onboarding Failure — QA', evidence:[
{source:'Procurement email',content:'Procurement claims supplier approved, however approval ID and compliance clearance record not provided.'},
{source:'Synthetic compliance certificate',content:'Certificate lists registration number 987654321. Issuer authenticity not independently verified.'},
{source:'Synthetic HAR trace',content:'POST /activate first HTTP 202 Accepted, retry HTTP 409 Conflict.'},
{source:'Synthetic ERP snapshot',content:'Supplier registration number 987654312, supplier_status ACTIVE, compliance_approval PENDING, approved_by NULL.'}
]};
const a=analyzeCase(record,{now:'2026-11-11T00:00:00Z'});
const byId=Object.fromEntries(a.checklist.map(x=>[x.id,x]));
assert.notEqual(byId.identity.status,'NOT_DOCUMENTED');
assert.notEqual(byId.compliance.status,'NOT_DOCUMENTED');
assert.ok(byId.identity.evidenceIds.includes('E2'));
assert.ok(byId.compliance.evidenceIds.includes('E2'));
assert.equal(byId.security.status,'NOT_DOCUMENTED');
assert.ok(a.checklist.every(x=>x.status!=='VERIFIED'));
assert.equal(a.independentlyVerified,false);
const noEvidence=analyzeCase({...record,evidence:[]});
assert.equal(noEvidence.risk,'INSUFFICIENT_EVIDENCE');
const html=readFileSync('./bundle/index.html','utf8');
assert.match(html,/Select a case from the list or start a new case/);
assert.doesNotMatch(html,/Create first case/);
const prompt=buildInvestigationPrompt({title:'QA',evidence:[]});
assert.match(prompt,/redacted auth decisions/);
assert.match(prompt,/cannot prove approval was never granted/);
console.log('PASS: V15 registration/certificate source mapping, missing evidence, no verification inflation, safer AI prompt, workspace text');
