'use strict';
/* New synthetic, browser-only showcase. No private implementation or live integration. */
const companies={IE:{name:'Averlyn Works Ireland',cur:'EUR',rate:1},UK:{name:'Averlyn Works UK',cur:'GBP',rate:1.17},DE:{name:'Averlyn Works Germany',cur:'EUR',rate:1},NL:{name:'Averlyn Works Netherlands',cur:'EUR',rate:1}};
const STATUS=['On track','At risk','Critical','Planned'];
const streams=['Transformation','Supply chain','Data & reporting','Continuous improvement'];
const dataset={
IE:[
['Aster Quay Retrofit','Retrofit Delivery Team','On track',76,2200,1728,2250,0,4.6,'Site handover','2027-05-12','Access permits agreed; floor installation is progressing.'],
['Cold Chain Visibility','Cold Storage Operations','At risk',50,1400,710,1510,.4,5.1,'Sensor gateway pilot','2027-05-25','Resolve sensor gateway test capacity before the pilot.'],
['Supplier Onboarding Hub','Procurement Team','On track',68,950,550,935,.6,3.8,'Supplier pilot','2027-04-21','Complete onboarding validation with the test supplier panel.'],
['Order Fulfillment','Commerce Team','Critical',42,1250,610,1420,1.1,5.8,'Integration recovery','2027-06-18','Approve the integration recovery plan before scope lock.'],
['Warehouse Mobility','Logistics Team','At risk',54,680,290,700,.6,5.2,'Handheld field trial','2027-05-28','Validate handheld scenarios in the pilot aisle.'],
['Reporting Foundation','Data Services Team','On track',29,550,105,572,1.3,5.6,'KPI catalogue review','2027-06-05','Agree shared reporting definitions and shortlist owners.'],
['Planning Insights','Planning Office','Planned',0,1200,0,1200,3.1,5.9,'Scope approval','2027-06-24','Agree planning scope before discovery begins.']
],UK:[
['Harbor Service Platform','Service Delivery Team','On track',79,1720,1032,1730,.1,4.4,'Service pilot','2027-05-08','Complete service acceptance tests and handover.'],
['Fleet Renewal Programme','Fleet Operations','At risk',47,1240,570,1325,.5,5.4,'Vehicle readiness review','2027-06-03','Review supplier delivery dates and alternative vehicles.'],
['Digital Invoice Exchange','Finance Operations','On track',63,780,360,760,.5,4.2,'Invoice pilot','2027-05-04','Confirm pilot invoices reconcile to fictional ledger totals.'],
['Northgate Expansion','Facilities Team','Critical',35,2650,1130,2920,.9,5.9,'Contractor recovery review','2027-06-24','Approve revised contractor sequence and contingency.'],
['Supplier Quality Insights','Procurement Team','On track',53,540,250,560,.3,4.7,'Scorecard validation','2027-05-19','Complete supplier scorecard validation.'],
['Customer Experience Lab','Customer Services','Planned',0,610,0,610,3.2,5.8,'Design workshop','2027-06-21','Confirm workshop scope and stakeholders.'],
['Field Service Mobility','Technology Team','At risk',58,890,380,975,.2,5.2,'Device testing','2027-05-29','Resolve device compatibility before field trials.']
],DE:[
['Rhine Distribution Upgrade','Distribution Team','On track',64,2260,1170,2290,0,5.3,'Warehouse acceptance','2027-05-30','Complete conveyor trial and readiness checklist.'],
['Energy Monitoring','Facilities Team','On track',71,760,435,745,.3,4.7,'Meter validation','2027-05-18','Validate metering coverage and training plan.'],
['Batch Traceability','Quality Team','At risk',49,1130,545,1190,.4,5.5,'Traceability pilot','2027-06-07','Clear sample data quality issues.'],
['Factory Maintenance Hub','Engineering Team','Critical',40,1450,650,1690,1.0,5.8,'Maintenance recovery','2027-06-19','Evaluate maintenance downtime recovery.'],
['Finance Close Automation','Finance Team','On track',55,880,385,855,.2,4.9,'Close rehearsal','2027-05-24','Rehearse fictional month-end reporting steps.'],
['Transport Planning','Transport Operations','Planned',0,660,0,660,3.0,5.6,'Route scope approval','2027-06-12','Choose priority distribution routes.'],
['Materials Demand Planning','Planning Team','At risk',45,910,405,980,.6,5.2,'Demand simulation','2027-05-28','Align forecast assumptions across teams.']
],NL:[
['Delta Logistics Modernisation','Logistics Team','On track',72,1890,1000,1900,0,4.9,'Operations transition','2027-05-24','Prepare operational transition checklist.'],
['Inventory Accuracy','Inventory Team','At risk',52,720,380,775,.5,5.1,'Cycle count pilot','2027-05-25','Verify reconciliation of sample stock counts.'],
['Waterway Route Optimisation','Transport Team','On track',60,940,470,930,.7,5.0,'Route model test','2027-05-24','Review route model outputs against fictional deliveries.'],
['Procurement Control Tower','Procurement Team','At risk',48,1420,635,1530,.9,5.8,'Supplier readiness','2027-06-18','Confirm supplier participation and acceptance criteria.'],
['Executive Reporting','Data Team','On track',80,620,439,615,0,4.0,'Executive dashboard review','2027-04-29','Gather feedback from fictional steering committee.'],
['Circular Packaging Pilot','Sustainability Team','Planned',0,490,0,490,3.1,5.9,'Pilot design approval','2027-06-22','Select packaging scope and illustrative baseline.'],
['Site Connectivity','Technology Team','Critical',38,1040,480,1185,1.1,5.9,'Connectivity recovery','2027-06-24','Review network mitigation and recovery sequence.']
]};
const projects=Object.entries(dataset).flatMap(([code,rows])=>rows.map((r,i)=>({
id:'AWG-'+code+'-'+String(i+1).padStart(2,'0'),code,name:r[0],owner:r[1],status:r[2],progress:r[3],budget:r[4]*1000,actual:r[5]*1000,forecast:r[6]*1000,start:r[7],end:r[8],milestone:r[9],date:r[10],next:r[11],stream:code==='IE'?['Transformation','Transformation','Transformation','Transformation','Continuous Improvement','Data & Reporting','Data & Reporting'][i]:streams[i%4],
risk:r[0]==='Cold Chain Visibility'?'Late gateway test availability could delay the sensor pilot. Resolve the lab slot and validate incoming sample sensor data.':r[2]==='Critical'?'The next milestone needs a recovery plan because delivery is behind its fictional target.':r[2]==='At risk'?'An unresolved dependency could delay the next fictional milestone.':'No material delivery risk in this fictional scenario.',
dependency:r[0]==='Cold Chain Visibility'?'Gateway lab slot and test sensor data from the Supplier Onboarding Hub.':'Cross-team readiness, resource confirmation and milestone acceptance.',
due:'2027-03-'+String(code==='IE'?[20,20,21,19,20,24,25][i]:19+i).padStart(2,'0')
})));
const state={company:'IE',view:'overview',health:'ALL',search:'',completed:new Set(),decisions:new Set(),reviewed:new Set(),slide:0,layout:'studio'};
const views={overview:'Portfolio overview',projects:'Project register',work:'Attention',schedule:'Delivery roadmap',reports:'Report centre',present:'Boardroom presentation'};
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cssStatus=s=>'status-'+s.toLowerCase().replaceAll(' ','-');
const money=(n,c='EUR')=>new Intl.NumberFormat('en-IE',{style:'currency',currency:c,maximumFractionDigits:0}).format(n);
const compact=(n,c='EUR')=>{let symbol=c==='GBP'?'£':'€';return n>=1e6?symbol+(n/1e6).toFixed(2).replace(/0$/,'').replace(/\.$/,'')+'m':n>=1000?symbol+(n/1000).toFixed(0)+'k':money(n,c)};
const fmtDate=d=>new Intl.DateTimeFormat('en-IE',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
const ctx=()=>state.company==='ALL'?{name:'Averlyn Works Group',cur:'EUR'}:companies[state.company];
const scope=()=>projects.filter(p=>state.company==='ALL'||p.code===state.company);
const visible=()=>scope().filter(p=>(state.health==='ALL'||p.status===state.health)&&(!state.search||[p.name,p.owner,p.id,p.stream,p.status].join(' ').toLowerCase().includes(state.search.toLowerCase())));
const totals=list=>list.reduce((a,p)=>{const rate=state.company==='ALL'?companies[p.code].rate:1;return {budget:a.budget+p.budget*rate,actual:a.actual+p.actual*rate,forecast:a.forecast+p.forecast*rate}}, {budget:0,actual:0,forecast:0});
const attention=list=>list.filter(p=>['At risk','Critical'].includes(p.status)).sort((a,b)=>STATUS.indexOf(b.status)-STATUS.indexOf(a.status));
const actionList=list=>list.filter(p=>p.status!=='Planned');
const decisionList=list=>list.filter(p=>p.status==='Critical'||p.status==='Planned');
const outstanding=list=>actionList(list).filter(p=>!state.completed.has(p.id));
const conversionNote=()=>state.company==='ALL'?'Group EUR uses fixed fictional GBP → EUR rate of 1.17; not accounting or consolidation. Individual records show native currency.':'Values in '+ctx().cur+'; all amounts are fictional.';
const glyphs={"health":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 9v3l2 2\"/>","calendar":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 10h18\"/>","stack":"<path d=\"m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5\"/>","alert":"<path d=\"m10.5 3.7-8 15a1.6 1.6 0 0 0 1.4 2.3h16.2a1.6 1.6 0 0 0 1.4-2.3l-8-15a1.7 1.7 0 0 0-3 0Z\"/><path d=\"M12 9v5m0 3h.01\"/>","arrow":"<path d=\"M4 12h15m-5-5 5 5-5 5\"/>","chevron":"<path d=\"m9 6 6 6-6 6\"/>","filter":"<path d=\"M4 6h16M4 12h16M4 18h16M9 4v4m6 2v4m-5 2v4\"/>"};
const glyph=name=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[name]||'')+'</svg>';
const amount=(n,c)=>c+' '+Math.round(n).toLocaleString('en-IE');
const pill=p=>'<span class="pill '+cssStatus(p.status)+'">'+esc(p.status)+'</span>';
const projectButton=(p,icon=true)=>'<button type="button" class="rowbtn" data-project="'+p.id+'">'+(icon?'<span class="project-icon i'+(Number(p.id.split('-').pop())%4||4)+'">'+glyph('stack')+'</span>':'')+'<span class="project-label">'+esc(p.name)+(icon?'<small>'+esc(p.stream)+' · '+esc(p.id)+'</small>':'')+'</span></button>';
const heading=(k,title,extra='',count=null)=>'<div class="card-header"><div><div class="card-kicker">'+glyph(k.startsWith('◉')?'health':k.startsWith('▥')?'calendar':k.startsWith('△')?'alert':'stack')+esc(k.replace(/^[^a-zA-Z]+/,''))+'</div><h2>'+esc(title)+(count!==null?'<span class="count-chip">'+count+'</span>':'')+'</h2></div>'+extra+'</div>';
const empty=message=>'<div class="empty">'+esc(message)+'</div>';
const filterSelect=()=>'<label class="sr-only" for="health">Filter project health</label><select class="filter-select" id="health"><option value="ALL"'+(state.health==='ALL'?' selected':'')+'>All statuses</option>'+STATUS.map(s=>'<option'+(state.health===s?' selected':'')+'>'+s+'</option>').join('')+'</select>';
function metrics(list){
 const {budget,actual,forecast}=totals(list),c=ctx().cur,variance=forecast-budget,delta=budget?variance/budget*100:0;
 const cells=[['Portfolio budget',compact(budget,c),list.length+' projects · '+(state.company==='ALL'?'Group EUR':c),''],['Actual spend',compact(actual,c),budget?Math.round(actual/budget*100)+'% of budget spent':'No budget',''],['Forecast at completion',compact(forecast,c),'Estimated total delivery cost',''],['Forecast variance',(variance>0?'+':'')+compact(variance,c),(delta>0?'+':'')+delta.toFixed(1)+'% vs budget',variance>0?'warning':'good']];
 return '<div class="metrics">'+cells.map(([label,value,note,cls])=>'<article class="metric"><small>'+label+'</small><strong class="'+cls+'">'+value+'</strong><span>'+note+'</span></article>').join('')+'</div>';
}
function healthCard(list){
 const counts=STATUS.map(s=>list.filter(p=>p.status===s).length),total=list.length;
 let pos=0,stops=[];counts.forEach((n,i)=>{if(!n)return;const from=pos;pos+=total?n/total*100:0;const gap=Math.min(.38,(pos-from)/4);stops.push('#fff '+from+'% '+(from+gap)+'%','var(--'+['ok','risk','critical','planned'][i]+') '+(from+gap)+'% '+(pos-gap)+'%','#fff '+(pos-gap)+'% '+pos+'%')});
 return '<article class="card health-card">'+heading('◉  Delivery signal','Portfolio health')+'<div class="chartrow"><div class="donut" role="img" aria-label="'+esc(counts.map((n,i)=>STATUS[i]+' '+n).join(', '))+'" style="background:conic-gradient('+stops.join(',')+')"><div class="donut-center"><strong>'+(total?Math.round(counts[0]/total*100):0)+'%</strong><span>on track</span></div></div><ul class="legend">'+STATUS.map((s,i)=>'<li><span class="dot '+cssStatus(s)+'"></span>'+s+'<strong>'+counts[i]+'</strong></li>').join('')+'</ul></div><div class="segment-row"><div class="segments" aria-hidden="true">'+STATUS.flatMap((s,i)=>Array.from({length:counts[i]},()=>'<span class="'+cssStatus(s)+'" style="flex:1"></span>')).join('')+'</div><div class="caption">'+total+' projects in portfolio</div></div></article>';
}
function timeline(list){
 if(!list.length)return empty('No projects match your filters.');
 return '<div class="timeline-scroll" tabindex="0" aria-label="Scrollable delivery roadmap"><div class="timeline"><div class="timeline-row timeline-head"><span>PROJECT</span>'+['Jan','Feb','Mar','Apr','May','Jun'].map(m=>'<span>'+m+'</span>').join('')+'</div>'+list.map(p=>'<div class="timeline-row"><div class="timeline-label"><button data-project="'+p.id+'" title="'+esc(p.name)+'">'+esc(p.name)+'</button></div><div class="bararea"><button type="button" data-project="'+p.id+'" class="roadbar '+cssStatus(p.status)+'" aria-label="'+esc(p.name+', '+p.progress+'% complete, next milestone '+fmtDate(p.date))+'" title="'+esc(p.milestone+' · '+fmtDate(p.date))+'" style="border:0;padding:0;left:'+(p.start/6*100).toFixed(1)+'%;width:'+((p.end-p.start)/6*100).toFixed(1)+'%"><span style="width:'+p.progress+'%"></span></button></div></div>').join('')+'</div></div><div class="roadmap-note"><span>2027 · ◆ Milestone</span><span><i class="date-mark"></i>Sample date · 18 Mar 2027</span></div>';
}
function timelineCard(list,short=false){const ordered=short&&state.company==='IE'?[list[0],list[1],list[3],list[4]].filter(Boolean):short?list.slice(0,4):list;return '<article class="card roadmap-card">'+heading('▥  Delivery window','Delivery roadmap',short?'<button class="linkbtn" data-view="schedule">View roadmap '+glyph('arrow')+'</button>':'')+timeline(ordered)+'</article>'}
function register(list,small=false){
 if(!list.length)return empty('No projects match. Try another company, search or health filter.');
 return '<div class="table-scroll" tabindex="0" aria-label="Scrollable project register"><table class="table"><thead><tr><th scope="col">Project</th><th scope="col">Health</th><th scope="col">Progress</th>'+(small?'':'<th scope="col">Budget</th><th scope="col">Forecast</th>')+'<th scope="col">Owner</th><th scope="col"><span class="sr-only">Open project</span></th></tr></thead><tbody>'+list.map(p=>'<tr><td>'+projectButton(p)+'</td><td>'+pill(p)+'</td><td><span class="progress"><span class="track" aria-hidden="true"><span style="width:'+p.progress+'%"></span></span>'+p.progress+'%</span></td>'+(small?'':'<td class="metric-number">'+esc(money(p.budget,companies[p.code].cur))+'</td><td class="metric-number">'+esc(money(p.forecast,companies[p.code].cur))+'</td>')+'<td>'+esc(p.owner)+'</td><td><button class="row-next" data-project="'+p.id+'" aria-label="Open '+esc(p.name)+'">'+glyph('chevron')+'</button></td></tr>').join('')+'</tbody></table></div>';
}
function attentionCard(list){
 const items=attention(list).slice(0,5);return '<article class="card notice-card">'+heading('△  Action queue','Needs attention','',attention(list).length)+'<div class="notice-list">'+(items.length?items.map(p=>'<div class="notice"><div class="notice-icon '+cssStatus(p.status)+'">'+glyph('alert')+'</div><div>'+projectButton(p,false)+'<p>'+esc(p.next)+'</p><small>Due '+fmtDate(p.due)+'</small></div><button class="notice-next linkbtn" data-project="'+p.id+'" aria-label="Open '+esc(p.name)+'">'+glyph('chevron')+'</button></div>').join(''):empty('No priority items in this view.'))+'</div><button class="linkbtn" data-view="work">Open attention queue '+glyph('arrow')+'</button></article>'
}
function overview(){
 const list=scope(),filtered=visible();return '<div class="grid">'+healthCard(list)+timelineCard(list,true)+'</div><div class="grid lower"><article class="card register-card">'+heading('▤  Portfolio register','Projects',filterSelect(),filtered.length)+register(filtered,true)+'<div class="caption">Showing '+filtered.length+' of '+list.length+' projects · <button class="linkbtn" data-view="projects">Full register '+glyph('arrow')+'</button></div></article>'+attentionCard(list)+'</div><div class="caption">'+esc(conversionNote())+'</div>';
}
function projectView(){const list=visible();return '<div class="note"><strong>Project register.</strong> Search by project, team, code or stream. Open any project to see its milestone, owner, risk, reporting figure and next action. '+esc(conversionNote())+'</div><article class="card register-card">'+heading('▤  Project register','Projects',filterSelect(),list.length)+register(list)+'</article>'}
function workItem(p,type){
 const done=type==='action'?state.completed.has(p.id):type==='risk'?state.reviewed.has(p.id):state.decisions.has(p.id);
 const title=type==='action'?p.next:type==='risk'?p.risk:'Confirm '+p.name+' next-phase funding and scope';
 const meta=type==='decision'?'Requested by steering committee':'Owner: '+p.owner;
 const verb=type==='action'?'Mark complete':type==='risk'?'Mark reviewed':'Approve sample decision';
 const label=type==='action'?'✓ Complete':type==='risk'?'✓ Reviewed':'✓ Sample approved';
 return '<div class="work-item">'+projectButton(p,false)+'<h3>'+esc(title)+'</h3><span class="work-meta">'+esc(meta)+' · '+fmtDate(p.due)+'</span>'+(type==='risk'?pill(p):'')+'<div class="work-meta"></div>'+(done?'<span class="done-label">'+label+'</span> <button class="linkbtn" data-undo="'+type+'" data-id="'+p.id+'">Undo</button>':'<button class="btn outline" data-task="'+type+'" data-id="'+p.id+'">'+verb+'</button>')+'</div>';
}
function workView(){
 const list=scope(),a=actionList(list),r=attention(list),d=decisionList(list);
 return '<div class="note"><strong>Try an action.</strong> Complete a task, review a risk or approve a sample decision. Only temporary browser state changes; delivery health and financial forecasts are not automatically altered. Reset demo or reload to undo everything.</div><div class="work-grid"><article class="card">'+heading('◉  Action register','Actions ('+a.filter(p=>!state.completed.has(p.id)).length+' open)')+(a.length?a.map(p=>workItem(p,'action')).join(''):empty('No open actions.'))+'</article><article class="card">'+heading('△  Risk register','Risks ('+r.filter(p=>!state.reviewed.has(p.id)).length+' to review)')+(r.length?r.map(p=>workItem(p,'risk')).join(''):empty('No risks in this sample.'))+'</article><article class="card">'+heading('◆  Governance','Decisions ('+d.filter(p=>!state.decisions.has(p.id)).length+' pending)')+(d.length?d.map(p=>workItem(p,'decision')).join(''):empty('No decision requests.'))+'</article></div>';
}
function scheduleView(){return '<div class="note"><strong>Roadmap, January–June 2027.</strong> Each bar shows overall planned delivery window and fictional percent complete. The diamond is the next major milestone; select a bar for its details.</div><div class="toolbar"><span class="toolbar-note">'+visible().length+' projects in this scope</span><div class="group">'+filterSelect()+'</div></div>'+timelineCard(visible(),false)}
function reportView(){
 const list=scope(),t=totals(list),c=ctx().cur,variance=t.forecast-t.budget,previousActual=t.actual*.84,previousForecast=t.forecast*.975;
 const rows=[['Reporting measure','Feb snapshot*','Mar 2027'],['Actual spend',money(previousActual,c),money(t.actual,c)],['Forecast at completion',money(previousForecast,c),money(t.forecast,c)],['Forecast vs budget',money(previousForecast-t.budget,c),money(variance,c)],['Project count',list.length,list.length]];
 const max=Math.max(t.budget,t.forecast,t.actual,1);
 return metrics(list)+'<div class="note"><strong>Report snapshot comparison.</strong> February figures are derived fictional baselines for illustration, not historical accounting data. '+esc(conversionNote())+'</div><div class="report-grid"><article class="card">'+heading('▧  Executive report','Monthly comparison')+rows.map((r,i)=>'<div class="compare-row"><span>'+esc(r[0])+'</span><span>'+esc(r[1])+'</span><strong>'+esc(r[2])+'</strong></div>').join('')+'<div class="caption">*Example previous snapshot, calculated only for this demo.</div></article><article class="card">'+heading('◈  Financial view','Budget vs forecast')+'<div class="bars">'+[['Approved budget',t.budget,''],['Actual spend',t.actual,''],['Forecast at completion',t.forecast,'forecast']].map(([label,v,cls])=>'<div><div class="bar-title"><span>'+label+'</span><b>'+money(v,c)+'</b></div><div class="bar-track" aria-hidden="true"><div class="bar-fill '+cls+'" style="width:'+Math.max(0,v/max*100)+'%"></div></div></div>').join('')+'</div><div class="caption">Variance = estimate at completion minus approved budget.</div><button class="btn outline" id="download" style="margin-top:17px">Download synthetic project report CSV</button></article></div>';
}
function presentView(){
 const list=scope(),t=totals(list),c=ctx().cur,a=attention(list),on=list.filter(p=>p.status==='On track').length;
 const s=state.slide;let slide;
 if(s===0)slide='<h2>'+esc(ctx().name)+'</h2><p>Executive portfolio review · March 2027. Focus on delivery health, financial outlook and steering decisions.</p><div class="slide-metrics">'+[['Total projects',list.length],['On track',on],['Need attention',a.length]].map(([l,v])=>'<div class="slide-metric"><small>'+l+'</small><strong>'+v+'</strong></div>').join('')+'</div>';
 else if(s===1)slide='<h2>Financial outlook</h2><p>'+esc(conversionNote())+'</p><div class="slide-metrics">'+[['Budget',compact(t.budget,c)],['Actual spend',compact(t.actual,c)],['Forecast',compact(t.forecast,c)]].map(([l,v])=>'<div class="slide-metric"><small>'+l+'</small><strong>'+v+'</strong></div>').join('')+'</div><p>Forecast variance: '+money(t.forecast-t.budget,c)+'</p>';
 else if(s===2)slide='<h2>Delivery priorities</h2><p>Illustrative priority risks and recovery actions.</p><ul class="slide-list">'+a.slice(0,4).map(p=>'<li><div><strong>'+esc(p.name)+'</strong><small>'+esc(p.next)+'</small></div>'+pill(p)+'</li>').join('')+'</ul>';
 else slide='<h2>Decisions required</h2><p>Steering committee agenda · sample requests.</p><ul class="slide-list">'+decisionList(list).filter(p=>!state.decisions.has(p.id)).slice(0,4).map(p=>'<li><div><strong>'+esc(p.name)+'</strong><small>Confirm next-phase funding and scope.</small></div><span>Pending</span></li>').join('')+'</ul><button class="btn outline" data-view="work">Go to decision register</button>';
 return '<div class="slide"><div class="eyebrow">ERP / PORTFOLIO STUDIO · FICTIONAL BOARDROOM</div>'+slide+'</div><div class="slide-controls"><button class="btn outline" data-slide="'+(s-1)+'" '+(s===0?'disabled':'')+'>← Previous</button><div class="slide-dots" aria-label="Presentation pages">'+['Summary','Finance','Priorities','Decisions'].map((l,i)=>'<button aria-label="'+l+'" data-slide="'+i+'" class="slide-dot '+(s===i?'current':'')+'" '+(s===i?'aria-current="true"':'')+'></button>').join('')+'</div><span class="slide-status">Slide '+(s+1)+' of 4</span><button class="btn primary" data-slide="'+(s+1)+'" '+(s===3?'disabled':'')+'>Next →</button></div>';
}
function classicHero(kind='PORTFOLIO OVERVIEW'){
 const c=ctx();return '<div class="classic-hero"><div class="eyebrow"><span class="statusdot"></span>'+esc(kind)+'</div><h1>'+esc(c.name)+'</h1><h2>'+esc(c.name)+' Portfolio Review</h2><div class="hero-facts">'+[['ORGANISATION',c.name],['REPORT MONTH','March 2027'],['MEETING DATE','2027-03-18']].map(([l,v])=>'<div class="hero-fact"><small>'+l+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div><button class="btn" data-view="projects">Open project register</button> '+(state.view==='schedule'?'<button class="btn" data-view="overview">Portfolio overview</button>':'<button class="btn" data-view="present">Open presentation</button>')+'</div>'
}
function classicPhaseGrid(list){
 const phases=[['Build','Test','Go-live','',''],['Design','Build','Test','',''],['Build','Test','','',''],['Design','Build','Test','',''],['Scope','Design','Build','Test',''],['','Design','Build','',''],['','','Scope','Design','']];
 return '<div class="table-scroll" tabindex="0"><table class="table"><thead><tr><th>Project</th>'+['Q1 2027','Q2 2027','Q3 2027','Q4 2027','2028+'].map(q=>'<th>'+q+'</th>').join('')+'</tr></thead><tbody>'+list.map(p=>'<tr><td>'+projectButton(p,false)+'<small>'+esc(p.stream)+'</small></td>'+phases[(Number(p.id.split('-').pop())-1)%7].map(ph=>'<td>'+(ph?'<button data-project="'+p.id+'" class="classic-phase phase-'+ph.toLowerCase()+'">'+ph+'</button>':'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function classicSummary(list){
 const t=totals(list),c=ctx().cur,ready=list.filter(p=>p.owner&&p.date&&p.next).length;
 const stats=[['TOTAL PROJECTS',list.length,''],['ACTIVE / IN PROGRESS',list.filter(p=>p.status!=='Planned').length,''],['COMPLETED',list.filter(p=>p.progress===100).length,''],['READINESS',Math.round(ready/list.length*100)+'%',ready+' of '+list.length+' complete'],['OPEN RISKS',attention(list).filter(p=>!state.reviewed.has(p.id)).length,'Illustrative risks'],['OPEN DECISIONS',decisionList(list).filter(p=>!state.decisions.has(p.id)).length,'Awaiting answer'],['OVERDUE ACTIONS',outstanding(list).filter(p=>p.due<'2027-03-18').length,outstanding(list).length+' open actions'],['BUDGET ('+c+')',amount(t.budget,c),'Synthetic project budgets'],['ACTUAL ('+c+')',amount(t.actual,c),'Synthetic spend to date'],['FORECAST ('+c+')',amount(t.forecast,c),t.forecast>t.budget?'Forecast above budget':'Forecast within budget']];
 return '<article class="card classic-panel">'+heading('◉  Executive signal','Portfolio summary','',list.length)+'<div class="classic-summary">'+stats.map(([l,v,n])=>'<div class="classic-stat"><small>'+esc(l)+'</small><strong>'+esc(v)+'</strong><span>'+esc(n)+'</span></div>').join('')+'</div><p class="classic-note">'+esc(conversionNote())+'</p></article>'
}
function classicOverview(){
 const list=scope(),mix=[...new Set(list.map(p=>p.stream))],max=Math.max(...mix.map(s=>list.filter(p=>p.stream===s).length),1),ready=list.filter(p=>p.owner&&p.date&&p.next).length;
 const mixCard='<article class="card">'+heading('◉  Delivery mix','Stream distribution','',list.length)+'<div class="bars">'+mix.map((s,i)=>{const count=list.filter(p=>p.stream===s).length;return '<div><div class="bar-title"><span>'+esc(s)+'</span><b>'+count+'</b></div><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:'+(count/max*100)+'%;background:'+['#195968','#345f88','#5f3d81','#267d53'][i%4]+'"></div></div></div>'}).join('')+'</div></article>';
 const coverage='<article class="card">'+heading('▤  Coverage','Area coverage')+'<p>'+mix.length+' delivery streams across this fictional portfolio.</p><div class="classic-cover">'+mix.map(s=>'<span>'+esc(s)+' · '+list.filter(p=>p.stream===s).length+' projects</span>').join('')+'</div></article>';
 const readiness='<article class="card">'+heading('◉  Data completeness','Readiness and guidance')+'<p><b>'+Math.round(ready/list.length*100)+'% ready</b> — '+ready+' of '+list.length+' projects have an owner, timing and next step.</p><p>Readiness checks owner, milestone and next action. Review sample delivery risks in the attention queue.</p><h3>Delivery priorities</h3>'+attention(list).map(p=>'<div class="classic-priority">'+projectButton(p,false)+'<span>'+esc(p.next)+'</span></div>').join('')+'</article>';
 const planned='<article class="card">'+heading('▤  Look ahead','Upcoming starts')+list.filter(p=>p.status==='Planned').map(p=>'<div class="classic-priority">'+projectButton(p,false)+'<span>'+esc(p.next)+' · '+fmtDate(p.date)+'</span></div>').join('')+'</article>';
 const decisions='<article class="card">'+heading('◉  Questions','Decision requests','',decisionList(list).filter(p=>!state.decisions.has(p.id)).length)+decisionList(list).map(p=>workItem(p,'decision')).join('')+'</article>';
 return classicHero()+classicSummary(list)+'<div class="classic-overview-grid">'+healthCard(list)+mixCard+coverage+readiness+'</div><article class="card classic-roadmap">'+heading('▥  Delivery window','Roadmap timeline','',5)+'<button class="btn primary" data-view="schedule">Open Gantt schedule</button><p class="classic-note">Illustrative quarterly delivery phases. Select a project or phase to view its record.</p>'+classicPhaseGrid(list)+'</article><div class="classic-overview-grid">'+planned+decisions+'</div>'+attentionCard(list)
}
function classicSchedule(){const list=visible();return classicHero('PORTFOLIO SCHEDULE')+'<article class="card classic-panel">'+heading('◉  Executive signal','Schedule summary')+'<div class="classic-summary">'+[['PROJECTS',list.length,'Rows on the timeline'],['MILESTONES',list.length,'Illustrative next milestones'],['AT RISK',attention(list).length,'Delivery priorities'],['COMPANY',ctx().cur,'Currency basis']].map(([l,v,n])=>'<div class="classic-stat"><small>'+l+'</small><strong>'+v+'</strong><span>'+n+'</span></div>').join('')+'</div></article><article class="card classic-roadmap">'+heading('▥  Delivery timeline','Schedule timeline',filterSelect())+classicPhaseGrid(list)+'</article>'+timelineCard(list,false)}
function render(){
 const list=scope(),a=attention(list),c=ctx(),t=totals(list);
 $('page-title').textContent=views[state.view];$('crumb').textContent=state.view==='overview'?'Overview':views[state.view];
 $('workspace-label').textContent='EXECUTIVE WORKSPACE · '+c.name;
 $('subtitle').textContent=state.view==='overview'?a.length+' projects need attention · '+list.filter(p=>p.status==='Critical').length+' critical · '+list.length+' total · Budget '+amount(t.budget,c.cur)+' · Forecast '+amount(t.forecast,c.cur):c.name+' · '+list.length+' projects · '+a.length+' need attention · '+(state.company==='ALL'?'Group EUR':c.cur)+' · sample snapshot';
 const place={IE:'Ireland',UK:'United Kingdom',DE:'Germany',NL:'Netherlands',ALL:'All companies'}[state.company];$('rail-context').textContent=c.name+' · '+place;
 $('classic-company').textContent=c.name;$('classic-page').textContent=views[state.view];
 document.body.classList.toggle('classic',state.layout==='classic');$('classic-toggle').textContent=state.layout==='classic'?'Switch to Studio overview':'Classic portfolio view';
 document.querySelectorAll('.nav,#classic-nav button').forEach(b=>{const current=b.dataset.view===state.view;b.classList.toggle('active',current);b.setAttribute('aria-current',current?'page':'false');});
 $('work-count').textContent=a.length;
 $('present').style.display=state.view==='present'?'none':'inline-flex';
 const page=state.layout==='classic'&&state.view==='overview'?classicOverview:state.layout==='classic'&&state.view==='schedule'?classicSchedule:({overview,projects:projectView,work:workView,schedule:scheduleView,reports:reportView,present:presentView}[state.view]);
 $('content').innerHTML=page();
}
function navigate(view){if(!Object.hasOwn(views,view))return;$('navigation').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');state.view=view;state.slide=0;if(!['projects','overview','schedule'].includes(view)){state.health='ALL';state.search='';$('search').value='';}render();window.scrollTo({top:0,behavior:'auto'});$('main').focus({preventScroll:true})}
function detail(p){
 $('detail-title').textContent=p.name;
 const c=companies[p.code].cur;
 const prior='2027-02-26',nextDate=p.date,after='2027-06-30';
 $('detail-content').innerHTML='<div class="detail-body"><div class="detail-badges">'+pill(p)+'<span class="caption">'+esc(p.id)+' · '+esc(companies[p.code].name)+' · '+esc(p.stream)+'</span></div><div class="detail-metrics">'+[['Approved budget',money(p.budget,c)],['Actual spend',money(p.actual,c)],['Forecast',money(p.forecast,c)]].map(([l,v])=>'<div class="detail-stat"><small>'+l+'</small><strong>'+v+'</strong></div>').join('')+'</div><div class="detail-badges"><b>Owner: '+esc(p.owner)+'</b><span class="progress"><span class="track"><span style="width:'+p.progress+'%"></span></span>'+p.progress+'% complete</span></div><h3>Next action</h3><p>'+esc(p.next)+' Due '+fmtDate(p.due)+'.</p><h3>Milestones</h3><ul class="milestones"><li><div><strong>Initial delivery assessment</strong><small>'+fmtDate(prior)+'</small></div><span class="caption">'+(p.status==='Planned'?'Planned':'Complete')+'</span></li><li><div><strong>'+esc(p.milestone)+'</strong><small>'+fmtDate(nextDate)+'</small></div>'+pill(p)+'</li><li><div><strong>Steering review and lessons learned</strong><small>'+fmtDate(after)+'</small></div><span class="caption">Planned</span></li></ul><h3>Risk and dependency</h3><div class="riskbox"><strong>'+esc(p.status==='At risk'||p.status==='Critical'?'Delivery dependency':'Illustrative status')+'</strong><p>'+esc(p.risk)+'</p><p><b>Depends on:</b> '+esc(p.dependency)+'</p></div><h3>Forecast variance</h3><p>'+esc(money(p.forecast-p.budget,c))+' compared with approved budget. Native company currency; no live calculation or SAP connection.</p><div class="detail-actions"><button class="btn primary" data-view="work" data-dialog-nav>Open My work</button><button class="btn outline" data-view="schedule" data-dialog-nav>View roadmap</button></div></div>';
 if(!$('detail').open)$('detail').showModal();
}
let toastTimer;
function notify(msg){$('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3200)}
function taskSet(type){return type==='action'?state.completed:type==='risk'?state.reviewed:state.decisions}
function download(){
 const rows=[['Project ID','Project','Company','Currency','Health','Progress percent','Budget','Actual','Forecast','Next milestone','Milestone date']];
 scope().forEach(p=>rows.push([p.id,p.name,companies[p.code].name,companies[p.code].cur,p.status,p.progress,p.budget,p.actual,p.forecast,p.milestone,p.date]));
 const csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='fictional-erp-portfolio-'+state.company.toLowerCase()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);notify('Your fictional project report was exported.');
}
$('company').addEventListener('change',e=>{state.company=e.target.value;state.health='ALL';state.search='';$('search').value='';render();notify('Showing '+ctx().name)});
$('search').addEventListener('input',e=>{state.search=e.target.value.trim();if(state.view!=='projects'&&state.view!=='overview'&&state.view!=='schedule'){state.view='projects';state.health='ALL'}render()});
$('reset').addEventListener('click',()=>{Object.assign(state,{company:'IE',view:'overview',health:'ALL',search:'',slide:0,layout:'studio',completed:new Set(),decisions:new Set(),reviewed:new Set()});$('company').value='IE';$('search').value='';render();window.scrollTo(0,0);notify('Demo reset to the original fictional data.')});
$('menu-toggle').addEventListener('click',()=>{const open=$('navigation').classList.toggle('open');$('menu-toggle').setAttribute('aria-expanded',String(open))});
$('classic-toggle').addEventListener('click',()=>{state.layout=state.layout==='classic'?'studio':'classic';navigate('overview');notify(state.layout==='classic'?'Classic portfolio view · browser-only preview':'Modern Studio view')});
$('guide').addEventListener('click',()=>$('tour').showModal());$('present').addEventListener('click',()=>navigate('present'));
document.addEventListener('change',e=>{if(e.target.id==='health'){state.health=e.target.value;render();$('health')?.focus()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-close')||b.hasAttribute('data-tour-close')){b.closest('dialog')?.close();return}
 if(b.dataset.project){const p=projects.find(x=>x.id===b.dataset.project);if(p)detail(p);return}
 if(b.dataset.view){if(b.hasAttribute('data-dialog-nav'))$('detail').close();navigate(b.dataset.view);return}
 if(b.dataset.task||b.dataset.undo){const type=b.dataset.task||b.dataset.undo;let set=taskSet(type);if(b.dataset.task)set.add(b.dataset.id);else set.delete(b.dataset.id);render();const selector=b.dataset.task?'[data-undo="'+type+'"][data-id="'+b.dataset.id+'"]':'[data-task="'+type+'"][data-id="'+b.dataset.id+'"]';document.querySelector(selector)?.focus();notify(b.dataset.task?'Sample '+type+' updated locally.':'Sample change undone.');return}
 if(b.dataset.slide!==undefined){const n=Number(b.dataset.slide);if(n>=0&&n<=3){state.slide=n;render();document.querySelector('.slide-dot.current')?.focus();}return}
 if(b.id==='download')download()
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('search').focus()}});
render();
