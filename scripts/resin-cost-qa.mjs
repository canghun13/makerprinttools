import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const main={textContent:''},details={innerHTML:''},error={textContent:''};
const copy={disabled:false,addEventListener(){}},print={disabled:false,addEventListener(){}};
globalThis.document={querySelector(s){return {'#result-main':main,'#result-details':details,'#form-error':error,'#copy-result':copy,'#print-result':print}[s]},querySelectorAll(){return []}};
eval(fs.readFileSync(new URL('../assets/js/site.js',import.meta.url),'utf8')+'\nglobalThis.runResinCost=calculate;');
const defaults={volume:65,waste:10,price:32,bottle:1000,density:1.1};
const exact={volume:100,waste:10,price:33,bottle:660,density:1.1};
const format=new Intl.NumberFormat('en-US');
function run(values={}){
 const elements=Object.fromEntries(Object.entries({...defaults,...values}).map(([k,v])=>[k,{value:String(v)}]));
 runResinCost({dataset:{calculator:'resin-cost'},elements});
}
function good(values,count,cost,detail=''){
 run(values);assert.equal(error.textContent,'');assert.equal(main.textContent,cost);
 assert.ok(details.innerHTML.includes('Prints per bottle:</strong> '+format.format(count)+'</p>'),details.innerHTML);
 if(detail)assert.ok(details.innerHTML.includes(detail),details.innerHTML);
 assert.doesNotMatch(main.textContent+details.innerHTML,/NaN|Infinity|undefined|∞/);
 assert.equal(copy.disabled,false);assert.equal(print.disabled,false);
}
const cases=[
 [exact,6,'5.5','121 g'],
 [{...exact,bottle:659.9},5,'5.5','110 ml'],
 [{...exact,bottle:660.1},6,'5.5'],
 [{...exact,bottle:659.9999999999999},5,'5.5'],
 [{...exact,bottle:.66,volume:.1},6,'5.5'],
 [{...exact,waste:10.0001},5,'5.5'],
 [{...exact,waste:9.9999},6,'5.5'],
 [{...exact,price:0},6,'0'],
 [{...exact,volume:660,waste:0},1,'33'],
 [{...exact,volume:660,waste:100},0,'66'],
 [{...exact,volume:1e308,bottle:1e308,waste:0,density:1},1,'33'],
 [{},13,'2.29','78.7 g']
];
for(const args of cases)good(...args);
// Independent centilitre scaling for whole-print counts and finite simple costs.
let grid=0;
for(const bottle of [11,55,110,659,660,661,1000])for(const volume of [1,10,25,100,110])for(const waste of [0,10,25,50,100]){
 const per=volume*(100+waste),supply=bottle*100;
 for(const price of [0,33]){
  const expectedCost=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format((per*price)/supply);
  good({bottle,volume,waste,price},Math.floor(supply/per),expectedCost);grid++;
 }
}
let invalid=0;
function bad(values){
 good({},13,'2.29');run(values);assert.notEqual(error.textContent,'');assert.equal(main.textContent,'—');
 assert.doesNotMatch(details.innerHTML,/Resin used|Estimated mass|Prints per bottle|NaN|Infinity|undefined|∞/);
 assert.equal(copy.disabled,true);assert.equal(print.disabled,true);invalid++;
}
for(const field of Object.keys(defaults))for(const value of ['',' ','abc','NaN','Infinity','-Infinity','-1',...(['volume','bottle','density'].includes(field)?['0']:field==='waste'?['100.01']:[])])bad({[field]:value});
for(const values of [{volume:1e308,waste:100},{volume:1e308,waste:0,density:10},{bottle:1e-308,volume:1e308},{bottle:1e308,volume:1e-308},{price:1e308,bottle:1,volume:10}])bad(values);

const outputs=new Map();
const generator=fs.readFileSync(new URL('./generate-calculator-pages.mjs',import.meta.url),'utf8').replace("import fs from 'node:fs';import path from 'node:path';",'').replace(/^const root=.*$/m,"const root='/fixture';");
new Function('fs','path','console',generator)({mkdirSync(){},writeFileSync(file,html){outputs.set(file,html)}},path,{log(){}});
const html=[...outputs].find(([f])=>f.includes('resin-cost-calculator'))?.[1];assert.ok(html);
assert.ok(html.includes('/assets/js/site.js?v=20261208'));
assert.equal(html.replace('<a href="/about/">About</a>','<a href="/guides/">Guides</a><a href="/about/">About</a>'),fs.readFileSync(new URL('../tools/resin/resin-cost-calculator/index.html',import.meta.url),'utf8').trim());
console.log('Resin Cost QA PASS: '+cases.length+' known, '+grid+' ordinary cost/yield combinations, '+invalid+' invalid/range cases and target generator parity.');
