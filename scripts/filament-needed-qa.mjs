import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const main={textContent:''},details={innerHTML:''},error={textContent:''};
const copy={disabled:false,addEventListener(){}},print={disabled:false,addEventListener(){}};
globalThis.document={querySelector(s){return {'#result-main':main,'#result-details':details,'#form-error':error,'#copy-result':copy,'#print-result':print}[s]},querySelectorAll(){return []}};
eval(`${fs.readFileSync(new URL('../assets/js/site.js',import.meta.url),'utf8')}\nglobalThis.runFilament=calculate;`);
const defaults={partGrams:85,quantity:3,waste:5,reserve:10,available:300};
function run(values={}){runFilament({dataset:{calculator:'filament-needed'},elements:Object.fromEntries(Object.entries({...defaults,...values}).map(([k,v])=>[k,{value:String(v)}]))})}
function good(values,enough,result,detail){
 run(values);assert.equal(error.textContent,'');assert.equal(main.textContent,result);
 assert.ok(details.innerHTML.includes(enough?'Status:</strong> enough filament with reserve':'Status:</strong> not enough filament on hand'),details.innerHTML);
 if(detail)assert.ok(details.innerHTML.includes(detail),details.innerHTML);
 assert.equal(copy.disabled,false);assert.equal(print.disabled,false);
 assert.doesNotMatch(main.textContent+details.innerHTML,/NaN|Infinity|undefined|∞|short by 0 g/);
}
const boundary={partGrams:100,quantity:1,waste:10,reserve:0,available:110};
// Original public runtime says not enough and "short by 0 g".
good(boundary,true,'110 g','After allowances:</strong> 0 g');
const cases=[
 [{},true,'294.5 g','5.5 g'],
 [{...boundary,available:109.9},false,'110 g','short by 0.1 g'],
 [{...boundary,available:109.99999999999999},false,'110 g','short by less than 0.1 g'],
 [{...boundary,available:110.00000000000001},true,'110 g','less than 0.1 g left'],
 [{...boundary,partGrams:110,waste:0},true,'110 g','After allowances:</strong> 0 g'],
 [{...boundary,waste:20,reserve:10,available:132},true,'132 g','After allowances:</strong> 0 g'],
 [{...boundary,available:0},false,'110 g','short by 110 g'],
 [{...boundary,partGrams:.1,quantity:3,waste:0,available:.3},true,'0.3 g','After allowances:</strong> 0 g'],
 [{...boundary,partGrams:1000000,quantity:2,waste:0,available:2000000},true,'2,000,000 g','After allowances:</strong> 0 g'],
 [{...boundary,partGrams:'1e308',waste:10,available:'1.1e308'},true,`${new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(1.1e308)} g`,'After allowances:</strong> 0 g'],
];
for(const c of cases)good(...c);
let grid=0;
for(const partGrams of [1,10,85,100])for(const quantity of [1,3,10])for(const waste of [0,5,20])for(const reserve of [0,10,25]){
 const needed=partGrams*quantity*(100+waste)*(100+reserve)/10000;
 const result=`${new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(needed)} g`;
 for(const [available,enough]of [[needed-.01,false],[needed,true],[needed+.01,true]]){good({partGrams,quantity,waste,reserve,available},enough,result);grid++}
}
let invalid=0;
function bad(values){good({},true,'294.5 g');run(values);assert.ok(error.textContent);assert.equal(main.textContent,'—');assert.doesNotMatch(details.innerHTML,/Model total|Status:|NaN|Infinity|undefined|∞/);assert.equal(copy.disabled,true);assert.equal(print.disabled,true);invalid++}
for(const field of Object.keys(defaults))for(const value of ['',' ','abc','NaN','Infinity','-Infinity','-1'])bad({[field]:value});
for(const values of [{quantity:0},{quantity:1.5},{quantity:'9007199254740992'},{partGrams:0},{waste:100},{reserve:100},{partGrams:'1e308',quantity:3}])bad(values);
const outputs=new Map();
const generator=fs.readFileSync(new URL('./generate-calculator-pages.mjs',import.meta.url),'utf8').replace("import fs from 'node:fs';import path from 'node:path';",'').replace(/^const root=.*$/m,"const root='/fixture';");
new Function('fs','path','console',generator)({mkdirSync(){},writeFileSync(file,html){outputs.set(file,html)}},path,{log(){}});
const target=[...outputs].find(([file])=>file.includes('filament-needed-calculator'));
assert.ok(target);assert.ok(target[1].includes('/assets/js/site.js?v=20261130'));
const normalized=target[1].replace('<a href="/about/">About</a>','<a href="/guides/">Guides</a><a href="/about/">About</a>');
assert.equal(normalized,fs.readFileSync(new URL('../tools/filament/filament-needed-calculator/index.html',import.meta.url),'utf8').trim());
console.log(`Filament Needed QA PASS: ${cases.length+1} known, ${grid} stock decisions, ${invalid} invalid/range cases; exact stock boundary and generator parity.`);
