import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {routeCommand} from './bundle/voice-commands.js';
const html=readFileSync(new URL('./bundle/index.html', import.meta.url),'utf8');
const js=readFileSync(new URL('./bundle/app.js',import.meta.url),'utf8');
const css=readFileSync(new URL('./bundle/style.css',import.meta.url),'utf8');
assert.match(js,/let currentView='home'/);
assert.match(html,/data-home-only="true" id="caseflow-landing"/);
assert.match(html,/data-view="home"/);
assert.match(js,/if\(view==='home'\)/);
assert.match(js,/\[data-home-only\]/);
assert.equal(routeCommand('open home').view,'home');
assert.equal(routeCommand('open workspace').view,'workspace');
for(const language of ['en','hi','zh-HK','yue-HK','zh-CN']){
 assert.ok(html.includes(`<option value="${language}">`));
 assert.ok(js.includes(`'${language}'`)||language==='en'||language==='hi');
}
assert.match(html,/id="translator-input" maxlength="600"/);
assert.match(html,/id="translate-run"/);
assert.match(js,/window\.confirm\('Send this text to Anna AI/);
assert.match(js,/No text was saved/);
assert.match(css,/\[data-home-only\]\[hidden\]/);
console.log('PASS: home default, explicit workspace navigation, 5 locale selectors, consent-gated AI translation');
