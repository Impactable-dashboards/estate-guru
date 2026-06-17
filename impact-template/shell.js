/* Impactable Data Room Shell v1
   Rules: never edit per client. The room is composed at runtime from:
   - /room.config.json    (identity, access, featured, modules, ask)
   - /data/*.json         (module data; a module renders only if its file exists)
*/
(async function(){
const esc=s=>String(s==null?'':s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
async function getJSON(u){try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)return null;return await r.json();}catch(e){return null;}}

const CFG=await getJSON('/room.config.json');
if(!CFG){document.body.innerHTML='<p style="padding:40px;font-family:monospace">room.config.json missing.</p>';return;}
document.title=CFG.client.name+' · Intelligence Room';
document.documentElement.style.setProperty('--accent',CFG.client.accent||'#FFB627');

// ---------- load module data (presence-driven) ----------
const D={};
const FILES={icp:'/data/icp.json',linkedin:'/data/linkedin.json',google:'/data/google.json',accounts:'/data/accounts.json',prospects:'/data/prospects.json',pipeline:'/data/pipeline.json',segments:'/data/segments.json',next90:'/data/next90.json',assumptions:'/data/assumptions.json',insights:'/data/insights.json',sources:'/data/sources.json',trends:'/data/trends.json'};
await Promise.all(Object.entries(FILES).map(async([k,u])=>{D[k]=await getJSON(u);}));
// live mode: overlay /api/data on top of files (lab-style rooms). Same contracts either way.
if(CFG.data&&CFG.data.mode==='live'){const live=await getJSON('/api/data');if(live)for(const k in live){if(live[k]!=null)D[k]=live[k];}}
const INT=CFG.integrations||{};
// toast
const toast=(()=>{const t=document.createElement('div');t.id='roomToast';t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:540px;padding:11px 16px;border-radius:10px;font-size:12.5px;z-index:99999;opacity:0;transition:opacity .3s;box-shadow:0 8px 24px rgba(0,0,0,.45);pointer-events:none;font-family:JetBrains Mono,monospace';document.body.appendChild(t);let tm;
  return (msg,kind)=>{const c={ok:['#10302b','#22B8A6','#bfeee7'],warn:['#39331f','#FFB627','#ffe6b0'],err:['#3a1f22','#e0566a','#ffc9d1']}[kind||'ok'];t.style.background=c[0];t.style.border='1px solid '+c[1];t.style.color=c[2];t.textContent=msg;t.style.opacity='1';clearTimeout(tm);tm=setTimeout(()=>t.style.opacity='0',3600);};})();
async function postJSON(u,body){try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});return await r.json();}catch(e){return {ok:false,error:'network'};}}
// ---- integration action handlers (Clay enrich, HeyReach push) ----
window.__clayEnrich=async(domain,company,btn)=>{const t=btn.textContent;btn.textContent='…';btn.disabled=true;
  const r=await postJSON('/api/clay-enrich',{domain,company});
  if(r&&r.ok){btn.textContent='Queued ✓';toast('Clay enrichment queued for '+company+'. Contacts will appear under the row on the next data refresh.','ok');}
  else{btn.textContent=t;btn.disabled=false;toast(r&&r.error==='not_configured'?'Clay isn\'t wired to this room yet — add CLAY_WEBHOOK_URL in Vercel env to activate.':'Enrich failed — '+((r&&r.error)||'unknown'),'warn');}};
window.__hrPush=async(prospects,btn)=>{const t=btn?btn.textContent:'';if(btn){btn.textContent='…';btn.disabled=true;}
  const r=await postJSON('/api/heyreach-push',{prospects});
  if(r&&r.ok){if(btn){btn.textContent='Queued ✓';}toast('Queued '+prospects.length+' LinkedIn connection request'+(prospects.length>1?'s':'')+' via HeyReach.','ok');}
  else{if(btn){btn.textContent=t;btn.disabled=false;}toast(r&&r.error==='not_configured'?'HeyReach isn\'t wired to this room yet — add HEYREACH_API_KEY in Vercel env to activate.':'Push failed — '+((r&&r.error)||'unknown'),'warn');}};
window.__hrPushAll=async(btn)=>{const P=(D.prospects&&D.prospects.prospects)||[];
  window.__hrPush(P.map(p=>({name:p.name,company:p.company,slug:p.slug,linkedin:p.linkedin||''})),btn);};
// ---- CSV export (client-side; serializes a registered dataset to a download) ----
const csvCell=v=>{v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
window.__EX={};
window.__dl=(k)=>{const e=window.__EX[k];if(!e)return;const csv=[e.headers,...e.rows].map(r=>r.map(csvCell).join(',')).join('\n');const blob=new Blob([csv],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(k||'export')+'.csv';document.body.appendChild(a);a.click();a.remove();};

// ---------- brand chrome ----------
function brandHTML(){const n=CFG.client.name,a=CFG.client.name_accent;
  if(a&&n.endsWith(a))return esc(n.slice(0,-a.length))+'<span class="acc">'+esc(a)+'</span>';
  return esc(n);}
['gate-brand','hdr-brand','ft-brand'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=brandHTML();});
document.getElementById('hdr-tag').textContent='Intelligence Room · powered by Impactable';
document.getElementById('hdr-meta').innerHTML='Client View<br><b>'+esc(CFG.meta.updated_label)+'</b>';
document.getElementById('ft-conf').textContent=CFG.client.confidential_label||'Confidential';
document.getElementById('ft-partner').textContent=CFG.client.prepared_by||'Built by Impactable';

// ---------- gate ----------
const gate=document.getElementById('gate'),room=document.getElementById('room');
async function sha256(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
function reveal(){gate.classList.add('hidden');room.classList.add('show');document.getElementById('fab').classList.toggle('show',!!(CFG.ask&&CFG.ask.enabled));try{sessionStorage.setItem(CFG.access.session_key,'1')}catch(e){}}
async function tryGate(){if(await sha256(document.getElementById('gate-input').value)===CFG.access.password_sha256)reveal();else document.getElementById('gate-err').classList.add('show');}
document.getElementById('gate-btn').addEventListener('click',tryGate);
document.getElementById('gate-input').addEventListener('keydown',e=>{if(e.key==='Enter')tryGate();document.getElementById('gate-err').classList.remove('show');});
try{if(sessionStorage.getItem(CFG.access.session_key)==='1')reveal();}catch(e){}

// ---------- module registry ----------
const MAIN=document.getElementById('main'),NAV=document.getElementById('nav');
const REG={};   // key -> {label, render(sectionEl), present}
function present(k){
  if(k==='overview')return true;
  if(k==='diagnostics')return (CFG.modules.diagnostics||[]).length>0;
  if(k==='documents')return (CFG.modules.documents||[]).length>0;
  return !!D[k];
}

// helpers
function sec(id){const d=document.createElement('div');d.className='section';d.id='sec-'+id;MAIN.appendChild(d);return d;}
function statCard(k){const tone={blue:'b',amber:'amber',moss:'m',clay:'c',orange:'o'}[k.tone]||'b';
  return `<div class="hc st ${tone}"><div class="l">${esc(k.label)}</div><div class="v">${esc(k.value)}</div><div class="dd">${esc(k.sub||'')}</div></div>`;}
function insightRow(i){return `<div class="irow sev${i.severity}"><span class="badge v-${esc(i.verdict)} iv">${esc(i.verdict)}</span><div style="min-width:0"><h4>${esc(i.title)}</h4><div class="iev">${esc(i.evidence)}</div><div class="iac"><b>Action:</b> ${esc(i.action)}</div></div><span class="iown">${esc(i.owner||'')}</span></div>`;}
let chartQueue=[];
function chart(id,fn){chartQueue.push([id,fn]);}
function flushCharts(scope){chartQueue=chartQueue.filter(([id,fn])=>{const el=document.getElementById(id);if(el&&el.offsetParent!==null&&!el.dataset.done){el.dataset.done='1';fn(el);return false;}return true;});}

// ---------- OVERVIEW ----------
REG.overview={label:CFG.modules.labels.overview||'Overview',render(el){
  let h='';
  h+=`<div class="hero"><div class="eyebrow">${esc(CFG.hero.eyebrow)}</div><h1>${CFG.hero.title}</h1><p>${CFG.hero.body}</p></div>`;
  if(CFG.featured&&CFG.featured.enabled){const f=CFG.featured;
    h+=`<a class="featured" href="${esc(f.url)}" target="_blank" rel="noopener"><div><div class="f-ey">${esc(f.eyebrow)}</div><h3>${esc(f.title)}</h3><p>${esc(f.description)}</p></div><span class="f-btn">${esc(f.cta)} &rarr;</span></a>`;}
  if(D.linkedin&&D.linkedin.kpis) h+=`<div class="grid g4">${D.linkedin.kpis.map(statCard).join('')}</div>`;
  if(D.linkedin&&D.linkedin.custom_metrics) h+=`<div class="grid g4">${D.linkedin.custom_metrics.map(m=>statCard({...m,tone:'moss'})).join('')}</div>`;
  if(D.insights&&D.insights.insights){
    const ins=[...D.insights.insights].sort((a,b)=>b.severity-a.severity).slice(0,6);
    h+=`<div class="sub-label">Command Center — what needs attention</div>`+ins.map(insightRow).join('');}
  // module cards row
  const cards=[];
  if(present('documents'))cards.push({go:'documents',ac:'#FF5A1F',eye:'Library',badge:(CFG.modules.documents||[]).length+' docs',title:'Strategic Documents',desc:'The foundation the engagement runs on.'});
  if(present('accounts'))cards.push({go:'accounts',ac:'#1B9BD1',eye:'Live',badge:CFG.meta.updated_label,title:CFG.modules.labels.accounts||'Engaged Accounts',desc:'The named in-profile companies our ads have reached, ranked, with lookups for your sales team.'});
  if(present('diagnostics'))cards.push({go:'diagnostics',ac:'#7BAA3E',eye:'Interactive',badge:(CFG.modules.diagnostics||[]).length+' dashboards',title:'Quarterly Diagnostics',desc:'The interactive dashboards behind this cycle.'});
  if(cards.length)h+=`<div class="sub-label">Explore the Room</div><div class="reports">${cards.map(c=>`<a class="rcard" data-go="${c.go}" style="--ac:${c.ac}"><div class="rc-top"><span class="rc-eye">${c.eye}</span><span class="rc-badge">${esc(c.badge)}</span></div><h3>${c.title}</h3><p>${c.desc}</p><div class="rc-foot"><span class="rc-date">Open</span><span class="rc-arrow">&rarr;</span></div></a>`).join('')}</div>`;
  el.innerHTML=h;
}};

// ---------- CHANNEL MODULES (linkedin, google share one renderer) ----------
function channelModule(key,defLabel){return {label:CFG.modules.labels[key]||defLabel,render(el){
  const L=D[key];const self=REG[key];let h=`<div class="sec-head"><div class="eyebrow">Channel</div><h2>${esc(self.label)}</h2></div>`;
  if(L.kpis)h+=`<div class="grid g4">${L.kpis.map(statCard).join('')}</div>`;
  if(L.stage_cards)h+=`<div class="grid g3">${L.stage_cards.map(statCard).join('')}</div>`;
  if(L.custom_metrics)h+=`<div class="grid g4">${L.custom_metrics.map(m=>statCard({...m,tone:'moss'})).join('')}</div>`;
  if(L.audiences&&L.audiences.length){const dot=k=>({warm:'#FF5A1F',cold:'#1B9BD1',idle:'#7A7A82'}[k]||'#7A7A82');
    h+=`<div class="hc" style="margin-top:14px"><div class="ht">Audiences</div><div class="hs">Targeting inventory, warm &rarr; cold &middot; est. size, saturation &amp; frequency (30d / 90d) &middot; idle warm inventory flagged</div>
    <table><thead><tr><th>Audience</th><th>Type</th><th class="r">Size</th><th class="r">Saturation</th><th class="r">Freq 30d</th><th class="r">Freq 90d</th><th>Note</th></tr></thead><tbody>
    ${L.audiences.map(a=>`<tr><td class="co" style="font-size:12.5px">${esc(a.name)}</td><td><span style="display:inline-flex;align-items:center;gap:6px;font-family:'JetBrains Mono',monospace;font-size:10px;text-transform:uppercase;color:var(--chalk)"><span style="width:8px;height:8px;border-radius:2px;background:${dot(a.kind)}"></span>${esc(a.kind)}</span></td><td class="r">${esc(a.size||'')}</td><td class="r">${esc(a.saturation||'—')}</td><td class="r">${esc(a.freq_30d||'—')}</td><td class="r">${esc(a.freq_90d||'—')}</td><td class="sub" style="color:${a.kind==='idle'?'var(--hazard)':'var(--dim)'}">${esc(a.note||'')}</td></tr>`).join('')}
    </tbody></table></div>`;}
  if(L.funnel){const f=L.funnel,tot=Object.values(f).reduce((a,x)=>a+x.spend,0)||1;const col={TOF:'#FFB627',MOF:'#1B9BD1',BOF:'#7BAA3E'};
    h+=`<div class="grid g2b" style="margin-top:14px"><div class="hc"><div class="ht">Funnel Split</div><div class="hs">Spend &amp; clicks by stage</div><div class="fnl">${Object.entries(f).map(([n,d])=>`<div class="fnl-bar" style="width:${Math.max(42,d.spend/tot*100)}%;background:${col[n]||'#7A7A82'}22;border:1px solid ${col[n]||'#7A7A82'}66"><div><div class="fnl-stage" style="color:${col[n]}">${n}</div><div class="fnl-meta">${esc(d.desc||'')} · ${d.clicks} clicks</div></div><span class="fnl-pct">$${d.spend.toLocaleString()}</span></div>`).join('')}</div></div><div class="hc"><div class="ht">Where the engagement is</div><div class="hs">Clicks by stage</div><div class="chwrap"><canvas id="cFun"></canvas></div></div></div>`;
    chart('cFun',c=>new Chart(c,{type:'bar',data:{labels:Object.keys(f),datasets:[{data:Object.values(f).map(x=>x.clicks),backgroundColor:Object.keys(f).map(n=>col[n]||'#7A7A82'),borderRadius:5,maxBarThickness:60}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{grid:{color:'rgba(34,34,42,.5)'}}}}}));}
  if(L.campaigns){const sc={TOF:'#FFB627',MOF:'#1B9BD1',BOF:'#7BAA3E'};
    const ext=L.campaigns.some(c=>c.conv!=null||c.freq_30d);
    h+=`<div class="hc" style="margin-top:14px"><div class="ht">Campaigns</div><div class="hs">Every active campaign${ext?' · frequency &amp; penetration shown 30d vs 90d':''}</div><table><thead><tr><th>Campaign</th><th>Stage</th><th class="r">Spend</th><th class="r">Impr</th><th class="r">Clicks</th><th class="r">CTR</th>${ext?'<th class="r">Conv</th><th class="r">Cost/Conv</th><th class="r">Freq 30d</th><th class="r">Freq 90d</th><th class="r">Pen 30d</th><th class="r">Pen 90d</th>':''}</tr></thead><tbody>${L.campaigns.map(c=>`<tr><td class="co" style="font-size:12px">${esc(c.name)}<div class="sub">${esc(c.objective)} · ${esc(c.format)}</div></td><td><span class="tchip" style="color:${sc[c.stage]||'#7A7A82'};border-color:${sc[c.stage]||'#7A7A82'}">${esc(c.stage)}</span></td><td class="r">$${c.spend.toLocaleString()}</td><td class="r">${c.impressions.toLocaleString()}</td><td class="r">${c.clicks.toLocaleString()}</td><td class="r">${c.ctr}%</td>${ext?`<td class="r">${c.conv!=null?c.conv:'—'}</td><td class="r">${c.cost_conv!=null?'$'+c.cost_conv.toLocaleString():'—'}</td><td class="r">${esc(c.freq_30d||'—')}</td><td class="r">${esc(c.freq_90d||'—')}</td><td class="r">${esc(c.pen_30d||'—')}</td><td class="r">${esc(c.pen_90d||'—')}</td>`:''}</tr>`).join('')}</tbody></table></div>`;}
  if(L.note)h+=`<div class="hn">${L.note}</div>`;
  if(key==='linkedin'&&D.trends&&D.trends.series){h+=`<div class="sub-label">Trends</div><div class="grid g3">`+Object.entries(D.trends.series).map(([k,s],i)=>`<div class="hc"><div class="ht" style="font-size:13px">${esc(s.label||k)}</div><div class="chwrap" style="height:160px"><canvas id="tr_${i}"></canvas></div></div>`).join('')+`</div>`;
    Object.entries(D.trends.series).forEach(([k,s],i)=>chart('tr_'+i,c=>new Chart(c,{type:'line',data:{labels:s.points.map(p=>p.d),datasets:[{data:s.points.map(p=>p.v),borderColor:'#1B9BD1',backgroundColor:'rgba(27,155,209,.12)',fill:true,tension:.35,pointRadius:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{size:8}}},y:{grid:{color:'rgba(34,34,42,.5)'}}}}})));}
  if(D.insights)h+=`<div class="sub-label">Findings — ${esc(self.label)}</div>`+D.insights.insights.filter(i=>i.module===key).sort((a,b)=>b.severity-a.severity).map(insightRow).join('');
  el.innerHTML=h;
}};}
if(present('linkedin'))REG.linkedin=channelModule('linkedin','Performance');
if(present('google'))REG.google=channelModule('google','Google Ads');

// ---------- ACCOUNTS ----------
if(present('accounts'))REG.accounts={label:CFG.modules.labels.accounts||'Engaged Accounts',render(el){
  const A=D.accounts;let h=`<div class="sec-head"><div class="eyebrow">Account Insights</div><h2>${esc(REG.accounts.label)}</h2></div>`;
  h+=`<p class="lead">The in-market companies our ads put ${esc(CFG.client.name)} in front of, filtered through your ICP and led by core regulated and NIS2-scope sectors. At this stage exposure into the right accounts matters more than clicks, so the set is curated by fit, not by click volume. These are accounts your sales team can act on now.</p>`;
  if(A.summary)h+=`<div class="grid g4" style="margin-top:16px">${statCard({label:'Accounts Reached',value:A.summary.reached.toLocaleString(),sub:'unique companies',tone:'blue'})}${statCard({label:'Engaged (clicked)',value:A.summary.engaged_clicked,sub:'clicked an ad',tone:'blue'})}${statCard({label:'Core ICP Engaged',value:A.summary.core_icp_engaged,sub:'in-profile, buy-able size',tone:'moss'})}${statCard({label:'CRM-Matched',value:A.summary.crm_matched,sub:'in the pipeline data',tone:'clay'})}</div>`;
  if(A.net_new){const nn=A.net_new,t=(+nn.named_total)||1;const seg=[{l:'Named ICP universe',v:nn.named_total,w:100,c:'var(--dim)',ghost:false},{l:'Reached by ads',v:nn.reached,w:Math.max(10,(+nn.reached||0)/t*100),c:'var(--blue)',ghost:false},{l:'Runway — not yet reached',v:nn.remaining,w:Math.max(10,(+nn.remaining||0)/t*100),c:'var(--dim)',ghost:true}];
    h+=`<div class="hc" style="margin-top:14px"><div class="ht">Net-new reach &amp; runway</div><div class="hs">Of the named ICP universe, how much the ads have reached — and the runway still open.</div><div class="fnl">${seg.map(s=>`<div class="fnl-bar${s.ghost?' ghost':''}" style="width:${s.w.toFixed(0)}%;${s.ghost?'':'background:'+s.c+'22;border:1px solid '+s.c+'66'}"><div><div class="fnl-stage" style="color:${s.c}">${esc(s.l)}</div></div><span class="fnl-pct">${(+s.v||0).toLocaleString()}</span></div>`).join('')}</div></div>`;}
  const clayOn=INT.clay&&INT.clay.enabled;
  const enrRow=a=>{const ec=(A.enriched_contacts||{})[a.domain];if(!ec||!ec.length)return '';
    return `<tr class="enr-sub"><td colspan="8" style="padding:4px 10px 10px;background:rgba(27,155,209,.04)"><span style="font-family:'JetBrains Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:.6px;color:var(--dim);margin-right:6px">Contacts</span>${ec.map(p=>`<a href="${esc(p.linkedin||'#')}" target="_blank" style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--chalk);text-decoration:none;background:rgba(27,155,209,.1);border:1px solid rgba(27,155,209,.25);border-radius:20px;padding:3px 10px;margin-right:7px"><span style="width:5px;height:5px;border-radius:50%;background:#5BB8E0"></span>${esc(p.name)} <span style="color:var(--dim);font-size:10px">${esc(p.title)}</span></a>`).join('')}</td></tr>`;};
  h+=`<div class="hc" style="margin-top:14px"><table><thead><tr><th>Company</th><th>Tier</th><th>Industry</th><th>Size</th><th>HQ</th><th class="r">Impr</th><th class="r">Clicks</th><th></th></tr></thead><tbody>${A.accounts.map(a=>`<tr><td class="co">${esc(a.name)}</td><td><span class="badge t-${esc((a.tier||'').split(' ')[0])}">${esc(a.tier)}</span></td><td class="sub" style="color:var(--chalk)">${esc(a.industry)}</td><td class="mono">${esc(a.size)}</td><td class="sub">${esc((a.hq||'').split(',')[0])}</td><td class="r">${a.impressions.toLocaleString()}</td><td class="r">${a.clicks}</td><td style="white-space:nowrap"><a class="vlnk" target="_blank" href="https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(a.name)}">LinkedIn ↗</a>${clayOn&&a.domain?` <button class="vlnk" style="cursor:pointer;background:none;color:#22B8A6;border-color:rgba(34,184,166,.4)" onclick="window.__clayEnrich('${esc(a.domain)}','${esc(a.name)}',this)">Enrich</button>`:''}</td></tr>${enrRow(a)}`).join('')}</tbody></table></div>`;
  if(clayOn)h+=`<div class="sub" style="font-size:11px;color:var(--dim);margin-top:8px">Enrich queues a Clay lookup for decision-maker contacts at that account. Results appear as contact pills under the row.</div>`;
  if(A.influencer_reach&&A.influencer_reach.length){
    h+=`<div class="sub-label">Influencer Reach — not target accounts</div><p class="sub" style="font-size:12px;color:var(--dim);margin:-4px 0 10px">Advisory and consulting firms drive the highest click volume, but the ICP lens treats them as influencers who shape enterprise security purchases, not buyers. Useful as reach and credibility, counted separately from the buyer set above.</p>`;
    h+=`<div class="hc"><table><thead><tr><th>Firm</th><th>Industry</th><th class="r">Impr</th><th class="r">Clicks</th></tr></thead><tbody>${A.influencer_reach.map(f=>`<tr><td class="co" style="opacity:.85">${esc(f.name)}</td><td class="sub" style="color:var(--chalk)">${esc(f.industry)}</td><td class="r">${(f.impressions||0).toLocaleString()}</td><td class="r">${f.clicks}</td></tr>`).join('')}</tbody></table></div>`;
  }
  if(A.pipeline&&A.pipeline.length){const m={'Closed Won':'b-won','Warm':'b-warm','Closed Lost':'b-lost'};
    const firmo=p=>{const bits=[p.industry,p.size,(p.hq||'').split(',')[0]].filter(Boolean);return bits.length?`<div class="sub" style="font-size:11px;color:var(--dim);margin:2px 0 6px;font-family:'JetBrains Mono',monospace;letter-spacing:.02em">${bits.map(esc).join(' · ')}${(p.impressions!==undefined&&p.impressions!=='')?` · ${p.impressions} impr`:''}</div>`:'';};
    const contactPills=p=>{if(!p.contacts||!p.contacts.length)return '';return `<div style="margin-top:9px;border-top:1px solid rgba(34,184,166,.18);padding-top:8px"><span style="font-family:'JetBrains Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:.6px;color:#22B8A6;margin-right:4px">Buying committee</span><br>${p.contacts.map(c=>`<a href="${esc(c.linkedin||'#')}" target="_blank" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--chalk);text-decoration:none;background:rgba(34,184,166,.08);border:1px solid rgba(34,184,166,.22);border-radius:20px;padding:3px 9px;margin:4px 5px 0 0"><span style="width:5px;height:5px;border-radius:50%;background:#22B8A6"></span>${esc(c.name)} <span style="color:var(--dim);font-size:9.5px">${esc(c.title)}</span></a>`).join('')}</div>`;};
    const enrichBtn=p=>{const clayOn=INT.clay&&INT.clay.enabled;if(!clayOn||(p.contacts&&p.contacts.length)||!p.domain)return '';return `<div style="margin-top:9px"><button class="vlnk" style="cursor:pointer;background:none;color:#22B8A6;border-color:rgba(34,184,166,.4);font-size:11px" onclick="window.__clayEnrich('${esc(p.domain)}','${esc(p.company)}',this)">Enrich buying committee ↗</button></div>`;};
    h+=`<div class="sub-label">CRM-Matched Pipeline</div><div class="grid g2">${A.pipeline.map(p=>`<div class="hc"><span class="badge ${m[p.stage]||'b-lost'}">${esc(p.stage)}</span><div style="font-weight:700;font-size:15px;margin:8px 0 2px">${esc(p.company)}</div>${firmo(p)}<div style="font-size:12.5px;color:var(--chalk);line-height:1.5">${esc(p.note)}</div>${contactPills(p)}${enrichBtn(p)}</div>`).join('')}</div>`;}
  if(D.insights)h+=`<div class="sub-label">Findings — Accounts</div>`+D.insights.insights.filter(i=>i.module==='accounts').sort((a,b)=>b.severity-a.severity).map(insightRow).join('');
  el.innerHTML=h;}};
// ---- PROSPECTS (lab pattern: people + HeyReach connect plays) ----
if(present('prospects'))REG.prospects={label:CFG.modules.labels.prospects||'Prospects',render(el){
  const P=D.prospects;const hrOn=INT.heyreach&&INT.heyreach.enabled;
  let h=`<div class="sec-head"><div class="eyebrow">People Signals</div><h2>${esc(REG.prospects.label)}</h2></div>`;
  if(P.note)h+=`<div class="hn" style="margin-bottom:14px">${P.note}</div>`;
  const badge=t=>({hot:'#FF5A1F',warm:'#FFB627',watch:'#7A7A82'}[t]||'#7A7A82');
  h+=`<div class="hc"><table><thead><tr><th>Person</th><th>Company</th><th>Tier</th><th class="r">Visits</th><th class="r">Last</th><th>Reach out</th></tr></thead><tbody>${P.prospects.map(p=>`<tr><td class="co">${esc(p.name)}<div class="sub">${esc(p.title)}</div></td><td class="sub" style="color:var(--chalk)">${esc(p.company)}</td><td><span style="font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:${badge(p.icp)};border:1px solid ${badge(p.icp)};border-radius:4px;padding:2px 7px">${esc(p.icp)}</span></td><td class="r">${p.visits}</td><td class="r">${esc(p.last)}</td><td style="white-space:nowrap"><a class="vlnk" target="_blank" href="${esc(p.linkedin||'#')}">LinkedIn ↗</a>${hrOn?` <button class="vlnk hrbtn" data-slug="${esc(p.slug)}" style="cursor:pointer;background:rgba(34,184,166,.14);color:#22B8A6;border-color:rgba(34,184,166,.55)" onclick="window.__hrPush([{name:'${esc(p.name)}',company:'${esc(p.company)}',slug:'${esc(p.slug)}',linkedin:'${esc(p.linkedin||'')}'}],this)">+ connect</button>`:''}</td></tr>`).join('')}</tbody></table>${hrOn?`<div style="margin-top:10px;display:flex;align-items:center;gap:10px"><button class="vlnk" style="cursor:pointer;background:rgba(34,184,166,.14);color:#22B8A6;border-color:rgba(34,184,166,.55);padding:7px 12px" onclick="window.__hrPushAll(this)">+ connect all shown</button><span class="sub" style="font-size:11px;color:var(--dim)">Queues LinkedIn connection requests via HeyReach for the listed prospects.</span></div>`:''}</div>`;
  if(D.insights)h+=`<div class="sub-label">Findings — Prospects</div>`+D.insights.insights.filter(i=>i.module==='prospects').sort((a,b)=>b.severity-a.severity).map(insightRow).join('');
  el.innerHTML=h;
}};

// ---------- SEGMENTS ----------
if(present('segments'))REG.segments={label:CFG.modules.labels.segments||'Audience Segments',render(el){
  const S=D.segments;let h=`<div class="sec-head"><div class="eyebrow">Audience Mix</div><h2>${esc(REG.segments.label)}</h2></div>`;
  if(S.lens_note)h+=`<div class="note-lens">${S.lens_note}</div>`;
  if(S.buckets){const tot=S.total||S.buckets.reduce((a,b)=>a+b.count,0);
    h+=`<div class="hc"><div class="ht">Buyer / Influencer / Reach Quality</div><div class="hs">Share of classified reach by role in the buying universe</div>${S.buckets.map(b=>`<div class="bn-row"><div class="bn-lbl">${esc(b.label)}</div><div class="bn-bar"><i style="width:${(b.count/tot*100).toFixed(1)}%;background:${b.color}"></i></div><div class="bn-val">${b.count.toLocaleString()} · ${(b.count/tot*100).toFixed(0)}%</div></div>`).join('')}${S.read_note?`<div class="hn">${S.read_note}</div>`:''}</div>`;}
  if(S.dimensions&&S.dimensions.length)h+=`<div class="sub-label">Segment explorer — tap a column header to sort</div><div class="dv-tabs" id="segxtabs"></div><div id="segx"></div>`;
  h+=`<div class="grid g3" style="margin-top:14px">`;
  if(S.by_industry)h+=`<div class="hc"><div class="ht" style="font-size:13px">By Industry</div><div class="chwrap"><canvas id="sgInd"></canvas></div></div>`;
  if(S.by_size)h+=`<div class="hc"><div class="ht" style="font-size:13px">By Company Size</div><div class="chwrap"><canvas id="sgSize"></canvas></div></div>`;
  if(S.by_geo)h+=`<div class="hc"><div class="ht" style="font-size:13px">Geography</div><div class="chwrap"><canvas id="sgGeo"></canvas></div></div>`;
  h+=`</div>`;
  if(D.insights)h+=`<div class="sub-label">Findings — Segments</div>`+D.insights.insights.filter(i=>i.module==='segments').sort((a,b)=>b.severity-a.severity).map(insightRow).join('');
  el.innerHTML=h;
  if(S.dimensions&&S.dimensions.length){const dims=S.dimensions;let act=0,sc=null,sd=-1;const cols=['clicks','ctr','conv'],clab={clicks:'Clicks',ctr:'CTR %',conv:'Conv'};
    const tbl=()=>{const d=dims[act];let rows=d.rows.slice();if(sc!=null)rows.sort((a,b)=>((+a[sc]||0)-(+b[sc]||0))*sd);const mx=Math.max(...d.rows.map(r=>+r.clicks||0),1);
      const th=`<th>Segment</th>`+cols.map(c=>`<th class="r so${sc===c?' act':''}" data-c="${c}">${clab[c]}${sc===c?(sd<0?' ↓':' ↑'):''}</th>`).join('')+`<th>Verdict</th>`;
      const body=rows.map(r=>`<tr><td class="co">${esc(r.label)}<span class="ic"><i style="width:${((+r.clicks||0)/mx*100).toFixed(0)}%"></i></span></td><td class="r">${esc(r.clicks)}</td><td class="r">${esc(r.ctr)}</td><td class="r">${esc(r.conv)}</td><td><span class="badge v-${esc(r.verdict||'WATCH')}">${esc(r.verdict||'WATCH')}</span></td></tr>`).join('');
      return `<div class="hc"><table class="segx"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`;};
    const tabsEl=el.querySelector('#segxtabs'),box=el.querySelector('#segx');
    if(tabsEl&&box){const paint=()=>{box.innerHTML=tbl();box.querySelectorAll('th.so').forEach(t=>t.addEventListener('click',()=>{const c=t.dataset.c;if(sc===c)sd*=-1;else{sc=c;sd=-1;}paint();}));};
      tabsEl.innerHTML=dims.map((d,i)=>`<button class="${i===0?'on':''}" data-i="${i}">${esc(d.key)}</button>`).join('');
      tabsEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{act=+b.dataset.i;sc=null;sd=-1;tabsEl.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');paint();}));
      paint();}}
  const roleColor=r=>({buyer:'#1B9BD1',qualified:'#7BAA3E',influencer:'#FFB627',exclude:'#FF5A1F'}[r]||'#7A7A82');
  if(S.by_industry)chart('sgInd',c=>new Chart(c,{type:'bar',data:{labels:S.by_industry.labels,datasets:[{data:S.by_industry.values,backgroundColor:(S.by_industry.roles||[]).map(roleColor),borderRadius:4,maxBarThickness:16}]},options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(34,34,42,.5)'}},y:{grid:{display:false},ticks:{font:{size:9}}}}}}));
  if(S.by_size)chart('sgSize',c=>new Chart(c,{type:'bar',data:{labels:S.by_size.labels,datasets:[{data:S.by_size.values,backgroundColor:'#1B9BD1',borderRadius:4,maxBarThickness:30}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{size:8.5}}},y:{grid:{color:'rgba(34,34,42,.5)'}}}}}));
  if(S.by_geo)chart('sgGeo',c=>new Chart(c,{type:'doughnut',data:{labels:S.by_geo.labels,datasets:[{data:S.by_geo.values,backgroundColor:['#1B9BD1','#7BAA3E','#FFB627','#FF5A1F','#7A7A82','#3a3a44'],borderColor:'#15151A',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,cutout:'58%',plugins:{legend:{position:'right',labels:{boxWidth:9,font:{size:9.5},color:'#C8C4B8'}}}}}));
}};

// ---------- DIAGNOSTICS ----------
if(present('diagnostics'))REG.diagnostics={label:CFG.modules.labels.diagnostics||'Diagnostics',render(el){
  const tabs=CFG.modules.diagnostics;
  el.innerHTML=`<div class="sec-head"><div class="eyebrow">Quarterly Diagnostics</div><h2>Diagnostics</h2></div>
  <p class="lead">The interactive diagnostic dashboards behind this cycle, hosted here in the room. Switch between them below.</p>
  <div class="dviewer" style="margin-top:18px"><div class="dv-tabs">${tabs.map((t,i)=>`<button class="${i===0?'on':''}" data-dv="${esc(t.src)}">${esc(t.label)}</button>`).join('')}</div>
  <iframe id="dvFrame" src="${esc(tabs[0].src)}" loading="lazy" title="Diagnostic dashboard"></iframe></div>`;
  el.querySelectorAll('.dv-tabs button').forEach(b=>b.addEventListener('click',function(){el.querySelectorAll('.dv-tabs button').forEach(x=>x.classList.remove('on'));this.classList.add('on');document.getElementById('dvFrame').src=this.dataset.dv;}));
}};

// ---------- DOCUMENTS ----------
if(present('documents'))REG.documents={label:CFG.modules.labels.documents||'Documents',render(el){
  let h=`<div class="sec-head"><div class="eyebrow">Strategic Documents</div><h2>${esc(REG.documents.label)}</h2></div>
  <p class="lead">The foundation the engagement runs on. Each card opens the full deliverable.</p>
  <div class="reports" style="margin-top:18px;grid-template-columns:repeat(2,1fr)">${CFG.modules.documents.map(d=>`<a class="rcard" href="${esc(d.href)}" target="_blank" style="--ac:${d.accent||'#1B9BD1'}"><div class="rc-top"><span class="rc-eye">${esc(d.eyebrow)}</span><span class="rc-badge">PDF</span></div><h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p><div class="rc-foot"><span class="rc-date">Open deliverable</span><span class="rc-arrow">&rarr;</span></div></a>`).join('')}</div>`;
  if(D.assumptions&&D.assumptions.rows){const AS=D.assumptions;
    h+=`<div class="sub-label">Logic &amp; Assumptions</div>${AS.note?`<div class="hn" style="margin-bottom:12px">${esc(AS.note)}</div>`:''}<div class="hc"><table class="aledger"><thead><tr><th>What we believe</th><th>Signal we watch</th><th>Pivot if wrong</th><th>Status</th></tr></thead><tbody>${AS.rows.map(r=>`<tr><td class="co" style="font-weight:500">${esc(r.belief)}</td><td class="sub" style="color:var(--chalk)">${esc(r.signal)}</td><td class="sub" style="color:var(--chalk)">${esc(r.pivot)}</td><td><span class="badge as-${esc(String(r.status||'Watch').split(' ')[0])}">${esc(r.status)}</span></td></tr>`).join('')}</tbody></table></div>`;}
  el.innerHTML=h;
}};

// ---------- SOURCES ----------
if(present('sources'))REG.sources={label:CFG.modules.labels.sources||'Data Room',render(el){
  const S=D.sources;
  let h=`<div class="sec-head"><div class="eyebrow">Operations</div><h2>${esc(REG.sources.label)}</h2></div>
  <div class="hc" style="margin-top:14px"><div class="ht">What powers this room</div>
  <table style="margin-top:10px"><thead><tr><th>Source</th><th>Feeds</th><th>Freshness</th><th>Status</th></tr></thead><tbody>
  ${(S.sources||[]).map(r=>{const cls=r.status==='LIVE'?'s-LIVE':(r.status==='LAUNCHING'?'s-LAUNCHING':'s-NOT');return `<tr><td class="co">${esc(r.source)}</td><td class="sub" style="color:var(--chalk)">${esc(r.feeds)}</td><td class="mono">${esc(r.freshness)}</td><td><span class="tchip ${cls}">${esc(r.status)}</span></td></tr>`;}).join('')}
  </tbody></table>${S.honesty_note?`<div class="hn">${esc(S.honesty_note)}</div>`:''}</div>`;
  const EX={};
  if(D.accounts&&D.accounts.accounts)EX.accounts={label:'Engaged accounts',headers:['Company','Tier','Industry','Size','HQ','Impressions','Clicks'],rows:D.accounts.accounts.map(a=>[a.name,a.tier,a.industry,a.size,a.hq,a.impressions,a.clicks])};
  if(D.prospects&&D.prospects.prospects)EX.prospects={label:'Website intent',headers:['Name','Title','Company','Tier','Visits','Last'],rows:D.prospects.prospects.map(p=>[p.name,p.title,p.company,p.icp,p.visits,p.last])};
  if(D.pipeline&&D.pipeline.cohort)EX.cohort={label:'Dual-signal cohort',headers:['Firm','Industry','Size','Ad impr','Site visits','Pages'],rows:D.pipeline.cohort.map(c=>[c.firm,c.industry,c.size,c.ad_impr,c.site_visits,c.pages])};
  window.__EX=EX;const keys=Object.keys(EX);
  if(keys.length)h+=`<div class="sub-label">Data exports</div><div class="exhub">${keys.map(k=>`<div class="hc"><div class="ht" style="font-size:13px">${esc(EX[k].label)}</div><div class="hs">${EX[k].rows.length} rows · CSV</div><button class="exp-btn" onclick="window.__dl('${k}')">Download CSV &darr;</button></div>`).join('')}</div>`;
  el.innerHTML=h;
}};

// ---------- PIPELINE (convergence + attribution) ----------
if(present('pipeline'))REG.pipeline={label:CFG.modules.labels.pipeline||'Pipeline',render(el){
  const P=D.pipeline;let h=`<div class="sec-head"><div class="eyebrow">Convergence</div><h2>${esc(REG.pipeline.label)}</h2></div>`;
  if(P.lead)h+=`<p class="lead">${esc(P.lead)}</p>`;
  if(P.streams)h+=`<div class="grid g2" style="margin-top:16px">${P.streams.map(s=>`<div class="hc"><div class="ht">${esc(s.label)}</div><div class="hs">${esc(s.sub||'')}</div><div style="font-family:'Archivo Black',sans-serif;font-size:28px">${esc(s.value)}</div></div>`).join('')}</div>`;
  if(P.attribution){const tot=Math.max(...P.attribution.map(t=>+t.value||0),1);
    h+=`<div class="hc" style="margin-top:14px"><div class="ht">Attribution — signal &rarr; sourced</div><div class="hs">How exposure becomes named, workable pipeline. Exposure is not attribution; every tier is labeled.</div>${P.attribution.map(t=>`<div class="bn-row"><div class="bn-lbl">${esc(t.tier)}</div><div class="bn-bar"><i style="width:${((+t.value||0)/tot*100).toFixed(0)}%;background:${t.color||'var(--blue)'}"></i></div><div class="bn-val">${esc(t.display!=null?t.display:t.value)}</div></div>`).join('')}</div>`;}
  if(P.cohort&&P.cohort.length){h+=`<div class="sub-label">Dual-signal cohort — ad-exposed &amp; on-site</div><div class="hc"><div class="hs">Firms showing BOTH ad engagement and self-driven site research — the highest-conviction set. Signal convergence, not attribution.</div><table><thead><tr><th>Firm</th><th>Industry</th><th>Size</th><th class="r">Ad impr</th><th class="r">Site visits</th><th class="r">Pages</th></tr></thead><tbody>${P.cohort.map(c=>`<tr><td class="co">${esc(c.firm)}</td><td class="sub" style="color:var(--chalk)">${esc(c.industry)}</td><td class="mono">${esc(c.size)}</td><td class="r">${(+c.ad_impr||0).toLocaleString()}</td><td class="r">${(+c.site_visits||0).toLocaleString()}</td><td class="r">${esc(c.pages)}</td></tr>`).join('')}</tbody></table></div>`;}
  if(P.buyers&&P.buyers.length){h+=`<div class="sub-label">Named buyers to activate</div><div class="grid g2">${P.buyers.map(b=>`<div class="hc"><div style="font-weight:700;font-size:15px">${esc(b.company)}</div><div class="sub" style="margin:3px 0 8px">${[b.industry,b.size,b.signal].filter(Boolean).map(esc).join(' · ')}</div>${(b.people||[]).map(p=>`<a href="${esc(p.linkedin||'#')}" target="_blank" style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--chalk);text-decoration:none;background:rgba(34,184,166,.08);border:1px solid rgba(34,184,166,.22);border-radius:20px;padding:3px 9px;margin:4px 5px 0 0"><span style="width:5px;height:5px;border-radius:50%;background:#22B8A6"></span>${esc(p.name)} <span style="color:var(--dim);font-size:9.5px">${esc(p.title)}</span></a>`).join('')}</div>`).join('')}</div>`;}
  if(D.insights)h+=`<div class="sub-label">Findings — Pipeline</div>`+D.insights.insights.filter(i=>i.module==='pipeline').sort((a,b)=>b.severity-a.severity).map(insightRow).join('');
  el.innerHTML=h;
}};

// ---------- NEXT 90 DAYS (forward plan) ----------
if(present('next90'))REG.next90={label:CFG.modules.labels.next90||'Next 90 Days',render(el){
  const N=D.next90;let h=`<div class="sec-head"><div class="eyebrow">Forward Plan</div><h2>${esc(REG.next90.label)}</h2></div>`;
  if(N.lead)h+=`<p class="lead">${esc(N.lead)}</p>`;
  if(N.plays)h+=`<div class="grid g3" style="margin-top:16px">${N.plays.map(p=>`<div class="hc"><div class="eyebrow" style="color:var(--blue)">${esc(p.tag||'Play')}</div><div class="ht" style="margin-top:6px">${esc(p.title)}</div><p style="font-size:13px;color:var(--chalk);line-height:1.5;margin-top:6px">${esc(p.desc)}</p></div>`).join('')}</div>`;
  if(N.actions)h+=`<div class="sub-label">Priority actions</div>`+N.actions.map(insightRow).join('');
  if(N.projected)h+=`<div class="sub-label">Projected impact</div><div class="grid g4">${N.projected.map(s=>statCard({...s,tone:'moss'})).join('')}</div>`;
  if(N.keywords&&N.keywords.length)h+=`<div class="sub-label">Channel expansion — paid search</div><div class="hc">${N.keywords.map(k=>`<span class="tchip" style="margin:3px;display:inline-block;color:var(--blue-soft);border-color:var(--court)">${esc(k)}</span>`).join('')}</div>`;
  if(D.insights)h+=`<div class="sub-label">Findings — Next 90</div>`+D.insights.insights.filter(i=>i.module==='next90').sort((a,b)=>b.severity-a.severity).map(insightRow).join('');
  el.innerHTML=h;
}};

// ---------- compose nav + sections ----------
const _ord=(CFG.modules.order||[]).filter(k=>REG[k]);const _hidden=(CFG.modules.hidden||['sources']);const order=[..._ord,...Object.keys(REG).filter(k=>!_ord.includes(k)&&!_hidden.includes(k))];
const SECS={};
order.forEach(k=>{const el=sec(k);REG[k].render(el);SECS[k]=el;});
order.forEach(k=>{const a=document.createElement('a');a.dataset.nav=k;a.textContent=REG[k].label;a.addEventListener('click',()=>navTo(k));NAV.appendChild(a);});
function navTo(k){
  Object.values(SECS).forEach(s=>s.classList.remove('active'));
  SECS[k].classList.add('active');
  document.querySelectorAll('.roomnav a').forEach(a=>a.classList.toggle('on',a.dataset.nav===k));
  window.scrollTo(0,0);
  setTimeout(()=>flushCharts(k),60);
}
MAIN.addEventListener('click',e=>{const c=e.target.closest('[data-go]');if(c&&SECS[c.dataset.go])navTo(c.dataset.go);});
navTo('overview');

// ---------- Ask the Data ----------
if(CFG.ask&&CFG.ask.enabled){
  document.getElementById('panel-title').textContent=CFG.ask.panel_title||'Ask the Data';
  document.getElementById('panel-src').textContent=CFG.client.name+' · live room data';
  const overlay=document.getElementById('overlay'),panel=document.getElementById('panel'),msgs=document.getElementById('msgs'),input=document.getElementById('ai-input'),send=document.getElementById('ai-send');
  msgs.innerHTML=`<div class="msg bot">Ask me anything about this room's data.<div class="chips">${(CFG.ask.chips||[]).map(c=>`<button class="chip">${esc(c)}</button>`).join('')}</div></div>`;
  let history=[],busy=false;
  const open=()=>{overlay.classList.add('show');panel.classList.add('show');setTimeout(()=>input.focus(),300);};
  const close=()=>{overlay.classList.remove('show');panel.classList.remove('show');};
  document.getElementById('fab').addEventListener('click',open);
  overlay.addEventListener('click',close);document.getElementById('panel-close').addEventListener('click',close);
  function add(role,html){const d=document.createElement('div');d.className='msg '+role;d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d;}
  function fmt(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');}
  async function ask(q){if(!q||busy)return;busy=true;const ch=msgs.querySelector('.chips');if(ch)ch.remove();
    add('user',esc(q));const ty=add('bot','<span class="typing">Thinking…</span>');
    try{const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history})});
      const data=await r.json();ty.remove();
      if(data.error)add('bot','<span style="color:var(--hazard)">'+esc(data.error)+'</span>');
      else{add('bot',fmt(data.answer||''));history=data.history||history;}
    }catch(e){ty.remove();add('bot','<span style="color:var(--hazard)">Connection error. Try again.</span>');}
    busy=false;}
  send.addEventListener('click',()=>{const q=input.value.trim();input.value='';ask(q);});
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();const q=input.value.trim();input.value='';ask(q);}});
  msgs.addEventListener('click',e=>{if(e.target.classList.contains('chip')){open();ask(e.target.textContent.trim());}});
}
})();
