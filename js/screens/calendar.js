function shiftCalendarMonth(delta){
  setAppMonth(new Date(calCursor.getFullYear(),calCursor.getMonth()+delta,1));
}
function sameDay(a,b){
  if(safeTime(a)===null||safeTime(b)===null)return false;
  return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
}

function selectCalendarDate(year,month,day){
  selectedCalendarDate=new Date(year,month,day);
  sessionDateFilter=new Date(selectedCalendarDate);
  sessionCategoryFilter=null;
  const searchEl=document.getElementById('txSearch');
  const typeEl=document.getElementById('txFilter');
  const accountEl=document.getElementById('txAccountFilter');
  const payerEl=document.getElementById('txPaidByFilter');
  if(searchEl)searchEl.value='';
  if(typeEl)typeEl.value='all';
  if(accountEl)accountEl.value='';
  if(payerEl)payerEl.value='';
  setAppMonth(new Date(year,month,1));
  showSubTab('sess');
  document.getElementById('sub-sess')?.scrollIntoView({behavior:'smooth',block:'start'});
}

async function deleteEntriesForPredicate(predicate, label){
  const purchaseIds=purchases.filter(p=>safeTime(p.datetime)!==null&&predicate(new Date(p.datetime))).map(p=>p.id);
  const expenseIds=expenses.filter(e=>safeTime(e.datetime)!==null&&predicate(new Date(e.datetime))).map(e=>e.id);
  const incomeIds=incomes.filter(i=>safeTime(i.datetime)!==null&&predicate(new Date(i.datetime))).map(i=>i.id);
  const transferIds=transfers.filter(t=>safeTime(t.datetime)!==null&&predicate(new Date(t.datetime))).map(t=>t.id);
  const totalCount=purchaseIds.length+expenseIds.length+incomeIds.length+transferIds.length;
  if(!totalCount){
    toast(`No entries found for this ${label}`);
    return false;
  }
  if(!(await requestConfirmModal({title:`Delete ${totalCount} entr${totalCount!==1?'ies':'y'}?`,message:`All entries for ${label} will be removed. This cannot be undone.`,confirmLabel:'Delete all',danger:true}))) return false;
  const previousEntries={purchases,expenses,incomes,transfers};
  purchases=purchases.filter(p=>!purchaseIds.includes(p.id));
  expenses=expenses.filter(e=>!expenseIds.includes(e.id));
  incomes=incomes.filter(i=>!incomeIds.includes(i.id));
  transfers=transfers.filter(t=>!transferIds.includes(t.id));
  if(!persistLocalChange()){
    ({purchases,expenses,incomes,transfers}=previousEntries);
    return false;
  }
  if(editingEntry&&(
    (editingEntry.type==='purchase'&&purchaseIds.includes(editingEntry.id))||
    (editingEntry.type==='expense'&&expenseIds.includes(editingEntry.id))||
    (editingEntry.type==='income'&&incomeIds.includes(editingEntry.id))||
    (editingEntry.type==='transfer'&&transferIds.includes(editingEntry.id))
  )){
    resetExpPath();
  }
  _buildPriceCache();
  renderDash();
  renderHist();
  renderSessions();
  renderCalendarView();
  updateHdr('off');
  toast(`${totalCount} entr${totalCount!==1?'ies':'y'} deleted`);
  return true;
}
async function deleteCalendarDay(){
  if(!selectedCalendarDate){
    toast('Select a day first');
    return;
  }
  const day=new Date(selectedCalendarDate);
  const dayLabel=day.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  if(!await deleteEntriesForPredicate(date=>sameDay(date,day),dayLabel))return;
  selectedCalendarDate=null;
  sessionDateFilter=null;
  renderSessions();
  renderCalendarView();
}
async function deleteCalendarMonth(){
  const year=calCursor.getFullYear();
  const month=calCursor.getMonth();
  const monthLabel=calCursor.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
  const deleted=await deleteEntriesForPredicate(date=>date.getFullYear()===year&&date.getMonth()===month,monthLabel);
  if(deleted&&selectedCalendarDate&&selectedCalendarDate.getFullYear()===year&&selectedCalendarDate.getMonth()===month){
    selectedCalendarDate=null;
    renderCalendarView();
  }
}

function renderCalendarView(){
  const title=document.getElementById('calTitle');
  const count=document.getElementById('calCount');
  const grid=document.getElementById('calendarGrid');
  const deleteDayButton=document.getElementById('calendarDeleteDayBtn');
  if(!title||!count||!grid) return;
  if(!grid.dataset.dateSelectionBound){
    grid.addEventListener('click',event=>{
      const button=event.target.closest?.('.calendar-day[data-calendar-date]');
      if(!button)return;
      const [year,month,day]=button.dataset.calendarDate.split('-').map(Number);
      selectCalendarDate(year,month-1,day);
    });
    grid.dataset.dateSelectionBound='true';
  }
  const year=calCursor.getFullYear();
  const month=calCursor.getMonth();
  const hasSelectedCalendarDate=!!(selectedCalendarDate&&selectedCalendarDate.getFullYear()===year&&selectedCalendarDate.getMonth()===month);
  if(deleteDayButton)deleteDayButton.hidden=!hasSelectedCalendarDate;
  const first=new Date(year,month,1);
  const startDay=first.getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const monthly=getCombinedEntriesForMonth(calCursor);
  const byDay={};
  monthly.forEach(entry=>{
    const day=new Date(entry.datetime).getDate();
    if(!byDay[day]) byDay[day]={income:0,expense:0,total:0,own:0};
    if(entry.type==='income'){
      byDay[day].income+=entry.amount;
      byDay[day].total+=entry.amount;
    }else if(entry.type==='purchase' || entry.type==='expense'){
      byDay[day].expense+=entry.amount;
      byDay[day].total+=entry.amount;
    }else if(entry.type==='transfer'){
      if(isTransferReceive(entry.record)){
        byDay[day].income+=entry.amount;
      }else if(isTransferSent(entry.record)){
        byDay[day].expense+=entry.amount;
      }
      if(transferEffect(entry.record)===0) byDay[day].own+=entry.amount;
      else byDay[day].total+=entry.amount;
    }
  });
  title.textContent=first.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
  count.textContent=`${monthly.length} transactions`;
  const amounts=Object.values(byDay).map(v=>v.total);
  const max=Math.max(...amounts,0);
  let html='';
  for(let i=0;i<startDay;i++)html+='<div class="calendar-cell empty"></div>';
  for(let day=1;day<=daysInMonth;day++){
    const dayMeta=byDay[day]||{income:0,expense:0,total:0,own:0};
    const amt=dayMeta.total||0;
    let cls='';
    if(amt>0&&max>0){
      const ratio=amt/max;
      cls=ratio>.85?' top':ratio>.55?' high':ratio>.25?' mid':'';
    }
    const selected=selectedCalendarDate&&selectedCalendarDate.getFullYear()===year&&selectedCalendarDate.getMonth()===month&&selectedCalendarDate.getDate()===day;
    const today=new Date();
    const isToday=today.getFullYear()===year&&today.getMonth()===month&&today.getDate()===day;
    html+=`<div class="calendar-cell${selected?' selected':''}">
      <button type="button" class="calendar-day${isToday?' today':''}${selected?' selected':''}"${selected||isToday?' aria-current="date"':''} data-calendar-date="${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}" aria-label="${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}">${day}</button>
      ${(dayMeta.expense||dayMeta.income||dayMeta.own)?`<div class="calendar-amounts">
        ${dayMeta.expense?`<div class="calendar-amt expense${cls&&dayMeta.expense>=dayMeta.income?` ${cls}`:''}" title="−${fmt(dayMeta.expense)}">${calAmt(dayMeta.expense,'expense')}</div>`:''}
        ${dayMeta.income?`<div class="calendar-amt income" title="+${fmt(dayMeta.income)}">${calAmt(dayMeta.income,'income')}</div>`:''}
        ${dayMeta.own?`<div class="calendar-amt" style="color:${OWN_TRANSFER_STYLE.color}" title="Between my accounts: ${fmt(dayMeta.own)}">↔ ${calAmt(dayMeta.own)}</div>`:''}
      </div>`:''}
    </div>`;
  }
  const totalCells=startDay+daysInMonth;
  const tail=(7-(totalCells%7))%7;
  for(let i=0;i<tail;i++)html+='<div class="calendar-cell empty"></div>';
  grid.innerHTML=html;
}
