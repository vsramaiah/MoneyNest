function getCsvExportRange(){
  const period=document.getElementById('csvExportRange')?.value||'all';
  if(period==='all') return {period,start:null,end:null,label:'all'};
  const today=new Date();
  const toStartOfDay=value=>new Date(value.getFullYear(),value.getMonth(),value.getDate());
  const toEndOfDay=value=>new Date(value.getFullYear(),value.getMonth(),value.getDate(),23,59,59,999);
  if(period==='this-month'){
    const start=new Date(today.getFullYear(),today.getMonth(),1);
    return {period,start,end:toEndOfDay(today),label:'this-month'};
  }
  if(period==='last-month'){
    const start=new Date(today.getFullYear(),today.getMonth()-1,1);
    const end=new Date(today.getFullYear(),today.getMonth(),0,23,59,59,999);
    return {period,start,end,label:'last-month'};
  }
  if(period==='3m'){
    const start=toStartOfDay(today);
    start.setMonth(start.getMonth()-3);
    return {period,start,end:toEndOfDay(today),label:'last-3-months'};
  }
  if(period==='custom'){
    const startValue=document.getElementById('csvExportStartDate')?.value||'';
    const endValue=document.getElementById('csvExportEndDate')?.value||'';
    const parseLocalDate=value=>{const [year,month,day]=value.split('-').map(Number);return new Date(year,month-1,day)};
    const start=parseLocalDate(startValue);
    const end=parseLocalDate(endValue);
    if(!startValue||!endValue||Number.isNaN(start.getTime())||Number.isNaN(end.getTime())||start>end){toast('Choose a valid custom date range');return null}
    return {period,start:toStartOfDay(start),end:toEndOfDay(end),label:`${startValue}-to-${endValue}`};
  }
  return {period,start:null,end:null,label:'all'};
}
function toggleCsvCustomRange(){const range=document.getElementById('csvExportCustomRange');if(range)range.hidden=document.getElementById('csvExportRange')?.value!=='custom'}
const csvExportPickerMonths={start:new Date(new Date().getFullYear(),new Date().getMonth(),1),end:new Date(new Date().getFullYear(),new Date().getMonth(),1)};
function renderCsvDatePicker(which){
  const picker=document.getElementById(`csvExport${which==='start'?'Start':'End'}Picker`);
  const selected=document.getElementById(which==='start'?'csvExportStartDate':'csvExportEndDate')?.value||'';
  if(!picker)return;
  const viewMonth=csvExportPickerMonths[which];
  const year=viewMonth.getFullYear(),month=viewMonth.getMonth(),firstDay=new Date(year,month,1).getDay(),daysInMonth=new Date(year,month+1,0).getDate();
  const today=formatDateForPickerValue(new Date()),weekdays=['S','M','T','W','T','F','S'];
  const previousMonthDays=new Date(year,month,0).getDate();
  let days=Array.from({length:firstDay},(_,index)=>`<span class="date-picker-day spillover" aria-hidden="true">${previousMonthDays-firstDay+index+1}</span>`).join('');
  for(let day=1;day<=daysInMonth;day++){
    const value=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const classes=['date-picker-day',value===today?'today':'',value===selected?'selected':''].filter(Boolean).join(' ');
    days+=`<button type="button" class="${classes}" data-csv-date="${value}"${value===today||value===selected?' aria-current="date"':''}${value===selected?' aria-pressed="true"':''}>${day}</button>`;
  }
  const tail=(7-((firstDay+daysInMonth)%7))%7;
  days+=Array.from({length:tail},(_,index)=>`<span class="date-picker-day spillover" aria-hidden="true">${index+1}</span>`).join('');
  picker.innerHTML=`${datePickerHeaderHtml(viewMonth,'data-csv-month-shift="-1"','data-csv-month-shift="1"','data-csv-today')}<div class="date-picker-weekdays">${weekdays.map(day=>`<span>${day}</span>`).join('')}</div><div class="date-picker-days">${days}</div>`;
  picker.querySelectorAll('[data-csv-month-shift]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();csvExportPickerMonths[which]=new Date(year,month+Number(button.dataset.csvMonthShift),1);renderCsvDatePicker(which)}));
  picker.querySelectorAll('[data-csv-date]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();selectCsvDate(which,button.dataset.csvDate)}));
  picker.querySelector('[data-csv-today]')?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();selectCsvDate(which,today)});
  positionDatePickerInViewport(document.getElementById(`csvExport${which==='start'?'Start':'End'}Trigger`),picker);
}
function toggleCsvDatePicker(which){
  const name=which==='start'?'Start':'End',picker=document.getElementById(`csvExport${name}Picker`),trigger=document.getElementById(`csvExport${name}Trigger`);
  if(!picker||!trigger)return;
  const opening=picker.hidden;
  for(const other of ['start','end'])if(other!==which){const otherName=other==='start'?'Start':'End';document.getElementById(`csvExport${otherName}Picker`).hidden=true;document.getElementById(`csvExport${otherName}Trigger`).setAttribute('aria-expanded','false')}
  picker.hidden=!opening;trigger.setAttribute('aria-expanded',String(opening));
  if(opening){const value=document.getElementById(which==='start'?'csvExportStartDate':'csvExportEndDate')?.value||formatDateForPickerValue(new Date());const [year,month]=value.split('-').map(Number);csvExportPickerMonths[which]=new Date(year,month-1,1);renderCsvDatePicker(which)}
}
function selectCsvDate(which,value){
  const name=which==='start'?'Start':'End',input=document.getElementById(`csvExport${name}Date`),label=document.getElementById(`csvExport${name}Value`),picker=document.getElementById(`csvExport${name}Picker`),trigger=document.getElementById(`csvExport${name}Trigger`);
  if(input)input.value=value;if(label)label.textContent=formatEntryDateLabel(value);if(picker)picker.hidden=true;trigger?.setAttribute('aria-expanded','false');
}
function getCsvExportTypes(){
  const types={
    expense:document.getElementById('csvExportExpense')?.checked===true,
    income:document.getElementById('csvExportIncome')?.checked===true,
    transfer:document.getElementById('csvExportTransfer')?.checked===true
  };
  if(!Object.values(types).some(Boolean)){
    toast('Choose at least one transaction type');
    return null;
  }
  return types;
}
function populateCsvExportFilters(){
  const paidBySelect=document.getElementById('csvExportPaidBy');
  const accountSelect=document.getElementById('csvExportAccount');
  if(paidBySelect){
    const selected=paidBySelect.value;
    const payers=[...new Set([...purchases,...expenses].map(record=>String(record.paidBy||'').trim()).filter(Boolean))].sort((first,second)=>first.localeCompare(second));
    paidBySelect.replaceChildren(new Option('All payers',''),...payers.map(payer=>new Option(payer,payer)));
    if(payers.includes(selected)) paidBySelect.value=selected;
  }
  if(accountSelect){
    const selected=accountSelect.value;
    const availableAccounts=accounts.filter(account=>account?.id&&account?.name);
    accountSelect.replaceChildren(new Option('All accounts',''),...availableAccounts.map(account=>new Option(account.name,account.id)));
    if(availableAccounts.some(account=>account.id===selected)) accountSelect.value=selected;
  }
}
function updateCsvExportSummary(){
  const summary=document.getElementById('csvExportSummary');
  if(!summary)return;
  const selected=['csvExportExpense','csvExportIncome','csvExportTransfer'].filter(id=>document.getElementById(id)?.checked).length;
  summary.textContent=`CSV · ${selected} ${selected===1?'type':'types'} selected`;
}
function expCSV(){
  const range=getCsvExportRange();
  if(!range) return;
  const types=getCsvExportTypes();
  if(!types) return;
  const payerFilter=document.getElementById('csvExportPaidBy')?.value||'';
  const accountFilter=document.getElementById('csvExportAccount')?.value||'';
  const isIncluded=record=>{
    if(safeTime(record.datetime)===null) return false;
    if(!range.start||!range.end) return true;
    const datetime=new Date(record.datetime);
    return !Number.isNaN(datetime.getTime())&&datetime>=range.start&&datetime<=range.end;
  };
  const esc=v=>{const text=String(v??'');const safe=typeof v==='string'&&/^[\s\u0000-\u001f]*[=+@\-]/.test(text)?`'${text}`:text;return `"${safe.replace(/"/g,'""')}"`;};
  const accountName=id=>accountById(id)?.name||'';
  const exportRows=[];
  const addRow=(datetime,columns,metadata={})=>exportRows.push({datetime,columns,...metadata});
  if(types.expense) purchases.filter(isIncluded).forEach(p=>(p.items||[]).forEach(it=>addRow(p.datetime,[
    'Expense',fmtS(p.datetime),
    getCategoryLabel(getPurchasePath(p,it.category).category),
    getCategoryLabel(getPurchasePath(p,it.category).category,getPurchasePath(p,it.category).subcategory,getPurchasePath(p,it.category).leaf),
    p.store,'',p.payMode,accountName(p.accountId),'','',p.paidBy||'',it.name,it.qty,it.unit||'pcs',
    it.price===undefined||it.price===''?'':decimalPaise(it.price),p.notes||''
  ],{type:'expense',paidBy:String(p.paidBy||'').trim(),accountIds:[p.accountId].filter(Boolean)})));
  if(types.expense) expenses.filter(isIncluded).forEach(e=>addRow(e.datetime,[
    'Expense',fmtS(e.datetime),getCategoryLabel(normalizeExpensePathParts(e.category,e.subcategory,e.leaf).category),getCategoryLabel(...Object.values(normalizeExpensePathParts(e.category,e.subcategory,e.leaf))),
    '','',e.payMode||'',accountName(e.accountId),'','',e.paidBy||'','','','',decimalPaise(e.amount),e.notes||''
  ],{type:'expense',paidBy:String(e.paidBy||'').trim(),accountIds:[e.accountId].filter(Boolean)}));
  if(types.income) incomes.filter(isIncluded).forEach(i=>addRow(i.datetime,[
    'Income',fmtS(i.datetime),'Income',i.category,'','','',accountName(i.accountId),...Array(6).fill(''),decimalPaise(i.amount),i.notes||''
  ],{type:'income',paidBy:'',accountIds:[i.accountId].filter(Boolean)}));
  if(types.transfer) transfers.filter(isIncluded).forEach(t=>addRow(t.datetime,[
    'Transfer',fmtS(t.datetime),'Transfer',t.direction,t.from,t.to,'',accountName(t.kind==='own'?t.fromAccountId:t.accountId),t.kind==='own'?accountName(t.toAccountId):'',t.kind||'person',t.personName||'','','','',decimalPaise(t.amount),t.notes||''
  ],{type:'transfer',paidBy:'',accountIds:(t.kind==='own'?[t.fromAccountId,t.toAccountId]:[t.accountId]).filter(Boolean)}));
  const filteredRows=exportRows.filter(row=>(!payerFilter||row.paidBy===payerFilter)&&(!accountFilter||row.accountIds.includes(accountFilter)));
  filteredRows.sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime));
  if(!filteredRows.length){
    toast('No transactions found for this export period');
    return;
  }
  const rows=[['Type','Date','Category','Subcategory / Label','Store / From','To','Payment','Account','To account','Kind','Paid By','Item','Qty','Unit','Amount','Notes'],...filteredRows.map(row=>row.columns)];
  const blob=new Blob(['\uFEFF',rows.map(r=>r.map(esc).join(',')).join('\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`moneynest_history_${range.label}.csv`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  toast(`CSV exported: ${filteredRows.length} row${filteredRows.length===1?'':'s'}`);
}

function renderIns(){
  renderReminders();
  renderTransferReviews();
  updateBackupInfo();
  const appLockToggle=document.getElementById('appLockToggle');
  const appLockText=document.getElementById('appLockText');
  const appLockEnabled=isAppPinEnabled();
  const homeLockBtn=document.getElementById('homeLockBtn');
  if(homeLockBtn) homeLockBtn.hidden=!appLockEnabled;
  if(appLockToggle) appLockToggle.checked=appLockEnabled;
  if(appLockText){
    appLockText.textContent=appLockEnabled
      ?'PIN lock is active. Additional layer of on-device access protection — does not encrypt stored data or backups.'
      :'Enable a 4-digit PIN for an additional layer of on-device access protection. Does not encrypt stored data or backups.';
  }
  const defaultPayerInput=document.getElementById('defaultPayerInput');
  if(defaultPayerInput) defaultPayerInput.value=getDefaultPayer();
}


function isPlainObject(value){
  return !!value && typeof value==='object' && !Array.isArray(value);
}
function isValidDateValue(value){
  return typeof value==='string' && !Number.isNaN(Date.parse(value));
}
function isValidVersionValue(value){
  return value===undefined || value===null || Number.isFinite(Number(value)) || (typeof value==='string'&&/^v?\d+(?:\.\d+){0,2}$/i.test(value.trim()));
}
function validateBackupEntryArray(list, requiredFields){
  if(!Array.isArray(list)) return false;
  return list.every(item=>{
    if(!isPlainObject(item)) return false;
    if(item.id!==undefined && typeof item.id!=='string' && typeof item.id!=='number') return false;
    return requiredFields.every(field=>field(item));
  });
}
function validateBackupItems(items){
  if(items===undefined) return true;
  if(!Array.isArray(items)) return false;
  return items.every(item=>isPlainObject(item) && typeof item.name==='string'
    && (item.qty===undefined || (String(item.qty).trim()!=='' && Number.isFinite(Number(item.qty)) && Number(item.qty)>0))
    && (item.price===undefined || (String(item.price).trim()!=='' && Number.isFinite(Number(item.price)) && Number(item.price)>=0)));
}
function validateStringMap(value){
  if(!isPlainObject(value)) return false;
  return Object.values(value).every(entry=>typeof entry==='string');
}
function validateNumericMap(value){
  if(!isPlainObject(value)) return false;
  return Object.values(value).every(entry=>Number.isFinite(Number(entry)));
}
function validateNestedNumericMap(value){
  if(!isPlainObject(value)) return false;
  return Object.values(value).every(monthMap=>validateNumericMap(monthMap));
}

Object.assign(window,{
  startFreshSetup,
  triggerWelcomeRestore,
  handleRestoreBackup,
  editProfileName,
  saveProfileNameInline,
  closeProfileNameInline
});

const APP_PIN_STORAGE_KEY='mn_app_pin_v1';
let pinModalMode='set';
function readAppPinRecord(){
  try{
    const parsed=JSON.parse(localStorage.getItem(APP_PIN_STORAGE_KEY)||'null');
    return parsed&&typeof parsed.salt==='string'&&typeof parsed.hash==='string'?parsed:null;
  }catch(error){/* ignore blocked or invalid storage */return null;}
}
function isAppPinEnabled(){
  return !!readAppPinRecord();
}
function makePinSalt(){
  const bytes=new Uint8Array(16);
  if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(bytes);
  else for(let i=0;i<bytes.length;i++)bytes[i]=Math.floor(Math.random()*256);
  return [...bytes].map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function hashAppPin(pin,salt){
  const input=`${salt}:${pin}:moneynest-pin-v1`;
  if(globalThis.crypto?.subtle&&typeof TextEncoder==='function'){
    const digest=await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(input));
    return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  let h=2166136261;
  for(let i=0;i<input.length;i++){h^=input.charCodeAt(i);h=Math.imul(h,16777619);}
  return (h>>>0).toString(16).padStart(8,'0');
}
async function verifyAppPin(pin){
  const record=readAppPinRecord();
  if(!record||!/^\d{4}$/.test(String(pin||'')))return false;
  return (await hashAppPin(String(pin),record.salt))===record.hash;
}
function openPinModal(mode){
  pinModalMode=mode;
  const modal=document.getElementById('pinSetupModal');
  const title=document.getElementById('pinSetupTitle');
  const primaryLabel=document.getElementById('pinPrimaryLabel');
  const confirmField=document.getElementById('pinConfirmField');
  const primaryInput=document.getElementById('pinPrimaryInput');
  const confirmInput=document.getElementById('pinConfirmInput');
  const errorEl=document.getElementById('pinSetupError');
  const submitBtn=document.getElementById('pinSetupSubmitBtn');
  if(!modal)return;
  if(title)title.textContent=mode==='disable'?'Disable App Lock PIN':'Set your App Lock PIN';
  const note=document.getElementById('pinSetupNote');
  if(note)note.textContent=mode==='disable'?'Enter your current 4-digit PIN to disable App Lock.':'Additional layer of on-device access protection — does not encrypt stored data or backups.';
  if(primaryLabel)primaryLabel.textContent=mode==='disable'?'Current PIN':'4-digit PIN';
  if(confirmField)confirmField.hidden=mode==='disable';
  if(submitBtn)submitBtn.textContent=mode==='disable'?'Disable PIN':'Save PIN & Enable';
  if(primaryInput)primaryInput.value='';
  if(confirmInput)confirmInput.value='';
  if(errorEl){errorEl.textContent='';errorEl.hidden=true;}
  modal.hidden=false;
  modal.classList.add('on');
  primaryInput?.focus();
}
function cancelPinModal(){
  const modal=document.getElementById('pinSetupModal');
  if(modal){modal.classList.remove('on');modal.hidden=true;}
  renderIns();
}
async function submitPinModal(event){
  event.preventDefault();
  const primary=String(document.getElementById('pinPrimaryInput')?.value||'').trim();
  const confirmPin=String(document.getElementById('pinConfirmInput')?.value||'').trim();
  const errorEl=document.getElementById('pinSetupError');
  const showError=msg=>{if(errorEl){errorEl.textContent=msg;errorEl.hidden=false;}};
  if(!/^\d{4}$/.test(primary)){showError('Please enter a 4-digit PIN.');return;}
  if(pinModalMode==='disable'){
    if(!(await verifyAppPin(primary))){showError('Incorrect PIN.');return;}
    try{localStorage.removeItem(APP_PIN_STORAGE_KEY);}catch(error){/* ignore blocked storage */}
    cancelPinModal();
    toast('PIN lock disabled');
    return;
  }
  if(primary!==confirmPin){showError('PINs do not match.');return;}
  const salt=makePinSalt();
  const hash=await hashAppPin(primary,salt);
  try{localStorage.setItem(APP_PIN_STORAGE_KEY,JSON.stringify({salt,hash}));}catch(error){showError('Could not save PIN on this device.');return;}
  cancelPinModal();
  toast('PIN lock enabled');
}
function toggleAppLockUi(toggle){
  const wantEnabled=!!toggle?.checked;
  if(wantEnabled&&!isAppPinEnabled()){
    openPinModal('set');
    return;
  }
  if(!wantEnabled&&isAppPinEnabled()){
    openPinModal('disable');
    return;
  }
  renderIns();
}
function lockAppNow(){
  if(!isAppPinEnabled())return;
  const screen=document.getElementById('pinLockScreen');
  const input=document.getElementById('pinUnlockInput');
  const errorEl=document.getElementById('pinLockError');
  if(!screen)return;
  if(input)input.value='';
  if(errorEl){errorEl.textContent='';errorEl.hidden=true;}
  screen.hidden=false;
  input?.focus();
}
function unlockAppScreen(){
  const screen=document.getElementById('pinLockScreen');
  const input=document.getElementById('pinUnlockInput');
  if(screen)screen.hidden=true;
  if(input)input.value='';
}
async function submitPinUnlock(event){
  event.preventDefault();
  const input=document.getElementById('pinUnlockInput');
  const errorEl=document.getElementById('pinLockError');
  const pin=String(input?.value||'').trim();
  if(!/^\d{4}$/.test(pin)){
    if(errorEl){errorEl.textContent='Please enter your 4-digit PIN.';errorEl.hidden=false;}
    return;
  }
  const ok=await verifyAppPin(pin);
  if(ok){unlockAppScreen();return;}
  if(errorEl){errorEl.textContent='Incorrect PIN. Try again.';errorEl.hidden=false;}
  if(input){input.value='';input.focus();}
}
function bindPinLockKeypad(){
  const input=document.getElementById('pinUnlockInput');
  if(!input||input.dataset.bound==='1')return;
  input.dataset.bound='1';
  input.addEventListener('input',()=>{
    const errorEl=document.getElementById('pinLockError');
    if(errorEl&&!errorEl.hidden)errorEl.hidden=true;
  });
}

function categoryManagerBudgetValue(path,budgets=getCategoryBudgetsForMonth(budgetCursor)){
  const key=pathKey(path);
  const legacyValue=path.length===2&&EXPENSE_TREE[path[0]]?.sub?.[path[1]]?._grocery?budgets[path[1]]:undefined;
  const value=budgets[key]??legacyValue??0;
  return Number(value)>0?fromPaise(Number(value)):'';
}

function categoryManagerLimitField(path,budgets){
  const key=pathKey(path);
  const id=`categoryLimit_${key.replace(/[^a-z0-9]/gi,'_')}`;
  const value=categoryManagerBudgetValue(path,budgets);
  return `<label class="category-manager-limit" aria-label="${safeText(path.join(' '))} monthly cap"><span aria-hidden="true">₹</span><input id="${safeText(id)}" data-budget-path="${safeText(key)}" data-money-input type="text" inputmode="decimal" autocomplete="off" value="${safeText(window.MoneyNestMoney.formatMoneyInput(value))}" placeholder="limit" aria-label="${safeText(path.join(' '))} monthly limit" data-input-action="update-category-manager-total"></label>`;
}

function updateCategoryCapWarnings(){
  document.querySelectorAll('#catMgrFields .category-editor-group').forEach(group=>{
    const warn=group.querySelector('.category-cap-warning');
    if(!warn) return;
    const parentInput=group.querySelector('.category-manager-category-row input[data-budget-path]');
    const subInputs=[...group.querySelectorAll('.category-inline-list input[data-budget-path]')];
    let parentPaise=0;
    try{const v=window.MoneyNestMoney.parseMoneyInput(parentInput?.value||'');if(Number.isFinite(v)&&v>0)parentPaise=toPaise(parentInput.value);}catch(error){parentPaise=0;}
    const subPaise=subInputs.reduce((sum,input)=>{
      try{const v=window.MoneyNestMoney.parseMoneyInput(input.value||'');return sum+(Number.isFinite(v)&&v>0?toPaise(input.value):0);}catch(error){return sum;}
    },0);
    if(parentPaise>0&&subPaise>parentPaise){
      warn.textContent=`Sub-category limits total ${fmt(subPaise)} (${fmt(subPaise-parentPaise)} over the ${fmt(parentPaise)} category cap).`;
      warn.hidden=false;
      group.classList.add('has-cap-warning');
    }else{
      warn.textContent='';
      warn.hidden=true;
      group.classList.remove('has-cap-warning');
    }
  });
}

function updateCategoryManagerTotal(){
  const total=[...document.querySelectorAll('#catMgrFields input[data-budget-path]')].reduce((sum,input)=>{let value;try{value=window.MoneyNestMoney.parseMoneyInput(input.value);}catch(error){return sum;}return sum+(value>0?toPaise(input.value):0);},0);
  const totalEl=document.getElementById('categoryManagerTotal');
  if(totalEl) totalEl.textContent=fmt(total);
  updateCategoryCapWarnings();
}

let catMgrCursor=null;
function getCatMgrCursor(){
  if(!catMgrCursor) catMgrCursor=new Date((budgetCursor||new Date()).getFullYear(),(budgetCursor||new Date()).getMonth(),1);
  return catMgrCursor;
}
function updateCategoryManagerMonthLabel(){
  const el=document.getElementById('categoryManagerMonthLabel');
  if(el) el.textContent=getCatMgrCursor().toLocaleDateString('en-IN',{month:'short',year:'numeric'});
}
function shiftCategoryManagerMonth(delta){
  const cur=getCatMgrCursor();
  catMgrCursor=new Date(cur.getFullYear(),cur.getMonth()+delta,1);
  renderCategoryManager();
}
function copyPreviousMonthCategoryLimits(){
  const cur=getCatMgrCursor();
  const prevMonth=new Date(cur.getFullYear(),cur.getMonth()-1,1);
  const prevLabel=prevMonth.toLocaleDateString('en-IN',{month:'short',year:'numeric'});
  const prevBudgets=getCategoryBudgetsForMonth(prevMonth);
  const hasAny=Object.values(prevBudgets).some(v=>Number(v)>0);
  if(!hasAny){
    toast(`No limits saved in ${prevLabel} to copy`);
    return;
  }
  const inputs=[...document.querySelectorAll('#catMgrFields input[data-budget-path]')];
  inputs.forEach(input=>{
    const path=input.dataset.budgetPath||'';
    const parts=path.split('>').filter(Boolean);
    const val=categoryManagerBudgetValue(parts,prevBudgets);
    input.value=val?window.MoneyNestMoney.formatMoneyInput(val):'';
  });
  updateCategoryManagerTotal();
  toast(`Copied limits from ${prevLabel} — tap Save to apply`);
}
function renderCategoryManager(){
  const wrap=document.getElementById('catMgrFields');
  if(!wrap) return;
  const activeCursor=getCatMgrCursor();
  updateCategoryManagerMonthLabel();
  const budgets=getCategoryBudgetsForMonth(activeCursor);
  const rows=[];
  getSortedCategoryEntries(EXPENSE_TREE).forEach(([cat,catNode])=>{
    const subcategories=getSortedCategoryEntries(catNode.sub,[cat]);
    const rowsForChildren=(nodes,parentPath)=>nodes.map(([name,node])=>{
      const path=[...parentPath,name],key=pathKey(path),icon=getExpenseIcon(...path);
      return `<div class="category-manager-sub-row${parentPath.length>1?' nested':''}"><div class="category-manager-sub-name"><span class="category-inline-icon" aria-hidden="true">${iconHtml(icon||'receipt_long')}</span><input id="cl_${safeText(key)}" value="${safeText(getCategoryLabel(...path))}" data-path="${safeText(key)}" aria-label="${safeText(path.join(' '))} label"><button type="button" class="category-inline-edit" aria-label="Edit ${safeText(getCategoryLabel(...path))}" data-action="focus-prev-input">${iconHtml('edit')}</button></div>${categoryManagerLimitField(path,budgets)}</div>${node.sub?rowsForChildren(getSortedCategoryEntries(node.sub,path),path):''}`;
    }).join('');
  const catKey=safeText(cat),catId=encodeURIComponent(cat);
    const catPath=[cat],catPathKey=pathKey(catPath);
    rows.push(`<article class="category-editor-group"><button type="button" class="category-editor-identity" aria-expanded="false" aria-controls="categoryBody_${catId}" data-action="toggle-category-editor" data-category-key="${catKey}"><span class="category-editor-icon" aria-hidden="true">${iconHtml(catNode.icon||'receipt_long')}</span><span class="category-editor-title"><strong>${safeText(getCategoryLabel(cat))}</strong><small>${subcategories.length} sub-categories</small></span>${iconHtml('keyboard_arrow_down','', 'category-editor-chevron')}</button><div class="category-editor-body" id="categoryBody_${catId}" hidden><div class="category-manager-field-head"><label for="cl_${safeText(catPathKey)}">Category name</label><span>Monthly cap</span></div><div class="category-manager-category-row"><div class="category-name-control"><input id="cl_${safeText(catPathKey)}" value="${safeText(getCategoryLabel(cat))}" data-path="${safeText(catPathKey)}" aria-label="${safeText(cat)} category name"><button type="button" class="category-inline-edit" aria-label="Edit category name" data-action="focus-prev-input">${iconHtml('edit')}</button></div>${categoryManagerLimitField(catPath,budgets)}</div><p class="category-cap-warning" role="status" hidden></p><div class="category-subheading"><strong>Sub-categories &amp; limits</strong><button type="button" class="category-add-subcategory" disabled title="Adding new sub-categories is not supported yet">+ Add</button></div><div class="category-inline-list">${rowsForChildren(subcategories,catPath)}</div></div></article>`);
  });
  wrap.innerHTML=rows.join('');
  updateCategoryManagerTotal();
}

function toggleCategoryEditor(category,button){
  const body=document.getElementById(`categoryBody_${encodeURIComponent(category)}`);
  if(!body||!button)return;
  const expanded=button.getAttribute('aria-expanded')!=='true';
  button.setAttribute('aria-expanded',String(expanded));
  body.hidden=!expanded;
}

function openCategoriesManager(){
  catMgrCursor=new Date((budgetCursor||new Date()).getFullYear(),(budgetCursor||new Date()).getMonth(),1);
  return window.MoneyNestUI.openCategoriesManager({renderCategoryManager});
}

function closeCategoriesManager(){
  return window.MoneyNestUI.closeCategoriesManager();
}

async function saveCategoryLabels(){
  const next={};
  document.querySelectorAll('#catMgrFields input[data-path]').forEach(input=>{
    const path=input.getAttribute('data-path');
    const value=(input.value||'').trim();
    const fallback=path.split('>').slice(-1)[0]||'';
    if(value&&value!==fallback) next[path]=value;
  });
  const previousLabels=categoryLabels;
  const previousBudgets=Object.fromEntries(Object.entries(catBudgetsByMonth).map(([month,values])=>[month,{...values}]));
  const activeCursor=getCatMgrCursor();
  const nextBudgets={...getCategoryBudgetsForMonth(activeCursor)};
  CATS.forEach(cat=>delete nextBudgets[cat]);
  document.querySelectorAll('#catMgrFields input[data-budget-path]').forEach(input=>{
    let value;try{value=window.MoneyNestMoney.parseMoneyInput(input.value);}catch(error){value=NaN;}
    const path=input.getAttribute('data-budget-path');
    if(path) delete nextBudgets[path];
    if(Number.isFinite(value)&&value>0&&path) nextBudgets[path]=toPaise(input.value);
  });
  categoryLabels=next;
  setCategoryBudgetsForMonth(activeCursor,nextBudgets);
  if(!persistLocalChange()){
    categoryLabels=previousLabels;
    catBudgetsByMonth=previousBudgets;
    return;
  }
  closeCategoriesManager();
  renderDash();
  renderHist();
  renderSessions();
  renderCalendarView();
  renderIns();
  updateHdr('off');
  toast('Categories and limits saved');
}

function openSett(){return goTab('ins',document.getElementById('navIns'));}
let clearDataChoiceResolver=null;
function requestClearDataChoice(){
  const modal=document.getElementById('clearDataConfirmModal');
  if(!modal)return Promise.resolve('cancel');
  return new Promise(resolve=>{
    clearDataChoiceResolver=resolve;
    modal.hidden=false;
    modal.classList.add('on');
    modal.querySelector('[data-clear-choice="cancel"]')?.focus();
    modal.addEventListener('click',event=>{if(event.target===modal)resolveClearDataChoice('cancel');},{once:true});
    document.addEventListener('keydown',handleClearDataModalKeydown);
  });
}
function handleClearDataModalKeydown(event){
  if(event.key==='Escape'){event.preventDefault();resolveClearDataChoice('cancel');}
}
function resolveClearDataChoice(choice){
  if(!clearDataChoiceResolver)return;
  const resolve=clearDataChoiceResolver;
  clearDataChoiceResolver=null;
  const modal=document.getElementById('clearDataConfirmModal');
  modal?.classList.remove('on');
  if(modal)modal.hidden=true;
  document.removeEventListener('keydown',handleClearDataModalKeydown);
  document.getElementById('clearDataButton')?.focus({preventScroll:true});
  resolve(choice);
}
async function resetApp(){
  const choice=await requestClearDataChoice();
  if(choice==='cancel')return;
  if(choice==='backup'&&!await downloadBackupFile({silent:true}))return;
  try{await clearBackupDirectoryHandle();}catch(error){console.warn('Could not clear the saved backup folder preference',error);}
  ['gt_state_v1','gt_p','gt_e','gt_i','gt_t','gt_b','gt_cb','gt_bm','gt_cbm','gt_del','gt_cl','gt_state_prerepair','gt_profile_name','gt_app_lock_ui','gt_last_account','mn_restore_undo_v1','mn_storage_persistence_requested',DEFAULT_PAYER_KEY,LAST_BACKUP_AT_KEY,ONBOARDED_KEY].forEach(k=>localStorage.removeItem(k));
  location.reload();
}

const ORIGINAL_DATA_KEYS=['gt_state_v1','gt_p','gt_e','gt_i','gt_t','gt_b','gt_cb','gt_bm','gt_cbm','gt_del','gt_cl'];
// Stores the untouched originals (snapshot and legacy keys) in one key before anything is repaired.
function keepOriginalDataCopy(){
  const keys={};
  ORIGINAL_DATA_KEYS.forEach(key=>{const value=localStorage.getItem(key);if(value!==null) keys[key]=value;});
  if(!Object.keys(keys).length) return true;
  try{
    localStorage.setItem('gt_state_prerepair',JSON.stringify({app:'MoneyNest',kind:'pre-repair-copy',savedAt:new Date().toISOString(),keys}));
    return true;
  }catch(error){
    console.warn('Could not keep a pre-repair copy',error);
    return false;
  }
}
function downloadRawStorage(){
  const dump={app:'MoneyNest',kind:'raw-storage',exportedAt:new Date().toISOString(),keys:{}};
  for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);
    if(key&&key.startsWith('gt_')) dump.keys[key]=localStorage.getItem(key);
  }
  const blob=new Blob([JSON.stringify(dump,null,2)],{type:'application/json;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`moneynest-raw-storage-${getBackupStamp()}.json`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
const csvImportState={headers:[],rows:[],preview:[]};
function parseCsvText(text){
  const rows=[];let row=[],field='',inQuotes=false;
  const src=String(text||'').replace(/^\uFEFF/,'');
  for(let i=0;i<src.length;i++){
    const ch=src[i];
    if(inQuotes){
      if(ch==='"'&&src[i+1]==='"'){field+='"';i++;}
      else if(ch==='"')inQuotes=false;
      else field+=ch;
    }else if(ch==='"'){inQuotes=true;}
    else if(ch===','){row.push(field.trim());field='';}
    else if(ch==='\n'||ch==='\r'){
      if(ch==='\r'&&src[i+1]==='\n')i++;
      row.push(field.trim());
      if(row.some(cell=>cell!==''))rows.push(row);
      row=[];field='';
    }else field+=ch;
  }
  row.push(field.trim());
  if(row.some(cell=>cell!==''))rows.push(row);
  return rows;
}
function csvHeaderMatch(headers,patterns){
  for(const pat of patterns){
    const idx=headers.findIndex(h=>pat.test(String(h||'').trim()));
    if(idx>=0)return String(idx);
  }
  return '';
}
function fillCsvMapSelect(id,headers,selectedValue,allowNone=true){
  const el=document.getElementById(id);
  if(!el)return;
  const opts=allowNone?['<option value="">— None —</option>']:[];
  headers.forEach((h,idx)=>opts.push(`<option value="${idx}">${safeText(h||`Column ${idx+1}`)}</option>`));
  el.innerHTML=opts.join('');
  el.value=selectedValue;
}
function parseCsvImportDate(raw){
  const s=String(raw||'').trim();
  if(!s)return null;
  let match=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(match){const d=new Date(Number(match[1]),Number(match[2])-1,Number(match[3]),12,0,0);return Number.isNaN(d.getTime())?null:d;}
  match=s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
  if(match){
    const y=match[3].length===2?2000+Number(match[3]):Number(match[3]);
    const d=new Date(y,Number(match[2])-1,Number(match[1]),12,0,0);
    return Number.isNaN(d.getTime())?null:d;
  }
  const fallback=new Date(s);
  return Number.isNaN(fallback.getTime())?null:fallback;
}
function parseCsvAmountPaise(raw){
  const cleaned=String(raw||'').replace(/[₹,\s]/g,'').replace(/^(?:INR|Rs\.?)/i,'');
  if(!cleaned)return null;
  const num=Number(cleaned);
  if(!Number.isFinite(num))return null;
  const paise=Math.round(num*100);
  return Number.isSafeInteger(paise)?paise:null;
}
function csvEntryDayKey(dt){
  const t=safeTime(dt);
  if(t===null)return '';
  const d=new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function buildExistingCsvSignatureSet(){
  const set=new Set();
  for(const p of purchases)set.add(`expense|${csvEntryDayKey(p.datetime)}|${p.total}`);
  for(const e of expenses)set.add(`expense|${csvEntryDayKey(e.datetime)}|${e.amount}`);
  for(const i of incomes)set.add(`income|${csvEntryDayKey(i.datetime)}|${i.amount}`);
  return set;
}
function triggerCsvImportFile(){
  document.getElementById('csvImportFileInput')?.click();
}
function resetCsvImport(){
  csvImportState.headers=[];
  csvImportState.rows=[];
  csvImportState.preview=[];
  const input=document.getElementById('csvImportFileInput');
  if(input)input.value='';
  const name=document.getElementById('csvImportFilename');
  if(name)name.textContent='No file selected';
  const map=document.getElementById('csvImportMapping');
  if(map)map.hidden=true;
  const prev=document.getElementById('csvImportPreview');
  if(prev)prev.innerHTML='';
}
async function handleCsvImportFile(input){
  const file=input?.files?.[0];
  if(!file)return;
  if(file.size>5*1024*1024){toast('CSV file is larger than 5 MB');return;}
  const text=await file.text();
  const matrix=parseCsvText(text);
  if(matrix.length<2){toast('CSV needs a header row and at least one data row');return;}
  csvImportState.headers=matrix[0];
  csvImportState.rows=matrix.slice(1);
  const name=document.getElementById('csvImportFilename');
  if(name)name.textContent=`${file.name} (${csvImportState.rows.length} rows)`;
  fillCsvMapSelect('csvMapDate',csvImportState.headers,csvHeaderMatch(csvImportState.headers,[/^date$/i,/txn.*date/i,/value.*date/i,/date/i]),false);
  fillCsvMapSelect('csvMapDesc',csvImportState.headers,csvHeaderMatch(csvImportState.headers,[/^(?:description|narration|title|category|item|particulars)$/i,/desc|narrat|detail|note|category/i]),true);
  fillCsvMapSelect('csvMapAmount',csvImportState.headers,csvHeaderMatch(csvImportState.headers,[/^amount$/i,/amount|total/i]),true);
  fillCsvMapSelect('csvMapDebit',csvImportState.headers,csvHeaderMatch(csvImportState.headers,[/debit|withdrawal|dr/i]),true);
  fillCsvMapSelect('csvMapCredit',csvImportState.headers,csvHeaderMatch(csvImportState.headers,[/credit|deposit|cr/i]),true);
  fillCsvMapSelect('csvMapType',csvImportState.headers,csvHeaderMatch(csvImportState.headers,[/^type$/i,/dr\/?cr|transaction.*type/i]),true);
  const accSel=document.getElementById('csvImportAccount');
  if(accSel){
    const active=accounts.filter(a=>!a.archived);
    accSel.innerHTML=active.map(a=>`<option value="${safeText(a.id)}">${safeText(a.name)}</option>`).join('');
    if(active[0])accSel.value=active[0].id;
  }
  const mapPanel=document.getElementById('csvImportMapping');
  if(mapPanel)mapPanel.hidden=false;
  renderCsvImportPreview();
}
function renderCsvImportPreview(){
  const previewEl=document.getElementById('csvImportPreview');
  const summaryEl=document.getElementById('csvImportSummary');
  if(!previewEl||!summaryEl)return;
  const dateIdx=document.getElementById('csvMapDate')?.value;
  const descIdx=document.getElementById('csvMapDesc')?.value;
  const amtIdx=document.getElementById('csvMapAmount')?.value;
  const debitIdx=document.getElementById('csvMapDebit')?.value;
  const creditIdx=document.getElementById('csvMapCredit')?.value;
  const typeIdx=document.getElementById('csvMapType')?.value;
  const existing=buildExistingCsvSignatureSet();
  const seenInFile=new Set();
  csvImportState.preview=csvImportState.rows.map((cols,idx)=>{
    const dt=dateIdx!==''?parseCsvImportDate(cols[Number(dateIdx)]):null;
    const desc=descIdx!==''?String(cols[Number(descIdx)]||'').trim():'';
    const rawType=typeIdx!==''?String(cols[Number(typeIdx)]||'').toLowerCase():'';
    let type='expense',amountPaise=null;
    const debitVal=debitIdx!==''?parseCsvAmountPaise(cols[Number(debitIdx)]):null;
    const creditVal=creditIdx!==''?parseCsvAmountPaise(cols[Number(creditIdx)]):null;
    const amtVal=amtIdx!==''?parseCsvAmountPaise(cols[Number(amtIdx)]):null;
    if(creditVal&&creditVal>0&&(!debitVal||debitVal===0)){type='income';amountPaise=creditVal;}
    else if(debitVal&&debitVal>0){type='expense';amountPaise=debitVal;}
    else if(amtVal!==null&&amtVal!==0){
      type=rawType.includes('income')||rawType==='credit'||rawType==='cr'?'income':'expense';
      if(amtVal<0)type='expense';
      amountPaise=Math.abs(amtVal);
    }
    const valid=!!dt&&Number.isSafeInteger(amountPaise)&&amountPaise>0;
    const sig=valid?`${type}|${csvEntryDayKey(dt)}|${amountPaise}`:'';
    const duplicate=valid&&(existing.has(sig)||seenInFile.has(sig));
    if(valid)seenInFile.add(sig);
    return {idx,dt,desc:desc||'Imported entry',type,amountPaise,valid,duplicate,selected:valid&&!duplicate};
  });
  const validCount=csvImportState.preview.filter(r=>r.valid).length;
  const dupCount=csvImportState.preview.filter(r=>r.duplicate).length;
  const invalidCount=csvImportState.preview.length-validCount;
  const readyCount=csvImportState.preview.filter(r=>r.selected).length;
  summaryEl.textContent=`${readyCount} ready to import · ${dupCount} duplicate${dupCount===1?'':'s'} skipped · ${invalidCount} invalid`;
  previewEl.innerHTML=csvImportState.preview.slice(0,100).map(r=>`
    <label class="csv-import-row${r.duplicate?' duplicate':''}${r.valid?'':' invalid'}">
      <input type="checkbox" data-csv-row-idx="${r.idx}" data-change-action="csv-import-toggle"${r.selected?' checked':''}${r.valid?'':' disabled'}/>
      <span class="csv-import-row-main">
        <strong>${safeText(r.desc)}</strong>
        <span>${r.dt?safeText(csvEntryDayKey(r.dt)):'Invalid date'} · ${safeText(r.type)}</span>
      </span>
      <span class="csv-import-row-right">
        <b class="${r.type}">${r.valid?fmt(r.amountPaise):'—'}</b>
        ${r.duplicate?'<span class="csv-import-dup-tag">Duplicate</span>':''}
      </span>
    </label>
  `).join('');
  const btn=document.getElementById('csvImportCommitBtn');
  if(btn)btn.disabled=readyCount===0;
}
function toggleCsvImportRow(checkbox){
  const idx=Number(checkbox?.dataset?.csvRowIdx);
  const row=csvImportState.preview.find(r=>r.idx===idx);
  if(row)row.selected=!!checkbox.checked;
  const readyCount=csvImportState.preview.filter(r=>r.selected).length;
  const dupCount=csvImportState.preview.filter(r=>r.duplicate).length;
  const invalidCount=csvImportState.preview.filter(r=>!r.valid).length;
  const summaryEl=document.getElementById('csvImportSummary');
  if(summaryEl)summaryEl.textContent=`${readyCount} ready to import · ${dupCount} duplicate${dupCount===1?'':'s'} skipped · ${invalidCount} invalid`;
  const btn=document.getElementById('csvImportCommitBtn');
  if(btn)btn.disabled=readyCount===0;
}
function commitCsvImport(){
  const toImport=csvImportState.preview.filter(r=>r.valid&&r.selected);
  if(!toImport.length){toast('No rows selected to import');return;}
  const accountId=document.getElementById('csvImportAccount')?.value||defaultAccountId();
  const prevExpenses=expenses,prevIncomes=incomes;
  const nextExpenses=[...expenses],nextIncomes=[...incomes];
  for(const row of toImport){
    const id=uid();
    const dtIso=row.dt.toISOString();
    if(row.type==='income'){
      nextIncomes.push({id,category:'Other',amount:row.amountPaise,datetime:dtIso,accountId,notes:row.desc});
    }else{
      nextExpenses.push({id,category:'Others',subcategory:'',leaf:'',customName:row.desc,amount:row.amountPaise,datetime:dtIso,payMode:accountLabel(accountId),accountId,paidBy:getDefaultPayer()||'',notes:`Imported from CSV: ${row.desc}`});
    }
  }
  expenses=nextExpenses;incomes=nextIncomes;
  if(!persistLocalChange()){expenses=prevExpenses;incomes=prevIncomes;return;}
  renderDash();renderHist();renderSessions();renderReports();updateHdr('off');
  const count=toImport.length;
  resetCsvImport();
  toast(`Imported ${count} entr${count===1?'y':'ies'} from CSV`);
}
