'use strict';
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = u => {
    if (!u) return '#';
    const s = String(u).trim();
    if (/^(?:https?:\/\/|\/|\.\/|assets\/|mailto:|tel:)/i.test(s)) return e(s);
    return '#';
  };
  const n = (value, digits=0) => value==null||!Number.isFinite(Number(value))?'—':Number(value).toLocaleString('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits});
  let data;
  let socialFilter='all', socialAll=false;
  const state = {lang:'ar',work:'all',workAll:false,video:'all',videoAll:false,plansAll:false,evidence:'meta',evidenceAll:false,account:'vex',reportPeriod:'october',commercePlatform:'all',commerceObjective:'all',commerceAll:false,registryAccount:'all',spendAccount:'vex'};
  try { if(localStorage.getItem('ahmed-gaber-lang')==='en') state.lang='en'; } catch {}
  const tr = (ar,en) => state.lang==='ar' ? ar : en;
  const loc = obj => typeof obj==='string' ? obj : (obj?.[state.lang] || obj?.ar || obj?.en || '');
  const en = {
    downloadPortfolio:'Download portfolio PDF',skip:'Skip to content',navSocial:'Social design',navWork:"My work",navLandingPages:'Landing pages',navReports:'Campaign results',navMarkets:'Markets',navServices:"Services",navAbout:"About Ahmed",navFaq:'FAQ',talk:'Let’s talk',hero1:"Ahmed Gaber",hero2:"Media buyer<br>AI creative specialist",heroDesc:"I connect business understanding, paid media and AI creative production. My work brings strategy, testing and analysis together to move each idea toward a clear business objective",explore:"Explore my work",seeResults:'See the results',markets:"Assiut, Egypt · Projects across Egypt & the Gulf",heroBottom:'An idea starts it. Testing makes the difference',brandsLabel:'Work across different industries',clientsTitle:"Clients and projects along the way",clientsDesc:"Experience built with brands and projects across Egypt and the Gulf",workTitle:'Every project has its own story',workDesc:"Work I have helped plan, manage or produce, alongside project teams as each brief required. Spanning property, professional services, education, food and ecommerce",allWork:'Show all projects',reportsTitle:'The numbers behind the work',reportsDesc:'Platform spend overview, Snapchat source screenshots and three Meta account reports with campaign samples.',snapshot:'Verified data snapshot',period:'1 April — 22 October 2026',accountReport:'AD ACCOUNT REPORT',export:'Download campaign CSV',monthlyTitle:'Monthly performance',spend:'Ad spend',impressions:'Impressions',leads:'Leads',messages:'Conversation starts',clicks:'All clicks',octoberPartial:'October covers 1–22 October only. Zero values are shown as supplied by the source',numbersContext:'Every metric has a meaning',reportMeaning:'Leads and conversation starts are separate events and may overlap. They are not sales or a count of unique customers',messageDefinition:'A conversation start follows at least seven days of inactivity, as defined by Meta',monthlyTable:'View the monthly numbers',campaignsTitle:'Campaign details',compare:'Three accounts. One clear view',samePeriod:'Same period and currency',sourceNote:'Source: Meta Ads via Windsor.ai, extracted 23 October 2026. This is a fixed snapshot with no automatic refresh. Historical examples below retain their original periods and definitions',platformTitle:'Results across platforms',platformSubtitle:'Verified performance across Meta, Google, Snapchat and TikTok',allEvidence:'Show every platform sample',servicesTitle:"How I can help<br>your next project",servicesDesc:"I shape the scope around your business, audience and objective, connecting strategy, creative work, paid media and the landing-page experience",videoTitle:'Recent reels & films',videoDesc:'Recent reels, architectural films and motion graphics. Select a video to play it in the gallery.',allVideos:'Show all videos',plansTitle:'Before the ad, there’s a plan',plansDesc:'Content calendars, strategies and scripts from working files. Browse full files, storyboard previews and selected briefs.',allPlans:'Show all plans',planNote:'Examples of previous planning work. Offers and prices inside the files belong to the context in which they were prepared',aboutTitle:"Focused on performance<br>Attentive to the creative",aboutDesc:"I’m Ahmed Gaber, a media buyer and AI creative specialist working on projects in Egypt and the Gulf. My experience spans property, professional services, education and ecommerce. I connect market understanding, messaging, creative production and campaign management, using the results to inform the next step",profile:"Explore my experience on LinkedIn",contactTitle:"Your next project<br>Let’s give it direction",contactDesc:"Tell me about your business and the outcome you want. We can discuss the scope and the next step for your project",whatsapp:'Start a WhatsApp conversation',whatsappFloating:'Chat on WhatsApp',yourName:'Your name',business:'Business name',need:'What do you need?',fullService:'Full-service marketing',paidMedia:'Paid media management',creativeProduction:'Creative & video production',strategy:'Strategy & content',website:'Website or landing page',projectBrief:'Tell me about the project',sendBrief:'Prepare your WhatsApp inquiry',formNote:'Opens WhatsApp with a message ready for you to review and send',rights:'All rights reserved',top:'Back to top ↑',loadError:'The portfolio could not load. Please refresh the page',sharePortfolio:'Share portfolio',viewLinkedinCV:'Executive CV (LinkedIn) ↗',viewCv:'View CV (PDF) ↗',downloadCv:'Download CV ↓',
    sysOnline:'SYSTEM ONLINE · READY TO SCALE',
    landingTitle:'Landing pages for campaigns',landingDesc:'Try the property, e-commerce and service demos, or browse the earlier design concepts.',
    marketsTitle:'Markets & regions I operate in',marketsDesc:'Cross-border execution across Egypt and the Gulf with deep understanding of localized buyer psychology and high-converting channels',
    pipelineTitle:'The growth pipeline',pipelineDesc:'From deep research to compound scale: how ideas turn into measurable market momentum',
    pipelineResearch:'1. Research & data',pipelineResearchDesc:'Market and competitor analysis',
    pipelineStrategy:'2. Strategy & angles',pipelineStrategyDesc:'Messaging and persuasive hooks',
    pipelineLanding:'3. CRO landing page',pipelineLandingDesc:'A focused conversion experience',
    pipelineLaunch:'4. Campaign launch',pipelineLaunchDesc:'Multi-platform execution and budget management',
    pipelineScale:'5. ROAS growth',pipelineScaleDesc:'AI creative iteration and investment scaling',
    faqTitle:'Frequently asked questions',faqDesc:'Everything brand owners ask about media buying, CRO landing pages, and AI-driven scale',
    previewFull:'Inspect full design ↗',requestSimilarLp:'Request similar page ↗',seeTheWall:'Explore market work →'
  };
  Object.assign(en,{
    navCommerce:'Shop ads',editionLabel:'Updated 8 December 2026',
    reportPeriodLabel:'Report period',octoberReport:'October 2026',archiveReport:'Archive: April–22 October',
    reportArchiveLabel:'Account reports by period',
    recentCampaignsTitle:'November performance snapshots',recentCampaignsDesc:'Dated samples through 22 November; some begin in October. Open any campaign to see its figures and source screenshot.',
    registryTitle:'Latest Meta campaigns',registryAccountLabel:'Account',registryNote:'Start and status reflect the Meta campaign settings at review. Account spend and campaign samples are available above.',
    accountSpendTitle:'Ad spend by account',
    accountSpendIntro:'Amount spent in Meta, including deleted campaigns. Select an account to browse its campaign samples.',
    accountSpendScope:'The dates are the Maximum range available in Meta Ads Manager. Spend before this range is outside the report. Each account uses its own currency, and campaign samples have separate dates.',
    commerceTitle:'E-commerce campaigns',commerceDesc:'Results from Meta and Snapchat Ads Manager, from paid impressions and messages to website purchases. Open a sample to inspect its figures and source.',
    commerceMetaType:'Sales & messaging',commerceSnapType:'Purchases & delivery',commerceResultType:'Result type',commerceMore:'Show all samples',
    commerceNote:'Each sample uses its source date range. Results are not added across platforms, and ROAS is not shown without purchase value.'
  });
  $$('[data-t]').forEach(el => el.dataset.ar=el.innerHTML);
  const labels={spend:()=>tr('الإنفاق الإعلاني','Ad spend'),impressions:()=>tr('مرات الظهور','Impressions'),clicks:()=>tr('جميع النقرات','All clicks'),actions_lead:()=>tr('عملاء محتملون','Leads'),actions_onsite_conversion_messaging_conversation_started_7d:()=>tr('بدايات المحادثات','Conversation starts')};
  const fields=Object.keys(labels);
  const month = value => new Intl.DateTimeFormat(state.lang==='ar'?'ar-EG':'en-GB',{month:'short',timeZone:'UTC'}).format(new Date(value+'-01T00:00:00Z'));
  const countCopy = (shown,total,ar,en) => tr(`عرض ${n(shown)} من ${n(total)} ${ar}`,`Showing ${n(shown)} of ${n(total)} ${en}`);
  const toggleLabel=(all,ar,en)=>all?tr('عرض أقل','Show less'):tr(ar,en);

  function renderFilters(id,items,selected,callback){
    $(id).innerHTML=items.map(([key,ar,en])=>`<button type="button" class="${key===selected?'active':''}" aria-pressed="${key===selected}" data-filter="${e(key)}">${e(tr(ar,en))}</button>`).join('');
    $$('button',$(id)).forEach(btn=>btn.addEventListener('click',()=>callback(btn.dataset.filter)));
  }
  function renderWork(){
    const filters=[['all','الكل','All work'],['latest','آخر الإضافات','Latest additions'],['hirs','حِرص','Hirs'],['qodoraty','قدراتي','Qodoraty'],['salhea','صالح الرشيد','Saleh Alrashed'],['creative','الإنتاج والتصميم','Creative & design'],['video','فيديوهات AI','AI video'],['performance','الحملات والنتائج','Paid media'],['content','المحتوى والخطط','Content & strategy'],['web','المواقع','Websites']];
    renderFilters('#work-filters',filters,state.work,key=>{state.work=key;state.workAll=false;renderWork();});
    const matchingProjects=Object.values(data.projects).filter(p=>state.work==='all'||(state.work==='latest'?p.updatedAt===data.updateSummary?.date:p.filters.includes(state.work)));
    const latest=matchingProjects.filter(p=>p.updatedAt===data.updateSummary?.date);
    const featuredProjectIds=new Set(['qelaa','boulevard','dalil-store']);
    const remaining=matchingProjects.filter(p=>p.updatedAt!==data.updateSummary?.date);
    const featured=remaining.filter(p=>featuredProjectIds.has(p.id));
    const projects=[...latest,...featured,...remaining.filter(p=>!featuredProjectIds.has(p.id))];
    const shown=state.workAll?projects:projects.slice(0,9);
    $('#work-grid').innerHTML=shown.map((p,i)=>`<button class="project-card" type="button" data-project="${e(p.id)}" aria-label="${e(tr('استعرض مشروع ','Explore ')+loc(p.title))}"><div class="project-image ${p.thumbnailFit==='contain'?'brand-cover':p.filters.every(f=>f==='performance'||f==='content')?'contain':''}"><span class="project-index">${String(Object.keys(data.projects).indexOf(p.id)+1).padStart(2,'0')} / AG</span><img src="${e(p.thumbnail)}" alt="${e(loc(p.title))}" loading="${i<2?'eager':'lazy'}" decoding="async" width="600" height="480"><span class="project-arrow" aria-hidden="true">↗</span></div><div class="project-info"><div><h3>${e(loc(p.title))}</h3><p class="project-category">${e(loc(p.category))}</p></div><span class="project-tag" dir="ltr">${e(p.tags?.[0]||'CREATIVE WORK')}</span></div></button>`).join('');
    $$('[data-project]',$('#work-grid')).forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.project)));
    $('#work-count').textContent=countCopy(shown.length,projects.length,'مشروعًا','projects');
    $('#work-more').hidden=projects.length<=9;
    $('#work-more').firstElementChild.textContent=toggleLabel(state.workAll,'عرض كل الأعمال','Show all projects');
    observeReveals();
  }
  function reportSnapshot(){return state.reportPeriod==='october'?data.reportsOctober:data.reports;}
  function selectedAccount(){return reportSnapshot().accounts.find(a=>a.id===state.account);}
  function table(head,rows){return `<table><thead><tr>${head.map(x=>`<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;}
  function tableRow(label,values){return `<tr><td>${e(label)}</td>${values.map((v,i)=>`<td class="num">${n(v,i===0?2:0)}</td>`).join('')}</tr>`;}
  function renderReport(){
    const snapshot=reportSnapshot(),a=selectedAccount(),t=a.totals,isOctober=state.reportPeriod==='october';
    $$('[data-report-period]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reportPeriod===state.reportPeriod)));
    $('[data-t="period"]').textContent=isOctober?tr('1–31 أكتوبر 2026','1–31 October 2026'):tr('1 أبريل–22 أكتوبر 2026','1 April–22 October 2026');
    $('[data-t="monthlyTitle"]').textContent=isOctober?tr('الأداء اليومي خلال أكتوبر','Daily performance in October'):tr('تطور الأداء شهريًا','Monthly performance');
    $('[data-t="monthlyTable"]').textContent=isOctober?tr('عرض الجدول اليومي بالأرقام','View the daily numbers'):tr('عرض الجدول الشهري بالأرقام','View the monthly numbers');
    $('[data-t="octoberPartial"]').textContent=isOctober?tr('الفترة كاملة من 1 إلى 31 أكتوبر. الأيام بلا أحداث تُعرض بصفر عندما يتوفر إجمالي للمؤشر من المصدر.','Full period: 1–31 October. Days without events show zero when a total for that metric is available from the source.'):tr('أكتوبر في هذا الأرشيف فترة جزئية حتى يوم 22.','October in this archive covers days 1–22 only.');
    $('[data-t="sourceNote"]').textContent=isOctober?tr('المصدر: Meta Ads عبر Windsor.ai، استخراج 5 نوفمبر 2026. لقطة ثابتة للفترة 1–31 أكتوبر؛ لا تتحدث تلقائيًا. مشاهدات الفيديو هنا 3 ثوانٍ، وThruPlay اكتمال الفيديو أو 15 ثانية على الأقل. الوصول لكل حساب مستقل ولا يُجمع كجمهور فريد.','Source: Meta Ads via Windsor.ai, extracted 5 November 2026. Fixed snapshot for 1–31 October with no automatic refresh. Video views are 3-second plays; ThruPlay means completion or at least 15 seconds. Account reach is not summed into a unique audience.'):tr('المصدر: Meta Ads عبر Windsor.ai، استخراج 23 أكتوبر 2026. أرشيف ثابت من 1 أبريل إلى 22 أكتوبر؛ العينات السابقة تحتفظ بفتراتها وعملاتها الأصلية.','Source: Meta Ads via Windsor.ai, extracted 23 October 2026. Fixed archive for 1 April–22 October; historical samples retain their original periods and currencies.');
    $('#account-tabs').innerHTML=snapshot.accounts.map(acc=>`<button id="tab-${acc.id}" class="account-tab ${acc.id===a.id?'active':''}" type="button" role="tab" aria-selected="${acc.id===a.id}" aria-controls="report-panel" tabindex="${acc.id===a.id?0:-1}" data-account="${acc.id}"><strong dir="ltr">${e(acc.name)}</strong><small>${acc.hasData===false?tr('لا توجد بيانات متاحة للفترة','No data returned for this period'):n(acc.totals.spend,2)+' EGP'}</small></button>`).join('');
    $$('[data-account]').forEach(btn=>{
      btn.addEventListener('click',()=>{state.account=btn.dataset.account;$('#campaign-search').value='';renderReport();$(`#tab-${state.account}`).focus({preventScroll:true});});
      btn.addEventListener('keydown',evt=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(evt.key))return;evt.preventDefault();const keys=snapshot.accounts.map(x=>x.id),idx=keys.indexOf(state.account);state.account=evt.key==='Home'?keys[0]:evt.key==='End'?keys.at(-1):keys[(idx+(evt.key==='ArrowRight'?1:-1)+keys.length)%keys.length];renderReport();$(`#tab-${state.account}`).focus({preventScroll:true});});
    });
    $('#report-panel').setAttribute('aria-labelledby','tab-'+a.id);$('#account-name').textContent=a.name;
    $('#report-kpis').innerHTML=fields.map((f,i)=>`<div class="kpi"><span class="kpi-label">${e(labels[f]())}</span><strong dir="ltr">${n(t[f],f==='spend'?2:0)}</strong><small>${i===0?'EGP':f==='actions_lead'?tr('ليدز Meta حسب هدف الحملة','Meta leads, by campaign objective'):f.includes('messaging')?tr('بعد 7 أيام خمول','After 7 days of inactivity'):f==='clicks'?'All Clicks':tr('إجمالي الفترة','Period total')}</small></div>`).join('');
    const extra=[['reach',tr('الوصول داخل الحساب','Account reach')],['actions_video_view',tr('مشاهدات فيديو 3 ثوانٍ','3-second video views')],['video_thruplay_watched_actions_video_view','ThruPlay'],['actions_like',tr('إعجابات الصفحة المنسوبة للإعلانات','Ad-attributed Page likes')]];
    $('#report-extra-kpis').hidden=!isOctober;
    $('#report-extra-kpis').innerHTML=isOctober?extra.map(([f,label])=>`<div class="extra-kpi"><span>${e(label)}</span><strong dir="ltr">${n(t[f])}</strong></div>`).join(''):'';
    $('#report-context').hidden=!isOctober;$('#report-context').textContent=isOctober?loc(a.note):'';
    const ratios=[['CTR · '+tr('جميع النقرات','All clicks'),t.impressions?n(t.clicks/t.impressions*100,2)+'%':'—'],['CPC · '+tr('تكلفة النقرة','Cost per click'),t.clicks?n(t.spend/t.clicks,2)+' EGP':'—'],['CPM · '+tr('تكلفة الألف ظهور','Cost per 1,000 impressions'),t.impressions?n(t.spend/t.impressions*1000,2)+' EGP':'—']];
    $('#report-ratios').innerHTML=ratios.map(([k,v])=>`<div class="ratio"><span>${e(k)}</span><strong dir="ltr">${e(v)}</strong></div>`).join('');
    $$('#chart-metric option[data-october-only]').forEach(o=>o.hidden=!isOctober);
    $('#chart-metric option[value="actions_video_view"]').textContent=tr('مشاهدات فيديو 3 ثوانٍ','3-second video views');
    if(!isOctober&&!fields.includes($('#chart-metric').value))$('#chart-metric').value='spend';
    renderChart();
    const rows=isOctober?a.daily:a.monthly;
    $('#monthly-table').innerHTML=a.hasData===false?`<p class="empty">${e(loc(a.note))}</p>`:table([isOctober?tr('اليوم','Day'):tr('الشهر','Month'),...fields.map(f=>labels[f]())],rows.map(x=>tableRow(isOctober?x.date:month(x.month)+(x.month.endsWith('10')?tr(' (حتى 22)',' (to 22)'):''),fields.map(f=>x[f]))));
    renderCampaigns();
    $('#account-comparison').innerHTML=table([tr('الحساب','Account'),...fields.map(f=>labels[f]())],snapshot.accounts.map(acc=>tableRow(acc.name,fields.map(f=>acc.totals[f]))));
  }
  function renderChart(){
    const a=selectedAccount(),f=$('#chart-metric').value,root=$('#monthly-chart');
    const chartLabel=labels[f]?.()||(f==='video_thruplay_watched_actions_video_view'?'ThruPlay':tr('مشاهدات فيديو 3 ثوانٍ','3-second video views'));
    root.setAttribute('aria-label',chartLabel+' — '+a.name);
    root.classList.toggle('daily-chart',state.reportPeriod==='october');
    if(a.hasData===false){root.innerHTML=`<p class="empty">${tr('المصدر لم يُرجع بيانات أداء لهذا الحساب خلال أكتوبر.','No performance data was returned for this account in October.')}</p>`;return;}
    if(state.reportPeriod==='october'){
      if(a.totals[f]==null){root.innerHTML=`<p class="empty">${tr('هذا المؤشر غير متاح من المصدر لهذه الفترة.','This metric was not returned for this period.')}</p>`;return;}
      const rows=a.daily,max=Math.max(1,...rows.map(m=>Number(m[f]||0))),width=650,step=width/31;
      const bars=rows.map((m,i)=>{const value=Number(m[f]||0),h=value/max*165,x=15+i*step;return `<g><title>${e(m.date+': '+n(m[f],f==='spend'?2:0))}</title><rect x="${x.toFixed(2)}" y="${(184-h).toFixed(2)}" width="${(step-5).toFixed(2)}" height="${h.toFixed(2)}" rx="3" fill="${i===30?'#dfbd73':'#a789de'}"/>${[0,7,14,21,30].includes(i)?`<text x="${(x+(step-5)/2).toFixed(2)}" y="208" text-anchor="middle" fill="#b8a8c7" font-size="11">${i+1}</text>`:''}</g>`;}).join('');
      root.innerHTML=`<svg class="daily-plot" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 220" role="img" aria-label="${e(tr('الأداء اليومي من 1 إلى 31 أكتوبر؛ القيم التفصيلية في الجدول أدناه.','Daily performance from 1 to 31 October; detailed values are in the table below.'))}"><line x1="10" y1="185" x2="675" y2="185" stroke="#ffffff20"/>${bars}</svg>`;
      return;
    }
    const max=Math.max(1,...a.monthly.map(m=>m[f]));
    root.innerHTML=a.monthly.map(m=>`<div class="bar-column" title="${e(month(m.month)+': '+n(m[f],f==='spend'?2:0))}"><span class="bar-value" dir="ltr">${n(m[f])}</span><div class="bar" style="height:${Math.max(m[f]>0?3:0,m[f]/max*170)}px" aria-hidden="true"></div><span class="bar-label">${e(month(m.month))}</span></div>`).join('');
  }
  function renderCampaigns(){
    const a=selectedAccount(),term=$('#campaign-search').value.trim().toLocaleLowerCase(),october=state.reportPeriod==='october';
    const rows=a.campaigns.filter(r=>r.campaign.toLocaleLowerCase().includes(term));
    const head=[tr('الحملة','Campaign'),...(october?[tr('نوع الحملة','Campaign context')]:[]),...fields.map(f=>labels[f]())];
    $('#campaign-table').innerHTML=rows.length?table(head,rows.map(r=>`<tr><td>${e(r.campaign)}</td>${october?`<td><span class="campaign-kind">${e(loc(r.kind))}</span></td>`:''}${fields.map((f,i)=>`<td class="num">${n(r[f],i===0?2:0)}</td>`).join('')}</tr>`)):`<p class="empty">${a.hasData===false?tr('لا توجد بيانات حملات متاحة لهذه الفترة.','No campaign data is available for this period.'):tr('لا توجد حملات تطابق البحث.','No campaigns match your search.')}</p>`;
    let note=a.hasData===false?tr('بيانات الحملات غير متاحة من المصدر لهذه الفترة؛ يمكن الرجوع إلى الأرشيف السابق.','Campaign data was not returned for this period; the earlier archive is available.'):tr(`${n(rows.length)} من ${n(a.campaigns.length)} حملة. أسماء الحملات كما وردت من المصدر.`,`${n(rows.length)} of ${n(a.campaigns.length)} campaigns. Campaign names are retained from the source.`);
    if(october&&a.hasData!==false)note+=' '+tr('الحملات كانت نشطة خلال أكتوبر؛ تاريخ إنشائها قد يسبق الشهر. الشرطة (—) تعني أن المصدر لم يُرجع قيمة.','Campaigns were active in October; they may have been created earlier. A dash (—) means the source did not return a value.');
    else if(a.id==='vex')note+=' '+tr('فرق تفاصيل الحملات عن إجمالي الحساب 0.11 ج.م و5 مرات ظهور؛ إجمالي الحساب هو المرجع.','Campaign detail differs from the account total by EGP 0.11 and 5 impressions; account totals are the reference.');
    $('#campaign-note').textContent=note;
  }
  function exportCSV(){
    const a=selectedAccount(),snapshot=reportSnapshot();
    const quote=v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';
    const exportFields=[...fields,...(state.reportPeriod==='october'?['reach','actions_video_view','video_thruplay_watched_actions_video_view','actions_like']:[])];
    const rows=[['Account','Period','Currency'],[a.name,snapshot.from+' to '+snapshot.to,a.currency],[],['Campaign','Context','Start',...exportFields],...a.campaigns.map(r=>[r.campaign,loc(r.kind),r.campaign_start_time||'',...exportFields.map(f=>r[f])]),[],['ACCOUNT TOTAL','','',...exportFields.map(f=>a.totals[f])],['Note','Null/blank means not returned. Leads include all campaign objectives; recruitment is separate from property buyer leads. Reach is not additive across campaigns.']];
    const blob=new Blob(['\uFEFF'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=`Ahmed_Gaber_${a.name.replace(/\s+/g,'_')}_${snapshot.from}_${snapshot.to}.csv`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function allEvidence(){
    return [...data.results.map(r=>({...r,platform:r.platform||'meta',image:r.src,metrics:[{value:n(r.value),label:r.metric},...(r.cost!=null?[{value:n(r.cost,2)+' '+r.currency,label:{ar:'تكلفة النتيجة',en:'Cost per result'}}]:[]),...(r.extra||[])],note:r.context})),...data.platformResults.map(r=>({...r,image:r.images[0].src}))];
  }
  function periodText(r){return r.period?.length?`${r.period[0]} → ${r.period[1]}`:tr('الفترة الكاملة غير ظاهرة في المصدر','Complete period not visible in the source');}
  const platformBadges = {
    meta: { label: 'Meta Ads', class: 'badge-meta' },
    google: { label: 'Google Ads', class: 'badge-google' },
    snapchat: { label: 'Snapchat', class: 'badge-snapchat' },
    tiktok: { label: 'TikTok', class: 'badge-tiktok' }
  };
  function renderEvidence(){
    renderFilters('#evidence-filters',[['meta','Meta Ads','Meta Ads'],['google','Google Ads','Google Ads'],['snapchat','Snapchat','Snapchat'],['tiktok','TikTok','TikTok']],state.evidence,key=>{state.evidence=key;state.evidenceAll=false;renderEvidence();});
    const rows=allEvidence().filter(r=>r.platform===state.evidence),shown=state.evidenceAll?rows:rows.slice(0,3);
    $('#evidence-grid').innerHTML=shown.map(r=>{
      const pInfo = platformBadges[r.platform] || { label: r.platform.toUpperCase(), class: 'badge-default' };
      const secMetric = r.metrics[1] ? `<div class="proof-sec-metric"><span dir="ltr">${e(r.metrics[1].value)}</span><small>${e(loc(r.metrics[1].label))}</small></div>` : '';
      return `
        <article class="evidence-card" data-proof="${e(r.id)}" role="button" tabindex="0" aria-label="${e(tr('استعراض نتيجة ','View proof: ')+loc(r.title))}">
          <div class="evidence-thumb-frame">
            <img src="${e(r.image)}" alt="${e(loc(r.title))}" width="600" height="320" loading="lazy">
            <span class="evidence-platform-tag ${pInfo.class}"><span class="tag-dot"></span>${pInfo.label}</span>
            <span class="evidence-zoom-hint">${tr('معاينة التقرير ↗','Inspect ↗')}</span>
          </div>
          <div class="evidence-copy">
            <h4 class="evidence-title">${e(loc(r.title))}</h4>
            <div class="evidence-kpis">
              <div class="proof-metric">
                <strong dir="ltr">${e(r.metrics[0].value)}</strong>
                <span>${e(loc(r.metrics[0].label))}</span>
              </div>
              ${secMetric}
            </div>
            <div class="evidence-period">
              <span class="p-clock" aria-hidden="true">⏱</span>
              <span>${e(periodText(r))}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
    $$('[data-proof]',$('#evidence-grid')).forEach(btn=>{
      btn.addEventListener('click',()=>openEvidence(btn.dataset.proof));
      btn.addEventListener('keydown',evt=>{if(evt.key==='Enter'||evt.key===' '){evt.preventDefault();openEvidence(btn.dataset.proof);}});
    });
    $('#evidence-more').hidden=rows.length<=3;
    $('#evidence-more').firstElementChild.textContent=toggleLabel(state.evidenceAll,'عرض كل عينات المنصة','Show every platform sample');
    observeReveals();
  }
  function renderVideos(){
    const filters = [
      ['all','كل الفيديوهات','All videos'],
      ['latest','آخر الإضافات','Latest additions'],
      ['reel-batch-dec08','الدفعة الجديدة · ديسمبر','New December batch'],
      ['ai-dec08','عينات AI المضافة','New AI reels'],
      ['hirs','حِرص','Hirs'],
      ['salhea-creative','صالح الرشيد','Saleh Alrashed'],
      ['engineering','قلاع الهندسة','Qelaa Engineering'],
      ['telecom','الاتصالات','Telecom'],
      ['doctor','دكتور بلس','Doctor Plus'],
      ['pharmacies','الصيدليات','Pharmacies'],
      ['other','المنتجات والعقارات','Products & property']
    ];
    renderFilters('#video-filters',filters,state.video,key=>{state.video=key;state.videoAll=false;renderVideos();});
    const matches = {
      all: () => true,
      latest: video => video.updatedAt === data.updateSummary?.date,
      'reel-batch-dec08': video => video.reelBatches?.includes(data.updateSummary?.secondReelBatch?.id),
      'ai-dec08': video => video.collection === 'ai-reels-dec08',
      hirs: video => video.project.startsWith('hirs'),
      telecom: video => video.sector === 'telecom',
      pharmacies: video => ['saidalyati-reel','khalid-pharmacy','healthcare-pharmacies'].includes(video.project),
      other: video => video.sector === 'property' || ['loop','qelaa','lavera-teaser','gizawy-collect','velora-film','qelaa-field-tour'].includes(video.project)
    };
    const rows = data.videoSamples.filter(matches[state.video] || (video => video.project === state.video));
    const visibleCount = 6;
    const shown=state.videoAll?rows:rows.slice(0,visibleCount);
    $('#video-grid').innerHTML=shown.map(v=>`<button type="button" class="video-card" data-video="${e(v.id)}" aria-label="${e(tr('شاهد ','Watch ')+loc(v.title))}"><div class="video-poster${v.orientation==='landscape'?' landscape':''}"><img src="${e(v.poster)}" alt="${e(loc(v.title))}" width="360" height="560" loading="lazy"><span class="play" aria-hidden="true">▶</span><span class="duration" dir="ltr">${Math.floor(v.duration/60)}:${String(Math.floor(v.duration%60)).padStart(2,'0')}</span></div><h3>${e(loc(v.title))}</h3><p>${e(loc(v.format) || 'AI CREATIVE / AG')}</p></button>`).join('');
    $$('[data-video]',$('#video-grid')).forEach(btn=>btn.addEventListener('click',()=>openVideo(btn.dataset.video)));
    $('#video-count').textContent=countCopy(shown.length,rows.length,'فيديو','videos');
    $('#video-more').hidden=rows.length<=visibleCount;
    $('#video-more').firstElementChild.textContent=toggleLabel(state.videoAll,'عرض كل الفيديوهات','Show all videos');
    observeReveals();
  }
  function renderPlans(){
    const shown=state.plansAll?data.documents:data.documents.slice(0,4);
    $('#plan-grid').innerHTML=shown.map(doc=>`<button type="button" class="plan-card" data-doc="${e(doc.id)}"><div class="plan-preview ${doc.previewLayout==='landscape'?'landscape':''}"><img src="${e(doc.coverPreview||doc.previews?.[0]||'assets/brand/ahmed-mark.png')}" alt="${e(loc(doc.title))}" loading="lazy" width="500" height="700"><span class="file-badge" dir="ltr">${e(doc.format)} / ${doc.summaryOnly?'BRIEF':doc.visualPlan?'STORYBOARD':doc.planCount?(doc.planCount+' POSTS'):doc.pages||'PLAN'}</span></div><h3>${e(loc(doc.title))}</h3><p>${e(doc.brand||'CONTENT STRATEGY')} · ${tr('معاينة الملف','Open the preview')} ↗</p></button>`).join('');
    $$('[data-doc]',$('#plan-grid')).forEach(btn=>btn.addEventListener('click',()=>openPlan(btn.dataset.doc)));
    $('#plan-count').textContent=countCopy(shown.length,data.documents.length,'خطة وملفًا','plans & files');
    $('#plan-more').hidden=data.documents.length<=4;
    $('#plan-more').firstElementChild.textContent=toggleLabel(state.plansAll,'عرض كل الخطط','Show all plans');
    observeReveals();
  }
  const displayDay=(iso, withYear=false)=>new Intl.DateTimeFormat(tr('ar-EG-u-nu-latn','en-GB'),{
    day:'numeric',month:'long',...(withYear?{year:'numeric'}:{}),timeZone:'UTC'
  }).format(new Date(iso+'T00:00:00Z'));
  function sampleContext(sample){
    if(sample.publishedOn)return (sample.assetKind==='published-video-preview'?tr('معاينة ريلز منشور','Published reel preview'):tr('تصميم منشور','Published design'))+' · '+displayDay(sample.publishedOn);
    if(sample.assetKind==='portfolio-design')return tr('تصميم من المشروع','Project creative');
    if(sample.assetKind==='video-preview')return tr('أكتوبر 2026 · معاينة إعلان فيديو','October 2026 · Video ad preview');
    return sample.assetKind?tr('أكتوبر 2026 · كرياتيف إعلاني','October 2026 · Ad creative'):'';
  }
  function renderSocial(){
    const root=$('#social-content');if(!root)return;
    const samples=data.socialSamples||[];
    root.innerHTML=`<div class="section-top"><div><p class="eyebrow" dir="ltr">SOCIAL CONTENT / SELECTED PROJECTS</p><h2>${tr('تصاميم ومحتوى من المشاريع','Creative and content from the projects')}</h2></div><p class="section-description">${tr('أحدث تصاميم المشاريع مع عينات من إعلانات أكتوبر والأعمال السابقة. افتح العينة لرؤيتها كاملة وقراءة سياقها والوصول إلى مصدرها.','Recent project artwork alongside October ad samples and earlier work. Open a sample to see it in full, read its context and visit the source.')}</p></div><div id="social-filters" class="filter-row" aria-label="${tr('تصنيف العينات','Filter samples')}"></div><div id="social-grid" class="social-grid"></div><div class="more-row"><p id="social-count"></p><button id="social-more" type="button" class="text-link"><span>${toggleLabel(socialAll,'عرض كل العينات','Show all samples')}</span><span aria-hidden="true">↓</span></button></div><div class="social-pages"><span>${tr('صفحات العملاء','Client pages')}</span>${(data.socialPages||[]).map(page=>`<a href="${safeUrl(page.url)}" target="_blank" rel="noopener noreferrer">${e(loc(page.name))} ↗</a>`).join('')}</div><p class="small-note">${tr('العروض والأسعار داخل التصاميم تخص وقت إعدادها أو نشرها. لقطات إعلانات الفيديو معروضة كمعاينات، ويُفتح المصدر لمشاهدة المنشور.','Offers and prices belong to the original preparation or publication context. Video-ad frames are labeled as previews; open the source to view the post.')}</p>`;
    renderFilters('#social-filters',[['all','الكل','All samples'],['latest','آخر الإضافات','Latest additions'],['qelaa','قلاع','Qelaa'],['boulevard','بوليفارد','Boulevard'],['gizawy','الجيزاوي','El Gezawy'],['doctor','دكتور بلس','Doctor Plus'],['hirs','حِرص','Hirs']],socialFilter,key=>{socialFilter=key;socialAll=false;renderSocial();});
    const filtered=samples.filter(s=>socialFilter==='all'||(socialFilter==='latest'?s.updatedAt===data.updateSummary?.date:s.project===socialFilter));
    const shown=socialAll?filtered:filtered.slice(0,8);
    $('#social-grid').innerHTML=shown.map(s=>`<button class="social-card" type="button" data-social="${e(s.id)}" aria-label="${e(tr('اعرض عينة ','View sample: ')+loc(s.title))}"><div class="social-image"><img src="${e(s.src)}" alt="${e(loc(s.title))}" width="720" height="900" loading="lazy"><span class="project-arrow" aria-hidden="true">↗</span></div><div class="social-card-copy"><span>${e(loc(s.brand))}</span>${s.assetKind?`<small class="sample-context">${e(sampleContext(s))}</small>`:''}<h3>${e(loc(s.title))}</h3><small>${tr('اعرض العينة ومصدرها','View sample and source')} ↗</small></div></button>`).join('');
    $$('[data-social]',$('#social-grid')).forEach(btn=>btn.addEventListener('click',()=>openSocial(btn.dataset.social)));
    $('#social-count').textContent=countCopy(shown.length,filtered.length,'عينة','samples');$('#social-more').hidden=filtered.length<=8;
    $('#social-more').addEventListener('click',()=>{socialAll=!socialAll;renderSocial();});observeReveals();
  }
  function openSocial(id){
    const s=(data.socialSamples||[]).find(x=>x.id===id);if(!s)return;
    const links=[s.postUrl?`<a class="source-link" href="${safeUrl(s.postUrl)}" target="_blank" rel="noopener noreferrer">${tr('رابط المصدر على فيسبوك','Source link on Facebook')} ↗</a>`:'',s.pageUrl?`<a class="source-link" href="${safeUrl(s.pageUrl)}" target="_blank" rel="noopener noreferrer">${tr('صفحة العميل','Client page')} ↗</a>`:''].join('');
    const context=s.publishedOn?sampleContext(s):s.period?tr('كرياتيف مستخدم في إعلانات 1–31 أكتوبر 2026.','Creative used in ads during 1–31 October 2026.'):s.assetKind==='portfolio-design'?tr('عينة تصميم من أعمال المشروع.','Design sample from the project.'):'';
    showViewer(loc(s.title),loc(s.brand)+' / CREATIVE',`<div id="viewer-media"></div>${context?`<p class="source-note">${e(context)}</p>`:''}<div class="social-source-actions">${links}</div><h3 class="caption-heading">${s.postUrl&&!s.publishedOn?tr('نص الإعلان أو المنشور','Ad or post copy'):tr('وصف العينة','Sample description')}</h3><p class="original-caption" dir="auto">${e(loc(s.caption))}</p>`);
    setupMedia([{type:'image',src:s.src,alt:s.title}]);
  }
  function renderServices(){
    const items=[['STRATEGY & CONTENT','الاستراتيجية والمحتوى','Strategy & content','دراسة الجمهور والمنافسين، بناء الرسائل وخطط المحتوى وكتابة السيناريوهات','Audience and competitor research, messaging, content calendars and scripts'],['AI CREATIVE PRODUCTION','الإنتاج الإبداعي بالـAI','AI creative production','ريلز وإعلانات منتجات وموشن جرافيك، مع مراجعة الهوية والنصوص وتفاصيل المنتج','Reels, product ads and motion graphics, with attention to identity, copy and product detail'],['PERFORMANCE MARKETING','إدارة الحملات الإعلانية','Performance marketing','Meta وGoogle وTikTok وSnapchat، من الإعداد واختبار الكرياتيف إلى التحليل والتطوير','Meta, Google, TikTok and Snapchat: setup, creative testing, analysis and optimization'],['VISUAL DESIGN','التصميم والهوية البصرية','Visual design','تصاميم حملات وسوشيال ميديا، وتطبيقات هوية متسقة عبر المقاسات والمنصات','Campaign and social visuals with a consistent identity across formats and platforms'],['SOCIAL MEDIA','إدارة الحضور الرقمي','Social media','تنظيم النشر والمحتوى، تطوير زوايا التواصل ومتابعة استجابة الجمهور','Content and publishing plans, messaging angles and audience-response monitoring'],['WEB & CONVERSION','المواقع وصفحات الهبوط','Websites & landing pages','مواقع ومتاجر وصفحات حملات تعرض الخدمة بوضوح وتسهّل التواصل أو الشراء','Websites, storefronts and campaign pages that explain the offer and make the next step clear']];
    $('#service-grid').innerHTML=items.map(([label,ar,en,desc,descEn],i)=>`<article class="service-item"><div class="service-top"><span>${String(i+1).padStart(2,'0')} / ${label}</span><span aria-hidden="true">↗</span></div><h3>${e(tr(ar,en))}</h3><p>${e(tr(desc,descEn))}</p></article>`).join('');
    const steps=[['CREATE','أفهم النشاط والجمهور وأطوّر الفكرة والرسالة','Understand the business and audience; develop the idea and message'],['TEST','أختبر الزوايا والكرياتيف وأقرأ استجابة الجمهور','Test angles and assets, then read the audience response'],['SCALE','أطوّر ما يثبت أداءه وأوسّع الاستثمار تدريجيًا','Refine what performs and expand investment progressively']];
    $('#process').innerHTML=steps.map(([title,ar,en])=>`<div class="process-item"><strong>${title}</strong><span>${e(tr(ar,en))}</span></div>`).join('');
  }

  function renderLandingPages(){
    const root = $('#landing-grid');
    if(!root || !data.landingPages) return;
    root.innerHTML = data.landingPages.map(lp => {
      const title = loc(lp.title);
      const action = lp.demo ? tr('جرّب الصفحة','Try the page') : tr('معاينة التصميم','Preview the design');
      const label = e(action + ' · ' + title);
      const preview = (className, content) => lp.demo
        ? `<a class="${className}" href="${safeUrl(lp.demo)}" aria-label="${label}">${content}</a>`
        : `<button class="${className}" type="button" data-landing="${e(lp.id)}" aria-label="${label}">${content}</button>`;
      const visual = `<img src="${e(lp.thumbnail)}" alt="" loading="lazy" decoding="async" width="640" height="360">`;
      const status = lp.demo ? tr('نموذج تفاعلي','Interactive demo') : tr('تصوّر تصميمي','Design concept');
      return `<article class="landing-card">
        ${preview('landing-media', visual + `<span class="landing-badge">${status}</span>`)}
        <div class="landing-content">
          <span class="landing-category">${e(loc(lp.category))}</span>
          <h3 class="landing-title">${e(title)}</h3>
          <p class="landing-objective">${e(loc(lp.objective))}</p>
          <ul class="landing-feature-list">
            ${(lp.features||[]).map(f=>`<li>${e(loc(f))}</li>`).join('')}
          </ul>
          <div class="landing-actions">
            ${preview('landing-btn-preview', action)}
            <a href="https://wa.me/201020969108?text=${encodeURIComponent(tr('مرحبًا أحمد، أود طلب صفحة هبوط لبراندي مشابهة لـ ','Hello Ahmed, I would like to request a landing page similar to ')+title)}" target="_blank" rel="noopener noreferrer" class="landing-btn-cta">${tr('اطلب صفحة مماثلة','Request similar page')}</a>
          </div>
        </div>
      </article>`;
    }).join('');
    $$('[data-landing]', root).forEach(el => el.addEventListener('click', () => openLandingPage(el.dataset.landing)));
    observeReveals();
  }

  function openLandingPage(id){
    const lp = (data.landingPages||[]).find(x => x.id === id);
    if(!lp) return;
    showViewer(
      loc(lp.title),
      loc(lp.category) + ' / ' + tr('تصوّر تصميمي','Design concept'),
      `<div id="viewer-media"></div>
       <div class="tag-list">${(lp.tags||[]).map(x=>`<span>${e(x)}</span>`).join('')}</div>
       <div class="project-description">
         <div>
           <h3>${tr('الهدف التحويلي','Conversion objective')}</h3>
           <p>${e(loc(lp.objective))}</p>
         </div>
         <div>
           <h3>${tr('عناصر الواجهة المقترحة','Proposed page elements')}</h3>
           <ul>${(lp.features||[]).map(f=>`<li>${e(loc(f))}</li>`).join('')}</ul>
         </div>
       </div>
       <a class="source-link" href="https://wa.me/201020969108?text=${encodeURIComponent(tr('مرحبًا أحمد، أود تصميم صفحة هبوط لبراندي مشابهة لـ ','Hello Ahmed, I would like to build a landing page for my brand like ')+loc(lp.title))}" target="_blank" rel="noopener noreferrer">${tr('طلب صفحة هبوط لبراندك على واتساب','Order your custom landing page via WhatsApp')} ↗</a>`
    );
    setupMedia([{ type: 'image', src: lp.image, alt: lp.title }]);
  }

  function renderMarkets(){
    const root = $('#markets-rows');
    if(!root || !data.marketsData) return;
    root.innerHTML = data.marketsData.map((m, idx) => `
      <div class="market-row-item ${idx % 2 === 1 ? 'reverse' : ''}">
        <div class="market-orbit">
          <div class="orbit-ring-outer">
            <div class="orbit-spin">
              <div class="orbit-item" style="--x:72px;--y:0px"><div class="orbit-logo">GROWTH</div></div>
              <div class="orbit-item" style="--x:36px;--y:62px"><div class="orbit-logo">ADS</div></div>
              <div class="orbit-item" style="--x:-36px;--y:62px"><div class="orbit-logo">CRO</div></div>
              <div class="orbit-item" style="--x:-72px;--y:0px"><div class="orbit-logo">ROAS</div></div>
              <div class="orbit-item" style="--x:-36px;--y:-62px"><div class="orbit-logo">SCALE</div></div>
              <div class="orbit-item" style="--x:36px;--y:-62px"><div class="orbit-logo">LEADS</div></div>
            </div>
          </div>
          <div class="orbit-ring-inner">
            <div class="orbit-spin-rev">
              <div class="orbit-item small" style="--x:36px;--y:0px"><div class="orbit-logo">AI</div></div>
              <div class="orbit-item small" style="--x:-18px;--y:31px"><div class="orbit-logo">ROI</div></div>
              <div class="orbit-item small" style="--x:-18px;--y:-31px"><div class="orbit-logo">META</div></div>
            </div>
          </div>
          <div class="market-orbit-center" aria-label="${e(loc(m.name))}">${e(m.flag)}</div>
        </div>
        <div class="market-info">
          <h3>${e(loc(m.name))}</h3>
          <span class="market-tag">${e(loc(m.tag))}</span>
          <p>${e(loc(m.description))}</p>
          <div class="market-tokens">
            ${(m.tokens||[]).map(t => `<span class="m-token">${e(t)}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
    observeReveals();
  }

  function renderFaqs(){
    const root = $('#faq-accordion');
    if(!root || !data.faqs) return;
    root.innerHTML = data.faqs.map(f => `
      <details class="faq-item">
        <summary class="faq-question">
          <span>${e(loc(f.q))}</span>
          <span class="faq-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="faq-answer">
          <p>${e(loc(f.a))}</p>
        </div>
      </details>
    `).join('');
    observeReveals();
  }


  const viewer=$('#viewer');
  let media=[],mediaIndex=0;
  function showViewer(title,label,html){
    $$('video',viewer).forEach(v=>v.pause());
    $('#viewer-title').textContent=title;
    $('#viewer-label').textContent=label;
    $('#viewer-body').innerHTML=html;
    if(!viewer.open)viewer.showModal();
    viewer.scrollTop=0;document.body.classList.add('modal-open');
  }
  function setupMedia(list){
    media=list;mediaIndex=0;
    $('#viewer-media').innerHTML='<div class="viewer-stage" id="media-stage"></div><div class="media-toolbar"><button type="button" id="media-prev" aria-label="'+tr('السابق','Previous')+'">←</button><span id="media-position"></span><button type="button" id="media-next" aria-label="'+tr('التالي','Next')+'">→</button></div><div class="media-thumbs" id="media-thumbs"></div>';
    $('#media-prev').addEventListener('click',()=>{mediaIndex=(mediaIndex-1+media.length)%media.length;renderMedia();});
    $('#media-next').addEventListener('click',()=>{mediaIndex=(mediaIndex+1)%media.length;renderMedia();});
    renderMedia();
  }
  function renderMedia(){
    if(!media.length)return;
    $$('video',$('#media-stage')).forEach(v=>v.pause());
    const m=media[mediaIndex];
    $('#media-stage').innerHTML=m.type==='video'?`<video controls playsinline preload="none" ${m.poster?`poster="${e(m.poster)}"`:''} aria-label="${e(loc(m.alt)||tr('فيديو المشروع','Project video'))}"><source src="${e(m.src)}" type="video/mp4">${tr('متصفحك لا يدعم تشغيل الفيديو','Your browser does not support this video')}</video>`:`<img src="${e(m.src)}" alt="${e(loc(m.alt)||$('#viewer-title').textContent)}">`;
    $('#media-position').textContent=`${mediaIndex+1} / ${media.length}`;
    $('#media-prev').disabled=$('#media-next').disabled=media.length===1;
    $('#media-thumbs').innerHTML=media.map((x,i)=>`<button type="button" class="${i===mediaIndex?'active':''}" data-media="${i}" aria-label="${e(tr('عينة ','Sample ')+(i+1))}" aria-pressed="${i===mediaIndex}"><img src="${e(x.thumbnail||x.poster||x.src)}" alt="" loading="lazy" decoding="async">${x.type==='video'?'<span aria-hidden="true">▶</span>':''}</button>`).join('');
    $$('[data-media]',$('#media-thumbs')).forEach(btn=>btn.addEventListener('click',()=>{mediaIndex=Number(btn.dataset.media);renderMedia();}));
  }
  const chips = metrics => `<div class="metric-chips">${metrics.map(m=>`<div class="metric-chip"><strong dir="ltr">${e(m.value)}</strong><span>${e(loc(m.label))}</span></div>`).join('')}</div>`;
  const recordCategories={
    sales:()=>tr('مشتريات','Purchases'),
    messages:()=>tr('رسائل','Messaging'),
    delivery:()=>tr('ظهور مدفوع','Ad delivery'),
    leads:()=>tr('نماذج العملاء','Form leads'),
    leadEvents:()=>tr('عملاء محتملون','Lead events'),
    engagement:()=>tr('تفاعل','Engagement'),
    views:()=>tr('مشاهدات فيديو','Video views')
  };
  const periodKinds={
    month:()=>tr('نوفمبر حتى يوم 22','November to the 22nd'),
    rolling:()=>tr('آخر 30 يومًا في المصدر','Last 30 days in source'),
    october:()=>tr('أرشيف أكتوبر','October archive'),
    accountArchive:()=>tr('أرشيف الحساب','Account archive'),
    maximum:()=>tr('الحد الأقصى في Meta','Meta maximum range'),
    range:()=>tr('فترة Snapchat في المصدر','Snapchat source period'),
    overview:()=>tr('نظرة عامة · Snapchat','Overview · Snapchat')
  };
  const attrWindow=(r)=>r.platform==='snapchat'&&r.periodKind==='range'
    ?tr('إسناد 28 يومًا بعد النقر / يوم بعد الظهور','28-day click / 1-day view attribution'):'';
  const recordValue=(m)=>n(m.value,m.digits)+(m.unit==='%'?'%':m.unit?' '+m.unit:'');
  const recordPeriod=(r)=>'<span class="record-period-kind">'+e(periodKinds[r.periodKind]())+'</span><span class="record-period-range" dir="ltr">'+e(r.period.join(' — '))+'</span>';
  const recordFrom=(id)=>[...(data.recentCampaignCases||[]),...(data.commerceCases||[]),...(data.accountSpendPortfolio?.cases||[]),...(data.snapchatSpendReferences||[])].find(x=>x.id===id);
  function openRecord(id){
    const r=recordFrom(id);if(!r)return;
    const badge=r.platform==='snapchat'?'SNAPCHAT ADS':'META ADS';
    const pictures=r.images||[];
    const originalLinks=pictures.map((im,i)=>`<a class="source-link" href="${safeUrl(im.src)}" target="_blank" rel="noopener noreferrer">${e(tr('فتح اللقطة الأصلية','Open original screenshot')+(r.images.length>1?' '+(i+1):''))} ↗</a>`).join('');
    showViewer(loc(r.title),badge+' / '+recordCategories[r.category](),`<div class="record-view-header">${recordPeriod(r)}${attrWindow(r)?`<span class="record-window">${e(attrWindow(r))}</span>`:''}</div>
      ${chips(r.metrics.map(m=>({value:recordValue(m),label:m.label})))}
      <p class="record-detail-note">${e(loc(r.note))}</p>${r.source?`<p class="source-note">${tr('المصدر:','Source:')} ${e(loc(r.source))}</p>`:''}
      ${pictures.length?`<div id="viewer-media"></div><div class="document-source-actions">${originalLinks}</div>`:''}`);
    if(pictures.length)setupMedia(pictures.map((im,i)=>({type:'image',src:im.src,alt:tr('لقطة المصدر — ','Source screenshot — ')+loc(r.title)+(r.images.length>1?' '+(i+1):'')})));
  }
  function recordCard(r){
    const main=r.metrics[0],sub=r.metrics.slice(1,3);
    const sourcePreview=r.sourcePreview&&r.images?.[0]
      ?`<span class="snap-reference-thumb"><img src="${safeUrl(r.images[0].src)}" alt="" loading="lazy" decoding="async"></span>
        <span class="snap-reference-status ${r.countedInDashboard?'included':''}">${r.countedInDashboard?tr('معتمد في ملخص الإنفاق','Included in spend summary'):tr('مرجع لفترة متداخلة','Reference for overlapping dates')}</span>`:'';
    return `<button class="record-card record-${r.platform==='snapchat'?'snap':'meta'}" type="button" data-record="${e(r.id)}">
      <span class="record-card-top"><span dir="ltr" class="record-platform"><i aria-hidden="true"></i>${r.platform==='snapchat'?'Snapchat Ads':'Meta Ads'}</span><span class="record-category">${e(recordCategories[r.category]())}</span></span>
      ${sourcePreview}
      <span class="record-title"><bdi>${e(loc(r.title))}</bdi></span>
      <span class="record-primary"><strong dir="ltr">${e(recordValue(main))}</strong><span>${e(loc(main.label))}</span></span>
      <span class="record-secondary">${sub.map(m=>`<span><b dir="ltr">${e(recordValue(m))}</b><small>${e(loc(m.label))}</small></span>`).join('')}</span>
      <span class="record-card-footer"><span class="record-period">${recordPeriod(r)}</span><span class="record-arrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12 12 4m-6 0h6v6"/></svg></span><span class="sr-only">${r.images?.length?tr('معاينة المصدر','Inspect evidence'):tr('عرض تفاصيل العينة','View sample details')}</span></span>
    </button>`;
  }
  function bindRecords(root){
    $$('[data-record]',root).forEach(b=>b.addEventListener('click',()=>openRecord(b.dataset.record)));
  }
  function renderCrossPlatformDashboard(){
    const root=$('#cross-platform-dashboard'), rows=data.crossPlatformDashboard;
    if(!root||!rows)return;
    const references=data.snapchatSpendReferences||[];
    const sum=k=>rows.reduce((a,r)=>a+(r[k]||0),0);
    const currencies=['EGP','SAR','USD','Riyal'];
    const money=r=>currencies.filter(c=>r.spend[c]!=null).map(c=>(r.name==='Google Ads'?'≈ ':'')+n(r.spend[c],2)+' '+c);
    const totals=currencies.map(c=>n(rows.reduce((a,r)=>a+(r.spend[c]||0),0),2)+' '+c);
    const item=(label,value,detail)=>`<div class="cross-kpi"><span>${label}</span><strong dir="ltr">${value}</strong>${detail?`<small>${detail}</small>`:''}</div>`;
    root.innerHTML=`<p class="eyebrow" dir="ltr">CROSS-PLATFORM / PERFORMANCE DASHBOARD</p><h3>${tr('ملخص الأداء عبر جميع المنصات','Cross-platform performance overview')}</h3>
      <p class="account-spend-note">${tr('إجماليات البيانات المتاحة من الحسابات والعينات المثبتة؛ فترات مختلفة وليست تغطية كاملة لكل الحسابات.','Available account and screenshot totals; mixed reporting periods, not full account coverage.')}</p>
      <div class="cross-grid">
      ${item(tr('إجمالي الإنفاق المتاح','Available ad spend'),totals.map(x=>'<span>'+x+'</span>').join(''),tr('عملات منفصلة؛ يتضمن أرقام Google المقربة؛ TikTok تقدير إضافي أدناه','Separate currencies; includes rounded Google amounts; TikTok estimate below'))}
      ${item(tr('إجمالي مرات الظهور','Total impressions'),'≈ '+n(sum('impressions')+sum('impressionsEstimate')),tr('يشمل تقدير TikTok وأرقام Google المقربة','Includes TikTok estimate and rounded Google figures'))}
      ${item(tr('إجمالي مشاهدات الفيديو','Video views'),'≈ '+n(sum('views')),tr('تعريفات المشاهدة تختلف بين المنصات','View definitions differ across platforms'))}
      ${item(tr('إجمالي الليدز المتاحة','Available leads'),n(sum('leads')),'')}
      ${item(tr('إجمالي بدايات المحادثات','Conversation starts'),n(sum('messages')),tr('Meta فقط؛ ليست عدد الرسائل الفردية','Meta only; not individual messages'))}
      </div><h4>${tr('الإنفاق حسب المنصة','Spend by platform')}</h4>
      <div class="cross-platforms">${rows.map(r=>{
        const values=money(r);
        return `<article class="cross-kpi"><b dir="ltr">${e(r.name)}</b><strong class="platform-spend-stack" dir="ltr">${(values.length?values:['≈ '+n(r.estimate,2)+' SAR']).map(v=>`<span>${e(v)}</span>`).join('')}</strong><small>${e(loc(r.note))}</small>${r.references?.length?`<a class="snap-reference-jump" href="#snapchat-spend-references">${tr('عرض اللقطات المرجعية ↓','See reference screenshots ↓')}</a>`:''}</article>`;
      }).join('')}</div>
      <p class="account-spend-note">${tr('الإنفاق التقديري الإضافي لـ TikTok:','Additional estimated TikTok spend:')} <b dir="ltr">≈ ${n(sum('estimate'),2)} SAR</b> · ${tr('إجمالي SAR شاملاً التقدير:','SAR including estimate:')} <b dir="ltr">≈ ${n(rows.reduce((a,r)=>a+(r.spend.SAR||0),0)+sum('estimate'),2)} SAR</b>. ${tr('البيانات غير المتاحة لا تعني صفراً؛ لا يمكن قياس الوصول الفريد عبر المنصات من هذه العينات.','Unavailable data is not zero; unique cross-platform reach cannot be measured from these samples.')}</p>
      ${references.length?`<section id="snapchat-spend-references" class="snap-reference-section" aria-labelledby="snapchat-spend-title">
        <div class="snap-reference-head"><h4 id="snapchat-spend-title">${tr('لقطات مرجعية لإنفاق سناب شات','Snapchat spend references')}</h4>
        <p>${tr('افتح أي لقطة لعرض الفترة والأرقام كما تظهر في مدير الإعلانات.','Open either screenshot to inspect its period and Ads Manager figures.')}</p></div>
        <div class="snap-reference-grid">${references.map(recordCard).join('')}</div></section>`:''}`;
    if(references.length)bindRecords(root);
  }
  function renderSpendPortfolio(){
    const root=$('#account-spend'),snapshot=data.accountSpendPortfolio;
    if(!root)return;
    if(!snapshot){root.hidden=true;return;}
    root.hidden=false;
    const account=snapshot.accounts.find(item=>item.id===state.spendAccount)||snapshot.accounts[0];
    const controls=$('#account-spend-choices');
    controls.setAttribute('aria-label',tr('الحسابات الإعلانية','Ad accounts'));
    $('#account-spend-range').innerHTML=`<span>${e(loc(snapshot.periodLabel))}</span><strong dir="ltr"><time datetime="${e(snapshot.from)}">${e(snapshot.from)}</time> — <time datetime="${e(snapshot.to)}">${e(snapshot.to)}</time></strong>`;
    controls.innerHTML=snapshot.accounts.map(item=>`<button type="button" data-spend-account="${e(item.id)}" aria-pressed="${item.id===account.id}" aria-controls="account-spend-cases">
      <bdi>${e(loc(item.title))}</bdi><strong dir="ltr">${n(item.spend,2)} <span>${e(item.currency)}</span></strong>
      ${item.alias?`<small dir="ltr">${e(item.alias)}</small>`:''}
    </button>`).join('');
    $$('[data-spend-account]',controls).forEach(button=>button.addEventListener('click',()=>{
      state.spendAccount=button.dataset.spendAccount;renderSpendPortfolio();
      $('#account-spend-choices [aria-pressed="true"]')?.focus({preventScroll:true});
    }));
    const samples=account.samples.map(recordFrom).filter(Boolean);
    $('#account-spend-selection').innerHTML=`<h4>${tr('عينات حملات','Campaign samples')} · <bdi>${e(loc(account.title))}</bdi></h4>
      <p>${e(tr(n(samples.length)+' عينات · لكل عينة فترتها',n(samples.length)+' samples · each with its own period'))}</p>`;
    const grid=$('#account-spend-cases');
    grid.innerHTML=samples.map(recordCard).join('');
    bindRecords(grid);
  }
  const registryObjectives={
    engagement:()=>tr('تفاعل','Engagement'),
    leads:()=>tr('عملاء محتملون','Leads'),
    sales:()=>tr('مبيعات','Sales')
  };
  const registryStatus=(key)=>key==='active'?tr('نشطة','Active'):key==='paused'?tr('متوقفة','Paused'):tr('غير متاحة','Unavailable');

  function renderRegistry({updateOptions=true}={}){
    const snapshot=data.campaignRegistry,section=$('#campaign-register');
    if(!snapshot){section.hidden=true;return;}
    section.hidden=false;
    const {campaigns,accounts,accountsReviewed,from,through}=snapshot;
    const filters=$('#registry-account');
    const labels=new Map(accounts.map(a=>[a.id,loc(a.label)]));
    const otherCount=accountsReviewed-accounts.length;
    const otherLabel=tr('الحسابات الأخرى ('+n(otherCount)+')','Other accounts ('+n(otherCount)+')');
    $('#registry-period').textContent=tr('بدء الحملات: ','Campaign starts: ')+displayDay(from)+' – '+displayDay(through,true);
    const summaries=[
      [campaigns.length,tr('حملات يبدأ سجلها في الفترة','Campaigns with a start in range')],
      [new Set(campaigns.map(c=>c.account)).size,tr('حسابات ظهرت لها حملات','Accounts with new starts')],
      [accountsReviewed,tr('حسابات Meta تمت مراجعتها','Meta accounts reviewed')]
    ];
    $('#registry-summary').innerHTML=summaries.map(([value,label])=>`<div><strong dir="ltr">${n(value)}</strong><span>${e(label)}</span></div>`).join('');
    if(updateOptions){
      filters.innerHTML=`<option value="all">${tr('كل الحسابات','All accounts')}</option>${accounts.map(a=>`<option value="${e(a.id)}">${e(loc(a.label))}</option>`).join('')}${otherCount?`<option value="other">${e(otherLabel)}</option>`:''}`;
      filters.value=state.registryAccount;
    }
    const rows=campaigns.filter(c=>state.registryAccount==='all'||c.account===state.registryAccount);
    $('#registry-filter-count').textContent=countCopy(rows.length,campaigns.length,'حملات','campaigns');
    const headings=[tr('الحملة / الحساب','Campaign / Account'),tr('البدء المقرر','Scheduled start'),tr('الهدف','Objective'),tr('حالة المصدر','Source status')];
    const content=rows.map(c=>{
      const status=registryStatus(c.status);
      return `<li class="registry-row"><span class="registry-campaign"><strong><bdi>${e(c.name)}</bdi></strong><small><bdi>${e(labels.get(c.account))}</bdi></small></span>
        <span class="registry-field"><small>${e(headings[1])}</small><time datetime="${e(c.start)}">${e(displayDay(c.start))}</time></span>
        <span class="registry-field"><small>${e(headings[2])}</small><span>${e(registryObjectives[c.objective]?.()||c.objective)}</span></span>
        <span class="registry-field"><small>${e(headings[3])}</small><span class="registry-state ${c.status==='active'?'is-active':''}"><i aria-hidden="true"></i>${e(status)}</span></span></li>`;
    }).join('');
    $('#registry-results').innerHTML=content?`<div class="registry-heading registry-row" aria-hidden="true">${headings.map(h=>`<span>${e(h)}</span>`).join('')}</div><ul class="registry-list" role="list">${content}</ul>`:
      `<p class="registry-empty">${tr('لم يظهر في المصدر بدء حملة لهذا الاختيار خلال الفترة.','No campaign start was returned for this selection in this date range.')}</p>`;
  }
  function renderCommerceStatus(){
    const registry=data.campaignRegistry,root=$('#commerce-status');
    const hirs=registry?.campaigns.find(c=>c.id===registry.commerceHighlight);
    if(!root||!hirs)return;
    root.innerHTML=`<article class="commerce-status-card commerce-status-meta" ${state.commercePlatform==='snapchat'?'hidden':''}>
      <span class="record-platform" dir="ltr"><i aria-hidden="true"></i>Meta Ads</span>
      <h3>${tr('حِرص · أحدث حملة مبيعات في السجل','Hirs · Latest sales campaign in the register')}</h3>
      <p><bdi>${e(hirs.name)}</bdi> · <time datetime="${e(hirs.start)}">${e(displayDay(hirs.start,true))}</time> · ${e(registryStatus(hirs.status))}</p>
      <a class="source-link" href="#account-spend" id="commerce-account-spend">${tr('إجمالي إنفاق Meta وعينات حِرص','Hirs Meta spend and campaign samples')} ↗</a>
    </article><article class="commerce-status-card commerce-status-snap" ${state.commercePlatform==='meta'?'hidden':''}>
      <span class="record-platform" dir="ltr"><i aria-hidden="true"></i>Snapchat Ads</span>
      <h3>${tr('أداء موثّق باللقطات','Performance in saved screenshots')}</h3>
      <p>${tr('أحدث اللقطات المتاحة تنتهي في 22 نوفمبر 2026. لا توجد بيانات أحدث من Snapchat في هذا التحديث.','The latest available screenshots end on 22 November 2026. This update has no newer Snapchat results.')}</p>
    </article>`;
    $('#commerce-account-spend')?.addEventListener('click',()=>{
      state.spendAccount='hirs';renderSpendPortfolio();
    });
  }
  function renderRecentCampaigns(){
    const grid=$('#recent-campaign-grid');if(!grid)return;
    grid.innerHTML=(data.recentCampaignCases||[]).map(recordCard).join('');
    bindRecords(grid);
  }
  function renderCommerce(){
    const all=data.commerceCases||[],grid=$('#commerce-grid'),filter=$('#commerce-objective');
    if(!grid||!filter)return;
    renderCommerceStatus();
    $('#commerce-platforms').setAttribute('aria-label',tr('منصة الإعلان','Ad platform'));
    renderFilters('#commerce-platforms',[['all','كل المنصات','All platforms'],['meta','Meta Ads','Meta Ads'],['snapchat','Snapchat Ads','Snapchat Ads']],state.commercePlatform,key=>{
      state.commercePlatform=key;state.commerceAll=false;renderCommerce();
      $(`#commerce-platforms [data-filter="${key}"]`)?.focus({preventScroll:true});
    });
    const byPlatform=all.filter(c=>state.commercePlatform==='all'||c.platform===state.commercePlatform);
    const options=[...new Set(byPlatform.map(c=>c.category))];
    if(state.commerceObjective!=='all'&&!options.includes(state.commerceObjective))state.commerceObjective='all';
    filter.innerHTML=`<option value="all">${tr('كل النتائج','All results')}</option>`+options.map(k=>`<option value="${e(k)}">${e(recordCategories[k]())}</option>`).join('');
    filter.value=state.commerceObjective;
    const filtered=byPlatform.filter(c=>state.commerceObjective==='all'||c.category===state.commerceObjective);
    const shown=state.commerceAll?filtered:filtered.slice(0,6);
    grid.innerHTML=shown.map(recordCard).join('');
    bindRecords(grid);
    $('#commerce-count').textContent=countCopy(shown.length,filtered.length,'عينة','samples');
    $('#commerce-more').hidden=filtered.length<=6;
    $('#commerce-more').firstElementChild.textContent=toggleLabel(state.commerceAll,'عرض كل العينات','Show all samples');
  }

  function openProject(id){
    const p=data.projects[id];if(!p)return;
    const cases=data.performanceCases.filter(c=>c.project===id);
    const related=data.documents.filter(d=>(p.documents||[]).includes(d.id));
    showViewer(loc(p.title),loc(p.category),`<div id="viewer-media"></div><div class="tag-list">${p.tags.map(x=>`<span>${e(x)}</span>`).join('')}</div><div class="project-description"><div><h3>${tr('فكرة المشروع','The project')}</h3><p>${e(loc(p.scope))}</p></div><div><h3>${tr('نطاق العمل','Scope of work')}</h3><ul>${(loc(p.contribution)||[]).map(x=>`<li>${e(x)}</li>`).join('')}</ul></div></div>${cases.map(c=>`<section class="related-plans"><h3>${e(loc(c.title))}</h3>${chips(c.metrics)}<p class="source-note">${e(loc(c.note))}</p></section>`).join('')}${related.length?`<section class="related-plans"><h3>${tr('خطط مرتبطة بالمشروع','Related plans')}</h3>${related.map(d=>`<button type="button" data-plan="${e(d.id)}">${e(loc(d.title))} ↗</button>`).join('')}</section>`:''}<a class="source-link" href="https://wa.me/201020969108?text=${encodeURIComponent(tr('أرغب في مناقشة مشروع مشابه لـ ','I’d like to discuss a project similar to ')+loc(p.title))}" target="_blank" rel="noopener noreferrer">${tr('نناقش مشروعك؟','Let’s discuss your project')} ↗</a>`);
    setupMedia(p.media);
    if(p.campaignEvidence?.length){
      const cards=p.campaignEvidence.map(recordFrom).filter(Boolean);
      $('#viewer-body').insertAdjacentHTML('beforeend',`<section class="related-plans"><h3>${tr('حملات مرتبطة بالمشروع','Related campaign evidence')}</h3>${cards.map(c=>`<button type="button" data-record="${e(c.id)}">${e(loc(c.title))} ↗</button>`).join('')}</section>`);
      bindRecords($('#viewer-body'));
    }
    if(p.relatedSection==='ecommerce'){
      $('#viewer-body').insertAdjacentHTML('beforeend',`<div><a class="source-link" id="view-commerce-link" href="#ecommerce">${tr('شاهد عينات حملات المتاجر','Browse e-commerce campaign samples')} ↗</a></div>`);
      $('#view-commerce-link').addEventListener('click',()=>viewer.close());
    }

    if(p.socialPage)$('#viewer-body').insertAdjacentHTML('beforeend',`<a class="source-link" href="${safeUrl(p.socialPage)}" target="_blank" rel="noopener noreferrer">${tr('استعرض أعمال الصفحة','Explore the Facebook page')} ↗</a>`);
    const relatedProjects=(p.relatedProjects||[]).map(key=>data.projects[key]).filter(Boolean);
    if(relatedProjects.length){
      $('#viewer-body').insertAdjacentHTML('beforeend',`<section class="related-plans"><h3>${tr('أعمال أخرى للمشروع','More from this project')}</h3>${relatedProjects.map(item=>`<button type="button" data-related-project="${e(item.id)}">${e(loc(item.title))} ↗</button>`).join('')}</section>`);
      $$('[data-related-project]',viewer).forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.relatedProject)));
    }
    (p.postLinks||[]).forEach(link=>$('#viewer-body').insertAdjacentHTML('beforeend',`<a class="source-link" href="${safeUrl(link.url)}" target="_blank" rel="noopener noreferrer">${e(loc(link.label))} ↗</a>`));
    $$('[data-plan]',viewer).forEach(btn=>btn.addEventListener('click',()=>openPlan(btn.dataset.plan)));
  }
  function openVideo(id){const v=data.videoSamples.find(v=>v.id===id);if(!v)return;showViewer(loc(v.title),loc(v.format) || 'AI VIDEO / AG',`<div id="viewer-media"></div><a class="source-link" href="#work" id="related-project">${tr('استعرض المشروع كاملًا','Explore the full project')} ↗</a>`);setupMedia([{type:'video',src:v.src,poster:v.poster,alt:v.title}]);$('#related-project').addEventListener('click',evt=>{evt.preventDefault();openProject(v.project);});}
  function openEvidence(id){
    const r=allEvidence().find(r=>r.id===id);if(!r)return;
    showViewer(loc(r.title),r.platform.toUpperCase()+' / PERFORMANCE EVIDENCE',`<div id="viewer-media"></div>${chips(r.metrics)}<p class="source-note">${e(loc(r.note))}</p><p class="source-note evidence-period" dir="${r.period?.length?'ltr':'auto'}">${e(periodText(r))}</p>`);
    setupMedia((r.images||[{src:r.src}]).map(i=>({type:'image',src:i.src,alt:r.title})));
  }
  function renderDocumentBlock(block){
    if(block.type==='heading')return `<h3>${e(block.text)}</h3>`;
    if(block.type==='table'){
      const rows=Array.isArray(block.rows)?block.rows:[];
      return `<div class="table-wrap"><table><tbody>${rows.map((row,i)=>`<tr>${(Array.isArray(row)?row:[row]).map(cell=>`<${i?'td':'th'}>${e(cell)}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return `<p>${e(block.text)}</p>`;
  }
  let documentContentPromise;
  function loadDocumentContent(){
    if(window.AHMED_PORTFOLIO_DOCUMENT_CONTENT)return Promise.resolve(window.AHMED_PORTFOLIO_DOCUMENT_CONTENT);
    if(!documentContentPromise){
      documentContentPromise=new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='document-content.js?v=20261122';
        script.onload=()=>{
          const content=window.AHMED_PORTFOLIO_DOCUMENT_CONTENT;
          if(!content){documentContentPromise=null;reject(new Error('Document content bundle is invalid'));return;}
          resolve(content);
        };
        script.onerror=()=>{documentContentPromise=null;reject(new Error('Document content bundle could not be loaded'));};
        document.head.append(script);
      });
    }
    return documentContentPromise;
  }
  async function openPlan(id){
    const doc=data.documents.find(d=>d.id===id);if(!doc)return;
    let documentBlocks=doc.blocks;
    if(!Array.isArray(documentBlocks)&&doc.format==='DOCX'){
      try{
        const documentContent=await loadDocumentContent();
        documentBlocks=documentContent[id];
        if(!Array.isArray(documentBlocks))throw new Error(`Missing document content: ${id}`);
      }catch(error){
        console.error('Document content:',error);
        showToast(tr('تعذر تحميل تفاصيل الخطة. حاول مرة أخرى','Could not load plan details. Please try again'));
        return;
      }
    }
    const blocks=(documentBlocks||[]).map(renderDocumentBlock).join('');
    showViewer(loc(doc.title),`${doc.brand||'CONTENT STRATEGY'} / ${doc.format}`,`<p class="source-note">${e(loc(doc.description))}</p><a class="source-link" href="${safeUrl(doc.viewPdf||doc.src)}" target="_blank" rel="noopener noreferrer">${doc.summaryOnly?tr('اقرأ ملخص الخطة','Read the plan brief'):doc.visualPlan?tr('افتح اللوحة بالحجم الكامل','Open storyboard at full size'):doc.webEdition?tr('افتح خطة المحتوى','Open the content calendar'):tr('افتح الملف كاملًا','Open the complete file')} ↗</a> ${doc.summaryOnly?'':`<a class="source-link" href="${safeUrl(doc.src)}" download>${doc.webEdition?tr('تنزيل نسخة الخطة','Download the plan copy'):tr('تنزيل الأصل','Download original')} ↙</a>`}<div class="document-pages">${(doc.previews||[]).map((src,i)=>`<img src="${e(src)}" loading="lazy" alt="${e(loc(doc.title)+' — '+tr('صفحة ','page ')+(doc.previewSourcePages?.[i]||i+1))}">`).join('')}</div>${blocks?`<details class="monthly-details"><summary>${tr('قراءة محتوى الخطة بالكامل داخل الموقع','Read the complete plan on this site')}</summary><article class="document-text" dir="rtl" lang="ar">${blocks}</article></details>`:''}${doc.webEdition?'':`<p class="source-note">${tr('تخص العروض والأسعار سياق إعداد الملف','Offers and prices belong to the file’s original preparation context')}</p>`}`);
  }
  function closeViewer(){viewer.close();}
  $('#viewer-close').addEventListener('click',closeViewer);
  viewer.addEventListener('close',()=>{
    // A queued close event must not erase a preview that has just reopened.
    if(viewer.open)return;
    $$('video',viewer).forEach(v=>v.pause());document.body.classList.remove('modal-open');$('#viewer-body').innerHTML='';media=[];
  });
  viewer.addEventListener('click',evt=>{if(evt.target===viewer){const r=viewer.getBoundingClientRect();if(evt.clientX<r.left||evt.clientX>r.right||evt.clientY<r.top||evt.clientY>r.bottom)closeViewer();}});

  // The client reel has a single accessible list and one visual loop copy.
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let clientsPaused = motionPreference.matches;
  function updateClientsMotion(){
    const paused=clientsPaused;
    $('#clients-carousel').dataset.paused=String(paused);
    $('#clients-motion').setAttribute('aria-pressed',String(paused));
    $('#clients-motion').disabled=false;
    $('#clients-motion-icon').textContent=paused?'▷':'Ⅱ';
    $('#clients-motion-label').textContent=paused?tr('تشغيل الحركة','Play motion'):tr('إيقاف الحركة','Pause motion');
  }
  function renderClients(){
    const items=(data.clients||[]).map(client=>`<li class="client-name"><bdi>${e(loc(client))}</bdi><span aria-hidden="true">✦</span></li>`).join('');
    $('#clients-track').innerHTML=`<ul class="clients-group">${items}</ul><ul class="clients-group clients-copy" aria-hidden="true">${items}</ul>`;
    $('#clients-carousel').setAttribute('aria-label',tr('العملاء والمشاريع التي شاركت فيها','Clients we have worked with'));
    $('#about-visual').setAttribute('aria-label',tr('أحمد جابر — استراتيجية وإبداع وأداء','Ahmed Gaber — strategy, creative and performance'));
    updateClientsMotion();
  }
  $('#clients-motion').addEventListener('click',()=>{clientsPaused=!clientsPaused;updateClientsMotion();});
  motionPreference.addEventListener('change',()=>{clientsPaused=motionPreference.matches;updateClientsMotion();observeReveals();});
  const revealPreference=window.matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)');
  const revealObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}});
  },{threshold:0.01,rootMargin:'0px 0px 100px 0px'}):null;
  const canAnimateReveals=()=>revealObserver && revealPreference.matches && !motionPreference.matches;
  function observeReveals(){
    const selector = '.section-top, .service-item, .project-card, .landing-card, .market-row-item, .p-step, .faq-item, .evidence-card, .social-card, .video-card, .plan-card, .about-copy, .about-brand, .contact-layout>div, .contact form, .reveal';
    // Re-rendering filters/languages must not leave detached cards observed.
    revealObserver?.disconnect();
    if(!canAnimateReveals()){
      document.documentElement.classList.remove('motion-ready');
      $$(selector).forEach(el=>el.classList.add('reveal','is-visible'));
      return;
    }
    document.documentElement.classList.add('motion-ready');
    $$(selector).forEach((el,i)=>{
      if(el.classList.contains('is-visible'))return;
      el.classList.add('reveal');
      if(!el.style.getPropertyValue('--reveal-delay')){
        el.style.setProperty('--reveal-delay',`${(i%3)*45}ms`);
      }
      const rect = el.getBoundingClientRect();
      if(rect.top < window.innerHeight + 80 && rect.bottom > -50){
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }
  revealPreference.addEventListener('change',observeReveals);
  // Safety net on scroll for dynamic viewports
  window.addEventListener('scroll',()=>{
    if(!canAnimateReveals()) return;
    const pending = $$('.reveal:not(.is-visible)');
    if(!pending.length) return;
    const vh = window.innerHeight;
    pending.forEach(el=>{
      const r = el.getBoundingClientRect();
      if(r.top < vh + 100 && r.bottom > -50){
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      }
    });
  },{passive:true});
  let scrollQueued=false;
  function updateScrollProgress(){
    const available=document.documentElement.scrollHeight-window.innerHeight;
    const progress=available>0?Math.min(1,Math.max(0,window.scrollY/available)):0;
    $('.scroll-progress').style.transform=`scaleX(${progress})`;
    const header=$('.site-header');
    if(header){
      if(window.scrollY>20){
        header.classList.add('scrolled');
      }else{
        header.classList.remove('scrolled');
      }
    }
    const fabTop=$('#fab-back-top');
    if(fabTop){
      if(window.scrollY>350){
        fabTop.classList.add('visible');
      }else{
        fabTop.classList.remove('visible');
      }
    }
    const navLinks=$$('#navigation a');
    if(navLinks.length){
      const sections=['work','landing-pages','markets','social','reports','services','about','faq'];
      const scrollPos=window.scrollY+140;
      let currentSection='';
      for(const id of sections){
        const sec=document.getElementById(id);
        if(sec && sec.offsetTop<=scrollPos){
          currentSection=id;
        }
      }
      navLinks.forEach(link=>{
        const href=link.getAttribute('href');
        if(href==='#'+currentSection){
          link.classList.add('active');
        }else{
          link.classList.remove('active');
        }
      });
    }
    scrollQueued=false;
  }
  window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScrollProgress);}},{passive:true});
  window.addEventListener('resize',updateScrollProgress);

  function renderAll(){
    if(!data)return;
    document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ar'?'rtl':'ltr';
    $$('[data-t]').forEach(el=>el.innerHTML=state.lang==='ar'?el.dataset.ar:(en[el.dataset.t]||el.dataset.ar));
    const portfolioFile=data.downloads?.portfolio;
    if(portfolioFile)$('#portfolio-file-info').textContent=`DEC 2026 · ${n(portfolioFile.pages)} PAGES · ${(portfolioFile.bytes/1e6).toFixed(1)} MB`;
    $('#language').textContent=state.lang==='ar'?'EN':'عربي';$('#language').setAttribute('aria-label',tr('Switch to English','التبديل إلى العربية'));
    $('#viewer-close').setAttribute('aria-label',tr('إغلاق','Close'));
    $('#campaign-search').placeholder=tr('ابحث باسم الحملة','Search campaign names');$('#campaign-search').setAttribute('aria-label',$('#campaign-search').placeholder);
    const isAr = state.lang === 'ar';
    const heroImg = $('#hero-portrait-img') || $('.personal-portrait img');
    if(heroImg){
      heroImg.alt = isAr ? 'أحمد جابر' : 'Ahmed Gaber';
    }
    const aboutImg = $('#about-portrait-img') || $('.about-portrait img');
    if(aboutImg){
      aboutImg.alt = isAr ? 'صورة أحمد جابر' : 'Photo of Ahmed Gaber';
    }
    const fabWa = $('#fab-whatsapp');
    if(fabWa){
      const waMsg = state.lang==='ar'
        ? 'مرحبًا أحمد، أرغب في مناقشة مشروع'
        : 'Hello Ahmed, I would like to discuss a project';
      fabWa.href = 'https://wa.me/201020969108?text=' + encodeURIComponent(waMsg);
      fabWa.setAttribute('aria-label', tr('تواصل فوري عبر واتساب','Chat on WhatsApp'));
      fabWa.title = tr('تواصل فوري عبر واتساب','Chat on WhatsApp');
    }
    const fabTopBtn = $('#fab-back-top');
    if(fabTopBtn){
      fabTopBtn.setAttribute('aria-label', tr('العودة للأعلى','Back to top'));
      fabTopBtn.title = tr('العودة للأعلى','Back to top');
    }
    renderWork();renderLandingPages();renderMarkets();renderReport();renderCrossPlatformDashboard();renderSpendPortfolio();renderRegistry();renderRecentCampaigns();renderEvidence();renderCommerce();renderVideos();renderPlans();renderServices();renderFaqs();renderSocial();renderClients();observeReveals();
  }
  $$('[data-report-period]').forEach(btn=>btn.addEventListener('click',()=>{state.reportPeriod=btn.dataset.reportPeriod;$('#campaign-search').value='';renderReport();}));
  $('#registry-account').addEventListener('change',evt=>{
    state.registryAccount=evt.currentTarget.value;renderRegistry({updateOptions:false});
  });
  $('#commerce-objective').addEventListener('change',evt=>{state.commerceObjective=evt.currentTarget.value;state.commerceAll=false;renderCommerce();});
  $('#commerce-more').addEventListener('click',()=>{state.commerceAll=!state.commerceAll;renderCommerce();});
  $('#language').addEventListener('click',()=>{state.lang=state.lang==='ar'?'en':'ar';try{localStorage.setItem('ahmed-gaber-lang',state.lang);}catch{}renderAll();});
  $('#menu').addEventListener('click',()=>{const open=$('#navigation').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));});
  $$('a',$('#navigation')).forEach(a=>a.addEventListener('click',()=>{$('#navigation').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');}));
  $('#work-more').addEventListener('click',()=>{state.workAll=!state.workAll;renderWork();});
  $('#video-more').addEventListener('click',()=>{state.videoAll=!state.videoAll;renderVideos();});
  $('#plan-more').addEventListener('click',()=>{state.plansAll=!state.plansAll;renderPlans();});
  $('#evidence-more').addEventListener('click',()=>{state.evidenceAll=!state.evidenceAll;renderEvidence();});
  $('#chart-metric').addEventListener('change',renderChart);
  $('#campaign-search').addEventListener('input',renderCampaigns);
  $('#report-export').addEventListener('click',exportCSV);
  $('#fab-back-top')?.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});});
  $('#brief-form').addEventListener('submit',evt=>{evt.preventDefault();const values=new FormData(evt.currentTarget),service=$('select[name=service] option:checked',evt.currentTarget).textContent;const message=tr('مرحبًا أحمد،\n','Hello Ahmed,\n')+[tr('الاسم: ','Name: ')+values.get('name'),tr('النشاط: ','Business: ')+values.get('business'),tr('الخدمة المطلوبة: ','Service: ')+service,tr('نبذة عن المشروع: ','Project brief: ')+values.get('brief')].join('\n');window.open('https://wa.me/201020969108?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');});
  $('#year').textContent=new Date().getFullYear();

  function showToast(message){
    let toast=$('#portfolio-toast');
    if(!toast){
      toast=document.createElement('div');
      toast.id='portfolio-toast';
      toast.className='portfolio-toast';
      toast.setAttribute('role','status');
      toast.setAttribute('aria-live','polite');
      document.body.appendChild(toast);
    }
    toast.textContent=message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer=setTimeout(()=>toast.classList.remove('show'),2800);
  }

  $$('[data-copy]').forEach(btn=>{
    btn.addEventListener('click',async()=>{
      const val=btn.dataset.copy;
      try{
        await navigator.clipboard.writeText(val);
        const msg=val.includes('@')?tr('تم نسخ البريد الإلكتروني بنجاح ✓','Email copied to clipboard ✓'):tr('تم نسخ رقم الهاتف بنجاح ✓','Phone number copied ✓');
        showToast(msg);
        btn.classList.add('copied');
        setTimeout(()=>btn.classList.remove('copied'),1800);
      }catch{
        showToast(val);
      }
    });
  });

  $$('.share-trigger').forEach(btn=>{
    btn.addEventListener('click',async()=>{
      const shareData={
        title:'أحمد جابر | Media Buyer & AI Creative Specialist',
        text:tr('أحمد جابر — ميديا باير وأخصائي إنتاج إبداعي بالذكاء الاصطناعي','Ahmed Gaber — Media Buyer & AI Creative Specialist'),
        url:window.location.href.split('#')[0]
      };
      if(navigator.share){
        try{await navigator.share(shareData);}catch{}
      }else{
        try{
          await navigator.clipboard.writeText(shareData.url);
          showToast(tr('تم نسخ رابط الموقع بنجاح ✓','Portfolio link copied to clipboard ✓'));
        }catch{
          showToast(shareData.url);
        }
      }
    });
  });
  // The synchronized bundle avoids a second large content download on mobile and supports file URLs.
  const bundledData=window.AHMED_PORTFOLIO_DATA;
  const validContent=value=>value && value.projects && Array.isArray(value.documents) && Array.isArray(value.reports?.accounts);
  async function loadContent(){
    if(validContent(bundledData))return bundledData;
    try{
      const response=await fetch('content.json?v=20261208e',{cache:'no-cache'});
      if(!response.ok)throw new Error('Content unavailable');
      const value=await response.json();
      if(!validContent(value))throw new Error('Invalid portfolio content');
      return value;
    }catch(error){
      if(validContent(bundledData))return bundledData;
      throw error;
    }
  }
  loadContent().then(value=>{
    data=value;renderAll();window.PORTFOLIO_READY=true;
    $('#load-error').hidden=true;
    const anchor=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(anchor)requestAnimationFrame(()=>anchor.scrollIntoView({behavior:'instant',block:'start'}));
  }).catch(err=>{console.error('Portfolio content:',err);$('#load-error').hidden=false;});
})();
