import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const qs=JSON.parse(fs.readFileSync(new URL('./src/questions.json',import.meta.url)));
test('各分野5問、全30問でIDが一意',()=>{assert.equal(qs.length,30);assert.equal(new Set(qs.map(q=>q.id)).size,30);for(const c of ['branch','loop','array','function','recursion','pointer'])assert.equal(qs.filter(q=>q.category===c).length,5)});
for(const q of qs)test(q.id+' 選択肢・追跡・出力の整合性',()=>{assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.steps.length>0);for(const s of q.steps){assert(s.line>=1&&s.line<=q.code.length);assert(s.explanation.length>0);assert.equal(typeof s.variables,'object')}assert.equal(q.steps.at(-1).output,q.answer)});
test('独立計算した期待出力と全問が一致',()=>{const expected=['5','7','4','odd','B','6','10','15','-1','0','4','7','9','8','12','4','6','10','3','9','6','6','4','8','3','7','8','10','5','7'];assert.deepEqual(qs.map(q=>q.answer),expected)});
test('for の更新と終了判定を含む',()=>{for(const n of [3,4,5]){const q=qs.find(q=>q.title===`1 から ${n} までの合計`);let sum=0;for(let i=1;i<=n;i++){sum+=i;assert(q.steps.some(s=>s.line===4&&s.variables.sum===sum&&s.variables.i===i))}assert(q.steps.some(s=>s.line===3&&s.variables.i===n+1));}});
test('値渡しは呼び出し元を変更しない',()=>{const q=qs.find(q=>q.id==='function-4');assert(q.steps.some(s=>s.variables.n===10&&s.variables.x===3));assert.equal(q.steps.at(-1).variables.x,3)});
