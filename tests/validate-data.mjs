import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const data=JSON.parse(await readFile(new URL("../data/vocabulary.json",import.meta.url),"utf8"));
assert.equal(data.schema_version,1);
assert.equal(data.language,"tg");
assert.ok(Array.isArray(data.entries)&&data.entries.length>0);
const ids=new Set(),categories=new Set(["greeting","everyday","people","nature"]);
for(const [i,e] of data.entries.entries()){
 assert.ok(typeof e.id==="string"&&e.id,`entry ${i}: id required`);
 assert.ok(!ids.has(e.id),`duplicate id: ${e.id}`);ids.add(e.id);
 assert.ok(typeof e.tajik==="string"&&e.tajik,`entry ${i}: Tajik word required`);
 assert.ok(typeof e.english==="string"&&e.english,`entry ${i}: English gloss required`);
 assert.ok(categories.has(e.category),`entry ${i}: invalid category`);
}
console.log(`Validated ${data.entries.length} vocabulary entries.`);