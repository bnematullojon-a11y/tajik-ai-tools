import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const data=JSON.parse(await readFile(new URL("../data/vocabulary.json",import.meta.url),"utf8"));
assert.equal(data.schema_version,1);
assert.equal(data.language,"tg");
assert.ok(Array.isArray(data.entries)&&data.entries.length>0);
const ids=new Set(),cats=new Set(["greeting","everyday","people","nature"]);
for(const [i,e] of data.entries.entries()){
 assert.ok(typeof e.id==="string"&&e.id.trim(),`entry ${i}: id required`);
 assert.ok(!ids.has(e.id),`entry ${i}: duplicate id ${e.id}`);ids.add(e.id);
 assert.ok(typeof e.tajik==="string"&&e.tajik.trim(),`entry ${i}: Tajik word required`);
 assert.equal(e.tajik,e.tajik.normalize("NFC"),`entry ${i}: Tajik text must be NFC-normalized`);
 assert.ok(typeof e.english==="string"&&e.english.trim(),`entry ${i}: English gloss required`);
 assert.ok(cats.has(e.category),`entry ${i}: invalid category`);
}
console.log(`Validated ${data.entries.length} vocabulary entries.`);