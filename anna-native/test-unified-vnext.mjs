import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./bundle/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('./bundle/style.css',import.meta.url),'utf8');
const js=readFileSync(new URL('./bundle/app.js',import.meta.url),'utf8');
for(const id of ['metric-total','metric-progress','metric-attention','metric-completed','case-search','case-filter']){
 assert.match(html,new RegExp(`id="${id}"`),`missing element ${id}`);
 assert.ok(js.includes(`$('${id}')`),`missing behavior ${id}`);
}
assert.match(css,/\.metrics\{/);
assert.match(js,/const visible=records\.filter/);
assert.match(js,/beforeState\+' → '\+p\.state/);
assert.match(js,/No case changes to save/);
assert.match(html,/shared team roles and cross-edition syncing are not available/);
assert.doesNotMatch(html,/Admin login|Manager login/);
console.log('PASS: unified dashboard metrics, case filtering, decision transitions, permission boundaries');
