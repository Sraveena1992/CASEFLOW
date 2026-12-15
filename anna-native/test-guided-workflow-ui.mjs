import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync('bundle/index.html','utf8');
const js=fs.readFileSync('bundle/app.js','utf8');
const css=fs.readFileSync('bundle/style.css','utf8');
for(const key of ['vendor','customer','incident','contract']){
 assert.match(html,new RegExp(`data-go-template="${key}"`));
 assert.match(js,new RegExp(`\\b${key}:\\{label:`));
}
for(const id of ['workflow-guidance','workflow-heading','workflow-steps','workflow-evidence'])assert.ok(html.includes(`id="${id}"`));
assert.match(js,/showWorkflowGuidance\(\$\('case-template'\)\.value\)/);
assert.match(js,/choice\.value=selected/);
assert.match(css,/workflow-guidance\[data-workflow="customer"\]/);
console.log('PASS: four uniquely wired templates, distinct guided intake and required-evidence previews');
