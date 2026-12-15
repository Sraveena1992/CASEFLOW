import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
const html=readFileSync('bundle/index.html','utf8');const js=readFileSync('bundle/app.js','utf8');const css=readFileSync('bundle/style.css','utf8');
for(const x of ['ABOUT CASEFLOW','WHY CASEFLOW','THE CASEFLOW METHOD','THE CASEFLOW TOOLKIT','GUIDED WORKFLOWS','Use workflow','caseflow-view-governance'])assert.ok(html.includes(x),x);
for(const x of ['data-go-template="vendor"','data-go-template="customer"','data-go-template="incident"','data-go-template="contract"'])assert.ok(html.includes(x),x);
assert.ok(js.includes('data-go-view'));assert.ok(js.includes('choice.dispatchEvent'));assert.ok(css.includes('.story-grid'));
assert.ok(html.includes('not unimplemented multi-user collaboration'));console.log('PASS: premium landing story, genuine workflow CTAs, four templates, honest scope');
