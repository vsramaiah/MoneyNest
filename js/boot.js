function deleteTransactionByType(type,id){
  if(type==='purchase')return delPurch(id);
  if(type==='expense')return delExpense(id);
  if(type==='income')return delIncome(id);
  if(type==='transfer')return delTransfer(id);
}
const DELEGATED_CLICK_ACTIONS={
  'open-report-category':el=>openReportCategory(el),
  'clear-insight-category-filter':()=>clearInsightCategoryFilter(),
  'open-tx-detail':el=>openTransactionDetails(el.dataset.txType,el.dataset.txId),
  'close-tx-and-duplicate':el=>{closeTransactionDetails();startEdit(el.dataset.txId,el.dataset.txType,true);},
  'close-tx-and-edit':el=>{closeTransactionDetails();startEdit(el.dataset.txId,el.dataset.txType);},
  'close-tx-and-delete':el=>{closeTransactionDetails();deleteTransactionByType(el.dataset.txType,el.dataset.txId);},
  'save-favorite':el=>saveFavorite(el.dataset.txType,el.dataset.txId),
  'close-transaction-details':()=>closeTransactionDetails(),
  'swipe-edit':(el,ev)=>{ev.stopPropagation();startEdit(el.dataset.txId,el.dataset.txType);},
  'swipe-delete':(el,ev)=>{ev.stopPropagation();deleteTransactionByType(el.dataset.txType,el.dataset.txId);},
  'focus-prev-input':el=>el.previousElementSibling?.focus(),
  'toggle-category-editor':el=>toggleCategoryEditor(el.dataset.categoryKey,el),
  'add-bulk-grocery-row':()=>addBulkGroceryRow(),
  'remove-bulk-grocery-row':el=>removeBulkGroceryRow(el),
  'apply-entry-time':()=>applyEntryTime(),
  'change-entry-category':()=>changeEntryCategory(),
  'clear-session-category-filter':()=>clearSessionCategoryFilter(),
  'clear-session-date-filter':()=>clearSessionDateFilter(),
  'close-grocery-detail':()=>closeGroceryDetail(),
  'confirm-recurring-reminder':el=>confirmRecurringReminder(el.dataset.reminderId),
  'mark-reminder-paid':el=>markReminderPaid(el.dataset.reminderId),
  'skip-recurring-reminder':el=>skipRecurringReminder(el.dataset.reminderId),
  'edit-reminder':el=>editReminder(el.dataset.reminderId),
  'delete-reminder':el=>deleteReminder(el.dataset.reminderId),
  'edit-account':el=>editAccount(el.dataset.accountId),
  'delete-account':el=>deleteAccount(el.dataset.accountId),
  'move-account':el=>moveAccount(el.dataset.accountId,Number(el.dataset.delta)),
  'toggle-account-archive':el=>toggleAccountArchive(el.dataset.accountId),
  'dismiss-total-mismatch-notice':()=>dismissTotalMismatchNotice(),
  'repair-unknown-accounts':()=>repairUnknownAccounts(),
  'exp-reset-l2':()=>{expState.l2=null;expState.l3=null;document.getElementById('expForm').style.display='none';renderExpDrillDown();},
  'exp-reset-l3':()=>{expState.l3=null;document.getElementById('expForm').style.display='none';renderExpDrillDown();},
  'go-tab-groc':()=>goTab('groc',document.getElementById('navGroc')),
  'go-tab-hist':()=>goTab('hist',document.getElementById('navHist')),
  'open-groc-tab-detail':el=>{goTab('groc',document.getElementById('navGroc'));openGroceryDetail(el.dataset.groceryId);},
  'open-grocery-detail':el=>openGroceryDetail(el.dataset.groceryId),
  'merge-grocery-prompt':el=>mergeGroceryPrompt(el.dataset.groceryId),
  'rename-grocery-item':el=>renameGroceryItem(el.dataset.groceryId),
  'remove-favorite':el=>removeFavorite(el.dataset.favoriteId),
  'use-favorite':el=>useFavorite(el.dataset.favoriteId),
  'select-entry-date':el=>selectEntryDate(Number(el.dataset.year),Number(el.dataset.month),Number(el.dataset.day)),
  'select-entry-date-today':()=>selectEntryDateToday(),
  'select-entry-time':el=>selectEntryTime(el.dataset.timePart,el.dataset.timeValue),
  'select-exp-level':el=>selectExpLevel(Number(el.dataset.level),el.dataset.n),
  'set-grocery-mode':el=>setGroceryEntryMode(el.dataset.mode),
  'set-transfer-kind':el=>setTransferKind(el.dataset.kind),
  'toggle-all-grocery-alerts':()=>{showAllGroceryAlerts=!showAllGroceryAlerts;renderGroceries();},
  'start-edit-transfer':el=>startEdit(el.dataset.txId,'transfer'),
  'toggle-entry-date-picker':()=>toggleEntryDatePicker(),
  'toggle-entry-time-picker':()=>toggleEntryTimePicker(),
  'use-current-entry-time':()=>useCurrentEntryTime(),
  'cancel-edit':()=>cancelEdit(),
  'cancel-pin-modal':()=>cancelPinModal(),
  'choose-backup-directory':()=>chooseBackupDirectory(),
  'close-accounts-manager':()=>closeAccountsManager(),
  'close-backup-folder-restore-picker':()=>closeBackupFolderRestorePicker(),
  'close-categories-manager':()=>closeCategoriesManager(),
  'close-favorites-list':()=>closeFavoritesList(),
  'close-budget-open-cat':()=>{closeMonthlyBudgetModal();openCatBudget();},
  'close-monthly-budget-modal':()=>closeMonthlyBudgetModal(),
  'close-reminder-setup':()=>closeReminderSetup(),
  'close-settings-subpage':()=>closeSettingsSubpage(),
  'delete-calendar-day':()=>deleteCalendarDay(),
  'delete-calendar-month':()=>deleteCalendarMonth(),
  'dismiss-account-setup':()=>dismissAccountSetup(),
  'edit-profile-name':()=>editProfileName(),
  'exp-csv':()=>expCSV(),
  'export-backup-json':()=>exportBackupJson(),
  'forget-backup-directory':()=>forgetBackupDirectory(),
  'go-back-from-page-header':()=>goBackFromPageHeader(),
  'quick-add':el=>{goTab('add',document.getElementById('navAdd'));setAddMode(el.dataset.mode);},
  'nav-tab':el=>goTab(el.dataset.tab,el),
  'lock-app-now':()=>lockAppNow(),
  'open-accounts-manager':()=>openAccountsManager(),
  'open-backup-settings':()=>openBackupSettings(),
  'open-calendar-view':()=>openCalendarView(),
  'open-categories-manager':()=>openCategoriesManager(),
  'shift-cat-mgr-month':el=>shiftCategoryManagerMonth(Number(el.dataset.delta)),
  'copy-prev-month-limits':()=>copyPreviousMonthCategoryLimits(),
  'open-favorites-list':()=>openFavoritesList(),
  'open-header-search':()=>openHeaderSearch(),
  'open-insights-categories':()=>openInsightsCategories(),
  'open-list-sessions':()=>openListSessions(),
  'open-monthly-budget-from-insights':()=>openMonthlyBudgetFromInsights(),
  'open-reminder-setup':()=>openReminderSetup(),
  'open-sett':()=>openSett(),
  'open-settings-subpage':el=>openSettingsSubpage(el.dataset.panel),
  'reset-account-editor':()=>resetAccountEditor(),
  'reset-app':()=>resetApp(),
  'reset-reminder-editor':()=>resetReminderEditor(),
  'account-delete-cancel':()=>resolveAccountDeleteChoice(false),
  'account-delete-confirm':()=>resolveAccountDeleteChoice(true),
  'clear-data-choice':el=>resolveClearDataChoice(el.dataset.choice),
  'restore-choice':el=>resolveRestoreChoice(el.dataset.choice),
  'restore-selected-folder-backup':()=>restoreSelectedFolderBackup(),
  'save-budget':()=>saveBudget(),
  'save-category-labels':()=>saveCategoryLabels(),
  'save-default-payer':()=>saveDefaultPayer(),
  'save-profile-name-inline':()=>saveProfileNameInline(),
  'save-unified-entry':()=>saveUnifiedEntry(),
  'repeat-last-entry':()=>applyRepeatLastEntry(),
  'open-groceries-search':()=>{setInsightsTab('groceries');document.getElementById('grocerySearch')?.focus();},
  'set-report-account-mode':el=>setReportAccountMode(el.dataset.mode),
  'shift-budget-month':el=>shiftBudgetMonth(Number(el.dataset.delta)),
  'shift-calendar-month':el=>shiftCalendarMonth(Number(el.dataset.delta)),
  'shift-session-month':el=>shiftSessionMonth(Number(el.dataset.delta)),
  'toggle-csv-date-picker':el=>toggleCsvDatePicker(el.dataset.which),
  'toggle-reminder-date-picker':()=>toggleReminderDatePicker(),
  'toggle-transaction-filters':()=>toggleTransactionFilters(),
  'trigger-restore-backup':()=>triggerRestoreBackup(),
  'trigger-csv-import':()=>triggerCsvImportFile(),
  'csv-import-reset':()=>resetCsvImport(),
  'csv-import-commit':()=>commitCsvImport(),
  'close-grocery-rename-modal':()=>closeGroceryRenameModal(),
  'close-grocery-merge-modal':()=>closeGroceryMergeModal(),
  'app-confirm-cancel':()=>resolveAppConfirmModal(false),
  'select-grocery-merge-target':el=>selectGroceryMergeTarget(el.dataset.targetId),
  'grocery-merge-back':()=>backToGroceryMergePick(),
  'confirm-grocery-merge':()=>confirmGroceryMerge(),
  'app-confirm-cancel':()=>resolveAppConfirmModal(false),
  'app-confirm-ok':()=>resolveAppConfirmModal(true)
};
const DELEGATED_BACKDROP_ACTIONS={
  'close-backup-folder-restore-picker':()=>closeBackupFolderRestorePicker(),
  'close-categories-manager':()=>closeCategoriesManager(),
  'close-monthly-budget-modal':()=>closeMonthlyBudgetModal(),
  'close-transaction-details':()=>closeTransactionDetails(),
  'account-delete-cancel':()=>resolveAccountDeleteChoice(false),
  'clear-data-cancel':()=>resolveClearDataChoice('cancel'),
  'restore-cancel':()=>resolveRestoreChoice('cancel'),
  'close-grocery-rename-modal':()=>closeGroceryRenameModal(),
  'close-grocery-merge-modal':()=>closeGroceryMergeModal(),
  'app-confirm-cancel':()=>resolveAppConfirmModal(false)
};
const DELEGATED_CHANGE_ACTIONS={
  'grocery-catalog-name':el=>onGroceryCatalogName(el),
  'update-grocery-bulk-amount':()=>updateGroceryBulkAmount(),
  'render-sessions':()=>renderSessions(),
  'filter-grocery-merge':()=>renderGroceryMergeCandidates(),
  'toggle-csv-custom-range':()=>toggleCsvCustomRange(),
  'toggle-reminder-entry-fields':()=>toggleReminderEntryFields(),
  'update-csv-export-summary':()=>updateCsvExportSummary(),
  'csv-import-file':el=>handleCsvImportFile(el),
  'csv-import-remap':()=>renderCsvImportPreview(),
  'csv-import-toggle':el=>toggleCsvImportRow(el)
};
const DELEGATED_INPUT_ACTIONS={
  'update-category-manager-total':()=>updateCategoryManagerTotal(),
  'grocery-catalog-name':el=>onGroceryCatalogName(el),
  'grocery-name-and-bulk':el=>{onGroceryCatalogName(el);updateGroceryBulkAmount();},
  'update-grocery-bulk-amount':()=>updateGroceryBulkAmount(),
  'sync-exp-total':el=>{const node=document.getElementById('expTotal');if(node)node.textContent='₹'+(Number(String(el.value||'').replace(/,/g,''))||0).toLocaleString('en-IN');},
  'render-groceries':()=>renderGroceries(),
  'render-hist':()=>renderHist(),
  'render-sessions':()=>renderSessions(),
  'filter-grocery-merge':()=>renderGroceryMergeCandidates()
};
const DELEGATED_SUBMIT_ACTIONS={
  'add-account':(_el,ev)=>addAccount(ev),
  'add-reminder':(_el,ev)=>addReminder(ev),
  'submit-pin-modal':(_el,ev)=>submitPinModal(ev),
  'submit-pin-unlock':(_el,ev)=>submitPinUnlock(ev),
  'submit-grocery-rename':(_el,ev)=>submitGroceryRename(ev)
};
const DELEGATED_BLUR_ACTIONS={
  'format-opening-balance':el=>formatOpeningBalanceInput(el)
};
document.addEventListener('click',event=>{
  const backdrop=event.target?.dataset?.backdropAction;
  if(backdrop&&DELEGATED_BACKDROP_ACTIONS[backdrop]){
    DELEGATED_BACKDROP_ACTIONS[backdrop](event.target,event);
    return;
  }
  const target=event.target?.closest?.('[data-action]');
  if(!target)return;
  const handler=DELEGATED_CLICK_ACTIONS[target.dataset.action];
  if(handler)handler(target,event);
});
document.addEventListener('change',event=>{
  if(event.target?.id==='ef_unit'&&typeof updateGroceryUnitHint==='function')updateGroceryUnitHint();
  const target=event.target?.closest?.('[data-change-action]');
  if(!target)return;
  const handler=DELEGATED_CHANGE_ACTIONS[target.dataset.changeAction];
  if(handler)handler(target,event);
});
document.addEventListener('input',event=>{
  const errGroup=event.target?.closest?.('.field-invalid');
  if(errGroup){
    errGroup.classList.remove('field-invalid');
    errGroup.querySelector('.entry-field-error')?.remove();
    event.target.removeAttribute('aria-invalid');
  }
  const target=event.target?.closest?.('[data-input-action]');
  if(event.target?.id==='ef_amount'||event.target?.id==='ef_liters'||event.target?.id==='ef_odometer'){
    if(typeof updateLiveFuelStats==='function')updateLiveFuelStats();
  }
  if(!target)return;
  const handler=DELEGATED_INPUT_ACTIONS[target.dataset.inputAction];
  if(handler)handler(target,event);
});
document.addEventListener('submit',event=>{
  const target=event.target?.closest?.('[data-submit-action]');
  if(!target)return;
  const handler=DELEGATED_SUBMIT_ACTIONS[target.dataset.submitAction];
  if(handler)handler(target,event);
});
document.addEventListener('blur',event=>{
  const target=event.target?.closest?.('[data-blur-action]');
  if(!target)return;
  const handler=DELEGATED_BLUR_ACTIONS[target.dataset.blurAction];
  if(handler)handler(target,event);
},true);
let appConfirmResolver=null;
function resolveAppConfirmModal(accepted){
  const modal=document.getElementById('appConfirmModal');
  if(modal){modal.classList.remove('on');modal.hidden=true;}
  const resolver=appConfirmResolver;
  appConfirmResolver=null;
  if(resolver)resolver(!!accepted);
}
function requestConfirmModal({title='Confirm',message='',confirmLabel='Confirm',cancelLabel='Cancel',danger=false,icon=danger?'delete_forever':'info'}={}){
  const modal=document.getElementById('appConfirmModal');
  if(!modal)return Promise.resolve(false);
  if(appConfirmResolver)resolveAppConfirmModal(false);
  const titleEl=document.getElementById('appConfirmTitle');
  const msgEl=document.getElementById('appConfirmMessage');
  const okBtn=document.getElementById('appConfirmOkBtn');
  const cancelBtn=document.getElementById('appConfirmCancelBtn');
  const badge=document.getElementById('appConfirmBadge');
  const iconEl=document.getElementById('appConfirmIcon');
  if(titleEl)titleEl.textContent=title;
  if(msgEl)msgEl.textContent=message;
  if(okBtn){okBtn.textContent=confirmLabel;okBtn.classList.toggle('danger',!!danger);}
  if(cancelBtn)cancelBtn.textContent=cancelLabel;
  if(badge)badge.classList.toggle('danger',!!danger);
  if(iconEl){iconEl.textContent=icon;if(typeof hydrateMaterialSymbolSpans==='function')hydrateMaterialSymbolSpans(badge||modal);}
  modal.hidden=false;
  modal.classList.add('on');
  cancelBtn?.focus();
  return new Promise(resolve=>{appConfirmResolver=resolve;});
}
document.addEventListener('keydown',event=>{
  if(event.key==='Enter'&&event.target?.classList?.contains('bulk-price')){
    const rows=[...document.querySelectorAll('#bulkGroceryRows [data-bulk-row]')];
    const row=event.target.closest('[data-bulk-row]');
    if(row&&row===rows[rows.length-1]){
      event.preventDefault();
      addBulkGroceryRow();
      const updatedRows=[...document.querySelectorAll('#bulkGroceryRows [data-bulk-row]')];
      updatedRows[updatedRows.length-1]?.querySelector('.bulk-name')?.focus();
      return;
    }
  }
  if(event.key==='Escape'&&appConfirmResolver)resolveAppConfirmModal(false);
});
const CLICKABLE_SELECTOR='[data-action]:not(button):not(a):not(input):not(select):not(textarea):not([role]):not(.overlay), [data-ins-key]:not([role])';
function enhanceClickables(root=document){
  root.querySelectorAll(CLICKABLE_SELECTOR).forEach(el=>{
    el.setAttribute('role','button');
    if(!el.hasAttribute('tabindex')) el.setAttribute('tabindex','0');
  });
}
let clickablePassQueued=false;
function queueEnhanceClickables(){
  if(clickablePassQueued) return;
  clickablePassQueued=true;
  requestAnimationFrame(()=>{clickablePassQueued=false;enhanceClickables();});
}
document.addEventListener('keydown',event=>{
  if(event.key!=='Enter'&&event.key!==' ') return;
  const el=event.target;
  if(!(el instanceof HTMLElement)||el.getAttribute('role')!=='button'||/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
  event.preventDefault();
  el.click();
});
document.addEventListener('click',event=>{
  const row=event.target.closest?event.target.closest('[data-ins-key]'):null;
  if(row) openInsightCategory(row.dataset.insKey||'',row.dataset.insLabel||'',row.dataset.insMode||'Expense');
});

(async function(){
  bindWelcomeButtons();
  bindStaticEventHandlers();
  enhanceClickables();
  new MutationObserver(queueEnhanceClickables).observe(document.body,{childList:true,subtree:true});
  const hasLegacySession=!!(localStorage.getItem('gt_state_v1')||localStorage.getItem('gt_p')||localStorage.getItem('gt_e')||localStorage.getItem('gt_i')||localStorage.getItem('gt_t'));
  if(hasLegacySession&&localStorage.getItem(ONBOARDED_KEY)!=='1'){
    localStorage.setItem(ONBOARDED_KEY,'1');
  }
  const onboarded=localStorage.getItem(ONBOARDED_KEY)==='1';
  if(onboarded){
    try{
      loadLocalState();
      if(window.__moneynestMigrated || window.__moneynestRepairs>window.__moneynestInvalidDates){
        // Never overwrite damaged data without a safe copy of the original keys (current and legacy).
        let copySaved=keepOriginalDataCopy();
        if(!copySaved){
          downloadRawStorage();
          copySaved=await requestConfirmModal({title:'Repair damaged data?',message:'MoneyNest found damaged data and could not keep a safe copy on this device. A raw-data file was downloaded. Continue only after that file is saved, or Cancel to leave your data untouched.',confirmLabel:'Repair & continue',cancelLabel:'Cancel',danger:true,icon:'info'});
        }
        if(!copySaved) throw new Error('Repair was cancelled. Your saved data has not been changed.');
        if(!saveLocal()) throw new Error('The repaired data could not be saved. Your saved data has not been changed.');
      }
      _buildPriceCache();
      document.getElementById('setup').style.display='none';
      document.getElementById('wrap').style.display='block';
      initApp();
      refreshAllViews();
      updateHdr();
      showTotalMismatchNotice();
      if(window.__moneynestInvalidDates) toast(`${window.__moneynestInvalidDates} entries have an invalid date. Export a backup.`,7000);
      else if(window.__moneynestRepairs) toast(`Repaired ${window.__moneynestRepairs} damaged item${window.__moneynestRepairs!==1?'s':''}. A copy of your original data is kept on this device. Download a backup now.`,7000);
    }catch(error){
      console.error('Unable to start MoneyNest',error);
      document.getElementById('setup').style.display='none';
      document.getElementById('wrap').style.display='none';
      const recovery=document.createElement('main');
      recovery.id='storageRecovery';
      recovery.style.cssText='max-width:480px;margin:32px auto;padding:24px;background:white;border:1px solid #cfead7;border-radius:20px';
      recovery.innerHTML='<h1>Unable to open MoneyNest</h1><p>The app could not start. Your saved data has not been deleted. Download the raw data first if you want to keep a copy, then restore a backup or reset this device. Reset permanently removes local data.</p><p id="recoveryReason" style="margin-top:10px;font-size:13px;color:#6B7280"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" id="recoveryRaw" class="obtn">Download raw data</button><button type="button" id="recoveryRestore" class="obtn">Restore backup</button><button type="button" id="recoveryReset" class="obtn">Reset local data</button></div>';
      document.body.appendChild(recovery);
      document.getElementById('recoveryReason').textContent=(error&&error.message)||'';
      document.getElementById('recoveryRaw').addEventListener('click',downloadRawStorage);
      document.getElementById('recoveryRestore').addEventListener('click',triggerWelcomeRestore);
      document.getElementById('recoveryReset').addEventListener('click',resetApp);
      return;
    }
    bindPinLockKeypad();
    const homeLockBtn=document.getElementById('homeLockBtn');
    if(homeLockBtn) homeLockBtn.hidden=!isAppPinEnabled();
    if(isAppPinEnabled()) lockAppNow();
    document.documentElement.classList.remove('mn-pin-locked');
    if(location.hash==='#backup'){
      goTab('ins',document.getElementById('navIns'));
      document.getElementById('backupInfo')?.scrollIntoView({block:'center'});
    }
  }
})();

