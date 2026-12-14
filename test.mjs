import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const qs=JSON.parse(fs.readFileSync(new URL('./src/questions.json',import.meta.url)));
test('各分野10問、全60問でIDが一意',()=>{assert.equal(qs.length,60);assert.equal(new Set(qs.map(q=>q.id)).size,60);for(const c of ['branch','loop','array','function','recursion','pointer'])assert.equal(qs.filter(q=>q.category===c).length,10)});
for(const q of qs)test(q.id+' 選択肢・追跡・出力の整合性',()=>{assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.steps.length>0);for(const s of q.steps){assert(s.line>=1&&s.line<=q.code.length);assert(s.explanation.length>0);assert.equal(typeof s.variables,'object')}assert.equal(q.steps.at(-1).output,q.answer)});
test('改訂問題を含む期待出力と全問が一致',()=>{const expected=['5','7','9','6','pass+','6','10','21','26','37','4','7','10','14','25','4','6','6','8','10','6','6','9','6','12','7','8','19','6','16','pass','in','6','12','14','9','3','4','26','9','8','9','8','10','26','8','7','8','10','15','10','24','11','5','24','9','5','20','18','22'];assert.deepEqual(qs.map(q=>q.answer),expected)});
test('ループ問題で条件ごとの加算を追える',()=>{const q=qs.find(q=>q.id==='loop-3');for(const [i,sum] of [[1,1],[2,5],[3,8],[4,16],[5,21]])assert(q.steps.some(s=>s.variables.i===i&&s.variables.sum===sum));});
test('値渡しは呼び出し元を変更しない',()=>{const q=qs.find(q=>q.id==='function-4');assert(q.steps.some(s=>s.variables.n===5&&s.variables.x===3));assert.equal(q.steps.at(-1).variables.x,3)});

test('難易度ごとに初級3問・標準4問・挑戦3問を用意',()=>{for(const c of ['branch','loop','array','function','recursion','pointer']){const group=qs.filter(q=>q.category===c);assert.deepEqual(['初級','標準','挑戦'].map(d=>group.filter(q=>q.difficulty===d).length),[3,4,3])}});
