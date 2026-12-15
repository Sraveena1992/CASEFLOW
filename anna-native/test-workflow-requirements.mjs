import assert from 'node:assert/strict';
import {analyzeCase,requirementsFor} from './bundle/agent-core.js';
for(const workflow of ['vendor','customer','incident','contract','custom']){
 const r=analyzeCase({id:'t1',title:'Test',workflow,evidence:[{source:'Timeline email',content:'The issue is pending',when:'2026-11-07'}]});
 assert.equal(r.workflow,workflow);
 assert.equal(r.checklist.length,4);
 assert.equal(r.independentlyVerified,false);
 assert.equal(r.externalActionsTaken,false);
}
assert.equal(requirementsFor('vendor')[0].id,'identity');
assert.equal(requirementsFor('customer')[0].id,'timeline');
assert.equal(requirementsFor('incident')[0].id,'impact');
assert.equal(requirementsFor('contract')[0].id,'parties');
assert.equal(requirementsFor('custom')[0].id,'context');
console.log('PASS: five workflow-specific evidence checklists, no invented verification');
