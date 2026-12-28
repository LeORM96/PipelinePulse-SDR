export const STAGES = ['New','Contacted','Qualified','Discovery','Proposal','Won','Lost'];
export const QUALIFIERS = ['Cross-border need','Decision-maker identified','Budget fit','Timeline within 90 days'];
export const DEMO_DATE = '2026-12-28';
const closed = lead => ['Won','Lost'].includes(lead.stage);
const clean = (v,max=160) => String(v??'').trim().slice(0,max);
const validDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d+'T00:00:00Z')) && new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
export const score = l => l.qualifiers.filter(Boolean).length*25;
export function seed() {
 const data = [
 ['LumaHarbor','Singapore','E-commerce','New',12000,1,'2026-12-30'],
 ['Cobalt Ledger','India','SaaS','Contacted',18000,2,'2026-12-27'],
 ['Northstar Loom','United Kingdom','Marketplace','Qualified',24000,4,'2026-12-28'],
 ['Juniper Arc','India','Export services','Discovery',36000,4,'2026-12-29'],
 ['Sable Finch','United Arab Emirates','E-commerce','Proposal',42000,4,'2026-12-28'],
 ['Amber Axis','Australia','SaaS','Won',22000,4,''],
 ['Orbit Fern','Germany','Marketplace','Lost',15000,2,''],
 ['Maple Tide','Canada','Export services','Contacted',16000,2,'2026-12-28'],
 ['Pixel Quill','United States','SaaS','New',28000,1,'2027-01-04'],
 ['Stone Sparrow','India','E-commerce','Qualified',21000,3,'2026-12-31']
 ];
 return data.map(([company,region,segment,stage,value,n,followup],i)=>({
 id:'sample-'+(i+1),company,region,segment,contact:'Finance / operations team',email:company.toLowerCase().replaceAll(' ','')+'@example.org',stage,value,qualifiers:QUALIFIERS.map((_,j)=>j<n),followup,reason:stage==='Won'?'Approved after simulated proposal':stage==='Lost'?'Timing not aligned':'',activities:stage==='New'?[]:[{type:'Email',outcome:'Replied',note:'Simulated introduction; regional settlement needs discussed.',date:'2026-12-23'},{type:'Call',outcome:stage==='Lost'?'Not interested':'Connected',note:'Fictional discovery call. Confirm next action.',date:'2026-12-26'}]
 }));
}
export function normalize(input,previous=null){
 const l={id:previous?.id??globalThis.crypto.randomUUID(),company:clean(input.company),region:clean(input.region),segment:clean(input.segment),contact:clean(input.contact),email:clean(input.email),stage:input.stage,value:Number(input.value),qualifiers:QUALIFIERS.map((_,i)=>Boolean(input.qualifiers?.[i])),followup:clean(input.followup,10),reason:clean(input.reason,400),activities:previous?.activities??[]};
 if(!l.company||!l.region||!l.segment||!l.contact)throw Error('Company, market, segment and contact role are required.');
 if(l.email&&!/^[^@\s]+@(?:[^@\s]+\.)?(?:example\.(?:com|org|net)|[^@\s]+\.example)$/i.test(l.email))throw Error('Use only reserved example-domain addresses.');
 if(!STAGES.includes(l.stage))throw Error('Choose a valid stage.');
 if(!Number.isFinite(l.value)||l.value<0||l.value>1000000000)throw Error('Enter a valid hypothetical deal value (0–1 billion).');
 if(l.followup&&!validDate(l.followup))throw Error('Enter a valid next follow-up date.');
 if(closed(l)){if(!l.reason)throw Error('Record a win/loss reason.');l.followup='';}
 else {l.reason='';if(!l.followup)throw Error('Set the next follow-up date.');}
 return l;
}
export function logActivity(lead,input){
 const type=clean(input.type),outcome=clean(input.outcome),note=clean(input.note,800),date=clean(input.date,10);
 if(!['Call','Email','Note'].includes(type)||!['Connected','Replied','No response','Meeting booked','Not interested','Internal note'].includes(outcome)||!note||!validDate(date))throw Error('A valid date, activity type, outcome and note are required.');
 const next=normalize({...lead,stage:input.stage??lead.stage,reason:input.reason??lead.reason,followup:input.followup??lead.followup},lead);
 return {...next,activities:[...lead.activities,{type,outcome,note,date}]};
}
export function filterLeads(leads,query='',stage='All',dueOnly=false,date=DEMO_DATE){
 const q=query.trim().toLowerCase();
 return leads.filter(l=>(stage==='All'||l.stage===stage)&&(!dueOnly||(!closed(l)&&l.followup<=date))&&[l.company,l.region,l.segment,l.contact].some(v=>v.toLowerCase().includes(q)));
}
export function metrics(leads,date=DEMO_DATE){
 const stages=Object.fromEntries(STAGES.map(s=>[s,leads.filter(l=>l.stage===s).length]));
 const active=leads.filter(l=>!closed(l));
 const won=stages.Won, lost=stages.Lost;
 const contacted=leads.filter(l=>l.activities.some(x=>x.type==='Call'||x.type==='Email')).length;
 const qualified=leads.filter(l=>score(l)>=75).length;
 return {stages,leads:leads.length,open:active.length,pipeline:active.reduce((a,l)=>a+l.value,0),qualified,contacted,winRate:won+lost?Math.round(100*won/(won+lost)):null,due:active.filter(l=>l.followup<=date).sort((a,b)=>a.followup.localeCompare(b.followup)),attempts:leads.reduce((a,l)=>a+l.activities.filter(x=>x.type==='Call'||x.type==='Email').length,0),wonValue:leads.filter(l=>l.stage==='Won').reduce((a,l)=>a+l.value,0)};
}
export function csv(leads){
 const cell=v=>{let s=String(v??'');if(/^[\s\u0000-\u001f]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
 return [['Company','Market','Segment','Contact role','Example email','Stage','Hypothetical USD','Qualification %','Next follow-up','Win/loss reason','Activities'],...leads.map(l=>[l.company,l.region,l.segment,l.contact,l.email,l.stage,l.value,score(l),l.followup,l.reason,l.activities.length])].map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n';
}