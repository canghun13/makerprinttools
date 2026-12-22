const $=(s,r=document)=>r.querySelector(s);const $$=(s,r=document)=>[...r.querySelectorAll(s)];
$('.nav-toggle')?.addEventListener('click',e=>{const n=$('.nav-links');const open=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',open)});
const density={pla:1.24,petg:1.27,abs:1.04,asa:1.07,tpu:1.21,nylon:1.14,pc:1.20,custom:null};
const num=(form,name)=>Number(form.elements[name]?.value);const positive=(v,zero=false)=>Number.isFinite(v)&&(zero?v>=0:v>0);
const fmt=(v,d=2)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(v);
function filamentGrams(lengthM,diameterMm,densityG){return lengthM*1000*Math.PI*(diameterMm/2)**2/1000*densityG}
function densityValue(f){const mat=f.elements.material?.value;return mat==='custom'?num(f,'density'):density[mat]}
function layerCount(height,first,layer){
 // Use the entered decimal dimensions in a common integer unit before ceiling.
 // This preserves exact boundaries without rounding genuinely taller models down.
 const values=[height,first,layer].map(value=>{
  const [mantissa,exponent='0']=String(value).split(/e/i);
  const [whole,fraction='']=mantissa.split('.');
  return {digits:BigInt(whole+fraction),power:Number(exponent)-fraction.length};
 });
 const power=Math.min(...values.map(value=>value.power));
 const [h,f,l]=values.map(value=>value.digits*10n**BigInt(value.power-power));
 const count=1n+(h-f+l-1n)/l;
 if(count>BigInt(Number.MAX_SAFE_INTEGER))throw Error('These dimensions produce too many layers to count reliably. Use a larger regular layer height or a smaller model height.');
 return Number(count);
}
function wallCount(target,width,minimum){
 // Ceiling the exact decimal ratio avoids an extra perimeter at boundaries such as 2.1 / 0.3.
 const values=[target,width].map(value=>{
  const [mantissa,exponent='0']=String(value).split(/e/i),[whole,fraction='']=mantissa.split('.');
  return {digits:BigInt(whole+fraction),power:Number(exponent)-fraction.length};
 });
 const power=Math.min(...values.map(value=>value.power));
 const [t,w]=values.map(value=>value.digits*10n**BigInt(value.power-power));
 const count=(t+w-1n)/w,chosen=count>BigInt(Math.ceil(minimum))?count:BigInt(Math.ceil(minimum));
 if(chosen>BigInt(Number.MAX_SAFE_INTEGER))throw Error('These dimensions produce too many walls to count reliably. Use a larger line width or a smaller target thickness.');
 return Number(chosen);
}
function resinInventoryCounts(bottle,model,waste,quantity){
 // Preserve decimal boundaries through both floor (yield) and ceiling (bottles).
 // No epsilon: a genuinely smaller bottle must not be treated as sufficient.
 const fraction=value=>{
  const [mantissa,exponent='0']=String(value).split(/e/i),[whole,decimal='']=mantissa.split('.');
  const digits=BigInt(whole+decimal),power=Number(exponent)-decimal.length;
  return power>=0?[digits*10n**BigInt(power),1n]:[digits,10n**BigInt(-power)];
 };
 const [bn,bd]=fraction(bottle),[mn,md]=fraction(model),[wn,wd]=fraction(waste);
 const eachN=mn*(100n*wd+wn),eachD=md*100n*wd;
 const available=bn*eachD,perPrint=bd*eachN;
 const yieldCount=available/perPrint,needed=(perPrint*BigInt(quantity)+available-1n)/available;
 if(yieldCount>BigInt(Number.MAX_SAFE_INTEGER)||needed>BigInt(Number.MAX_SAFE_INTEGER))throw Error('These values produce too many prints or bottles to count reliably. Use less extreme volumes.');
 return [Number(yieldCount),Number(needed)];
}
function breakEvenUnits(fixed,price,variable,fee){
 // Keep decimal contribution arithmetic exact until the whole-unit ceiling.
 // Do not snap genuinely higher costs down with a floating-point tolerance.
 const fraction=value=>{
  const [mantissa,exponent='0']=String(value).split(/e/i),[whole,decimal='']=mantissa.split('.');
  const digits=BigInt(whole+decimal),power=Number(exponent)-decimal.length;
  return power>=0?[digits*10n**BigInt(power),1n]:[digits,10n**BigInt(-power)];
 };
 const [cn,cd]=fraction(fixed),[pn,pd]=fraction(price),[vn,vd]=fraction(variable),[fn,fd]=fraction(fee);
 const contributionN=pn*(100n*fd-fn)*vd-vn*pd*100n*fd,contributionD=pd*100n*fd*vd;
 if(contributionN<=0n)throw Error('Selling price does not cover variable cost and fees; break-even is not reachable.');
 const numerator=cn*contributionD,denominator=cd*contributionN,count=(numerator+denominator-1n)/denominator;
 if(count>BigInt(Number.MAX_SAFE_INTEGER))throw Error('These values produce too many units to count reliably. Use less extreme costs, price, or fees.');
 return Number(count);
}
function filamentStock(part,quantity,waste,reserve,available){
 // Decimal coefficients keep a true zero balance distinct from a small shortage.
 const decimal=value=>{
  const [mantissa,exponent='0']=String(value).split(/e/i),[whole,fraction='']=mantissa.split('.');
  return [BigInt(whole+fraction),Number(exponent)-fraction.length];
 };
 const [p,pe]=decimal(part),[a,ae]=decimal(available);
 const factor=rate=>{
  const [n,e]=decimal(rate),power=Math.min(e,0);
  return [100n*10n**BigInt(-power)+n*10n**BigInt(e-power),power-2];
 };
 const [w,we]=factor(waste),[r,re]=factor(reserve);
 const base=p*BigInt(quantity),needed=base*w*r,ne=pe+we+re,power=Math.min(ne,ae);
 const gap=a*10n**BigInt(ae-power)-needed*10n**BigInt(ne-power);
 const asNumber=(n,e)=>Number(`${n}e${e}`);
 return {base:asNumber(base,pe),needed:asNumber(needed,ne),gap:asNumber(gap<0n?-gap:gap,power),sign:gap<0n?-1:gap>0n?1:0};
}
function setResult(main,details,error=''){const out=$('#result-main'),box=$('#result-details'),err=$('#form-error');if(err)err.textContent=error;if(error){out.textContent='—';box.innerHTML='<p>Correct the highlighted values to calculate.</p>';return}out.textContent=main;box.innerHTML=details}
const siteCalculators=new Set(['print-cost', 'filament-converter', 'spool', 'layers', 'flow', 'scale', 'shrinkage', 'resin-cost', 'filament-cost', 'electricity-cost', 'selling-price', 'filament-needed', 'purge-waste', 'failed-print', 'batch-cost', 'depreciation', 'profit-margin', 'line-width', 'wall-thickness', 'resin-yield', 'hollow-savings', 'print-time', 'infill-material', 'support-material', 'scale-to-fit', 'break-even-units']);
function blankRequiredField(f,type){
 // An empty number box is not zero: Number('') is 0, which silently priced blank costs as free.
 // Every visible number input is required unless it is documented as optional for that calculator.
 const els=f.elements||{},list=typeof els[Symbol.iterator]==='function'?[...els]:Object.entries(els).map(([name,el])=>({...el,name,value:el.value}));
 const material=els.material?.value;
 return list.find(el=>{
  if(typeof el.value!=='string'||(el.type&&el.type!=='number')||el.disabled)return false;
  if(type==='scale'&&el.name==='weight')return false;
  if(el.name==='density'&&material!==undefined&&material!=='custom')return false;
  return el.value.trim()==='';
 });
}
function calculate(f){const type=f.dataset.calculator;let main='',details='',bad='';
 if(!siteCalculators.has(type))return;
 try{
 if(blankRequiredField(f,type))throw Error('Complete every field. Enter 0 where a cost, allowance or rate does not apply.');
 if(type==='print-cost'){const g=num(f,'grams'),price=num(f,'spoolPrice'),spool=num(f,'spoolWeight'),hours=num(f,'hours'),power=num(f,'power'),rate=num(f,'electricity'),labor=num(f,'labor'),machine=num(f,'machine'),fail=num(f,'failure');if(![g,price,spool,hours,power,rate,labor,machine].every(v=>positive(v,true))||!positive(spool)||fail<0||fail>=100)throw Error('Enter non-negative costs, a spool weight above zero, and failure allowance below 100%.');const material=g/spool*price,electric=hours*power/1000*rate,base=material+electric+labor+machine,total=base/(1-fail/100);main=fmt(total);details=`<p><strong>Material:</strong> ${fmt(material)}</p><p><strong>Electricity:</strong> ${fmt(electric)}</p><p><strong>Labor + machine:</strong> ${fmt(labor+machine)}</p><p><strong>Failure-adjusted total:</strong> ${fmt(total)}</p>`}
 if(type==='filament-converter'){const mode=f.elements.mode.value,d=num(f,'diameter'),rho=densityValue(f);if(!positive(d)||!positive(rho))throw Error('Diameter and density must be above zero.');if(mode==='length'){const l=num(f,'amount');if(!positive(l))throw Error('Length must be above zero.');const g=filamentGrams(l,d,rho);main=`${fmt(g,1)} g`;details=`<p><strong>${fmt(l)} m</strong> of ${fmt(d)} mm filament</p><p>Volume × density: ${fmt(g/rho,1)} cm³ × ${fmt(rho,3)} g/cm³</p>`}else{const g=num(f,'amount');if(!positive(g))throw Error('Weight must be above zero.');const one=filamentGrams(1,d,rho),l=g/one;main=`${fmt(l,1)} m`;details=`<p><strong>${fmt(g)} g</strong> at ${fmt(rho,3)} g/cm³</p><p>Calculated mass per meter: ${fmt(one,3)} g</p>`}}
 if(type==='spool'){const gross=num(f,'gross'),tare=num(f,'tare'),d=num(f,'diameter'),rho=densityValue(f);if(!positive(gross)||!positive(tare,true)||gross<=tare||!positive(d)||!positive(rho))throw Error('Gross weight must be greater than empty spool weight; diameter and density must be positive.');const g=gross-tare,l=g/filamentGrams(1,d,rho);main=`${fmt(g,1)} g`;details=`<p><strong>Estimated length:</strong> ${fmt(l,1)} m</p><p>Net filament = ${fmt(gross)} − ${fmt(tare)} g</p>`}
 if(type==='layers'){const h=num(f,'height'),first=num(f,'first'),layer=num(f,'layer');if(!positive(h)||!positive(first)||!positive(layer)||first>h)throw Error('Use positive dimensions and keep the first layer at or below model height.');const remaining=Math.max(0,h-first),count=layerCount(h,first,layer),actual=remaining?remaining/Math.max(1,count-1):first;main=`${fmt(count,0)} ${count===1?'layer':'layers'}`;details=`<p><strong>First layer:</strong> ${fmt(first)} mm</p><p><strong>Remaining layers:</strong> ${count-1}</p><p><strong>Average adjusted height:</strong> ${fmt(actual,3)} mm</p>`}
 if(type==='flow'){const width=num(f,'width'),height=num(f,'height'),speed=num(f,'speed'),max=num(f,'maxFlow');if(['width','height','speed','maxFlow'].some(name=>f.elements[name].value.trim()==='')||![width,height,speed].every(v=>positive(v))||!positive(max,true))throw Error('Complete every field. Line width, layer height, and speed must be above zero; use 0 for an unknown hotend limit.');const area=width*height,flow=area*speed,pct=max?flow/max*100:0,limit=max?max/area:0;if(!positive(area)||!positive(flow)||(max>0&&(!positive(pct)||!positive(limit))))throw Error('These values exceed reliable numeric range. Use less extreme dimensions, speed, or flow limit.');main=`${fmt(flow)} mm³/s`;details=`<p>${fmt(width)} × ${fmt(height)} × ${fmt(speed)} mm/s</p>${max?`<p><strong>Hotend utilization:</strong> ${fmt(pct,1)}%</p><p><strong>Speed at limit:</strong> ${fmt(limit,1)} mm/s</p>`:''}`}
 if(type==='scale'){const original=num(f,'original'),target=num(f,'target'),weight=num(f,'weight');if(!positive(original)||!positive(target)||!positive(weight,true))throw Error('Original and target dimensions must be above zero; weight cannot be negative.');const ratio=target/original,pct=ratio*100,volume=ratio**3,volumePct=volume*100,w=weight?weight*volume:0;if(![ratio,pct,volume,volumePct].every(v=>positive(v))||(weight>0&&!positive(w)))throw Error('These values exceed reliable numeric range. Use less extreme dimensions or weight.');main=`${fmt(pct,2)}%`;details=`<p><strong>Scale factor:</strong> ${fmt(ratio,4)}×</p><p><strong>Volume:</strong> ${fmt(volumePct,1)}% of original</p>${weight?`<p><strong>Estimated new weight:</strong> ${fmt(w,1)} g</p>`:''}`}
 if(type==='shrinkage'){const target=num(f,'target'),shrink=num(f,'shrink');if(!positive(target)||!positive(shrink,true)||shrink>=25)throw Error('Target must be positive and shrinkage must be between 0% and 25%.');const designed=target/(1-shrink/100),add=(designed-target);main=`${fmt(designed,3)} mm`;details=`<p><strong>Oversize by:</strong> ${fmt(add,3)} mm</p><p><strong>CAD scale:</strong> ${fmt(designed/target*100,3)}%</p>`}
 if(type==='resin-cost'){
  const names=['volume','waste','price','bottle','density'],[volume,waste,price,bottle,densityR]=names.map(name=>num(f,name));
  if(names.some(name=>f.elements[name].value.trim()==='')||![volume,bottle,densityR].every(v=>positive(v))||![price,waste].every(v=>positive(v,true))||waste>100)throw Error('Complete every field. Use positive volume, bottle size and density, a non-negative bottle price, and a 0–100% waste allowance.');
  const used=volume*(1+waste/100),cost=price===0?0:used/bottle*price,grams=used*densityR;
  if(!positive(used)||!positive(cost,price===0)||!positive(grams))throw Error('These values exceed reliable numeric range. Use less extreme volumes, price or density.');
  const [prints]=resinInventoryCounts(bottle,volume,waste,1);
  main=fmt(cost);
  details=`<p><strong>Resin used with allowance:</strong> ${fmt(used,1)} ml</p><p><strong>Estimated mass:</strong> ${fmt(grams,1)} g</p><p><strong>Prints per bottle:</strong> ${fmt(prints,0)}</p>`;
 }
 if(type==='filament-cost'){const g=num(f,'grams'),price=num(f,'spoolPrice'),spool=num(f,'spoolWeight'),waste=num(f,'waste');if(!positive(g)||!positive(price,true)||!positive(spool)||!positive(waste,true)||waste>100)throw Error('Use positive filament and spool weight; price and waste must be non-negative, with waste below 100%.');const billed=g*(1+waste/100),cost=billed/spool*price;main=fmt(cost);details=`<p><strong>Material including allowance:</strong> ${fmt(billed,1)} g</p><p><strong>Cost per 100 g:</strong> ${fmt(price/spool*100)}</p><p><strong>Spool share:</strong> ${fmt(billed/spool*100,1)}%</p>`}
 if(type==='electricity-cost'){const watts=num(f,'watts'),hours=num(f,'hours'),rate=num(f,'rate');if(!positive(watts,true)||!positive(hours)||!positive(rate,true)||watts>10000||hours>10000)throw Error('Use realistic non-negative power and electricity values; print time must be above zero.');const kwh=watts/1000*hours,cost=kwh*rate;main=fmt(cost);details=`<p><strong>Energy used:</strong> ${fmt(kwh,3)} kWh</p><p><strong>Average power:</strong> ${fmt(watts)} W for ${fmt(hours)} hours</p><p>Keep the electricity rate in your preferred currency per kWh.</p>`}
 if(type==='selling-price'){const fields=['cost','fee','margin','fixed'],cost=num(f,'cost'),fee=num(f,'fee'),margin=num(f,'margin'),fixed=num(f,'fixed');if(fields.some(name=>f.elements[name].value.trim()==='')||!positive(cost,true)||!positive(fee,true)||!positive(margin,true)||!positive(fixed,true)||fee+margin>=100)throw Error('Complete every field with non-negative values; fee plus target margin must stay below 100%.');const price=(cost+fixed)/(1-fee/100-margin/100),profit=price-(cost+fixed)-price*fee/100;main=fmt(price);details=`<p><strong>Net profit:</strong> ${fmt(profit)}</p><p><strong>Marketplace fee:</strong> ${fmt(price*fee/100)}</p><p><strong>Cost basis:</strong> ${fmt(cost+fixed)}</p>`}
 if(type==='filament-needed'){
  const names=['partGrams','quantity','waste','reserve','available'],[part,qty,waste,reserve,available]=names.map(name=>num(f,name));
  if(names.some(name=>f.elements[name].value.trim()==='')||!positive(part)||!Number.isSafeInteger(qty)||qty<1||![waste,reserve,available].every(v=>positive(v,true))||waste>=100||reserve>=100)throw Error('Complete every field. Use a positive part weight, a whole quantity above zero, allowances from 0% to below 100%, and non-negative available filament.');
  const {base,needed,gap,sign}=filamentStock(part,qty,waste,reserve,available);
  if(!positive(base)||!positive(needed)||!positive(gap,true))throw Error('These values exceed reliable numeric range. Use less extreme weights or quantity.');
  const balance=sign===0?'0 g':sign<0?(gap<0.1?'short by less than 0.1 g':`short by ${fmt(gap,1)} g`):(gap<0.1?'less than 0.1 g left':`${fmt(gap,1)} g left`);
  main=`${fmt(needed,1)} g`;
  details=`<p><strong>Model total:</strong> ${fmt(base,1)} g</p><p><strong>After allowances:</strong> ${balance}</p><p><strong>Status:</strong> ${sign>=0?'enough filament with reserve':'not enough filament on hand'}</p>`;
 }
 if(type==='purge-waste'){const model=num(f,'modelGrams'),changes=num(f,'changes'),purge=num(f,'purgePerChange'),tower=num(f,'tower'),recovered=num(f,'recovered');if(!positive(model)||!positive(changes,true)||!positive(purge,true)||!positive(tower,true)||!positive(recovered,true)||changes>100000||recovered>100)throw Error('Use a positive model weight and non-negative transition, purge, tower, and recovery values.');const gross=changes*purge+tower,waste=gross*(1-recovered/100),loaded=model+waste;main=`${fmt(waste,1)} g`;details=`<p><strong>Total loaded material:</strong> ${fmt(loaded,1)} g</p><p><strong>Gross purge + tower:</strong> ${fmt(gross,1)} g</p><p><strong>Waste share:</strong> ${fmt(waste/loaded*100,1)}%</p>`}
 if(type==='failed-print'){const material=num(f,'material'),power=num(f,'powerCost'),machine=num(f,'machineCost'),labor=num(f,'laborCost'),failed=num(f,'failedAttempts'),recovery=num(f,'recovery');if(![material,power,machine,labor,failed,recovery].every(v=>positive(v,true))||failed>10000||recovery>100)throw Error('Use non-negative costs and failed attempts; recoverable material must be between 0% and 100%.');const per=material*(1-recovery/100)+power+machine+labor,total=per*failed;main=fmt(total);details=`<p><strong>Cost per failed attempt:</strong> ${fmt(per)}</p><p><strong>Unrecovered material per attempt:</strong> ${fmt(material*(1-recovery/100))}</p><p><strong>Failed attempts counted:</strong> ${fmt(failed,0)}</p>`}
 if(type==='batch-cost'){const units=num(f,'units'),unit=num(f,'unitCost'),setup=num(f,'setup'),failure=num(f,'failureRate'),hours=num(f,'unitHours');if(!positive(units)||!positive(unit,true)||!positive(setup,true)||!positive(failure,true)||!positive(hours)||units>100000||failure>=95)throw Error('Use positive units and time, non-negative costs, and a failure rate below 95%.');const attempts=units/(1-failure/100),total=setup+attempts*unit;main=fmt(total);details=`<p><strong>Cost per good unit:</strong> ${fmt(total/units)}</p><p><strong>Planned attempts:</strong> ${fmt(attempts,2)}</p><p><strong>Estimated printer time:</strong> ${fmt(attempts*hours,1)} hours</p>`}
 if(type==='depreciation'){const purchase=num(f,'purchase'),resale=num(f,'resale'),life=num(f,'lifetime'),maintenance=num(f,'maintenance'),hours=num(f,'jobHours');if(![purchase,resale,maintenance,hours].every(v=>positive(v,true))||!positive(life)||resale>purchase||life>1000000)throw Error('Purchase, resale, maintenance, and job hours must be non-negative; resale cannot exceed purchase.');const hourly=(purchase-resale+maintenance)/life,job=hourly*hours;main=fmt(hourly);details=`<p><strong>Machine allowance for this print:</strong> ${fmt(job)}</p><p><strong>Depreciable + maintenance basis:</strong> ${fmt(purchase-resale+maintenance)}</p><p><strong>Expected print life:</strong> ${fmt(life,0)} hours</p>`}
 if(type==='profit-margin'){const sale=num(f,'salePrice'),production=num(f,'production'),fixed=num(f,'fixedOrder'),fee=num(f,'feeRate');if(![sale,production,fixed,fee].every(v=>positive(v,true))||fee>=100||sale>100000000)throw Error('Use non-negative price and costs; marketplace fees must be below 100%.');const feeCost=sale*fee/100,profit=sale-feeCost-production-fixed,margin=sale?profit/sale*100:0,markup=(production+fixed)?profit/(production+fixed)*100:0,breakEven=(production+fixed)/(1-fee/100);main=fmt(margin,1)+'%';details=`<p><strong>Net profit:</strong> ${fmt(profit)}</p><p><strong>Markup on cost basis:</strong> ${fmt(markup,1)}%</p><p><strong>Break-even price:</strong> ${fmt(breakEven)}</p>`}
 if(type==='line-width'){const nozzle=num(f,'nozzle'),ratio=num(f,'ratio'),walls=num(f,'perimeters');if(!positive(nozzle)||!positive(ratio)||!positive(walls)||ratio<50||ratio>200||walls>20)throw Error('Use a positive nozzle and wall count; line-width ratio must be between 50% and 200%.');const width=nozzle*ratio/100;main=`${fmt(width,3)} mm`;details=`<p><strong>Width ratio:</strong> ${fmt(ratio,0)}% of nozzle</p><p><strong>${fmt(walls,0)}-wall preview:</strong> ${fmt(width*walls,3)} mm</p><p><strong>Line width / nozzle:</strong> ${fmt(width/nozzle,3)}×</p>`}
 if(type==='wall-thickness'){const target=num(f,'targetWall'),line=num(f,'wallLine'),minimum=num(f,'minimumWalls');if(!positive(target)||!positive(line)||!positive(minimum)||minimum>20)throw Error('Target thickness, line width, and minimum perimeter count must be positive.');const count=wallCount(target,line,minimum),actual=count*line;if(!positive(actual))throw Error('These values exceed reliable numeric range. Use less extreme wall dimensions.');main=`${fmt(count,0)} ${count===1?'wall':'walls'}`;details=`<p><strong>Actual wall thickness:</strong> ${fmt(actual,3)} mm</p><p><strong>Above target by:</strong> ${fmt(Math.max(0,actual-target),3)} mm</p><p><strong>Line width used:</strong> ${fmt(line,3)} mm</p>`}
 if(type==='resin-yield'){const names=['bottleMl','modelMl','resinWaste','resinQuantity'],bottle=num(f,'bottleMl'),model=num(f,'modelMl'),waste=num(f,'resinWaste'),qty=num(f,'resinQuantity');if(names.some(name=>f.elements[name].value.trim()==='')||!positive(bottle)||!positive(model)||!positive(waste,true)||waste>100||!Number.isInteger(qty)||qty<1||qty>100000)throw Error('Complete every field. Bottle and model volumes must be above zero; allowance must be 0–100% and quantity a whole number from 1 to 100,000.');const each=model*(1+waste/100),total=each*qty;if(!positive(each)||!positive(total))throw Error('These values exceed reliable numeric range. Use less extreme volumes or quantity.');const [yieldCount,bottles]=resinInventoryCounts(bottle,model,waste,qty);main=`${fmt(yieldCount,0)} ${yieldCount===1?'print':'prints'}`;details=`<p><strong>Adjusted resin per print:</strong> ${fmt(each,1)} ml</p><p><strong>Resin for planned run:</strong> ${fmt(total,1)} ml</p><p><strong>Bottles needed:</strong> ${fmt(bottles,0)}</p>`}
 if(type==='hollow-savings'){const solid=num(f,'solidMl'),hollow=num(f,'hollowMl'),price=num(f,'resinPrice'),bottle=num(f,'bottleSize'),qty=num(f,'hollowQuantity');if(![solid,hollow,price].every(v=>positive(v,true))||!positive(bottle)||!positive(qty)||hollow>=solid||qty>100000)throw Error('Solid volume must exceed hollow volume; bottle size and quantity must be positive.');const saved=(solid-hollow)*qty,percent=(solid-hollow)/solid*100,cost=saved/bottle*price;main=`${fmt(saved,1)} ml`;details=`<p><strong>Material saved:</strong> ${fmt(percent,1)}%</p><p><strong>Estimated cost avoided:</strong> ${fmt(cost)}</p><p><strong>Saved per print:</strong> ${fmt(solid-hollow,1)} ml</p>`}
 if(type==='print-time'){
  const mode=f.elements.mode?.value||'path',clock=seconds=>{const minutes=Math.round(seconds/60);return seconds<3570?`${fmt(seconds/60,1)} min`:`${fmt(Math.floor(minutes/60),0)} h ${minutes%60} min`};
  const finite=v=>{if(!positive(v)||v>3.6e9)throw Error('These values exceed a realistic print time. Check the units and use less extreme numbers.');return v};
  if(mode==='past'){
   const pg=num(f,'pastGrams'),ph=num(f,'pastHours'),pm=num(f,'pastMinutes'),ng=num(f,'newGrams'),past=ph*3600+pm*60;
   if(!positive(pg)||!positive(ng)||!positive(ph,true)||!positive(pm,true)||!positive(past))throw Error('Use positive filament weights and a past print time above zero.');
   const sec=finite(past*ng/pg);main=clock(sec);
   details=`<p><strong>Your measured rate:</strong> ${fmt(pg/(past/3600),1)} g per hour</p><p><strong>New print vs past print:</strong> ${fmt(ng/pg,2)}× the filament</p><p><strong>Printer-hours:</strong> ${fmt(sec/3600,2)}</p>`;
  }else if(mode==='flow'){
   const g=num(f,'flowGrams'),d=num(f,'flowDensity'),q=num(f,'avgFlow'),o=num(f,'flowOverhead');
   if(![g,d,q].every(v=>positive(v))||!positive(o,true)||o>300)throw Error('Weight, density and average flow must be above zero; overhead must be 0–300%.');
   const volume=g/d,base=volume*1000/q,sec=finite(base*(1+o/100));main=clock(sec);
   details=`<p><strong>Plastic to extrude:</strong> ${fmt(volume,2)} cm³</p><p><strong>Extrusion time:</strong> ${clock(base)}</p><p><strong>Planning overhead:</strong> ${fmt(o)}%</p><p><strong>Average rate:</strong> ${fmt(g/(sec/3600),1)} g per hour</p>`;
  }else{
   const p=num(f,'path'),s=num(f,'printSpeed'),t=num(f,'travel'),ts=num(f,'travelSpeed'),o=num(f,'overhead');
   if(!positive(p)||!positive(s)||!positive(t,true)||!positive(ts)||!positive(o,true)||o>300)throw Error('Extrusion path and speeds must be above zero; overhead must be 0–300%.');
   const base=p/s+t/ts,sec=finite(base*(1+o/100));main=clock(sec);
   details=`<p><strong>Base motion time:</strong> ${clock(base)}</p><p><strong>Planning overhead:</strong> ${fmt(o)}%</p>`;
  }
 }
 if(type==='infill-material'){const v=num(f,'volume'),sh=num(f,'shell'),i=num(f,'infill'),d=num(f,'density');if(!positive(v)||!positive(sh,true)||!positive(i,true)||!positive(d)||sh>=v||i>100)throw Error('Volume and density must be positive; shell must be below volume and infill 0–100%.');const cm=(v-sh)*i/100,g=cm*d;main=`${fmt(g,1)} g`;details=`<p><strong>Internal volume at infill:</strong> ${fmt(cm,2)} cm³</p><p><strong>Envelope left after shell:</strong> ${fmt(v-sh,2)} cm³</p>`}
 if(type==='support-material'){const names=['supportVolume','supportDensity','supportOverhead','supportReserve'],v=num(f,'supportVolume'),d=num(f,'supportDensity'),o=num(f,'supportOverhead'),r=num(f,'supportReserve');if(names.some(name=>f.elements[name].value.trim()==='')||!positive(v)||!positive(d)||!positive(o,true)||!positive(r,true)||o>100||r>100)throw Error('Complete every field. Support volume and density must be above zero; allowances must be 0–100%, including an explicit 0 for none.');const base=v*d,interfaceMass=base*(o/100),reserveMass=(base+interfaceMass)*(r/100),totalAllowance=o+r+o*r/100,g=base*(1+o/100)*(1+r/100);if(!positive(base)||!positive(g)||![interfaceMass,reserveMass,totalAllowance].every(value=>positive(value,true)))throw Error('These values exceed reliable numeric range. Use less extreme support volume or density.');main=`${fmt(g,1)} g`;details=`<p><strong>Base support mass:</strong> ${fmt(base,2)} g</p><p><strong>Interface / purge addition:</strong> ${fmt(interfaceMass,2)} g</p><p><strong>Loss reserve addition:</strong> ${fmt(reserveMass,2)} g</p><p><strong>Total allowance:</strong> ${fmt(totalAllowance,2)}%</p>`}
 if(type==='scale-to-fit'){const names=['modelX','modelY','modelZ','buildX','buildY','buildZ','clearance'],values=names.map(name=>num(f,name)),[mx,my,mz,bx,by,bz,c]=values;if(names.some(name=>f.elements[name].value.trim()==='')||!values.slice(0,6).every(v=>positive(v))||!positive(c,true)||[bx,by,bz].some(v=>v<=2*c))throw Error('Complete every field. Model and build dimensions must be above zero; clearance may be zero and must leave usable space on every axis.');const ratios=[(bx-2*c)/mx,(by-2*c)/my,(bz-2*c)/mz],ratio=Math.min(...ratios),pct=ratio*100,scaled=[mx,my,mz].map(v=>v*ratio);if(![...ratios,pct,...scaled].every(v=>positive(v)))throw Error('These values exceed reliable numeric range. Use less extreme dimensions or clearance.');main=`${fmt(pct,2)}%`;details=`<p><strong>Limiting axis:</strong> ${['X','Y','Z'][ratios.indexOf(ratio)]}</p><p><strong>Scaled size:</strong> ${scaled.map(v=>fmt(v,1)).join(' × ')} mm</p>`}
 if(type==='break-even-units'){const names=['fixedCost','unitPrice','variableCost','feePercent'],fcost=num(f,'fixedCost'),price=num(f,'unitPrice'),variable=num(f,'variableCost'),fee=num(f,'feePercent');if(names.some(name=>f.elements[name].value.trim()==='')||![fcost,price,variable,fee].every(v=>positive(v,true))||price<=0||fee>=100)throw Error('Complete every field. Use non-negative costs, a price above zero, and fees from 0% to below 100%.');const units=breakEvenUnits(fcost,price,variable,fee),contribution=price*(1-fee/100)-variable,revenue=units*price;if(!positive(contribution)||!positive(revenue,true))throw Error('These values exceed reliable numeric range. Use less extreme costs, price, or fees.');main=`${fmt(units,0)} ${units===1?'unit':'units'}`;details=`<p><strong>Contribution per unit:</strong> ${fmt(contribution)}</p><p><strong>Revenue at break-even:</strong> ${fmt(revenue)}</p>`}
 }catch(e){bad=e.message}setResult(main,details,bad);for(const selector of ['#copy-result','#print-result']){const button=$(selector);if(button)button.disabled=Boolean(bad)}}
// Calculators with alternative methods: only the fields of the chosen mode are shown, required and printed.
function syncModeFields(form){const mode=form.elements.mode?.value;$$('[data-mode]',form).forEach(field=>{const on=field.dataset.mode===mode;field.hidden=!on;$$('input,select',field).forEach(input=>{input.disabled=!on})})}
$$('form[data-calculator]').forEach(form=>{if(!$('[data-mode]',form))return;syncModeFields(form);form.elements.mode.addEventListener('input',()=>syncModeFields(form));form.addEventListener('reset',()=>requestAnimationFrame(()=>syncModeFields(form)))});
$$('form[data-calculator]').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();calculate(f)});f.addEventListener('input',()=>calculate(f));if(siteCalculators.has(f.dataset.calculator)&&!f.querySelector('[type="reset"]')){const reset=document.createElement('button');reset.className='button secondary';reset.type='reset';reset.textContent='Reset';f.append(reset);f.addEventListener('reset',()=>requestAnimationFrame(()=>calculate(f)))}calculate(f)});
const printSyncers=[];
function printValue(input){if(input instanceof HTMLSelectElement)return input.selectedOptions[0]?.textContent.trim()||'Not set';if(input.type==='checkbox')return input.checked?'Yes':'No';if(input.type==='radio')return input.checked?input.value:null;return input.value.trim()||'Not set'}
function addPrintRecord(form){const layout=form.closest('.calculator-layout'),panel=layout?.querySelector('.result-panel');if(!panel)return;const record=document.createElement('div');record.className='print-record';record.innerHTML='<p class="print-kicker">MakerPrintTools calculation record</p><h1 class="print-document-title"></h1><p class="print-description"></p><section class="print-input-summary"><h2>Input summary</h2><dl class="print-input-list"></dl></section>';
panel.prepend(record);const title=$('h1')?.textContent.trim()||'Calculator';const description=$('.page-hero .lede')?.textContent.trim()||'';const titleNode=$('.print-document-title',record),descriptionNode=$('.print-description',record),list=$('.print-input-list',record);titleNode.textContent=title;descriptionNode.textContent=description;if(!description)descriptionNode.hidden=true;
if(form.dataset.calculator==='layers'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Geometric estimate for a first layer followed by fixed-height layers. Adaptive layers, rafts, and slicer adjustments can change the G-code count.';record.append(source,note)}
if(form.dataset.calculator==='flow'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Rectangular line-width × layer-height × speed estimate. The entered hotend limit must be measured for the material and setup; it is not a universal safe operating limit.';record.append(source,note)}
if(form.dataset.calculator==='scale-to-fit'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Uniform scale for the entered X/Y/Z orientation with clearance on both sides of each axis. Rotating the model, supports, brims, and real printer keep-outs can change the usable fit; confirm in your slicer.';record.append(source,note)}
if(form.dataset.calculator==='scale'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Uniform geometric scaling only: volume changes by the linear factor cubed. The weight estimate is not a slicer prediction; re-slice to account for walls, infill, supports and minimum features.';record.append(source,note)}
if(form.dataset.calculator==='wall-thickness'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Fixed-width planning estimate: perimeter count is rounded up from the entered decimal dimensions. Slicer overlap, variable-width walls and gap fill can change the printed thickness; inspect the sliced preview.';record.append(source,note)}
if(form.dataset.calculator==='support-material'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Planning estimate: interface/purge allowance is added first, then loss reserve applies to that subtotal. Enter 0 for any allowance already included in the slicer volume to avoid double counting. Verify final support material in the sliced preview.';record.append(source,note)}
if(form.dataset.calculator==='resin-yield'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Inventory estimate from the entered decimal volumes and allowance. Complete prints are rounded down and bottles up before display rounding. Include supports and handling loss; verify usable resin in the vat and bottle before printing.';record.append(source,note)}
if(form.dataset.calculator==='resin-cost'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Material estimate in the currency entered. Complete prints per bottle are rounded down using the unrounded resin allowance. Include supports and handling losses; verify usable resin before printing.';record.append(source,note)}
if(form.dataset.calculator==='break-even-units'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Planning estimate in one consistent currency. Whole units are rounded up from the entered decimal costs and percentage fee before display rounding. Include all per-unit costs and verify tax, returns and sales assumptions separately.';record.append(source,note)}
if(form.dataset.calculator==='filament-needed'){const source=document.createElement('p'),note=document.createElement('p');source.textContent=$('link[rel="canonical"]')?.href||location.href;note.textContent='Planning estimate from net spool mass. Stock is compared before display rounding, after applying the process allowance and then the reserve. Verify the final material estimate in your slicer.';record.append(source,note)}
const sync=()=>{list.replaceChildren();$$('input,select,textarea',form).filter(input=>!input.disabled&&!['button','hidden','reset','submit'].includes(input.type)).forEach(input=>{const value=printValue(input);if(value===null)return;const field=input.closest('.field'),label=$('label',field)?.textContent.trim()||input.name||'Input',row=document.createElement('div'),term=document.createElement('dt'),data=document.createElement('dd');term.textContent=label;data.textContent=value;row.append(term,data);list.append(row)})};sync();form.addEventListener('reset',()=>requestAnimationFrame(sync));printSyncers.push(sync)}
const calculatorForms=$$('form[data-calculator]');calculatorForms.forEach(addPrintRecord);if(printSyncers.length)document.documentElement.classList.add('print-record-ready');globalThis.addEventListener?.('beforeprint',()=>printSyncers.forEach(sync=>sync()));
$('#print-result')?.addEventListener('click',()=>{printSyncers.forEach(sync=>sync());window.print()});
$('#copy-result')?.addEventListener('click',async()=>{const text=`${$('#result-main')?.textContent}\n${$('#result-details')?.innerText}`;try{await navigator.clipboard.writeText(text);$('#copy-result').textContent='Copied'}catch{}});
