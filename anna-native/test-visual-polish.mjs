import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./bundle/index.html', import.meta.url),'utf8');
const css=readFileSync(new URL('./bundle/style.css', import.meta.url),'utf8');
for(const id of ['metric-total','metric-progress','metric-attention','metric-completed','priority-label','priority-open','new-case','main','features','caseflow-view-governance'])assert.ok(html.includes(`id="${id}"`),`Missing existing dynamic interface ${id}`);
for(const phrase of ['CASEFLOW / RESOLUTION ENGINE','Illustrative workflow, not a live case result','Complex cases.','Clear next moves.','data-go-new="1"','data-go-view="governance"'])assert.ok(html.includes(phrase),`Missing ${phrase}`);
for(const phrase of ['CASEFLOW V13','@media(max-width:720px)','showcase-stage','metric-icon'])assert.ok(css.includes(phrase));
assert.ok(!html.includes('28 Active cases')&&!html.includes('98% Workflow health'));
console.log('PASS: banner-inspired premium UI, honest illustrative demo, dynamic metrics and original CTA/assurance hooks retained');
