function getInsightCategoryIcon(label){
  if(CATEGORY_ICONS[label]) return CATEGORY_ICONS[label];
  if(INCOME_ICONS[label]) return INCOME_ICONS[label];
  if(EXPENSE_TREE[label]?.icon) return EXPENSE_TREE[label].icon;
  for(const catNode of Object.values(EXPENSE_TREE)){
    for(const [subName, subNode] of Object.entries(catNode.sub||{})){
      if(subName===label) return subNode.icon||catNode.icon||'category';
      for(const [leafName, leafNode] of Object.entries(subNode.sub||{})){
        if(leafName===label) return leafNode.icon||subNode.icon||catNode.icon||'category';
      }
    }
  }
  return 'category';
}
function setInsightsTab(tab,preserveDetailFilter=false){
  reportsView=tab==='categories'?'spending':['overview','spending','groceries','accounts'].includes(tab)?tab:'overview';
  document.getElementById('v-hist').dataset.reportsView=reportsView;
  document.querySelectorAll('[data-insights-tab]').forEach((button)=>{
    const selected=button.dataset.insightsTab===reportsView;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-selected',String(selected));
    button.tabIndex=selected?0:-1;
  });
  if(reportsView!=='spending') histSF='All';
  document.getElementById('reportsOverviewPanel').hidden=reportsView!=='overview';
  document.getElementById('reportsCategoriesPanel').hidden=reportsView!=='spending';
  document.getElementById('reportsAccountsPanel').hidden=reportsView!=='accounts';
  document.getElementById('reportsGroceriesPanel').hidden=reportsView!=='groceries';
  const search=document.getElementById('hSrch');
  const count=document.getElementById('hCnt');
  if(search?.parentElement) search.parentElement.hidden=['spending','accounts','groceries'].includes(reportsView);
  if(count) count.hidden=['spending','accounts','groceries'].includes(reportsView);
  const groceryLink=document.getElementById('insightsGroceryLink');
  const monthSwitch=document.querySelector('.reports-month-switch');
  if(monthSwitch) monthSwitch.hidden=reportsView==='groceries';
  const reportContent={
    spending:['insightsBreakdownSection','insightsGroceryLink'],
    accounts:['insightsPaymentSection','insightsPaidBySection']
  };
  Object.values(reportContent).flat().forEach(id=>{
    document.getElementById(id).hidden=!(reportContent[reportsView]||[]).includes(id);
  });
  if(!preserveDetailFilter) insightCategoryFilter=null;
  renderHist();
  if(reportsView==='groceries') renderGroceries();
}
function openInsightCategory(key, label, mode='Expense'){
  const listFilter=getSessionCategoryFilterType(mode);
  const selectedInsightMonth=new Date(budgetCursor.getFullYear(),budgetCursor.getMonth(),1);
  sessionCursor=new Date(selectedInsightMonth);
  const filterEl=document.getElementById('txFilter');
  const searchEl=document.getElementById('txSearch');
  if(filterEl){filterEl.value=listFilter;if(typeof syncCustomSelect==='function')syncCustomSelect(filterEl);}
  if(searchEl) searchEl.value='';
  sessionCategoryFilter={key,label,mode};
  openListSessions();
  sessionCursor=new Date(selectedInsightMonth);
  if(filterEl){filterEl.value=listFilter;if(typeof syncCustomSelect==='function')syncCustomSelect(filterEl);}
  sessionCategoryFilter={key,label,mode};
  renderSessions();
}
function clearSessionCategoryFilter(){
  sessionCategoryFilter=null;
  const filterEl=document.getElementById('txFilter');
  if(filterEl){filterEl.value='all';if(typeof syncCustomSelect==='function')syncCustomSelect(filterEl);}
  renderSessions();
  toast('Category filter cleared');
}
function clearSessionDateFilter(){
  sessionDateFilter=null;
  selectedCalendarDate=null;
  renderSessions();
  renderCalendarView();
}
function clearInsightCategoryFilter(){
  insightCategoryFilter=null;
  renderHist();
}
function openInsightsCategories(){
  setInsightsTab('categories');
}
function openReportCategory(button){
  const name=button?.dataset.category||'';
  openInsightCategory(name,name,'Expense');
}
function formatInsightCounts(parts){
  return parts.filter(part=>part.count>0).map(part=>`${part.count} ${part.label}`).join(' · ') || 'No matching transactions';
}
function listCountLabel(count,label){
  return `${count} ${label}`;
}
const INSIGHT_COLOR_PALETTE=[
  '#7C3AED','#F59E0B','#EA580C','#EC4899','#14B8A6','#2563EB',
  '#16A34A','#DC2626','#0891B2','#6B14BD','#CA8A04','#DB2777',
  '#0D9488','#4F46E5','#65A30D','#C2410C','#0284C7','#BE123C',
  '#059669','#A855F7','#D97706','#0F766E','#B91C1C','#1D4ED8'
];
const INSIGHT_COLORS={
  Finance:'#1842b4',
  'Food & Drinks':'#cf4217',
  Groceries:'#2E7D32',
  Health:'#eb1414',
  Home:'#92400E',
  Entertainment:'#490bda',
  Others:'#404a59',
  Transport:'#007580',
  Vehicle:'#b3003b',
  Salary:'#15803D',
  Business:'#1E40AF',
  Interest:'#0891B2',
  Dividends:'#7C3AED',
  Gifts:'#e69100',
  Refunds:'#0D9488',
  Rewards:'#CA8A04',
  Coupons:'#EA580C',
  Transfer:'#4F46E5',
  Sent:'#DC2626',
  Receive:'#16A34A',
  Rent:'#006699',
  Bills:'#005580',
  'Mobile Recharge':'#096C9A',
  Electricity:'#E6660E',
  Water:'#35A7F2',
  WiFi:'#2920DF',
  DTH:'#6B14BD',
  Gas:'#DC2626',
  Fuel:'#e60000',
  Travel:'#339966',
  Restaurant:'#EA580C',
  'Street Food':'#22C55E',
  'Tiffin Center':'#CA8A04',
  'Food Center':'#64748B',
  Fruits:'#E11D48',
  Snacks:'#EF6C00',
  Frozen:'#38BDF8',
  Beverages:'#10B981',
  Bakery:'#B45309',
  Shopping:'#AFB42B',
  'Personal Care':'#F472B6',
  Medical:'#EF4444',
  Insurance:'#0F766E',
  Service:'#64748B',
  Repairs:'#B91C1C',
  Parking:'#475569',
  Toll:'#0369A1',
  Washing:'#06a9c6',
  Furniture:'#92400E',
  Appliances:'#1D4ED8',
  Maintenance:'#65A30D',
  'Cleaning Help':'#059669',
  Decor:'#A855F7',
  EMI:'#BE123C',
  Investments:'#16A34A',
  Savings:'#15803D',
  'Bank Charges':'#475569',
  Misc:'#64748B',
  Custom:'#0F172A'
};
function getInsightColor(label, fallback, index=0){
  const normalized=String(label||'').trim();
  return INSIGHT_COLORS[normalized]
    || CCOLOR[normalized]
    || CCOLOR[getCategoryLabel(normalized)||'']
    || fallback
    || INSIGHT_COLOR_PALETTE[index%INSIGHT_COLOR_PALETTE.length];
}
function tintHex(hex, whiteMix=0.86){
  if(!hex||hex[0]!=='#') return '#F3F6F4';
  const h=hex.replace('#','');
  const r=parseInt(h.slice(0,2),16), g=parseInt(h.slice(2,4),16), b=parseInt(h.slice(4,6),16);
  const mix=v=>Math.round(v+(255-v)*whiteMix);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}
function colorHashIndex(str, len){
  let h=5381;
  for(let i=0;i<str.length;i++) h=((h<<5)+h)^str.charCodeAt(i);
  return Math.abs(h)%Math.max(len,1);
}
const ICON_FG={
  receipt_long:'#DB2777',tv:'#7C3AED',electric_bolt:'#EA580C',propane_tank:'#DC2626',mobile:'#096C9A',
  water_drop:'#35A7F2',wifi:'#2920DF',account_balance:'#1D4ED8',account_balance_wallet:'#15803D',
  atm:'#475569',gavel:'#B91C1C',sms:'#0891B2',credit_card:'#BE123C',home:'#92400E',
  directions_car:'#CA8A04',trending_up:'#16A34A',request_quote:'#0F766E',currency_bitcoin:'#F59E0B',
  savings:'#15803D',diamond:'#D97706',finance:'#2563EB',candlestick_chart:'#7C3AED',
  health_and_safety:'#0F766E',restaurant:'#EA580C',bakery_dining:'#B45309',local_bar:'#10B981',
  japanese_curry:'#64748B',ac_unit:'#38BDF8',avocado_bean:'#E11D48',cookie:'#E6660E',
  fastfood:'#22C55E',breakfast_dining:'#CA8A04',shopping_cart:'#16A34A',child_care:'#E07B7B',
  local_drink:'#378ADD',nutrition:'#8A5A2F',household_supplies:'#83827c',set_meal:'#A32D2D',
  oil_barrel:'#D9A422',category:'#64748B',grain:'#9A6B2F',blender:'#B06F3B',wheat:'#B9985B',
  kebab_dining:'#C94B2C',sanitizer:'#D4537E',grocery:'#639922',medical_services:'#EF4444',
  favorite:'#DB2777',local_hospital:'#DC2626',kitchen:'#1D4ED8',cleaning_services:'#059669',
  wall_art:'#A855F7',chair:'#92400E',home_repair_service:'#65A30D',handyman:'#B91C1C',
  movie:'#8B5CF6',shopping_bag:'#D946EF',devices:'#2563EB',electrical_services:'#D97706',redeem:'#DB2777',spa:'#F472B6',
  edit_note:'#0F172A',more_horiz:'#64748B',apartment:'#7C3AED',commute:'#14B8A6',bus_railway:'#339966',
  moped:'#F59E0B',local_gas_station:'#F59E0B',verified_user:'#0F766E',local_parking:'#475569',
  car_repair:'#B91C1C',build_circle:'#64748B',toll:'#0369A1',local_car_wash:'#06B6D4',
  payments:'#DC2626',business_center:'#1E40AF',percent:'#0891B2',currency_exchange:'#0D9488',
  workspace_premium:'#CA8A04',local_activity:'#EA580C',swap_horiz:'#4F46E5',lightbulb:'#CA8A04',
  lock:'#2563EB',backup:'#0D9488',monitoring:'#7C3AED',add:'#16A34A',restore:'#15803D',
  dashboard:'#16A34A',settings:'#64748B',qr_code:'#3c0d8c',payment_card:'#BE123C',subscriptions:'#7C3AED',
  arrow_downward:'#16A34A',arrow_upward:'#DC2626',store:'#B45309'
};
const OPTION_ICON_COLORS={
  Account:{bg:'#E4ECFB',fg:'#2457C5'},
  'Bank Account':{bg:'#E4ECFB',fg:'#2457C5'},
  Cash:{bg:'#FBF0D2',fg:'#B88718'},
  UPI:{bg:'#E4ECFB',fg:'#2457C5'},
  'Debit Card':{bg:'#E4ECFB',fg:'#2457C5'},
  'Credit Card':{bg:'#F8E6E1',fg:'#B3361B'},
  Sent:{bg:'#fff1f1',fg:'#dc2626'},
  Receive:{bg:'#eaf7ef',fg:'#16a34a'}
};
function getIconColors(key, index=0){
  const k=String(key||'').trim();
  if(OPTION_ICON_COLORS[k]) return OPTION_ICON_COLORS[k];
  if(CTAG_BG[k]) return {bg:CTAG_BG[k], fg:CCOLOR[k]||INSIGHT_COLORS[k]||getInsightColor(k,null,index)};
  if(INSIGHT_COLORS[k]) return {bg:tintHex(INSIGHT_COLORS[k]), fg:INSIGHT_COLORS[k]};
  if(ICON_FG[k]) return {bg:tintHex(ICON_FG[k]), fg:ICON_FG[k]};
  const idx=index||colorHashIndex(k, INSIGHT_COLOR_PALETTE.length);
  const fg=INSIGHT_COLOR_PALETTE[idx%INSIGHT_COLOR_PALETTE.length];
  return {bg:tintHex(fg), fg};
}
function coloredIconBadge(iconName, opts={}){
  const {label, size='md', filled=false, index=0, extraClass=''}=opts;
  if(!iconName||iconName==='•') return '';
  const colors=getIconColors(label||iconName, index);
  const inner=iconHtml(iconName, filled);
  return `<span class="icon-badge icon-badge-${size} ${extraClass}" style="background:${colors.bg};color:${colors.fg}">${inner}</span>`;
}
function getPaidByShares(record, amount){
  const name=String(record?.paidBy||'').trim();
  return name?[{name,amount:positiveNumber(amount)}]:[];
}
function renderPaidByInsights(purchaseList, expenseList){
  const list=document.getElementById('paidBySpendList');
  const meta=document.getElementById('paidBySpendMeta');
  if(!list) return;
  const totals={};
  purchaseList.forEach(purchase=>getPaidByShares(purchase,purchase.total).forEach(share=>{
    totals[share.name]=(totals[share.name]||0)+share.amount;
  }));
  expenseList.forEach(expense=>getPaidByShares(expense,expense.amount).forEach(share=>{
    totals[share.name]=(totals[share.name]||0)+share.amount;
  }));
  const people=Object.entries(totals).sort((first,second)=>second[1]-first[1]);
  if(meta) meta.textContent=people.length?`${people.length} ${people.length===1?'person':'people'}`:'No payer data';
  const totalPaid=people.reduce((sum,[,amount])=>sum+amount,0);
  list.innerHTML=people.length?people.slice(0,6).map(([name,amount])=>`<div class="insights-pay-row"><div class="insights-pay-name">${safeText(name)}</div><div class="insights-pay-bar"><div class="insights-pay-fill" style="width:${totalPaid?Math.round((amount/totalPaid)*100):0}%"></div></div><div class="insights-pay-amt">${fmt(amount)}</div></div>`).join(''):'<div class="empty" style="padding:.5rem">Add Paid By names to see spending by person.</div>';
}
function reportMonthRecords(records,start,end){return records.filter(record=>{const time=safeTime(record.datetime);return time!==null&&time>=start.getTime()&&time<end.getTime();});}
function renderReports(){
  const selected=new Date((budgetCursor||new Date()).getFullYear(),(budgetCursor||new Date()).getMonth(),1);
  const months=Array.from({length:6},(_,index)=>new Date(selected.getFullYear(),selected.getMonth()-5+index,1));
  const chartData=months.map(start=>{const end=new Date(start.getFullYear(),start.getMonth()+1,1);const transfersInMonth=reportMonthRecords(transfers,start,end);const expense=reportMonthRecords(purchases,start,end).reduce((sum,item)=>sum+item.total,0)+reportMonthRecords(expenses,start,end).reduce((sum,item)=>sum+item.amount,0)+sumTransferExpense(transfersInMonth);const income=reportMonthRecords(incomes,start,end).reduce((sum,item)=>sum+item.amount,0)+sumTransferIncome(transfersInMonth);return {start,income,expense,net:income-expense};});
  const max=Math.max(1,...chartData.flatMap(item=>[item.income,item.expense]));
  const bars=chartData.map((item,index)=>{const x=26+index*57,incomeHeight=item.income?Math.max(2,Math.round(item.income/max*72)):0,expenseHeight=item.expense?Math.max(2,Math.round(item.expense/max*72)):0;return `<rect x="${x}" y="${92-incomeHeight}" width="17" height="${incomeHeight}" rx="4" fill="#006D39"><title>${safeText(item.start.toLocaleDateString('en-IN',{month:'short'}))} income ${safeText(fmt(item.income))}</title></rect><rect x="${x+20}" y="${92-expenseHeight}" width="17" height="${expenseHeight}" rx="4" fill="#B3361B"><title>${safeText(item.start.toLocaleDateString('en-IN',{month:'short'}))} expense ${safeText(fmt(item.expense))}</title></rect><text x="${x+18}" y="108" text-anchor="middle" fill="#5B6577" font-size="12">${safeText(item.start.toLocaleDateString('en-IN',{month:'short'}))}</text>`;}).join('');
  const cashChart=document.getElementById('reportCashflowChart');
  if(cashChart)cashChart.innerHTML=`<svg viewBox="0 0 370 116" role="img" aria-label="Income and expenses for the last six months" style="width:100%;height:auto"><line x1="16" y1="93" x2="355" y2="93" stroke="#D5D4CE"/>${bars}</svg><div class="report-legend"><span><i style="background:#006D39"></i>Income</span><span><i style="background:#B3361B"></i>Expense</span></div>`;
  const cashSummary=document.getElementById('reportCashflowSummary');if(cashSummary)cashSummary.textContent=chartData.map(item=>`${item.start.toLocaleDateString('en-IN',{month:'short'})}: net ${fmt(item.net)}`).join(' · ');
  let worthData;
  try{
    worthData=Array.from({length:12},(_,index)=>{const start=new Date(selected.getFullYear(),selected.getMonth()-11+index,1),end=new Date(start.getFullYear(),start.getMonth()+1,1),isLatestCurrentMonth=index===11&&start.getFullYear()===new Date().getFullYear()&&start.getMonth()===new Date().getMonth();return {start,value:window.MoneyNestReports.netWorthAt({accounts,purchases,expenses,incomes,transfers},end.getTime(),window.MoneyNestAccounts,isLatestCurrentMonth)};});
    hideAccountRepairNotice();
  }catch(error){showAccountRepairNotice();worthData=Array.from({length:12},(_,index)=>({start:new Date(selected.getFullYear(),selected.getMonth()-11+index,1),value:0}));}
  const offsets=worthData.map(item=>item.value-worthData[0].value);
  const steps=offsets.slice(1).map((value,index)=>Math.abs(value-offsets[index])).filter(Boolean).sort((first,second)=>first-second);
  const typical=steps[Math.floor((steps.length-1)/2)]||1;
  const compressed=steps.length>1&&steps[steps.length-1]>typical*20;
  const heights=compressed?offsets.map(value=>Math.sign(value)*Math.log1p(Math.abs(value)/typical)):offsets;
  const low=Math.min(...heights),span=Math.max(...heights)-low;
  const worthPoints=heights.map((height,index)=>`${62+index*24.5},${span?(86-(height-low)/span*66).toFixed(2):53}`);
  const [endX,endY]=worthPoints[worthPoints.length-1].split(',');
  const worthMonthLabels=worthData.map(({start},index)=>`<text x="${62+index*24.5}" y="105" text-anchor="middle" fill="#5B6577" font-size="9">${safeText(start.toLocaleDateString('en-IN',{month:'short'}))}</text>`).join('');
  const worthAxisTargets=span?[Math.max(...heights),low+span/2,low]:[heights[0],heights[0],heights[0]];
  const worthAxisRows=worthAxisTargets.map((target,index)=>{const itemIndex=heights.reduce((best,height,current)=>Math.abs(height-target)<Math.abs(heights[best]-target)?current:best,0),y=[22,55,88][index];return `<text x="56" y="${y}" text-anchor="end" dominant-baseline="middle" fill="#5B6577" font-size="8">${safeText(fmtK(worthData[itemIndex].value))}</text>`;}).join('');
  const worthChart=document.getElementById('reportNetWorthChart');if(worthChart)worthChart.innerHTML=`<svg viewBox="0 0 360 112" role="img" aria-label="Net worth at each month end from ${safeText(worthData[0].start.toLocaleDateString('en-IN',{month:'long',year:'numeric'}))} through ${safeText(worthData[11].start.toLocaleDateString('en-IN',{month:'long',year:'numeric'}))}; rupee amounts are labeled on the left" style="width:100%;height:auto"><line x1="60" y1="20" x2="354" y2="20" stroke="#D5D4CE"/><line x1="60" y1="53" x2="354" y2="53" stroke="#D5D4CE"/><line x1="60" y1="86" x2="354" y2="86" stroke="#D5D4CE"/>${worthAxisRows}<polyline points="${worthPoints.join(' ')}" fill="none" stroke="#006D39" stroke-width="3" stroke-linecap="round" stroke-linejoin="miter"/><circle cx="${endX}" cy="${endY}" r="4" fill="#006D39"/>${worthMonthLabels}</svg>`;
  const worthSummary=document.getElementById('reportNetWorthSummary');if(worthSummary)worthSummary.textContent=`Month-end net worth: ${worthData[0].start.toLocaleDateString('en-IN',{month:'short',year:'numeric'})} ${fmt(worthData[0].value)} → ${worthData[worthData.length-1].start.toLocaleDateString('en-IN',{month:'short',year:'numeric'})} ${fmt(worthData[worthData.length-1].value)}. ${compressed?'The vertical scale is compressed to make month-to-month changes visible.':'Each position shows that month’s ending balance.'}`;
  const monthList=document.getElementById('reportWorthMonths');
  if(monthList)monthList.innerHTML=worthData.map(({start,value})=>`<div class="row"><dt>${safeText(start.toLocaleDateString('en-IN',{month:'short',year:'numeric'}))}</dt><dd>${safeText(fmt(value))}</dd></div>`).join('');
  const start=new Date(selected.getFullYear(),selected.getMonth(),1),end=new Date(selected.getFullYear(),selected.getMonth()+1,1),categoryTotals=new Map();
  for(const purchase of reportMonthRecords(purchases,start,end))for(const item of purchase.items||[]){const path=getPurchasePath(purchase,item.category),name=getCategoryLabel(path.category),amount=Number.isSafeInteger(item.price)?item.price:(purchase.items.length===1?purchase.total:0);if(amount)categoryTotals.set(name,(categoryTotals.get(name)||0)+amount);}
  for(const expense of reportMonthRecords(expenses,start,end)){const path=normalizeExpensePathParts(expense.category,expense.subcategory,expense.leaf),name=getCategoryLabel(path.category);categoryTotals.set(name,(categoryTotals.get(name)||0)+expense.amount);}
  const budgets=getCategoryBudgetsForMonth(selected),maxCategory=Math.max(1,...categoryTotals.values()),categoryRows=document.getElementById('reportCategoryRows');
  if(categoryRows){const top=[...categoryTotals.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6);categoryRows.innerHTML=top.length?`${top.map(([name,amount])=>{const width=Math.min(100,Math.round(amount/maxCategory*100)),root=Object.keys(EXPENSE_TREE).find(category=>getCategoryLabel(category)===name),budget=(root&&(budgets[root]||budgets[pathKey([root])]))||budgets[name]||budgets[normalizeCategoryName(name)]||0,marker=budget?Math.min(100,Math.round(budget/maxCategory*100)):null;return `<button type="button" class="report-category-row" data-category="${safeText(name)}" data-action="open-report-category"><span class="report-category-label">${safeText(name)} <strong>${fmt(amount)}</strong></span><span class="report-category-track"><i style="width:${width}%"></i>${marker===null?'':`<b style="left:${marker}%" title="Monthly budget marker"></b>`}</span></button>`;}).join('')}<p class="small-note" role="note">Showing up to six categories for ${safeText(selected.toLocaleDateString('en-IN',{month:'short',year:'numeric'}))}. Budget markers show category limits.</p>`:`<div class="empty">No category spending for ${safeText(selected.toLocaleDateString('en-IN',{month:'short',year:'numeric'}))}.</div>`;}
  renderAccountReportsView(document.getElementById('reportAccountRows'),start,end);
}
let reportAccountMode='flow';
function setReportAccountMode(mode){
  reportAccountMode=mode==='balance'?'balance':'flow';
  document.querySelectorAll('#reportAccountModeToggle button[data-account-mode]').forEach(btn=>{
    btn.setAttribute('aria-pressed',btn.dataset.accountMode===reportAccountMode?'true':'false');
  });
  renderReports();
}
function renderAccountReportsView(accountRows,start,end){
  if(!accountRows)return;
  try{
    window.MoneyNestAccounts.accountBalances(accountState());
    hideAccountRepairNotice();
    const periodPurchases=reportMonthRecords(purchases,start,end),periodExpenses=reportMonthRecords(expenses,start,end),periodIncomes=reportMonthRecords(incomes,start,end),periodTransfers=reportMonthRecords(transfers,start,end);
    const inPeriodEnd=record=>{const t=safeTime(record.datetime);return t!==null&&t<end;};
    const cumulativeBalances=reportAccountMode==='balance'
      ?window.MoneyNestAccounts.accountBalances({
        accounts,
        purchases:purchases.filter(inPeriodEnd),
        expenses:expenses.filter(inPeriodEnd),
        incomes:incomes.filter(inPeriodEnd),
        transfers:transfers.filter(inPeriodEnd)
      })
      :null;
    const accountFlows=accounts.map(account=>{
      let incoming=0,outgoing=0;
      periodPurchases.filter(record=>record.accountId===account.id).forEach(record=>outgoing+=record.total);
      periodExpenses.filter(record=>record.accountId===account.id).forEach(record=>outgoing+=record.amount);
      periodIncomes.filter(record=>record.accountId===account.id).forEach(record=>incoming+=record.amount);
      periodTransfers.forEach(record=>{if(record.kind==='own'){if(record.fromAccountId===account.id)outgoing+=record.amount;if(record.toAccountId===account.id)incoming+=record.amount;}else if(record.accountId===account.id){if(String(record.direction||'').toLowerCase()==='receive')incoming+=record.amount;else if(String(record.direction||'').toLowerCase()==='sent')outgoing+=record.amount;}});
      const net=incoming-outgoing;
      const balance=cumulativeBalances?Number(cumulativeBalances[account.id]||0):net;
      return {account,incoming,outgoing,net,balance};
    });
    let positiveTotal=0,negativeTotal=0;
    accountFlows.forEach(entry=>{const value=reportAccountMode==='balance'?entry.balance:entry.net;if(value>0)positiveTotal+=value;else if(value<0)negativeTotal+=value;});
    const accountCount=document.getElementById('reportAccountCount'),positiveNode=document.getElementById('reportAccountPositive'),negativeNode=document.getElementById('reportAccountNegative');
    if(accountCount)accountCount.textContent=`${accounts.length} ${accounts.length===1?'account':'accounts'}`;
    if(positiveNode)positiveNode.textContent=fmt(positiveTotal);
    if(negativeNode)negativeNode.textContent=fmt(negativeTotal);
    accountRows.innerHTML=accountFlows.map(({account,incoming,outgoing,net,balance})=>{
      const totalFlow=incoming+outgoing,incomingWidth=totalFlow?incoming/totalFlow*100:0,outgoingWidth=totalFlow?outgoing/totalFlow*100:0;
      const type=String(account.type||'').toLowerCase(),icon=type==='cash'?'payments':type==='credit_card'?'credit_card':type==='upi'?'qr_code_2':type==='bank'?'account_balance':'account_balance_wallet';
      const iconClass=type==='cash'?'cash':type==='credit_card'?'credit':type==='upi'?'upi':type==='bank'?'bank':'other';
      const displayValue=reportAccountMode==='balance'?balance:net;
      const meta=reportAccountMode==='balance'
        ?`<span>Opening <strong>${fmt(account.openingPaise||0)}</strong></span><span>Month <strong class="${net>0?'positive':net<0?'negative':''}">${net>0?'+':''}${fmt(net)}</strong></span>`
        :`<span>In <strong class="${incoming>0?'positive':''}">${fmt(incoming)}</strong></span><span>Out <strong class="${outgoing>0?'negative':''}">${fmt(outgoing)}</strong></span>`;
      const aria=reportAccountMode==='balance'
        ?`Opening ${safeText(fmt(account.openingPaise||0))}; Month change ${safeText(fmt(net))}; Balance ${safeText(fmt(balance))}`
        :`In ${safeText(fmt(incoming))}; Out ${safeText(fmt(outgoing))}`;
      return `<div class="report-account-row"><div class="report-account-top"><div class="report-account-identity"><span class="report-account-icon ${iconClass}"><span class="material-symbols-rounded" aria-hidden="true">${icon}</span></span><strong>${safeText(account.name)}${account.archived?' · Archived':''}</strong></div><b class="${displayValue<0?'negative':displayValue>0?'positive':''}">${fmt(displayValue)}</b></div><div class="report-account-flow" role="img" aria-label="${aria}"><span class="in" style="width:${incomingWidth}%"></span><span class="out" style="width:${outgoingWidth}%"></span></div><div class="report-account-meta">${meta}</div></div>`;
    }).join('')||'<div class="empty">No accounts.</div>';
  }catch(error){showAccountRepairNotice();accountRows.innerHTML='<div class="empty">Some entries point to an unknown account.</div>';}
}
function renderHist(){
  if(!document.getElementById('hSrch')) return;
  renderReports();
  const q=document.getElementById('hSrch').value.toLowerCase();
  const insightMonth=budgetCursor||new Date();
  const basePurchaseFiltered=[...purchases].filter(p=>{
    if(safeTime(p.datetime)===null) return false;
    if(q&&!(p.store||'').toLowerCase().includes(q)&&!(p.items||[]).some(it=>(it.name||'').toLowerCase().includes(q))&&!(p.notes||'').toLowerCase().includes(q))return false;
    return true;
  }).sort((a,b)=>safeTime(b.datetime)-safeTime(a.datetime));
  const baseExpFiltered=expenses.filter(e=>!q||(e.category+e.subcategory+e.leaf+e.notes).toLowerCase().includes(q));
  const baseIncomeFiltered=incomes.filter(i=>!q||[i.category,i.notes].join(' ').toLowerCase().includes(q));
  const baseTransferFiltered=transfers.filter(t=>transferEffect(t)!==0&&(!q||[t.from,t.to,t.direction,t.personName,t.notes].join(' ').toLowerCase().includes(q)));
  const purchaseFiltered=basePurchaseFiltered.filter(p=>inMonth(p.datetime,insightMonth));
  const expFiltered=baseExpFiltered.filter(e=>inMonth(e.datetime,insightMonth));
  const incomeFiltered=baseIncomeFiltered.filter(i=>inMonth(i.datetime,insightMonth));
  const transferFiltered=baseTransferFiltered.filter(t=>inMonth(t.datetime,insightMonth));
  const purchaseList=histSF==='Income'||histSF==='Transfer'?[]:purchaseFiltered;
  const expenseList=histSF==='Income'||histSF==='Transfer'?[]:expFiltered;
  const incomeListFiltered=histSF==='Expense'||histSF==='Transfer'?[]:incomeFiltered;
  const transferListFiltered=histSF==='Expense'||histSF==='Income'?[]:transferFiltered;
  const transferExpenseList=transferFiltered.filter(isTransferSent);
  const transferIncomeList=transferFiltered.filter(isTransferReceive);
  const purchaseExpenseTotal=purchaseList.reduce((s,p)=>s+p.total,0);
  const directExpenseTotal=expenseList.reduce((s,e)=>s+e.amount,0);
  const filteredIncomeTotal=incomeListFiltered.reduce((s,i)=>s+i.amount,0);
  const filteredTransferTotal=transferListFiltered.reduce((s,t)=>s+t.amount,0);
  const transferExpenseTotal=transferExpenseList.reduce((s,t)=>s+t.amount,0);
  const transferIncomeTotal=transferIncomeList.reduce((s,t)=>s+t.amount,0);
  const grandTotal=
    purchaseExpenseTotal+
    directExpenseTotal+
    filteredIncomeTotal+
    filteredTransferTotal+
    (histSF==='Expense'?transferExpenseTotal:0)+
    (histSF==='Income'?transferIncomeTotal:0);
  document.getElementById('hCnt').textContent=
    histSF==='Expense'
      ?`${listCountLabel(purchaseList.length+expenseList.length+transferExpenseList.length,'expense')} · ${fmt(grandTotal)}`
      :histSF==='Income'
        ?`${incomeListFiltered.length+transferIncomeList.length} income · ${fmt(grandTotal)}`
        :histSF==='Transfer'
          ?`${transferListFiltered.length} transfer · ${fmt(grandTotal)}`
          :formatInsightCounts([
              {count:purchaseList.length+expenseList.length,label:'expense'},
              {count:incomeListFiltered.length,label:'income'},
              {count:transferListFiltered.length,label:'transfer'}
            ]);

  const monthPurchases=purchases.filter(p=>inMonth(p.datetime,insightMonth));
  const monthExpenses=expenses.filter(e=>inMonth(e.datetime,insightMonth));
  const monthIncomes=incomes.filter(i=>inMonth(i.datetime,insightMonth));
  const monthTransfers=transfers.filter(t=>inMonth(t.datetime,insightMonth));
  const monthExpenseTotal=monthPurchases.reduce((s,p)=>s+p.total,0)+monthExpenses.reduce((s,e)=>s+e.amount,0)+sumTransferExpense(monthTransfers);
  const monthIncomeTotal=monthIncomes.reduce((s,i)=>s+i.amount,0)+sumTransferIncome(monthTransfers);
  const monthNet=monthIncomeTotal-monthExpenseTotal;
  const monthBudget=getBudgetForMonth(insightMonth);
  const budgetRemaining=monthBudget-monthExpenseTotal;
  const budgetProgress=monthBudget>0?Math.max(0,Math.min(100,monthExpenseTotal/monthBudget*100)):0;
  const budgetLabelEl=document.getElementById('insBudgetLabel');
  const budgetRemainingEl=document.getElementById('insBudgetRemaining');
  const budgetLimitEl=document.getElementById('insBudgetLimit');
  const budgetProgressEl=document.getElementById('insBudgetProgress');
  const budgetGaugeEl=document.getElementById('insBudgetGauge');
  if(budgetGaugeEl)budgetGaugeEl.dataset.overBudget=String(monthBudget>0&&budgetRemaining<0);
  if(budgetLabelEl) budgetLabelEl.textContent=monthBudget<=0?'Budget not set':budgetRemaining<0?'Over budget':'Remaining';
  if(budgetRemainingEl){budgetRemainingEl.textContent=monthBudget>0?fmt(Math.abs(budgetRemaining)):'—';budgetRemainingEl.classList.toggle('over',monthBudget>0&&budgetRemaining<0);}
  if(budgetLimitEl) budgetLimitEl.textContent=monthBudget>0?fmt(monthBudget):'Not set';
  if(budgetProgressEl){budgetProgressEl.setAttribute('stroke-dasharray',`${budgetProgress} 100`);budgetProgressEl.style.display=budgetProgress>0?'':'none';budgetProgressEl.style.stroke=budgetRemaining<0&&monthBudget>0?'var(--expense)':'';}
  if(budgetGaugeEl) budgetGaugeEl.setAttribute('aria-label',monthBudget>0?`Spent ${fmt(monthExpenseTotal)} of ${fmt(monthBudget)} budget`:'Monthly budget not set');
  const insightMonthLabelEl=document.getElementById('reportsMonthLabel');
  const insTotalSpentEl=document.getElementById('insTotalSpent');
  const insExpenseEl=document.getElementById('insExpense');
  const insightMonthText=insightMonth.toLocaleDateString('en-IN',{month:'short',year:'numeric'});
  if(insightMonthLabelEl) insightMonthLabelEl.textContent=insightMonthText;
  if(insTotalSpentEl) insTotalSpentEl.textContent=fmt(monthExpenseTotal);
  if(insExpenseEl) insExpenseEl.textContent=fmt(monthExpenseTotal);
  scheduleMoneyFit();
  if(insExpenseEl) insExpenseEl.style.color='var(--expense)';

  // Category pie: groceries + expense categories merged
  const cs={};
  const prevMonth=new Date(insightMonth.getFullYear(), insightMonth.getMonth()-1, 1);
  const prevPurchases=purchases.filter(p=>inMonth(p.datetime,prevMonth));
  const prevExpenses=expenses.filter(e=>inMonth(e.datetime,prevMonth));
  const prevIncomes=incomes.filter(i=>inMonth(i.datetime,prevMonth));
  const prevTransfers=transfers.filter(t=>transferEffect(t)!==0&&inMonth(t.datetime,prevMonth));
  const prevCs={};
  if(histSF==='All' || histSF==='Expense'){
    purchaseList.forEach(p=>(p.items||[]).forEach(it=>{
      const key=getPurchaseItemCategoryLabel(p,it);
      const v=it.price||0;
      cs[key]=(cs[key]||0)+v;
    }));
    expenseList.forEach(e=>{
      const labels=getExpenseDisplayPath(e);
      const key=labels.leaf||labels.subcategory||labels.category;
      cs[key]=(cs[key]||0)+e.amount;
    });
    transferExpenseList.forEach(t=>{
      const key=transferCategoryKey(t,'Transfer Sent');
      cs[key]=(cs[key]||0)+t.amount;
    });
    prevPurchases.forEach(p=>(p.items||[]).forEach(it=>{
      const key=getPurchaseItemCategoryLabel(p,it);
      const v=it.price||0;
      prevCs[key]=(prevCs[key]||0)+v;
    }));
    prevExpenses.forEach(e=>{
      const labels=getExpenseDisplayPath(e);
      const key=labels.leaf||labels.subcategory||labels.category;
      prevCs[key]=(prevCs[key]||0)+e.amount;
    });
    prevTransfers.filter(isTransferSent).forEach(t=>{
      const key=transferCategoryKey(t,'Transfer Sent');
      prevCs[key]=(prevCs[key]||0)+t.amount;
    });
  }
  if(histSF==='Income'){
    incomeListFiltered.forEach(i=>{
      const key=i.category||'Income';
      cs[key]=(cs[key]||0)+i.amount;
    });
    transferIncomeList.forEach(t=>{
      const key=transferCategoryKey(t,'Transfer Receive');
      cs[key]=(cs[key]||0)+t.amount;
    });
    prevIncomes.forEach(i=>{
      const key=i.category||'Income';
      prevCs[key]=(prevCs[key]||0)+i.amount;
    });
    prevTransfers.filter(isTransferReceive).forEach(t=>{
      const key=transferCategoryKey(t,'Transfer Receive');
      prevCs[key]=(prevCs[key]||0)+t.amount;
    });
  }
  if(histSF==='Transfer'){
    transferListFiltered.forEach(t=>{
      const key=t.from&&t.to?`${t.from} → ${t.to}`:(t.direction||'Transfer');
      cs[key]=(cs[key]||0)+t.amount;
    });
    prevTransfers.forEach(t=>{
      const key=t.from&&t.to?`${t.from} → ${t.to}`:(t.direction||'Transfer');
      prevCs[key]=(prevCs[key]||0)+t.amount;
    });
  }
  const pd=Object.entries(cs).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([cat,v])=>({
    key:cat,
    label:getCategoryLabel(cat)||cat,
    value:v,
    prevValue:prevCs[cat]||0,
    color:getIconColors(getCategoryLabel(cat)||cat).fg,
    icon:getInsightCategoryIcon(getCategoryLabel(cat)||cat)
  }));
  document.getElementById('histPie').innerHTML=pd.length?svgPie(pd):'<div class="empty" style="padding:.5rem">No data</div>';
  const histPieLegendEl=document.getElementById('histPieLegend');
  if(histPieLegendEl){
    const pieTotal=pd.reduce((sum,item)=>sum+item.value,0);
    const detailMode=histSF==='Income'?'Income':histSF==='Transfer'?'Transfer':'Expense';
    histPieLegendEl.innerHTML=pd.length
      ?pd.map(item=>{
          const share=pieTotal?Math.round((item.value/pieTotal)*100):0;
          const rawChange=window.MoneyNestReports.categoryChangePercent(item.value,item.prevValue);
          const changePct=rawChange===null?null:Math.max(-999,Math.min(999,rawChange));
          const changeClass=changePct===null?'':(changePct>=0?'up':'down');
          const changeText=changePct===null
            ?'new'
            :`${changePct>=0?'↗':'↘'} ${Math.abs(rawChange)>999?'>999':Math.abs(rawChange)}%`;
          return `<div class="insights-donut-row" role="button" tabindex="0" style="--cat-color:${item.color};cursor:pointer" data-ins-key="${safeText(item.key)}" data-ins-label="${safeText(item.label)}" data-ins-mode="${safeText(detailMode)}">
          <div class="insights-donut-icon">${coloredIconBadge(item.icon,{label:item.label,size:'md'})}</div>
          <div class="insights-donut-label">
            <div class="insights-donut-title">${safeText(item.label)}</div>
            <div class="insights-donut-sub">${share}% of total spending</div>
          </div>
          <div class="insights-donut-amount">
            <strong>${fmt(item.value)}</strong>
            <span class="${changeClass}">${changeText}</span>
          </div>
        </div>`;
        }).join('')
      :'<div class="empty" style="padding:.5rem">Add your first entry to start tracking.</div>';
  }

  const allI=purchaseList.flatMap(p=>(p.items||[]).map(it=>({...it,datetime:p.datetime,store:p.store})));
  const counts=new Map();
  [...allI].sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(item=>{const key=window.MoneyNestPriceUtils.normalizeName(item.name);if(!key)return;const value=counts.get(key)||{name:item.name,count:0};value.count++;counts.set(key,value);});
  const tN=[...counts.values()].sort((first,second)=>second.count-first.count).slice(0,5).map(item=>item.name);
  document.getElementById('compT').innerHTML=tN.length?`<div style="overflow-x:auto"><table style="width:100%;font-size:11px;border-collapse:collapse">
    <tr><th style="text-align:left;padding:4px;color:var(--text-secondary);font-weight:700">Item</th>${STORES.map(s=>`<th style="text-align:right;padding:4px;color:var(--text-secondary);font-weight:700">${safeText(s)}</th>`).join('')}</tr>
    ${tN.map(name=>{
      const comparison=comparablePrices(allI.filter(it=>window.MoneyNestPriceUtils.normalizeName(it.name)===window.MoneyNestPriceUtils.normalizeName(name)));
      const prices=STORES.map(store=>{const entries=comparison.values.filter(entry=>entry.item.store===store);return entries.length?Math.round(entries.reduce((sum,entry)=>sum+entry.price.perBase,0)/entries.length):null;});
      const minP=Math.min(...prices.filter(p=>p!==null),Infinity);
      return `<tr><td style="padding:6px 4px;font-weight:700;border-bottom:1px solid var(--border)">${safeText(name)}${comparison.mixed?`<small style="display:block">Mixed units: showing per ${safeText(comparison.baseUnit)}</small>`:''}</td>${prices.map(p=>`<td style="text-align:right;padding:6px 4px;border-bottom:1px solid var(--border);${p!==null&&p===minP?'background:#EAF7EE;color:var(--primary);font-weight:800;border-radius:8px':'color:var(--text-secondary)'}">${p!==null?`${fmtP(p)}/${safeText(comparison.baseUnit)}`:'—'}</td>`).join('')}</tr>`;
    }).join('')}
  </table></div>`:'<div class="empty" style="padding:.5rem">Not enough repeat purchases for comparison yet</div>';

  const stSp=purchaseList.reduce((a,p)=>{a[p.store]=(a[p.store]||0)+p.total;return a;},{});
  const spT=Math.max(Object.values(stSp).reduce((a,b)=>a+b,0),1);
  document.getElementById('stSp').innerHTML=Object.keys(stSp).length===0?'<div class="empty" style="padding:.5rem">No data</div>':Object.entries(stSp).sort((a,b)=>b[1]-a[1]).map(([s,sp])=>{
    const pct=Math.round(sp/spT*100);
    return `<div style="margin-bottom:8px"><div class="row" style="font-size:11px;margin-bottom:3px"><span>${safeText(s)}</span><span style="color:var(--text-secondary)">${fmt(sp)}</span></div><div class="pb"><div class="pf" style="width:${pct}%;background:linear-gradient(90deg,var(--primary),var(--accent))"></div></div></div>`;
  }).join('');
  const pyC=Object.create(null);
  const paymentTotals=Object.create(null);
  const addPayment=(accountId,amount)=>{
    const key=String(accountId||'').trim();
    pyC[key]=(pyC[key]||0)+1;
    paymentTotals[key]=(paymentTotals[key]||0)+amount;
  };
  if(histSF==='All' || histSF==='Expense'){
    purchaseList.forEach(p=>addPayment(p.accountId,p.total));
    expenseList.forEach(e=>addPayment(e.accountId,e.amount));
    transferExpenseList.forEach(t=>addPayment(t.accountId,t.amount));
  }
  if(histSF==='Income'){
    incomeListFiltered.forEach(i=>addPayment(i.accountId,i.amount));
    transferIncomeList.forEach(t=>addPayment(t.accountId,t.amount));
  }
  if(histSF==='Transfer'){
    transferListFiltered.forEach(t=>addPayment(t.accountId,t.amount));
  }
  const paymentTotal=Object.values(paymentTotals).reduce((sum,amount)=>sum+amount,0);
  const paymentKeys=[...new Set([...accounts.filter(account=>!account.archived).map(account=>account.id),...Object.keys(paymentTotals)])];
  document.getElementById('insightsPaymentTitle').textContent=histSF==='Income'?'Income by Account':histSF==='Transfer'?'Transfers by Account':'Spending by Account';
  document.getElementById('paySp').innerHTML=paymentKeys.map(pm=>{
    const amount=paymentTotals[pm]||0,pct=paymentTotal?Math.round(amount/paymentTotal*100):0;
    return `<div class="insights-pay-row">
      <div class="insights-pay-name">${safeText(pm?accountLabel(pm):'Unspecified')}</div>
      <div class="insights-pay-bar"><div class="insights-pay-fill" style="width:${pct}%"></div></div>
      <div class="insights-pay-pct">${pct}%</div>
      <div class="insights-pay-amt">${fmt(amount)}</div>
    </div>`;
  }).join('');
  renderPaidByInsights(purchaseList,expenseList);

  const smartInsightsEl=document.getElementById('smartInsights');
  if(smartInsightsEl){
    const leadingPayment=Object.entries(pyC).sort((a,b)=>b[1]-a[1])[0];
    const topCategory=pd[0];
    const insightLines=[];
    if(monthNet >= 0 && monthIncomeTotal>0) insightLines.push(`You are in a positive position this month with a net of ${fmt(monthNet)}.`);
    if(monthNet < 0) insightLines.push(`You are overspending against income by ${fmt(Math.abs(monthNet))} this month.`);
    if(topCategory) insightLines.push(`${safeText(topCategory.label)} is your biggest spend category at ${fmt(topCategory.value)}.`);
    if(leadingPayment && leadingPayment[1] > 0) insightLines.push(`${safeText(leadingPayment[0]?accountLabel(leadingPayment[0]):'Unspecified')} is your most-used account in tracked activity.`);
    if(!insightLines.length) insightLines.push('Start adding transactions to unlock spending insights and trend guidance.');
    smartInsightsEl.innerHTML=`<div class="hi" style="margin-bottom:0">
      ${insightLines.map(line=>`<div style="font-size:13px;line-height:1.55;color:var(--text);margin-bottom:10px">${safeText(line)}</div>`).join('')}
    </div>`;
  }

  // Render non-grocery expenses
  const expEl=document.getElementById('expenseList');
  if(expEl){
    const expenseTitleEl=document.getElementById('insightsExpenseTitle');
    const expenseMetaEl=document.getElementById('insightsExpenseFilterMeta');
    const activeDetailMode=histSF==='Income'?'Income':histSF==='Transfer'?'Transfer':'Expense';
    const activeCategoryFilter=insightCategoryFilter&&insightCategoryFilter.mode===activeDetailMode?insightCategoryFilter:null;
    if(expenseTitleEl) expenseTitleEl.textContent=histSF==='Income'?'Income Details':histSF==='Transfer'?'Transfer Details':'Expense Details';
    if(expenseMetaEl){
      if(activeCategoryFilter){
        expenseMetaEl.style.display='block';
        expenseMetaEl.innerHTML=`Filtered by <strong>${safeText(activeCategoryFilter.label)}</strong> <button type="button" class="sbtn" style="padding:4px 8px;font-size:11px;margin-left:8px" data-action="clear-insight-category-filter">Clear</button>`;
      }else{
        expenseMetaEl.style.display='none';
        expenseMetaEl.innerHTML='';
      }
    }
    if(histSF==='Income'){
      const sorted=[...incomeListFiltered].filter(i=>!activeCategoryFilter||i.category===activeCategoryFilter.key).sort((a,b)=>safeTime(b.datetime)-safeTime(a.datetime));
      expEl.innerHTML=sorted.length?sorted.map(i=>`<div class="hi" style="margin-bottom:10px">
        <div class="row">
          <div style="display:flex;align-items:center;gap:8px">
            <span>${coloredIconBadge(INCOME_ICONS[i.category]||'account_balance_wallet',{label:i.category,size:'sm'})}</span>
            <div>
              <div style="font-size:14px;font-weight:800">${safeText(i.category)}</div>
              <div style="font-size:11px;color:var(--text-secondary)">${i.notes?safeText(i.notes):'Income entry'}</div>
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:18px;font-weight:900;color:var(--income)">${fmtP(i.amount)}</div>
            <div style="font-size:11px;color:var(--text-secondary)">${fmtS(i.datetime)}</div>
          </div>
        </div>
      </div>`).join(''):'<div class="empty">No income entries found.</div>';
      return;
    }
    if(histSF==='Transfer'){
      const sorted=[...transferListFiltered].filter(t=>!activeCategoryFilter||((t.from&&t.to?`${t.from} → ${t.to}`:(t.direction||'Transfer'))===activeCategoryFilter.key)).sort((a,b)=>safeTime(b.datetime)-safeTime(a.datetime));
      expEl.innerHTML=sorted.length?sorted.map(t=>`<div class="hi" style="margin-bottom:10px">
        <div class="row">
          <div style="display:flex;align-items:center;gap:8px">
            <span>${coloredIconBadge('swap_horiz',{label:'Transfer',size:'sm'})}</span>
            <div>
              <div style="font-size:14px;font-weight:800">${safeText(t.from)} → ${safeText(t.to)}</div>
              <div style="font-size:11px;color:var(--text-secondary)">${safeText(t.direction||'Transfer')}${t.personName?` · ${safeText(t.personName)}`:''}</div>
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:18px;font-weight:900;color:var(--text)">${fmtP(t.amount)}</div>
            <div style="font-size:11px;color:var(--text-secondary)">${fmtS(t.datetime)}</div>
          </div>
        </div>
      </div>`).join(''):'<div class="empty">No transfer entries found.</div>';
      return;
    }
    const combinedExpenseEntries=[
      ...purchaseList.map(p=>({type:'purchase',record:p})),
      ...expenseList.map(e=>({type:'expense',record:e}))
    ].filter(entry=>{
      if(!activeCategoryFilter) return true;
      return entryMatchesSessionCategoryFilter(entry,activeCategoryFilter);
    }).sort((a,b)=>safeTime(b.record.datetime)-safeTime(a.record.datetime));
    expEl.innerHTML=combinedExpenseEntries.length?combinedExpenseEntries.map(entry=>{
      if(entry.type==='purchase'){
        const p=entry.record;
        const purchasePath=getPurchasePath(p,p.items?.[0]?.category);
        const purchaseIcon=getExpenseIcon(purchasePath.category,purchasePath.subcategory,purchasePath.leaf);
        const categoryLabel=getCategoryLabel(purchasePath.category);
        const subcategoryLabel=getCategoryLabel(purchasePath.category,purchasePath.subcategory);
        const leafLabel=getCategoryLabel(purchasePath.category,purchasePath.subcategory,purchasePath.leaf);
        return `<div class="hi" style="margin-bottom:10px;cursor:pointer" data-action="open-tx-detail" data-tx-type="purchase" data-tx-id="${safeText(p.id)}">
          <div class="row">
            <div style="display:flex;align-items:center;gap:10px;min-width:0">
              <span style="display:inline-flex;flex:0 0 auto">${coloredIconBadge(purchaseIcon,{label:leafLabel||subcategoryLabel||categoryLabel,size:'sm'})}</span>
              <div style="min-width:0">
                <div style="font-size:14px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${safeText(leafLabel)}</div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${paymentMetaLine(p.payMode)}</div>
              </div>
            </div>
            <div style="text-align:right">
              <div style="font-size:18px;font-weight:900;color:var(--expense)">${fmtP(p.total)}</div>
              <div style="font-size:11px;color:var(--text-secondary);margin-top:2px">${fmtT(p.datetime)}</div>
            </div>
          </div>
        </div>`;
      }
      const e=entry.record;
      const icon=getExpenseIcon(e.category,e.subcategory,e.leaf);
      const labels=getExpenseDisplayPath(e);
      const titleLabel=labels.leaf||labels.subcategory||labels.category;
      return `<div class="hi" style="margin-bottom:10px;cursor:pointer" data-action="open-tx-detail" data-tx-type="expense" data-tx-id="${safeText(e.id)}">
        <div class="row">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <span style="display:inline-flex;flex:0 0 auto">${coloredIconBadge(icon,{label:titleLabel,size:'sm'})}</span>
            <div style="min-width:0">
              <div style="font-size:14px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${safeText(titleLabel)}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${paymentMetaLine(e.payMode)}</div>
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:18px;font-weight:900;color:var(--expense)">${fmtP(e.amount)}</div>
            <div style="font-size:11px;color:var(--text-secondary);margin-top:2px">${fmtT(e.datetime)}</div>
          </div>
        </div>
      </div>`;
    }).join(''):'<div class="empty">No expense entries recorded yet.<br>Use the Add tab → Expense to log groceries, bills, fuel, dining, and more.</div>';
  }
}
async function delPurch(id){
  if(!(await requestConfirmModal({title:'Delete purchase?',message:'You can undo this for 5 seconds after deleting.',confirmLabel:'Delete',danger:true})))return;
  const previousPurchases=purchases;
  purchases=purchases.filter(p=>p.id!==id);
  if(!persistLocalChange()){purchases=previousPurchases;return;}
  if(editingEntry?.type==='purchase'&&editingEntry.id===id) resetExpPath();
  _buildPriceCache();
  renderDash();
  renderGroceries();
  renderHist();
  renderSessions();
  updateHdr('off');
  toastWithAction('Purchase deleted','Undo',()=>{
    purchases=previousPurchases;
    if(!persistLocalChange())return;
    _buildPriceCache();
    renderDash();
    renderGroceries();
    renderHist();
    renderSessions();
    updateHdr('off');
    toast('Purchase restored');
  },5000);
}
