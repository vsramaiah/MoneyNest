const APP_VERSION=window.MoneyNestPriceUtils.APP_VERSION;
const STORES=['Dmart','RelianceMart','Local Shop','Other'];
const CATS=['Baby','Bakery','Beverages','Dairy','Dry Fruits','Frozen','Fruits','General Items','Household','Meat & Fish','Oils','Pulses','Ready Mixes','Rice & Flour','Snacks','Spices','Body Care','Vegetables'];
const PAYS=['Cash','UPI','Debit Card','Credit Card'];
const TRANSFER_CHANNELS=['Account','Cash','UPI','Credit Card'];
const INCOME_CATEGORIES=['Salary','Business','Interest','Dividends','Gifts','Refunds','Rewards','Coupons'];
const UNIT_LABELS={
  pcs:'Piece',
  kg:'Kilogram',
  g:'Gram',
  ltr:'Litre',
  ml:'Millilitre',
  rs:'Rupees',
  dozen:'Dozen',
  pack:'Pack',
  box:'Box',
  bottle:'Bottle'
};
const UNITS=['g','kg','ml','ltr','box','bottle','dozen','pcs','pack'];
function unitOptionLabel(unit){
  return UNIT_LABELS[unit]||unit;
}

const EXPENSE_TREE={
  "Bills":{icon:"receipt_long",sub:{
    "DTH":{icon:"tv",fields:["amount","date","notes"]},
    "Electricity":{icon:"electric_bolt",fields:["amount","date","notes"]},
    "Gas":{icon:"propane_tank",fields:["amount","date","notes"]},
    "Mobile Recharge":{icon:"mobile",fields:["amount","date","notes"]},
    "Water":{icon:"water_drop",fields:["amount","date","notes"]},
    "WiFi":{icon:"wifi",fields:["amount","date","notes"]}
  }},
  "Finance":{icon:"account_balance",sub:{
    "Bank Charges":{icon:"account_balance",sub:{
      "Account Fees":{icon:"account_balance_wallet",fields:["amount","date","notes"]},
      "ATM Charges":{icon:"atm",fields:["amount","date","notes"]},
      "Penalties":{icon:"gavel",fields:["amount","date","notes"]},
      "SMS Charges":{icon:"sms",fields:["amount","date","notes"]}
    }},
    "EMI":{icon:"credit_card",sub:{
      "Credit Card EMI":{icon:"credit_card",fields:["amount","date","notes"]},
      "Home Loan":{icon:"home",fields:["amount","date","notes"]},
      "Personal Loan":{icon:"account_balance",fields:["amount","date","notes"]},
      "Vehicle Loan":{icon:"directions_car",fields:["amount","date","notes"]}
    }},
    "Investments":{icon:"trending_up",sub:{
      "Bonds":{icon:"request_quote",fields:["amount","date","notes"]},
      "Crypto":{icon:"currency_bitcoin",fields:["amount","date","notes"]},
      "EPF":{icon:"account_balance",fields:["amount","date","notes"]},
      "Fixed Deposits (FD)":{icon:"savings",fields:["amount","date","notes"]},
      "Gold":{icon:"diamond",fields:["amount","date","notes"]},
      "Mutual Funds":{icon:"finance",fields:["amount","date","notes"]},
      "PPF":{icon:"savings",fields:["amount","date","notes"]},
      "Stocks":{icon:"candlestick_chart",fields:["amount","date","notes"]}
    }},
    "Savings":{icon:"savings",sub:{
      "Emergency Fund":{icon:"health_and_safety",fields:["amount","date","notes"]},
      "General Savings":{icon:"savings",fields:["amount","date","notes"]}
    }}
  }},
  "Food & Drinks":{icon:"restaurant",sub:{
    "Bakery":{icon:"bakery_dining",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Beverages":{icon:"local_bar",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Food Center":{icon:"japanese_curry",fields:["amount","date","notes"]},
    "Frozen":{icon:"ac_unit",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Restaurant":{icon:"restaurant",fields:["amount","merchant","date","notes"]},
    "Snacks":{icon:"cookie",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Street Food":{icon:"fastfood",fields:["amount","date","notes"]},
    "Tiffin Center":{icon:"breakfast_dining",fields:["amount","date","notes"]}
  }},
  "Groceries":{icon:"shopping_cart",_grocery:true,sub:{
    "Baby":{icon:"child_care",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Dairy":{icon:"local_drink",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Dry Fruits":{icon:"avocado_bean",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Fruits":{icon:"nutrition",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Household":{icon:"household_supplies",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Meat & Fish":{icon:"set_meal",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Oils":{icon:"oil_barrel",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Personal Care":{icon:"spa",fields:["amount","date","notes"]},
    "General Items":{icon:"shopping_basket",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Pulses":{icon:"grain",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Ready Mixes":{icon:"blender",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Rice & Flour":{icon:"wheat",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Spices":{icon:"kebab_dining",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Body Care":{icon:"sanitizer",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]},
    "Vegetables":{icon:"grocery",_grocery:true,fields:["itemName","qty","unit","price","date","notes"]}
  }},
  "Health":{icon:"medical_services",sub:{
    "Hospital":{icon:"local_hospital",fields:["amount","hospital","medicine","date","notes"]},
    "Pharmacy":{icon:"mixture_med",fields:["amount","medicine","date","notes"]},
    "Lab Tests":{icon:"biotech",fields:["amount","merchant","date","notes"]}
  }},
  "Home":{icon:"home",sub:{
    "Appliances":{icon:"kitchen",fields:["amount","warranty","date","notes"]},
    "Bedding":{icon:"bed",fields:["amount","date","notes"]},
    "Cleaning Help":{icon:"cleaning_services",fields:["amount","date","notes"]},
    "Decor":{icon:"wall_art",fields:["amount","date","notes"]},
    "Electronics":{icon:"electrical_services",fields:["amount","warranty","date","notes"]},
    "Furniture":{icon:"chair",fields:["amount","date","notes"]},
    "Kitchen Items":{icon:"countertops",fields:["amount","date","notes"]},
    "Maintenance":{icon:"home_repair_service",fields:["amount","date","notes"]},
    "Repairs":{icon:"handyman",fields:["amount","date","notes"]},
    "Storage":{icon:"home_storage",fields:["amount","date","notes"]}
  }},
  "Entertainment":{icon:"movie",sub:{
    "Entertainment":{icon:"movie",fields:["amount","date","notes"]},
    "Subscriptions":{icon:"subscriptions",fields:["amount","date","notes"]},
    "Snacks":{icon:"fastfood",fields:["amount","date","notes"]}
  }},
  "Gifts":{icon:"redeem",fields:["amount","recipient","date","notes"]},
  "Insurance":{icon:"health_and_safety",sub:{
    "Health":{icon:"health_and_safety",fields:["amount","date","notes"]},
    "Life":{icon:"favorite",fields:["amount","date","notes"]},
    "Vehicle":{icon:"directions_car",fields:["amount","date","notes"]}
  }},
  "Shopping":{icon:"shopping_bag",sub:{
    "Clothes":{icon:"apparel",fields:["amount","merchant","date","notes"]},
    "Alterations":{icon:"alteration",fields:["amount","merchant","date","notes"]},
    "Cosmetics":{icon:"spa",fields:["amount","merchant","date","notes"]},
    "Shoes":{icon:"directions_walk",fields:["amount","merchant","date","notes"]},
    "Electronics":{icon:"devices",fields:["amount","merchant","warranty","date","notes"]},
    "Jewellery":{icon:"diamond",fields:["amount","merchant","date","notes"]},
    "Bags":{icon:"luggage",fields:["amount","merchant","date","notes"]},
    "Watches":{icon:"watch",fields:["amount","merchant","date","notes"]}
  }},
  "Others":{icon:"more_horiz",fields:["customName","amount","date","notes"]},
  "Rent":{icon:"apartment",fields:["amount","date","notes"]},
  "Transport":{icon:"transportation",sub:{
    "Bike":{icon:"two_wheeler",fields:["amount","date","notes"]},
    "Bus":{icon:"directions_bus",fields:["amount","date","notes"]},
    "Train":{icon:"train",fields:["amount","date","notes"]},
    "Metro":{icon:"tram",fields:["amount","date","notes"]},
    "Uber":{icon:"directions_car",fields:["amount","date","notes"]},
    "Auto":{icon:"electric_rickshaw",fields:["amount","date","notes"]},
    "Travel":{icon:"bus_railway",fields:["amount","date","notes"]}
  }},
  "Vehicle":{icon:"moped",sub:{
    "Fuel":{icon:"local_gas_station",fields:["amount","liters","odometer","date","notes"]},
    "Accessories":{icon:"car_repair",fields:["amount","warranty","date","notes"]},
    "Tires":{icon:"tire_repair",fields:["amount","warranty","date","notes"]},
    "Oil Change":{icon:"oil_barrel",fields:["amount","odometer","date","notes"]},
    "Parking":{icon:"local_parking",fields:["amount","date","notes"]},
    "Repairs":{icon:"car_repair",fields:["amount","odometer","date","notes"]},
    "Service":{icon:"build_circle",fields:["amount","odometer","date","notes"]},
    "Toll":{icon:"toll",fields:["amount","date","notes"]},
    "Washing":{icon:"local_car_wash",fields:["amount","date","notes"]}
  }}
};
const CATEGORY_ICONS=window.MoneyNestIcons.categoryIcons;
const TRANSFER_ICONS=window.MoneyNestIcons.transferIcons;

const CCOLOR={
  'Vegetables':'#639922','Fruits':'#D85A30','Pulses':'#9A6B2F','Dairy':'#378ADD',
  'Meat & Fish':'#A32D2D','Snacks':'#EF9F27','Beverages':'#1D9E75','Bakery':'#C6854A',
  'Frozen':'#185FA5','Spices':'#C94B2C','Oils':'#D9A422','Rice & Flour':'#B9985B','Ready Mixes':'#B06F3B','Dry Fruits':'#8A5A2F',
  'Household':'#888780','Body Care':'#D4537E',
  'Baby':'#E07B7B','General Items':'#15803D'
};
const CTAG_BG={
  'Vegetables':'#EAF3DE','Fruits':'#FAECE7','Pulses':'#F5E8D7','Dairy':'#E6F1FB',
  'Meat & Fish':'#FCEBEB','Snacks':'#FAEEDA','Beverages':'#E1F5EE','Bakery':'#F7E9DA',
  'Frozen':'#E6F1FB','Spices':'#FCE8E1','Oils':'#FBF1D8','Rice & Flour':'#F5EDDE','Ready Mixes':'#F8E8DC','Dry Fruits':'#F4E6D7',
  'Household':'#F1EFE8','Body Care':'#FBEAF0',
  'Baby':'#FFF0F0','General Items':'#EAF7EF'
};

const SUGG={
  'Vegetables':['Tomatoes','Onions','Potatoes','Drumsticks','Dondakaya','Chikkudukaya','Carrots','Beetroot','Spinach','Capsicum','Cauliflower','Beans','Peas','Cabbage','Lady Finger','Brinjal','Cucumber','Radish','Mushroom','Garlic','Ginger','Coriander','Mint','Lemons','Chillis'],
  'Fruits':['Apples','Bananas','Mangos','Oranges','Grapes','Watermelon','Papaya','Guavas','Pomegranates','Pineapple','Strawberrys','Kiwi','Pear','Litchi','Chikoo','Coconut','Plum','Peach'],
  'Pulses':['Toor Dal','Moong Dal','Urad Dal','Chana Dal','Rajma','Chickpeas','Black Gram','Green Gram','Masoor Dal','Peanuts'],
  'Dairy':['Milk','Curd','Butter','Paneer','Cheese','Ghee','Cream'],
  'Meat & Fish':['Chicken','Mutton','Fish','Prawns','Eggs','Crab','Tuna','Salmon'],
  'Snacks':['Biscuits','Chips','Cookies','Chocolates','Popcorn','Nuts','Murukku','Lays','Kurkure','Peanuts','Mixture','Sweets'],
  'Beverages':['Tea','Coffee','Juice','Soft Drink','Water Bottle','Energy Drink','Coconut Water','Milkshake','Buttermilk','Lassi','Green Tea'],
  'Frozen':['Ice Cream'],
  'Bakery':['Bread','Brown Bread','Buns','Cake','Muffins','Cookies'],
  'Spices':['Turmeric','Salt','Chilli Powder','Dry Chilli','Coriander Powder','Garam Masala','Mustard Seeds','Pepper','Cardamom','Jeera'],
  'Oils':['Sunflower Oil','Groundnut Oil','Mustard Oil','Olive Oil'],
  'Rice & Flour':['Rice','Basmati Rice','Atta','Maida','Rava','Besan','Rice Flour','Jowar Flour'],
  'Ready Mixes':['Idli Mix','Dosa Mix','Gulab Jamun Mix','Pancake Mix','Soup Mix','Noodle Mix'],
  'Dry Fruits':['Almonds','Cashews','Raisins','Dates','Pistachios','Walnuts','Anjeer'],
  'Household':['Toothpaste','Soap','Shampoo','Detergent Soap','Detergent Liquid','Dishwash Soap','Dishwash Liquid','Tissues','Garbage Bags','Floor Cleaner','Sponges','Scrubbers','Brushes','Cleaning Cloth','Disinfectant Spray','Surf Excel','Vim','Lizol','Phenyl','Toilet Paper','Toilet Cleaner','Mosquito Repellent'],
  'Body Care':['Face Wash','Moisturizer','Deodorant','Cotton','Lotion','Sunscreen','Lip Balm','Razor','Sanitary Pads'],
  'Baby':['Baby Soap','Baby Powder','Diapers','Baby Oil','Baby Shampoo','Baby Food','Baby Wipes','Rash Cream'],
  'Personal Care':['Salon'],
  'General Items':[]
};

const INCOME_ICONS=window.MoneyNestIcons.incomeIcons;

let purchases=[],expenses=[],incomes=[],transfers=[],monthlyBudgets={},catBudgetsByMonth={},categoryLabels={},reminders=[],favorites=[],groceryItems=[];
let accounts=[
  {id:'account-cash',name:'Cash',type:'cash',openingPaise:0,archived:false},
  {id:'account-bank',name:'Account',type:'bank',openingPaise:0,archived:false},
  {id:'account-credit',name:'Credit Card',type:'credit_card',openingPaise:0,archived:false}
];
let addMode='expense',expState={l1:null,l2:null,l3:null},addModeDrafts={};
// Reference arrays for defaults so changes to STORES/PAYS propagate automatically
let selSt=STORES[0],selPy=PAYS[1],groceryEntryMode='normal';
let histSF='All',insightCategoryFilter=null,sessionCategoryFilter=null,sessionDateFilter=null;
let reportsView='overview';
let editingEntry=null,editingDraft=null,duplicatingEntry=false,favoriteSourceRecord=null;
let editingReminderId=null,editingAccountId=null;
let pendingRecurringReminderId=null;
const PROFILE_NAME_KEY='gt_profile_name';
const LAST_BACKUP_AT_KEY='gt_last_backup_at';
const ONBOARDED_KEY='gt_onboarded';
// Use a single Date snapshot to avoid midnight-boundary race on cursor init
const _initNow=new Date();
let calCursor=new Date(_initNow.getFullYear(),_initNow.getMonth(),1);
let budgetCursor=new Date(_initNow.getFullYear(),_initNow.getMonth(),1);
let sessionCursor=new Date(_initNow.getFullYear(),_initNow.getMonth(),1);
let selectedCalendarDate=null;

let _priceCache=Object.create(null);
let selectedGroceryItemId=null;
let showAllGroceryAlerts=false;
function groceryMetrics(item){return window.MoneyNestGrocery.itemMetrics(item,purchases);}
function renderGroceries(){
  const search=document.getElementById('grocerySearch');
  const query=window.MoneyNestPriceUtils.normalizeName(search?.value||'');
  const alerts=window.MoneyNestGrocery.priceAlerts(groceryItems,purchases);
  const alertBox=document.getElementById('groceryAlerts');
  const count=document.getElementById('groceryCount');
  const list=document.getElementById('groceryItemList');
  const empty=document.getElementById('groceryEmpty');
  if(!list)return;
  if(count)count.textContent=`${groceryItems.length} items`;
  if(alertBox)alertBox.innerHTML=alerts.length?`<section class="grocery-alert-card"><div class="grocery-subhead"><strong><span class="material-symbols-rounded" aria-hidden="true">notifications_active</span>Price alerts</strong>${alerts.length>3?`<button type="button" class="text-action" data-action="toggle-all-grocery-alerts">${showAllGroceryAlerts?'Show less':'See all'}</button>`:''}</div>${alerts.slice(0,showAllGroceryAlerts?undefined:3).map(({item,metrics})=>`<button type="button" class="grocery-alert-row" data-action="open-grocery-detail" data-grocery-id="${safeText(item.id)}"><span>${safeText(item.name)} <small>up ${metrics.alertPercent}%</small></span><strong>${fmt(metrics.lastPrice)}/${safeText(metrics.baseUnit)}</strong></button>`).join('')}</section>`:'';
  const filtered=groceryItems.filter(item=>!query||window.MoneyNestPriceUtils.normalizeName([item.name,...item.aliases].join(' ')).includes(query));
  const alertIcon=alertBox?.querySelector('.grocery-subhead .material-symbols-rounded');
  if(alertIcon)alertIcon.textContent='trending_up';
  if(empty){
    empty.hidden=!!filtered.length;
    empty.textContent=query?'No matching grocery items. Try another name.':'No grocery purchases yet. Log a grocery bill to start tracking prices.';
  }
  list.innerHTML=filtered.map(item=>{
    const metrics=groceryMetrics(item);
    const delta=metrics.priceChangePercent;
    const trend=delta===null?'flat':delta>0?'up':delta<0?'down':'flat';
    const latest=metrics.history.at(-1);
    const path=latest&&getPurchasePath(purchases[latest.purchaseIndex],latest.category);
    const badge=path?coloredIconBadge(getExpenseIcon(path.category,path.subcategory,path.leaf),{label:path.leaf||path.subcategory||path.category,size:'sm'}):iconHtml('shopping_basket');
    const subtitle=metrics.lastPrice===null
      ?(metrics.otherUnitCount?`Different unit (${metrics.otherUnitCount})`:'No comparable prices')
      :`<span class="grocery-list-price">Last ${fmt(metrics.lastPrice)} / ${safeText(metrics.baseUnit)}</span>${metrics.cheapestStore?` · Cheapest: ${safeText(metrics.cheapestStore)}`:''}`;
    return `<button type="button" class="grocery-item-row" data-action="open-grocery-detail" data-grocery-id="${safeText(item.id)}"><span aria-hidden="true">${badge}</span><span class="grocery-item-main"><strong>${safeText(item.name)}</strong><small>${subtitle}</small></span><span class="grocery-trend ${trend}">${delta===null?'':`${delta>0?'↑':delta<0?'↓':'→'} ${Math.abs(delta)}%`}</span></button>`;
  }).join('');
}
function renderHomePriceAlerts(){
  const host=document.getElementById('homePriceAlerts');
  if(!host)return;
  const alerts=window.MoneyNestGrocery.priceAlerts(groceryItems,purchases).slice(0,2);
  host.hidden=!alerts.length;
  host.innerHTML=alerts.length?`<section class="home-price-alerts"><div class="grocery-subhead"><strong><span class="material-symbols-rounded" aria-hidden="true">price_change</span>Price alerts</strong><button type="button" class="text-action" data-action="go-tab-groc">View all</button></div>${alerts.map(({item,metrics})=>`<button type="button" class="grocery-alert-row" data-action="open-groc-tab-detail" data-grocery-id="${safeText(item.id)}"><span>${safeText(item.name)} <small>up ${metrics.alertPercent}%</small></span><strong>${fmt(metrics.lastPrice)}/${safeText(metrics.baseUnit)}</strong></button>`).join('')}</section>`:'';
  const alertIcon=host.querySelector('.grocery-subhead .material-symbols-rounded');
  if(alertIcon)alertIcon.textContent='trending_up';
}
function openGroceryDetail(id){
  const item=groceryItems.find(entry=>entry.id===id);if(!item)return;
  selectedGroceryItemId=id;
  let overlay=document.getElementById('groceryDetailOverlay');
  if(!overlay){overlay=document.createElement('div');overlay.id='groceryDetailOverlay';overlay.className='grocery-detail-overlay';overlay.onclick=event=>{if(event.target===overlay)closeGroceryDetail()};document.body.appendChild(overlay)}
  const metrics=groceryMetrics(item),history=metrics.history.slice(-12),values=history.map(line=>line.price.perBase);
  const width=320,height=108,left=14,right=width-14,top=12,bottom=70;
  const minValue=values.length?Math.min(...values):0,maxValue=values.length?Math.max(...values):1,span=maxValue-minValue||1;
  const coords=values.map((value,index)=>({x:values.length===1?width/2:left+index*(right-left)/Math.max(1,values.length-1),y:bottom-(value-minValue)/span*(bottom-top)}));
  const curve=coords.reduce((path,point,index)=>{if(!index)return `M ${point.x} ${point.y}`;const previous=coords[index-1],middle=(previous.x+point.x)/2;return `${path} C ${middle} ${previous.y}, ${middle} ${point.y}, ${point.x} ${point.y}`},'');
  const area=coords.length?`${curve} L ${coords[coords.length-1].x} ${bottom+5} L ${coords[0].x} ${bottom+5} Z`:'';
  const stores=metrics.stores;
  const valueLabel=(value)=>value===null||value===undefined?'—':fmt(value);
  const change=Number(metrics.priceChangePercent)||0;
  const changeBadge=metrics.previousPrice===null?'No previous price':`${change<0?'↓':change>0?'↑':'→'} ${Math.abs(change)}% vs prev`;
  const changeClass=change>0?'up':'down';
  const historyDate=(line)=>{const date=new Date(line.datetime);return Number.isNaN(date.getTime())?'':date.toLocaleDateString('en-IN',{month:'short'})};
  const periodStart=history.length?new Date(history[0].datetime):null;
  const periodEnd=history.length?new Date(history[history.length-1].datetime):null;
  const periodLabel=periodStart&&periodEnd&&!Number.isNaN(periodStart.getTime())&&!Number.isNaN(periodEnd.getTime())
    ?periodStart.getFullYear()===periodEnd.getFullYear()?`${periodStart.toLocaleDateString('en-IN',{month:'short'})} – ${periodEnd.toLocaleDateString('en-IN',{month:'short',year:'numeric'})}`:`${periodStart.toLocaleDateString('en-IN',{month:'short',year:'numeric'})} – ${periodEnd.toLocaleDateString('en-IN',{month:'short',year:'numeric'})}`
    :'Price history';
  const labelIndexes=history.length?[...new Set([0,Math.floor((history.length-1)/2),history.length-1])]:[];
  const monthLabels=labelIndexes.map(index=>{const point=coords[index];return `<text x="${point.x}" y="101" text-anchor="middle">${safeText(historyDate(history[index]))}</text>`}).join('');
  const storeMax=Math.max(0,...stores.map(store=>store.averagePrice));
  overlay.innerHTML=`<section class="grocery-detail-sheet" role="dialog" aria-modal="true" aria-labelledby="groceryDetailTitle">
    <header class="grocery-detail-head"><div><h2 id="groceryDetailTitle">${safeText(item.name)}</h2><p>${safeText(item.aliases.length?`Also known as ${item.aliases.join(', ')}`:`Price history per ${metrics.baseUnit||item.baseUnit}`)}</p></div><button type="button" class="icon-button" aria-label="Close" data-action="close-grocery-detail"><span class="material-symbols-rounded" aria-hidden="true">close</span></button></header>
    <section class="grocery-current-price" aria-label="Latest unit price">
      <span>Latest unit price</span><span class="grocery-change-badge ${changeClass}">${safeText(changeBadge)}</span>
      <strong>${valueLabel(metrics.lastPrice)} <span class="grocery-price-unit">/ ${safeText(metrics.baseUnit||item.baseUnit)}</span></strong>
      <div class="grocery-price-summary"><span>Average<strong>${valueLabel(metrics.averagePrice)} / ${safeText(metrics.baseUnit||item.baseUnit)}</strong></span><span>Previous<strong>${valueLabel(metrics.previousPrice)} / ${safeText(metrics.baseUnit||item.baseUnit)}</strong></span></div>
      ${metrics.otherUnitCount?`<small>${metrics.otherUnitCount} ${metrics.otherUnitCount===1?'purchase uses another unit':'purchases use other units'}</small>`:''}
    </section>
    <section class="grocery-detail-section grocery-trend-card"><div class="grocery-trend-heading"><h3>Price trend</h3><span class="grocery-trend-period">${safeText(periodLabel)}</span></div>
      ${coords.length?`<svg class="grocery-price-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Unit price trend from ${safeText(periodLabel)}"><defs><linearGradient id="groceryTrendAreaGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#006D39" stop-opacity=".24"/><stop offset="100%" stop-color="#006D39" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#groceryTrendAreaGradient)"/><path d="${curve}" fill="none" stroke="#006D39" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${coords.map((point,index)=>`<circle cx="${point.x}" cy="${point.y}" r="${index===coords.length-1?5:4}" fill="${index===coords.length-1?'#006D39':'#102359'}" stroke="#fff" stroke-width="2"/>`).join('')}${monthLabels}</svg>`:'<p class="small-note">Add purchases to see a price trend.</p>'}
      <div class="grocery-trend-summary"><div><span>Min</span><strong>${values.length?fmt(minValue):'—'}</strong></div><div><span>Avg</span><strong>${valueLabel(metrics.averagePrice)}</strong></div><div><span>Max</span><strong>${values.length?fmt(maxValue):'—'}</strong></div></div>
    </section>
    <section class="grocery-detail-section"><h3>Store comparison</h3>${stores.length?stores.map((store,index)=>`<div class="grocery-store-row ${index===0?'cheapest':''}"><span>${safeText(store.store)}${index===0?'<span class="grocery-cheapest-badge">Cheapest</span>':''}</span><strong>${fmt(store.averagePrice)}</strong><div class="grocery-store-bar"><i style="width:${storeMax?Math.max(8,Math.round(store.averagePrice/storeMax*100)):0}%"></i></div></div>`).join(''):'<p class="small-note">Store prices appear after purchases are logged.</p>'}</section>
    <section class="grocery-detail-section"><div class="grocery-history-head"><h3>Purchase history</h3><span class="grocery-history-count">${(metrics.allHistory||metrics.history).length} ${(metrics.allHistory||metrics.history).length===1?'entry':'entries'}</span></div><div class="grocery-history-list">${(metrics.allHistory||metrics.history).slice().reverse().map(line=>`<div class="grocery-history-row"><span>${safeText(fmtS(line.datetime))}<small>${safeText(line.store||'Store not set')}</small></span><span>${safeText(line.qty)} ${safeText(line.unit)}<small>${fmt(line.price.perBase)} / ${safeText(line.price.baseUnit==='ltr'?'litre':line.price.baseUnit==='pcs'?'piece':line.price.baseUnit)}</small></span><strong>${fmt(line.purchasePrice)}</strong></div>`).join('')}</div></section>
    <footer class="grocery-detail-actions"><button type="button" class="sbtn" data-action="rename-grocery-item" data-grocery-id="${safeText(item.id)}">Rename</button><button type="button" class="obtn" data-action="merge-grocery-prompt" data-grocery-id="${safeText(item.id)}">Merge with another item</button></footer>
  </section>`;
  overlay.classList.add('on');
}
function closeGroceryDetail(){document.getElementById('groceryDetailOverlay')?.classList.remove('on');selectedGroceryItemId=null}
let groceryRenameItemId=null;
let groceryMergeState={sourceId:null,targetId:null};
function renameGroceryItem(id){
  const item=groceryItems.find(entry=>entry.id===id);
  if(!item)return;
  groceryRenameItemId=id;
  const modal=document.getElementById('groceryRenameModal');
  const input=document.getElementById('groceryRenameInput');
  const errorEl=document.getElementById('groceryRenameError');
  if(!modal||!input)return;
  input.value=item.name;
  if(errorEl){errorEl.textContent='';errorEl.hidden=true;}
  modal.hidden=false;
  modal.classList.add('on');
  input.focus();
  input.select();
}
function closeGroceryRenameModal(){
  const modal=document.getElementById('groceryRenameModal');
  if(modal){modal.classList.remove('on');modal.hidden=true;}
  groceryRenameItemId=null;
}
function submitGroceryRename(event){
  event.preventDefault();
  const id=groceryRenameItemId;
  const input=document.getElementById('groceryRenameInput');
  const errorEl=document.getElementById('groceryRenameError');
  const showError=msg=>{if(errorEl){errorEl.textContent=msg;errorEl.hidden=false;}};
  if(!id||!input)return;
  const name=input.value.trim();
  if(!name){showError('Enter an item name.');return;}
  const renamed=window.MoneyNestGrocery.renameItem(groceryItems,id,name);
  if(!renamed){showError('Enter a unique item name.');return;}
  if(!persistCatalogChange(renamed,purchases))return;
  closeGroceryRenameModal();
  renderGroceries();
  openGroceryDetail(id);
  toast('Item renamed');
}
function groceryPurchaseCount(itemId){
  let count=0;
  for(const purchase of purchases)for(const line of purchase.items||[])if(line.itemId===itemId)count++;
  return count;
}
function editDistance(a,b){
  const m=a.length,n=b.length;
  if(!m)return n;if(!n)return m;
  const dp=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=1;j<=n;j++)dp[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){
    dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  }
  return dp[m][n];
}
function isFuzzyGroceryMatch(sourceName,candidateName){
  const normA=window.MoneyNestPriceUtils.normalizeName(sourceName);
  const normB=window.MoneyNestPriceUtils.normalizeName(candidateName);
  if(!normA||!normB)return false;
  if(normA.includes(normB)||normB.includes(normA))return true;
  if(normA.length>=4&&normB.length>=4&&editDistance(normA,normB)<=2)return true;
  const tokensA=normA.split(' ').filter(t=>t.length>=3);
  const tokensB=normB.split(' ').filter(t=>t.length>=3);
  if(!tokensA.length||!tokensB.length)return false;
  const matched=tokensA.filter(ta=>tokensB.some(tb=>ta===tb||(ta.length>=4&&tb.length>=4&&editDistance(ta,tb)<=1)));
  return matched.length>=Math.min(tokensA.length,tokensB.length,2)&&matched.length>0;
}
function renderGroceryMergeCandidates(){
  const source=groceryItems.find(item=>item.id===groceryMergeState.sourceId);
  const listEl=document.getElementById('groceryMergeList');
  const suggWrap=document.getElementById('groceryMergeSuggestionsWrap');
  const suggEl=document.getElementById('groceryMergeSuggestions');
  const searchEl=document.getElementById('groceryMergeSearch');
  if(!source||!listEl)return;
  const targets=groceryItems.filter(item=>item.id!==source.id);
  const variant=window.MoneyNestPriceUtils.normalizeItemVariant(source.name);
  const exact=targets.filter(item=>window.MoneyNestPriceUtils.normalizeItemVariant(item.name)===variant);
  const exactIds=new Set(exact.map(item=>item.id));
  const fuzzy=targets.filter(item=>!exactIds.has(item.id)&&isFuzzyGroceryMatch(source.name,item.name));
  const suggestions=[...exact,...fuzzy].slice(0,5);
  if(suggWrap&&suggEl){
    suggWrap.hidden=!suggestions.length;
    suggEl.innerHTML=suggestions.map(item=>`<button type="button" class="grocery-merge-pill" data-action="select-grocery-merge-target" data-target-id="${safeText(item.id)}">${safeText(item.name)}</button>`).join('');
  }
  const query=window.MoneyNestPriceUtils.normalizeName(searchEl?.value||'');
  const filtered=targets.filter(item=>!query||window.MoneyNestPriceUtils.normalizeName([item.name,...(item.aliases||[])].join(' ')).includes(query));
  listEl.innerHTML=filtered.length
    ?filtered.map(item=>{
      const cnt=groceryPurchaseCount(item.id);
      return `<button type="button" class="grocery-merge-row" role="option" data-action="select-grocery-merge-target" data-target-id="${safeText(item.id)}"><span>${safeText(item.name)}</span><small>${cnt} ${cnt===1?'entry':'entries'}</small></button>`;
    }).join('')
    :'<div class="empty" style="padding:10px">No matching items found.</div>';
}
function mergeGroceryPrompt(id){
  const source=groceryItems.find(item=>item.id===id);
  if(!source)return;
  const targets=groceryItems.filter(item=>item.id!==id);
  if(!targets.length){toast('There are no other items to merge');return;}
  groceryMergeState={sourceId:id,targetId:null};
  const modal=document.getElementById('groceryMergeModal');
  const subtitle=document.getElementById('groceryMergeSubtitle');
  const searchEl=document.getElementById('groceryMergeSearch');
  const pickStep=document.getElementById('groceryMergePickStep');
  const confirmStep=document.getElementById('groceryMergeConfirmStep');
  const errorEl=document.getElementById('groceryMergeError');
  if(!modal)return;
  if(subtitle)subtitle.textContent=`Move purchase history from “${source.name}” into another item.`;
  if(searchEl)searchEl.value='';
  if(pickStep)pickStep.hidden=false;
  if(confirmStep)confirmStep.hidden=true;
  if(errorEl){errorEl.textContent='';errorEl.hidden=true;}
  renderGroceryMergeCandidates();
  modal.hidden=false;
  modal.classList.add('on');
  searchEl?.focus();
}
function closeGroceryMergeModal(){
  const modal=document.getElementById('groceryMergeModal');
  if(modal){modal.classList.remove('on');modal.hidden=true;}
  groceryMergeState={sourceId:null,targetId:null};
}
function selectGroceryMergeTarget(targetId){
  const source=groceryItems.find(item=>item.id===groceryMergeState.sourceId);
  const target=groceryItems.find(item=>item.id===targetId);
  if(!source||!target||source.id===target.id)return;
  groceryMergeState.targetId=target.id;
  const copy=document.getElementById('groceryMergeConfirmCopy');
  const pickStep=document.getElementById('groceryMergePickStep');
  const confirmStep=document.getElementById('groceryMergeConfirmStep');
  if(copy)copy.textContent=`Merge “${source.name}” into “${target.name}”? Purchase history will move to “${target.name}”. This can be undone for a few seconds.`;
  if(pickStep)pickStep.hidden=true;
  if(confirmStep)confirmStep.hidden=false;
}
function backToGroceryMergePick(){
  groceryMergeState.targetId=null;
  const pickStep=document.getElementById('groceryMergePickStep');
  const confirmStep=document.getElementById('groceryMergeConfirmStep');
  if(pickStep)pickStep.hidden=false;
  if(confirmStep)confirmStep.hidden=true;
}
function confirmGroceryMerge(){
  const source=groceryItems.find(item=>item.id===groceryMergeState.sourceId);
  const target=groceryItems.find(item=>item.id===groceryMergeState.targetId);
  if(!source||!target)return;
  const previous={catalog:groceryItems.map(item=>({...item,aliases:[...item.aliases]})),purchases:purchases.map(purchase=>({...purchase,items:(purchase.items||[]).map(line=>({...line}))}))};
  const merged=window.MoneyNestGrocery.mergeItems(groceryItems,purchases,target.id,source.id);
  if(!merged){toast('Items could not be merged');return;}
  if(!persistCatalogChange(merged.groceryItems,merged.purchases))return;
  closeGroceryMergeModal();
  closeGroceryDetail();
  renderGroceries();
  toastWithAction(`${source.name} merged into ${target.name}`,'Undo',()=>{const restored=window.MoneyNestGrocery.undoMerge(previous);if(persistCatalogChange(restored.catalog,restored.purchases)){renderGroceries();toast('Merge undone')}});
}
function persistCatalogChange(items,updatedPurchases){const previousItems=groceryItems,previousPurchases=purchases;groceryItems=items;purchases=updatedPurchases;if(!persistLocalChange()){groceryItems=previousItems;purchases=previousPurchases;return false}_buildPriceCache();return true}
function toastWithAction(message,label,action,duration=6000){const node=document.getElementById('toast');node.replaceChildren(document.createTextNode(message+' '));const button=document.createElement('button');button.type='button';button.className='toast-action';button.textContent=label;button.onclick=()=>{action();node.classList.remove('on')};node.appendChild(button);node.classList.add('on');setTimeout(()=>node.classList.remove('on'),duration)}
function groceryCatalogSuggestions(){return [...new Set(groceryItems.flatMap(item=>[item.name,...item.aliases]))]}
function latestGroceryPurchase(item){let latest=null;for(const purchase of purchases)for(const line of purchase.items||[])if(line.itemId===item.id&&(!latest||safeTime(purchase.datetime)>safeTime(latest.purchase.datetime)))latest={purchase,line};return latest}
function updateGroceryUnitHint(itemInput){
  const form=document.getElementById('expForm');
  const existingHint=document.getElementById('groceryUnitHint');
  const unitGroup=document.getElementById('ef_unit')?.closest?.('.f');
  if(!form||!unitGroup)return;
  const rawName=String(itemInput?.value||document.getElementById('ef_itemName')?.value||'').trim();
  const variant=rawName?window.MoneyNestPriceUtils.normalizeItemVariant(rawName):'';
  const item=variant?groceryItems.find(entry=>window.MoneyNestPriceUtils.normalizeItemVariant(entry.name)===variant||(entry.aliases||[]).some(alias=>window.MoneyNestPriceUtils.normalizeItemVariant(alias)===variant)):null;
  const selectedUnit=String(getFormValue('unit')||'').trim();
  const normalizedSelected=selectedUnit==='litre'?'ltr':selectedUnit==='piece'?'pcs':selectedUnit;
  const expectedUnit=item?.baseUnit==='litre'?'ltr':item?.baseUnit==='piece'?'pcs':item?.baseUnit;
  if(!item||!expectedUnit){
    if(existingHint)existingHint.hidden=true;
    return;
  }
  const friendlyUnit=item.baseUnit==='ltr'?'litre':item.baseUnit==='pcs'?'piece':item.baseUnit;
  const mismatch=normalizedSelected&&normalizedSelected!==expectedUnit;
  let hint=existingHint;
  if(!hint){
    hint=document.createElement('p');
    hint.id='groceryUnitHint';
    hint.className='grocery-unit-hint';
    hint.setAttribute('role','note');
    unitGroup.appendChild(hint);
  }
  hint.textContent=mismatch
    ?`Warning: “${item.name}” is usually tracked in ${friendlyUnit}. Mixing units keeps price history separate.`
    :`Tracked in ${friendlyUnit} in your grocery catalog.`;
  hint.hidden=false;
}
function onGroceryCatalogName(input){const variant=window.MoneyNestPriceUtils.normalizeItemVariant(input.value);const item=groceryItems.find(entry=>window.MoneyNestPriceUtils.normalizeItemVariant(entry.name)===variant||entry.aliases.some(alias=>window.MoneyNestPriceUtils.normalizeItemVariant(alias)===variant));if(item){const latest=latestGroceryPurchase(item);if(latest){const row=input.closest('[data-bulk-row]');if(row){const unit=row.querySelector('.bulk-unit');if(unit)unit.value=latest.line.unit}if(document.getElementById('ef_unit'))setFormValue('unit',latest.line.unit);if(document.getElementById('ef_store'))setFormValue('store',latest.purchase.store)}}if(!input.closest('[data-bulk-row]'))updateGroceryUnitHint(input);}
function _buildPriceCache(){
  _priceCache=Object.create(null);
  purchases.filter(p=>safeTime(p.datetime)!==null).flatMap(p=>(p.items||[]).map(it=>({...it,datetime:p.datetime,store:p.store})))
    .sort((a,b)=>safeTime(b.datetime)-safeTime(a.datetime))
    .forEach(it=>{const k=window.MoneyNestPriceUtils.normalizeName(it.name);if(k&&!_priceCache[k])_priceCache[k]=it;});
}

const uid=()=>window.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const {toPaise,fromPaise,decimalPaise,transferEffect}=window.MoneyNestMoney;
const fmt=n=>window.MoneyNestMoney.formatMoney(Math.round(Number(n)||0));
const fmtP=fmt;
const fmtK=n=>window.MoneyNestMoney.formatMoneyCompact(Math.round(Number(n)||0));const calAmt=(n,type='neutral')=>window.MoneyNestMoney.formatCalendarAmount(Math.round(Number(n)||0),type);
const FIT_MONEY_IDS=['dm','da','de','insBudgetRemaining','insExpense','insBudgetLimit','txIncome','txExpense','txNet'];
let fitMoneyFrame=null;
function fitMoneyValues(){
  fitMoneyFrame=null;
  FIT_MONEY_IDS.forEach(id=>{
    const element=document.getElementById(id);
    if(!element||!element.getClientRects().length) return;
    element.style.removeProperty('font-size');
    if(!element.clientWidth) return;
    const range=document.createRange();
    range.selectNodeContents(element);
    const fits=()=>range.getBoundingClientRect().width<=element.clientWidth-1;
    if(fits()) return;
    let low=10,high=parseFloat(getComputedStyle(element).fontSize);
    while(high-low>.25){
      const size=(low+high)/2;
      element.style.setProperty('font-size',`${size}px`,'important');
      if(fits()) low=size; else high=size;
    }
    element.style.setProperty('font-size',`${low}px`,'important');
  });
}
function scheduleMoneyFit(){
  if(fitMoneyFrame===null) fitMoneyFrame=requestAnimationFrame(fitMoneyValues);
}
window.addEventListener('resize',scheduleMoneyFit);
document.fonts?.ready.then(scheduleMoneyFit);
const STANDARD_ENTRY_FIELDS=['date','amount','payMode','paidBy','notes'];
const DEFAULT_PAYER_KEY='gt_default_payer';
const FIELD_DEFS={
  itemName:{label:'Item Name',type:'text',placeholder:'e.g. Tomatoes'},
  qty:{label:'Qty',type:'number',placeholder:'1',min:'0',step:'0.1'},
  unit:{label:'Unit',type:'select',options:UNITS},
  price:{label:'Price (₹)',type:'number',placeholder:'0',min:'0',step:'0.01'},
  date:{label:'Date & Time',type:'datetime-local'},
  amount:{label:'Amount (₹)',type:'number',placeholder:'0',min:'0',step:'0.01'},
  payMode:{label:'Payment Mode',type:'select',options:PAYS},
  paidBy:{label:'PAID BY',type:'text',placeholder:'Enter name manually'},
  notes:{label:'Notes',type:'textarea',rows:'3',placeholder:'Optional note'},
  incomeCategory:{label:'Income Category',type:'select',options:INCOME_CATEGORIES},
  transferFrom:{label:'From',type:'select',options:TRANSFER_CHANNELS},
  transferTo:{label:'To',type:'select',options:TRANSFER_CHANNELS},
  personName:{label:'Person Name',type:'text',placeholder:'e.g. Varun'},
  direction:{label:'Direction',type:'select',options:['Sent','Receive']},
  liters:{label:'Liters',type:'number',placeholder:'0',min:'0',step:'0.01'},
  odometer:{label:'Odometer',type:'number',placeholder:'Current odometer reading',min:'0',step:'1'},
  hospital:{label:'Hospital / Clinic',type:'text',placeholder:'e.g. Apollo Clinic'},
  medicine:{label:'Medicine',type:'text',placeholder:'e.g. Antibiotics'},
  warranty:{label:'Warranty',type:'text',placeholder:'e.g. 1 year'},
  merchant:{label:'Shop / Merchant',type:'text',placeholder:'Name'},
  recipient:{label:'Recipient',type:'text',placeholder:'Who was this for?'},
  customName:{label:'Custom Name',type:'text',placeholder:'Enter a custom label'}
};
// Fix #13: include year so exported dates are unambiguous
function safeTime(value){if(!(value instanceof Date)&&(typeof value!=='string'||!value.trim()))return null;const time=new Date(value).getTime();return Number.isFinite(time)?time:null;}
const fmtS=d=>safeTime(d)===null?'Invalid date':new Date(safeTime(d)).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
const fmtT=d=>safeTime(d)===null?'Invalid time':new Date(safeTime(d)).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:true});
const mKey=d=>{const time=safeTime(d);if(time===null)return '';const dt=new Date(time);return`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`;};
const curM=()=>mKey(new Date());
// Fix #1: escape ALL HTML-significant characters, not just single quotes
const safeText=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
function iconHtml(name,filled=false,extraClass=''){
  if(!name||name==='•') return '';
  const cls=['material-symbols-rounded',filled?'fill':'',name==='edit'?'mn-filled-edit':'',extraClass].filter(Boolean).join(' ');
  if(window.MoneyNestIcons.materialSvgPaths[name]) return `<svg class="${cls} mn-inline-icon" viewBox="0 0 24 24" aria-hidden="true">${window.MoneyNestIcons.materialSvgPaths[name]}</svg>`;
  if(!window.MoneyNestIcons.materialSymbolNames.includes(name)) return `<svg class="${cls} mn-inline-icon" viewBox="0 0 24 24" aria-hidden="true">${window.MoneyNestIcons.materialSvgPaths.fallback}</svg>`;
  return `<span class="${cls}">${name}</span>`;
}
function closeAllCustomSelects(except=null){
  document.querySelectorAll('.mn-select-popover:not([hidden])').forEach(pop=>{
    if(except&&pop===except)return;
    pop.hidden=true;
    pop.closest('.mn-select-enhanced')?.querySelector('.mn-select-trigger')?.setAttribute('aria-expanded','false');
  });
}
function syncCustomSelect(select){
  const wrap=select?.parentElement;
  if(!wrap?.classList.contains('mn-select-enhanced'))return;
  const labelNode=wrap.querySelector('.mn-select-value');
  const trigger=wrap.querySelector('.mn-select-trigger');
  const opt=select.options?.[select.selectedIndex];
  if(labelNode)labelNode.textContent=opt?opt.textContent:'Select';
  if(trigger)trigger.disabled=!!select.disabled;
}
function renderCustomSelectOptions(select,pop){
  const options=[...select.options];
  pop.innerHTML=options.map((opt,idx)=>{
    const selected=idx===select.selectedIndex;
    return `<button type="button" class="mn-select-option${selected?' selected':''}" role="option" aria-selected="${selected?'true':'false'}" data-opt-index="${idx}"${opt.disabled?' disabled':''}>${safeText(opt.textContent)}</button>`;
  }).join('');
}
function attachCustomSelectPicker(select,wrapper){
  if(wrapper.classList.contains('mn-select-enhanced'))return;
  wrapper.classList.add('mn-select-enhanced');
  select.classList.add('mn-select-native');
  select.setAttribute('tabindex','-1');
  select.setAttribute('aria-hidden','true');
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='mn-select-trigger';
  trigger.setAttribute('role','combobox');
  trigger.setAttribute('aria-haspopup','listbox');
  trigger.setAttribute('aria-expanded','false');
  const valSpan=document.createElement('span');
  valSpan.className='mn-select-value';
  trigger.append(valSpan);
  const existingChevron=wrapper.querySelector(':scope > .mn-inline-icon, :scope > .material-symbols-rounded');
  if(existingChevron)trigger.append(existingChevron);
  const pop=document.createElement('div');
  pop.className='mn-select-popover';
  pop.setAttribute('role','listbox');
  pop.hidden=true;
  wrapper.append(trigger,pop);
  const origDesc=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');
  if(origDesc?.get&&origDesc?.set&&!select.__mnValuePatched){
    select.__mnValuePatched=true;
    Object.defineProperty(select,'value',{
      configurable:true,
      get(){return origDesc.get.call(this);},
      set(v){origDesc.set.call(this,v);syncCustomSelect(this);}
    });
  }
  syncCustomSelect(select);
  select.addEventListener('change',()=>syncCustomSelect(select));
  new MutationObserver(()=>syncCustomSelect(select)).observe(select,{childList:true,subtree:true,characterData:true,attributes:true});
  trigger.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    if(select.disabled)return;
    const willOpen=pop.hidden;
    closeAllCustomSelects(willOpen?pop:null);
    if(willOpen){
      renderCustomSelectOptions(select,pop);
      pop.hidden=false;
      trigger.setAttribute('aria-expanded','true');
      pop.querySelector('.mn-select-option.selected')?.scrollIntoView({block:'nearest'});
    }else{
      pop.hidden=true;
      trigger.setAttribute('aria-expanded','false');
    }
  });
  pop.addEventListener('click',event=>{
    const btn=event.target.closest('.mn-select-option');
    if(!btn||btn.disabled)return;
    event.preventDefault();
    event.stopPropagation();
    const idx=Number(btn.dataset.optIndex);
    if(Number.isInteger(idx)&&select.options[idx]){
      const changed=select.selectedIndex!==idx;
      select.selectedIndex=idx;
      syncCustomSelect(select);
      if(changed)select.dispatchEvent(new Event('change',{bubbles:true}));
    }
    pop.hidden=true;
    trigger.setAttribute('aria-expanded','false');
    trigger.focus();
  });
}
document.addEventListener('click',event=>{
  if(!event.target.closest?.('.mn-select-enhanced'))closeAllCustomSelects();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')closeAllCustomSelects();
});
function enhanceSelectDropdownIcons(root=document){
  const selects=[];
  if(root instanceof Element&&root.matches('select'))selects.push(root);
  if(root.querySelectorAll)selects.push(...root.querySelectorAll('select'));
  for(const select of selects){
    if(select.parentElement?.classList.contains('mn-select-enhanced')){
      syncCustomSelect(select);
      continue;
    }
    const csvWrap=select.closest('.csv-export-select-wrap');
    if(csvWrap){
      attachCustomSelectPicker(select,csvWrap);
      continue;
    }
    let wrapper=select.parentElement?.classList.contains('select-icon-wrap')?select.parentElement:null;
    if(!wrapper){
      wrapper=document.createElement('span');
      wrapper.className=`select-icon-wrap${select.closest('.account-filter')?' compact':''}`;
      select.parentNode.insertBefore(wrapper,select);
      wrapper.append(select);
      wrapper.insertAdjacentHTML('beforeend',iconHtml('keyboard_arrow_down'));
    }
    attachCustomSelectPicker(select,wrapper);
  }
}
function hydrateMaterialSymbolSpans(root=document){
  const spans=[];
  if(root instanceof Element&&root.matches('span.material-symbols-rounded'))spans.push(root);
  if(root.querySelectorAll)spans.push(...root.querySelectorAll('span.material-symbols-rounded'));
  for(const span of spans){
    const path=window.MoneyNestIcons.materialSvgPaths[span.textContent.trim()];
    if(!path)continue;
    const wrapper=document.createElement('span');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const attribute of [...span.attributes])wrapper.setAttribute(attribute.name,attribute.value);
    svg.setAttribute('class','mn-inline-icon');
    svg.setAttribute('viewBox','0 0 24 24');
    if(!svg.hasAttribute('aria-hidden'))svg.setAttribute('aria-hidden','true');
    svg.innerHTML=path;
    wrapper.append(svg);
    span.replaceWith(wrapper);
  }
}
enhanceSelectDropdownIcons();
hydrateMaterialSymbolSpans();
new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node instanceof Element){enhanceSelectDropdownIcons(node);hydrateMaterialSymbolSpans(node);}}))).observe(document.body,{childList:true,subtree:true});
function hydrateRegisteredSvgIcons(root=document){root.querySelectorAll('svg[data-icon]').forEach(svg=>{const path=window.MoneyNestIcons.materialSvgPaths[svg.dataset.icon];if(path)svg.innerHTML=path;});}
hydrateRegisteredSvgIcons();


function toast(msg,dur=2200){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.classList.add('on');
  setTimeout(()=>t.classList.remove('on'),dur);
}
function setDot(s){
  const d=document.getElementById('dot');
  if(d)d.className='dot';
  updateHdr();
}
function unitPrice(price,qty,unit){
  const normalized=window.MoneyNestPriceUtils.normalizePrice(price,qty,unit);
  return normalized?`${fmtP(normalized.perBase)}/${normalized.baseUnit}`:'';
}
function comparablePrices(items){
  const values=items.map(item=>({item,price:window.MoneyNestPriceUtils.normalizePrice(item.price,item.qty,item.unit||'pcs')})).filter(entry=>entry.price);
  const counts=new Map();
  values.forEach(entry=>counts.set(entry.price.baseUnit,(counts.get(entry.price.baseUnit)||0)+1));
  const baseUnit=[...counts].sort((first,second)=>second[1]-first[1])[0]?.[0]||null;
  return {baseUnit,mixed:counts.size>1,values:values.filter(entry=>entry.price.baseUnit===baseUnit)};
}
function positiveNumber(value){
  let number;try{number=window.MoneyNestMoney.parseMoneyInput(String(value??''));}catch(error){return 0;}
  return Number.isFinite(number)&&number>0?number:0;
}
function isValidPositiveNumber(value){
  let number;try{number=window.MoneyNestMoney.parseMoneyInput(String(value??''));}catch(error){return false;}
  return Number.isFinite(number)&&number>0;
}
function formatMoneyInputElement(input){
  if(!input)return;
  const current=String(input.value??'');
  const selection=typeof input.selectionStart==='number'?input.selectionStart:current.length;
  const logicalPosition=current.slice(0,selection).replace(/,/g,'').length;
  const formatted=window.MoneyNestMoney.formatMoneyInput(current);
  if(formatted===current)return;
  input.value=formatted;
  let position=0,logicalCount=0;
  while(position<formatted.length&&logicalCount<logicalPosition){if(formatted[position]!==',')logicalCount++;position++;}
  try{input.setSelectionRange(position,position);}catch(error){/* ignore unsupported input types */}
}
document.addEventListener('input',event=>{
  if(event.target instanceof HTMLInputElement&&event.target.matches('[data-money-input]'))formatMoneyInputElement(event.target);
});
function lastPrice(itemName){
  // O(1) lookup using pre-built cache instead of O(n×m) scan on every call
  return _priceCache[window.MoneyNestPriceUtils.normalizeName(itemName)]||null;
}

function tag(cat,txt){
  if(cat==='store') return `<span class="tag" style="background:#fff3de;color:#7a5b15">${safeText(txt||cat)}</span>`;
  if(cat==='py'||cat==='pay') return `<span class="tag" style="background:#eaf2ff;color:#2f66a5">${safeText(txt||cat)}</span>`;
  const bg=CTAG_BG[cat]||'#f4f5f0',cl=CCOLOR[cat]||'#888';
  return `<span class="tag" style="background:${bg};color:${cl}">${safeText(txt||cat.slice(0,3))}</span>`;
}
function pathKey(parts){
  return parts.filter(Boolean).join('>');
}
function normalizeCategoryName(name){
  if(name==='Food & Dining') return 'Food & Drinks';
  if(name==='Cleaning Supplies') return 'Household';
  return name;
}
function normalizeGroceryCategoryName(name){
  const normalized=normalizeCategoryName(name);
  if(normalized==='Personal') return 'Body Care';
  return normalized==='Other'?'General Items':normalized;
}
function normalizeExpensePathParts(category,subcategory,leaf){
  const normalizedCategory=normalizeCategoryName(category);
  const normalizedSubcategory=normalizeCategoryName(subcategory);
  const normalizedLeaf=normalizeGroceryCategoryName(leaf);
  if(normalizedCategory==='Food & Drinks'&&normalizedSubcategory==='Fruits') return {category:'Groceries',subcategory:'Fruits',leaf:null};
  if(normalizedCategory==='Health'&&normalizedSubcategory==='Insurance') return {category:'Insurance',subcategory:normalizedLeaf||null,leaf:null};
  if(normalizedCategory==='Health'&&normalizedSubcategory==='Medical') return {category:'Health',subcategory:'Hospital',leaf:null};
  if(normalizedCategory==='Lifestyle'&&normalizedSubcategory==='Gifts') return {category:'Gifts',subcategory:null,leaf:null};
  if(normalizedCategory==='Lifestyle'&&normalizedSubcategory==='Shopping') return {category:'Shopping',subcategory:null,leaf:null};
  if(normalizedCategory==='Gadgets'||normalizedCategory==='Lifestyle'&&normalizedSubcategory==='Gadgets') return {category:'Others',subcategory:null,leaf:null};
  if(normalizedCategory==='Lifestyle'&&normalizedSubcategory==='Personal Care'){
    return {category:'Groceries',subcategory:'Personal Care',leaf:null};
  }
  if(normalizedCategory==='Groceries'&&(normalizedSubcategory==='Other'||normalizedSubcategory==='Groceries')){
    const itemCategory=CATS.includes(normalizedLeaf)?normalizedLeaf:'General Items';
    return {category:'Groceries',subcategory:itemCategory,leaf:null};
  }
  if(EXPENSE_TREE[normalizedCategory]?.fields){
    return {category:normalizedCategory,subcategory:null,leaf:null};
  }
  if(normalizedCategory==='Essentials'){
    if(normalizedSubcategory==='Groceries'){
      return {
        category:'Groceries',
        subcategory:CATS.includes(normalizedLeaf)?normalizedLeaf:'General Items',
        leaf:null
      };
    }
    if(normalizedSubcategory==='Bills'){
      return {
        category:'Bills',
        subcategory:normalizedLeaf||null,
        leaf:null
      };
    }
    if(normalizedSubcategory==='Rent'){
      return {category:'Rent',subcategory:null,leaf:null};
    }
  }
  return {
    category:normalizedCategory,
    subcategory:normalizedSubcategory,
    leaf:normalizedLeaf
  };
}
const DEFAULT_CATEGORY_LABELS={Groceries:'Essentials','Entertainment>Entertainment':'Movies','Groceries>General Items>General Items':'General Items'};
function getCategoryLabel(...parts){
  const normalizedParts=parts.map(normalizeCategoryName);
  const legacyKey=pathKey(normalizedParts);
  if(normalizedParts[0]==='Food & Drinks'&&normalizedParts[1]==='Fruits'){
    normalizedParts[0]='Groceries';
    normalizedParts.splice(2);
  }
  if(normalizedParts[0]==='Health'&&normalizedParts[1]==='Insurance') normalizedParts.splice(0,2,'Insurance');
  if(normalizedParts[0]==='Health'&&normalizedParts[1]==='Medical') normalizedParts[1]='Hospital';
  if(normalizedParts[0]==='Lifestyle'&&normalizedParts[1]==='Gifts') normalizedParts.splice(0,normalizedParts.length,'Gifts');
  if(normalizedParts[0]==='Lifestyle'&&normalizedParts[1]==='Shopping') normalizedParts.splice(0,normalizedParts.length,'Shopping');
  if(normalizedParts[0]==='Gadgets'||normalizedParts[0]==='Lifestyle'&&normalizedParts[1]==='Gadgets') normalizedParts.splice(0,normalizedParts.length,'Others');
  if(normalizedParts[0]==='Others'&&['Custom','Misc'].includes(normalizedParts[1])) normalizedParts.splice(1);
  if(normalizedParts.length===3&&normalizedParts[2]===normalizedParts[1]&&!EXPENSE_TREE[normalizedParts[0]]?.sub?.[normalizedParts[1]]?.sub?.[normalizedParts[2]]) normalizedParts.pop();
  const key=pathKey(normalizedParts);
  const fallback=normalizedParts.filter(Boolean).slice(-1)[0]||'';
  const customLabel=categoryLabels[key]||categoryLabels[legacyKey];
  if(key==='Entertainment>Entertainment'&&customLabel==='Entertainment') return DEFAULT_CATEGORY_LABELS[key];
  if((key==='Groceries>General Items'||key==='Groceries>General Items>General Items')&&customLabel==='General Items') return DEFAULT_CATEGORY_LABELS[key];
  return customLabel||DEFAULT_CATEGORY_LABELS[key]||fallback;
}
function getSortedCategoryEntries(node,path=[]){
  return Object.entries(node||{}).sort(([firstName],[secondName])=>
    getCategoryLabel(...path,firstName).localeCompare(getCategoryLabel(...path,secondName),undefined,{sensitivity:'base'})
  );
}
function getExpenseIcon(category,subcategory,leaf){
  const path=normalizeExpensePathParts(category,subcategory,leaf);
  return EXPENSE_TREE[path.category]?.sub?.[path.subcategory]?.sub?.[path.leaf]?.icon
    ||EXPENSE_TREE[path.category]?.sub?.[path.subcategory]?.icon
    ||EXPENSE_TREE[path.category]?.icon
    ||'payments';
}
function getExpenseDisplayPath(entry){
  const path=normalizeExpensePathParts(entry.category,entry.subcategory,entry.leaf);
  return {
    category:getCategoryLabel(path.category),
    subcategory:getCategoryLabel(path.category,path.subcategory),
    leaf:getCategoryLabel(path.category,path.subcategory,path.leaf)
  };
}
function getValidStoreName(value){
  return STORES.includes(value)?value:'Other';
}
function isGroceryPurchaseEntry(entry){
  const path=normalizeExpensePathParts(entry?.sourceCategory,entry?.sourceSubcategory,entry?.sourceLeaf);
  return !!(path.category&&path.subcategory&&EXPENSE_TREE[path.category]?.sub?.[path.subcategory]?._grocery);
}
function getPurchasePath(p,itemCategory){
  return normalizeExpensePathParts(
    p?.sourceCategory||'Groceries',
    p?.sourceSubcategory||itemCategory||'Other',
    p?.sourceLeaf||itemCategory||'Other'
  );
}
function getPurchaseItemCategoryLabel(purchase,item){
  const path=getPurchasePath(purchase,item?.category);
  return getCategoryLabel(path.category,path.subcategory,path.leaf);
}
function formatEntryPath(...parts){
  const clean=[];
  parts.forEach(part=>{
    const value=String(part||'').trim();
    if(value && !clean.includes(value)) clean.push(value);
  });
  return clean.join(' › ');
}
function entryMetaPills(...items){
  return `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:7px">${
    items.filter(item=>item&&item.text).map(item=>tag(item.type,item.text)).join('')
  }</div>`;
}
function paymentIconName(value){
  const icons={
    Cash:'payments',
    UPI:'qr_code',
    'Debit Card':'credit_card',
    'Credit Card':'credit_card'
  };
  return icons[value]||'payments';
}
function paymentMetaLine(value){
  const payMode=value||'NA';
  return `<span style="display:inline-flex;align-items:center" title="${safeText(payMode)}" aria-label="${safeText(payMode)}">${coloredIconBadge(paymentIconName(payMode),{label:payMode,size:'xs'})}</span>`;
}
function getSessionPurchaseTitle(record, fallbackTitle){
  const storeName=String(record.store||'').trim();
  const namedItems=(record.items||[]).filter(item=>String(item.name||'').trim());
  const firstItem=namedItems[0];
  if(firstItem?.name) return namedItems.length>1?`${firstItem.name} + ${namedItems.length-1} more`:firstItem.name;
  if(storeName && !['Local Shop','Other'].includes(storeName)) return storeName;
  if(record.notes) return record.notes;
  return fallbackTitle||'Expense';
}
function getSessionExpenseTitle(record, fallbackTitle){
  return record.customName||record.recipient||record.hospital||record.medicine||record.notes||fallbackTitle||'Expense';
}
function sessionPaymentChip(value,paidBy=''){
  const payMode=value||'NA';
  const colors=getIconColors(payMode);
  const paidByName=String(paidBy||'').trim();
  const paymentChip=`<span class="session-tx-meta session-tx-pay" style="background:${colors.bg};color:${colors.fg}" title="${safeText(payMode)}" aria-label="${safeText(payMode)}">${iconHtml(paymentIconName(payMode))}</span>`;
  return paidByName
    ?`<span class="session-tx-paid-by" title="Paid by ${safeText(paidByName)}">Paid by ${safeText(paidByName)}</span>`
    :paymentChip;
}
function sessionRouteChip(record){
  const route=transactionSummary('transfer',record);
  return `<span class="session-tx-meta session-tx-route">${safeText(route)}</span>`;
}
function sessionAccountIcon(record){
  const fromAccount=accountById(record.fromAccountId||record.accountId);
  const style=record.kind==='own'?OWN_TRANSFER_STYLE:ACCOUNT_STYLE[fromAccount?.type]||ACCOUNT_STYLE.bank;
  return `<span class="session-tx-meta session-tx-account-icon" style="color:${style.color};background:${style.bg}" aria-label="${record.kind==='own'?'Between my accounts':'Account'}">${iconHtml(style.icon)}</span>`;
}
function sessionAccountText(record){
  const label=record.kind==='own'?`${accountLabel(record.fromAccountId)} → ${accountLabel(record.toAccountId)}`:accountLabel(record.accountId);
  return `<span class="session-tx-meta session-tx-account" title="${safeText(label)}">${safeText(label)}</span>`;
}
function sessionTimeChip(datetime){
  return `<span class="session-tx-time"><span class="material-symbols-rounded" aria-hidden="true">schedule</span><span>${safeText(fmtT(datetime))}</span></span>`;
}
function sessionTransactionCard({kind,id,title,icon,label,amount,datetime,metaHtml,amountPrefix='',amountTone='expense',detailType}){
  const colors={...getIconColors(label||title||kind)};
  const accent=amountTone==='income'?'#006D39':amountTone==='transfer'?OWN_TRANSFER_STYLE.color:colors.fg;
  if(amountTone==='transfer'){colors.fg=OWN_TRANSFER_STYLE.color;colors.bg=OWN_TRANSFER_STYLE.bg;}
  return `<div class="session-tx-card session-tx-${kind}" style="--tx-accent:${accent};--tx-icon-bg:${colors.bg};--tx-icon-color:${colors.fg}">
    <div class="session-tx-content" data-action="open-tx-detail" data-tx-type="${safeText(detailType||kind)}" data-tx-id="${safeText(id)}">
      <div class="session-tx-left">
        <span class="session-tx-icon">${iconHtml(icon)}</span>
        <div class="session-tx-copy">
          <div class="session-tx-title">${safeText(title)}</div>
          <div class="session-tx-meta-row">${metaHtml||''}</div>
        </div>
      </div>
      <div class="session-tx-right">
        <div class="session-tx-amount ${amountTone}">${amountPrefix}${fmtP(amount)}</div>
        ${sessionTimeChip(datetime)}
      </div>
    </div>
  </div>`;
}
function transactionSummary(type,record){
  if(type==='purchase'){
    const count=(record.items||[]).length;
    return `${count} item${count===1?'':'s'}${record.store?` · ${getValidStoreName(record.store)}`:''}`;
  }
  if(type==='expense') return record.notes||record.customName||record.recipient||record.hospital||record.medicine||'Expense entry';
  if(type==='income') return record.notes||'Income entry';
  if(type==='transfer') return [record.from,record.to].filter(Boolean).join(' → ')||record.notes||'Transfer entry';
  return '';
}
function detailRow(label,value){
  if(value===undefined||value===null||value==='') return '';
  return `<div class="mlbl">${safeText(label)}</div><div class="mval">${safeText(value)}</div>`;
}
function closeTransactionDetails(){
  document.getElementById('txDetailMod')?.classList.remove('on');
}
function openTransactionDetails(type,id,itemIndex=null){
  const record=type==='purchase'
    ?purchases.find(p=>p.id===id)
    :type==='expense'
      ?expenses.find(e=>e.id===id)
      :type==='income'
        ?incomes.find(i=>i.id===id)
        :transfers.find(t=>t.id===id);
  if(!record) return;
  const content=document.getElementById('txDetailContent');
  if(!content) return;
  let title='',icon='payments',amount=0,path='',meta='',body='',editAction='',deleteAction='',purchaseItems=[];
  if(type==='purchase'){
    const selectedItem=Number.isInteger(itemIndex)?record.items?.[itemIndex]:null;
    purchaseItems=selectedItem?[selectedItem]:record.items||[];
    const purchasePath=getPurchasePath(record,selectedItem?.category||record.items?.[0]?.category);
    icon=getExpenseIcon(purchasePath.category,purchasePath.subcategory,purchasePath.leaf);
    title=selectedItem?.name||getCategoryLabel(purchasePath.category,purchasePath.subcategory,purchasePath.leaf);
            amount=selectedItem?Number(selectedItem.price||0):record.total;
    path=getPurchaseItemCategoryLabel(record,selectedItem||record.items?.[0]);
    meta=entryMetaPills({type:'pay',text:record.payMode||'NA'},{type:'store',text:getValidStoreName(record.store)});
    body=selectedItem
      ?`${detailRow('Quantity',`${selectedItem.qty||'1'} ${selectedItem.unit||'pcs'}`)}
        ${detailRow('Price per unit',unitPrice(selectedItem.price,selectedItem.qty,selectedItem.unit||'pcs'))}
        ${detailRow('Category',getPurchaseItemCategoryLabel(record,selectedItem))}
        ${detailRow('Original store',record.storeOriginal)}
        ${detailRow('Paid By',record.paidBy)}
        ${detailRow('Notes',record.notes)}`
      :`${detailRow('Original store',record.storeOriginal)}
        ${detailRow('Paid By',record.paidBy)}
        ${detailRow('Notes',record.notes)}
        <div class="mlbl">Items</div>
        <div style="display:grid;gap:8px;margin-bottom:12px">
          ${(record.items||[]).map(it=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;background:#F3F6F4;border-radius:14px;padding:10px 12px">
            <div>
              <div style="font-size:13px;font-weight:900;color:var(--text)">${safeText(it.name)}</div>
              <div style="font-size:11px;color:var(--text-secondary);margin-top:2px">${safeText(it.qty||'1')} ${safeText(it.unit||'pcs')} · ${safeText(getPurchaseItemCategoryLabel(record,it))}</div>
            </div>
            <div style="font-size:14px;font-weight:900;color:var(--expense)">${fmtP(Number(it.price||0))}</div>
          </div>`).join('')||'<div class="mval">No items</div>'}
        </div>`;
    editAction=`startEdit('${record.id}')`;
    deleteAction=`delPurch('${record.id}')`;
  }else if(type==='expense'){
    const labels=getExpenseDisplayPath(record);
    icon=getExpenseIcon(record.category,record.subcategory,record.leaf);
    title=labels.leaf||labels.subcategory||labels.category;
    amount=record.amount;
    path=formatEntryPath(labels.category,labels.subcategory,labels.leaf);
    meta=entryMetaPills({type:'pay',text:record.payMode||'NA'});
    const extras={paidBy:'Paid By',liters:'Liters',odometer:'Odometer',recipient:'Recipient',warranty:'Warranty',merchant:'Shop / Merchant',hospital:'Hospital',medicine:'Medicine',customName:'Name'};
    body=detailRow('Notes',record.notes)+Object.entries(extras).map(([key,label])=>detailRow(label,record[key])).join('');
    editAction=`startEdit('${record.id}','expense')`;
    deleteAction=`delExpense('${record.id}')`;
  }else if(type==='income'){
    icon=INCOME_ICONS[record.category]||'account_balance_wallet';
    title=record.category||'Income';
    amount=record.amount;
    path='Income';
    body=detailRow('Notes',record.notes);
    editAction=`startEdit('${record.id}','income')`;
    deleteAction=`delIncome('${record.id}')`;
  }else{
    icon='swap_horiz';
    title=record.kind==='own'?'Between my accounts':`${record.direction||'Transfer'} ${record.personName||''}`.trim();
    amount=record.amount;
    path='Transfer';
    body=detailRow('From',record.from)+detailRow('To',record.to)+detailRow('Person',record.personName)+detailRow('Notes',record.notes);
    editAction=`startEdit('${record.id}','transfer')`;
    deleteAction=`delTransfer('${record.id}')`;
  }
  if(['purchase','expense','income','transfer'].includes(type)){
    const store=type==='purchase'?getValidStoreName(record.store):'';
    const incomeAccount=type==='income'?accountById(record.accountId)?.name||'Account not set':'';
    const categoryPath=type==='purchase'&&Number.isInteger(itemIndex)&&purchaseItems[0]?getPurchaseItemCategoryLabel(record,purchaseItems[0]):type==='income'?record.category||'Income':type==='transfer'?record.kind==='own'?'Between my accounts':'Transfer':path;
    const details=type==='expense'?[['Recipient',record.recipient],['Custom name',record.customName],['Shop / Merchant',record.merchant],['Liters',record.liters],['Odometer',record.odometer],['Warranty',record.warranty],['Hospital',record.hospital],['Medicine',record.medicine]]:type==='income'?[['Account',incomeAccount]]:type==='transfer'?[['From',record.kind==='own'?accountById(record.fromAccountId)?.name||record.from:record.from],['To',record.kind==='own'?accountById(record.toAccountId)?.name||record.to:record.to]]:[];
    const cleanDetails=details.filter(([,value])=>value!==undefined&&value!==null&&String(value).trim()!=='');
    const isIncome=type==='income'||type==='transfer'&&isTransferReceive(record);
    const isOwnTransfer=type==='transfer'&&record.kind==='own';
    const amountClass=isIncome?'income':isOwnTransfer?'transfer':'';
    const amountSign=type==='income'?'+':type==='transfer'&&!isOwnTransfer?(isTransferReceive(record)?'+':'−'):'';
    const primaryTag=type==='purchase'||type==='expense'?record.payMode||'Payment not set':type==='income'?'Income':isOwnTransfer?'Account transfer':record.direction||'Transfer';
    const secondaryTag=type==='purchase'?store:'';
    const infoLabel=type==='transfer'?'Type':'Category';
    const infoValue=type==='transfer'?isOwnTransfer?'Between my accounts':record.direction==='received'?'Received from person':'Sent to person':categoryPath;
    const personLabel=type==='income'?'Account':type==='transfer'?(isOwnTransfer?'From account':'Person'):'Paid by';
    const personValue=type==='income'?incomeAccount:type==='transfer'?(isOwnTransfer?accountById(record.fromAccountId)?.name||record.from:String(record.personName||'').trim()||'Not specified'):String(record.paidBy||'').trim()||'Not specified';
    const detailContent=type==='purchase'
      ?`<section><div class="tx-detail-section-head"><span>Items</span><span>${purchaseItems.length} ${purchaseItems.length===1?'item':'items'}</span></div><div class="tx-detail-items">${purchaseItems.map(item=>`<div class="tx-detail-item"><div><div class="tx-detail-item-name">${safeText(item.name||'Unnamed item')}</div><div class="tx-detail-item-subtitle">${safeText(item.qty||'1')} ${safeText(item.unit||'pcs')} · ${safeText(getPurchaseItemCategoryLabel(record,item))}</div></div><strong class="tx-detail-item-amount">${fmtP(Number(item.price||0))}</strong></div>`).join('')||'<div class="tx-detail-item"><span class="tx-detail-item-name">No items</span></div>'}</div></section>`
      :cleanDetails.length?`<section><div class="tx-detail-section-head"><span>Details</span></div><div class="tx-detail-items">${cleanDetails.map(([label,value])=>`<div class="tx-detail-info-row"><span>${safeText(label)}</span><strong>${safeText(value)}</strong></div>`).join('')}</div></section>`:'';
    const actions=`<div class="transaction-actions tx-detail-actions">
      <button type="button" class="tx-action-duplicate" aria-label="Duplicate" title="Duplicate" data-action="close-tx-and-duplicate" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}">${iconHtml('content_copy')}</button>
      <button type="button" class="tx-action-edit" aria-label="Edit" title="Edit" data-action="close-tx-and-edit" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><span class="material-symbols-rounded" aria-hidden="true">edit</span></button>
      <button type="button" class="tx-action-delete" aria-label="Delete" title="Delete" data-action="close-tx-and-delete" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><span class="material-symbols-rounded" aria-hidden="true">delete</span></button>
      <button type="button" class="tx-action-favorite" aria-label="Save as favourite" title="Save as favourite" data-action="save-favorite" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><span class="material-symbols-rounded" aria-hidden="true">favorite</span></button>
      <button type="button" aria-label="Close" title="Close" data-action="close-transaction-details"><span class="material-symbols-rounded" aria-hidden="true">close</span></button>
    </div>`;
    const iconLeaf=String(categoryPath||'').split(/[›>\/]/).pop().trim();
    const iconColorKey=type==='transfer'?(record.direction||'Transfer'):(iconLeaf||title||type);
    const detailColors=isOwnTransfer?{bg:OWN_TRANSFER_STYLE.bg,fg:OWN_TRANSFER_STYLE.color}:getIconColors(iconColorKey);
    content.innerHTML=`<article class="tx-detail-card">
      <header class="tx-detail-header"><span class="tx-detail-icon" style="background:${detailColors.bg};color:${detailColors.fg}" aria-hidden="true">${iconHtml(icon)}</span><div class="tx-detail-heading"><h3>${safeText(title)}</h3><time>${safeText(fmtS(record.datetime))}</time></div><strong class="tx-detail-total ${amountClass}">${amountSign}${fmtP(amount)}</strong></header>
      <div class="tx-detail-tags"><span class="tx-detail-tag">${safeText(primaryTag)}</span>${secondaryTag?`<span class="tx-detail-tag ${type==='purchase'?'store':''}">${safeText(secondaryTag)}</span>`:''}</div>
      <div class="tx-detail-path"><div class="tx-detail-info-row"><span>${safeText(infoLabel)}</span><strong>${safeText(infoValue||'Uncategorised')}</strong></div><div class="tx-detail-info-row"><span>${safeText(personLabel)}</span><strong>${safeText(personValue)}</strong></div>${record.notes?`<div class="tx-detail-info-row tx-detail-note"><span>Notes</span><strong>${safeText(record.notes)}</strong></div>`:''}</div>
      ${detailContent}
      ${actions}
    </article>`;
    document.getElementById('txDetailMod')?.classList.add('on');
    return;
  }
  content.innerHTML=`
    <div class="row" style="align-items:flex-start;margin-bottom:14px">
      <div style="display:flex;gap:12px;align-items:center;min-width:0">
        <span style="display:inline-flex;flex:0 0 auto">${type==='transfer'&&record.kind==='own'?`<span class="icon-badge icon-badge-lg" style="background:${OWN_TRANSFER_STYLE.bg};color:${OWN_TRANSFER_STYLE.color}">${iconHtml('swap_horiz')}</span>`:coloredIconBadge(icon,{label:title||path||icon,size:'lg'})}</span>
        <div style="min-width:0">
          <h3 style="margin:0 0 3px">${safeText(title)}</h3>
          <div style="font-size:12px;color:var(--text-secondary)">${safeText(fmtS(record.datetime))}</div>
        </div>
      </div>
      <div style="font-size:22px;font-weight:900;color:${type==='income'?'var(--income)':type==='transfer'?(record.kind==='own'?OWN_TRANSFER_STYLE.color:isTransferReceive(record)?'var(--income)':'var(--expense)'):'var(--expense)'}">${type==='income'?'+':type==='transfer'&&record.kind!=='own'?(isTransferReceive(record)?'+':'−'):''}${fmtP(amount)}</div>
    </div>
    ${detailRow('Category',path)}
    ${meta}
    <div style="height:10px"></div>
    ${body}
    <div class="transaction-actions">
      <button type="button" aria-label="Duplicate" title="Duplicate" data-action="close-tx-and-duplicate" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><svg width="22" height="22" viewBox="0 0 960 960" fill="currentColor" aria-hidden="true"><path transform="translate(0 960) scale(1 -1)" d="M320 240Q287 240 263.5 263.5Q240 287 240 320V800Q240 833 263.5 856.5Q287 880 320 880H800Q833 880 856.5 856.5Q880 833 880 800V320Q880 287 856.5 263.5Q833 240 800 240ZM320 320H800Q800 320 800.0 320.0Q800 320 800 320V640H560Q543 640 531.5 651.5Q520 663 520 680V800H320Q320 800 320.0 800.0Q320 800 320 800V320Q320 320 320.0 320.0Q320 320 320 320ZM320 800Q320 800 320.0 800.0Q320 800 320 800V320Q320 320 320.0 320.0Q320 320 320 320Q320 320 320.0 320.0Q320 320 320 320V800Q320 800 320.0 800.0Q320 800 320 800ZM120 720Q103 720 91.5 731.5Q80 743 80.0 760.0Q80 777 91.5 788.5Q103 800 120 800Q137 800 148.5 788.5Q160 777 160.0 760.0Q160 743 148.5 731.5Q137 720 120 720ZM240 120Q240 137 251.5 148.5Q263 160 280.0 160.0Q297 160 308.5 148.5Q320 137 320 120Q320 103 308.5 91.5Q297 80 280.0 80.0Q263 80 251.5 91.5Q240 103 240 120ZM400 120Q400 137 411.5 148.5Q423 160 440.0 160.0Q457 160 468.5 148.5Q480 137 480 120Q480 103 468.5 91.5Q457 80 440.0 80.0Q423 80 411.5 91.5Q400 103 400 120ZM560 120Q560 137 571.5 148.5Q583 160 600.0 160.0Q617 160 628.5 148.5Q640 137 640 120Q640 103 628.5 91.5Q617 80 600.0 80.0Q583 80 571.5 91.5Q560 103 560 120ZM120 560Q103 560 91.5 571.5Q80 583 80.0 600.0Q80 617 91.5 628.5Q103 640 120 640Q137 640 148.5 628.5Q160 617 160.0 600.0Q160 583 148.5 571.5Q137 560 120 560ZM120 400Q103 400 91.5 411.5Q80 423 80.0 440.0Q80 457 91.5 468.5Q103 480 120 480Q137 480 148.5 468.5Q160 457 160.0 440.0Q160 423 148.5 411.5Q137 400 120 400ZM120 240Q103 240 91.5 251.5Q80 263 80.0 280.0Q80 297 91.5 308.5Q103 320 120 320Q137 320 148.5 308.5Q160 297 160.0 280.0Q160 263 148.5 251.5Q137 240 120 240ZM120 80Q103 80 91.5 91.5Q80 103 80 120Q80 137 91.5 148.5Q103 160 120 160Q137 160 148.5 148.5Q160 137 160 120Q160 103 148.5 91.5Q137 80 120 80ZM720 120Q720 137 731.5 148.5Q743 160 760.0 160.0Q777 160 788.5 148.5Q800 137 800 120Q800 103 788.5 91.5Q777 80 760.0 80.0Q743 80 731.5 91.5Q720 103 720 120Z"/></svg></button>
      <button type="button" class="tx-action-edit" aria-label="Edit" title="Edit" data-action="close-tx-and-edit" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><span class="material-symbols-rounded" aria-hidden="true">edit</span></button>
      <button type="button" class="tx-action-delete" aria-label="Delete" title="Delete" data-action="close-tx-and-delete" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><span class="material-symbols-rounded" aria-hidden="true">delete</span></button>
      <button type="button" class="tx-action-favorite" aria-label="Save as favourite" title="Save as favourite" data-action="save-favorite" data-tx-type="${safeText(type)}" data-tx-id="${safeText(record.id)}"><span class="material-symbols-rounded" aria-hidden="true">favorite</span></button>
      <button type="button" aria-label="Close" title="Close" data-action="close-transaction-details"><span class="material-symbols-rounded" aria-hidden="true">close</span></button>
    </div>
    `;
  document.getElementById('txDetailMod')?.classList.add('on');
}
function normalizePurchaseStores(records){
  return records.map(p=>{
    if(!isGroceryPurchaseEntry(p)) return p;
    const store=getValidStoreName(p.store);
    const original=String(p.store||'').trim();
    if(store===p.store||!original||p.storeOriginal) return {...p,store};
    return {...p,store,storeOriginal:original.slice(0,80)};
  });
}
function getBudgetMonthKey(cursor=budgetCursor){
  return typeof cursor==='string'?cursor:mKey(cursor);
}
function getBudgetForMonth(cursor=budgetCursor){
  return Number(monthlyBudgets[getBudgetMonthKey(cursor)]||0)||0;
}
function setBudgetForMonth(cursor,amount){
  const key=getBudgetMonthKey(cursor);
  if(amount>0) monthlyBudgets[key]=amount;
  else delete monthlyBudgets[key];
}
function getCategoryBudgetsForMonth(cursor=budgetCursor){
  const budgets={...(catBudgetsByMonth[getBudgetMonthKey(cursor)]||{})};
  for(const [legacyPath,newPath] of [['Health>Insurance','Insurance'],['Health>Insurance>Health','Insurance>Health'],['Health>Insurance>Life','Insurance>Life']]){
    if(budgets[newPath]===undefined&&budgets[legacyPath]!==undefined) budgets[newPath]=budgets[legacyPath];
    delete budgets[legacyPath];
  }
  for(const [category,legacyPath] of [['Gifts','Lifestyle>Gifts'],['Shopping','Lifestyle>Shopping']]){
    if(budgets[category]===undefined&&budgets[legacyPath]!==undefined) budgets[category]=budgets[legacyPath];
    delete budgets[legacyPath];
  }
  const legacyOthers=['Others>Custom','Others>Misc','Gadgets','Lifestyle>Gadgets'].reduce((sum,key)=>sum+(Number(budgets[key])||0),0);
  if(legacyOthers>0) budgets.Others=(Number(budgets.Others)||0)+legacyOthers;
  delete budgets['Others>Custom'];delete budgets['Others>Misc'];delete budgets.Gadgets;delete budgets['Lifestyle>Gadgets'];
  return budgets;
}
function setCategoryBudgetsForMonth(cursor,budgets){
  const key=getBudgetMonthKey(cursor);
  const clean=Object.fromEntries(Object.entries(budgets||{}).filter(([,v])=>(Number(v)||0)>0).map(([k,v])=>[k,Number(v)||0]));
  if(Object.keys(clean).length) catBudgetsByMonth[key]=clean;
  else delete catBudgetsByMonth[key];
}
function isTransferReceive(record){
  return transferEffect(record)===1;
}
function isTransferSent(record){
  return transferEffect(record)===-1;
}
function sumTransferIncome(list){
  return (list||[]).filter(isTransferReceive).reduce((sum,record)=>sum+record.amount,0);
}
function sumTransferExpense(list){
  return (list||[]).filter(isTransferSent).reduce((sum,record)=>sum+record.amount,0);
}
function entryIncomeAmount(entry){
  if(entry.type==='income') return entry.record?.amount||0;
  if(entry.type==='transfer'&&isTransferReceive(entry.record)) return entry.record?.amount||0;
  return 0;
}
function entryExpenseAmount(entry){
  if(entry.type==='purchase') return entry.record?.total||0;
  if(entry.type==='expense') return entry.record?.amount||0;
  if(entry.type==='transfer'&&isTransferSent(entry.record)) return entry.record?.amount||0;
  return 0;
}
function getCombinedEntriesForMonth(cursor){
  const purchasesMonth=purchases.filter(p=>inMonth(p.datetime,cursor)).map(p=>({type:'purchase',datetime:p.datetime,amount:p.total,record:p}));
  const expensesMonth=expenses.filter(e=>inMonth(e.datetime,cursor)).map(e=>({type:'expense',datetime:e.datetime,amount:e.amount,record:e}));
  const incomesMonth=incomes.filter(i=>inMonth(i.datetime,cursor)).map(i=>({type:'income',datetime:i.datetime,amount:i.amount,record:i}));
  const transfersMonth=transfers.filter(t=>inMonth(t.datetime,cursor)).map(t=>({type:'transfer',datetime:t.datetime,amount:t.amount,record:t}));
  return [...purchasesMonth,...expensesMonth,...incomesMonth,...transfersMonth].sort((a,b)=>safeTime(b.datetime)-safeTime(a.datetime));
}
function getUiEntryType(type,record=null){
  if(type==='purchase') return 'expense';
  if(type==='transfer') return transferEffect(record)===0?'transfer':isTransferReceive(record)?'income':'expense';
  return type;
}
function entryMatchesUiFilter(entry,filter){
  if(filter==='all') return true;
  if(filter==='transfer') return entry.type==='transfer';
  return getUiEntryType(entry.type,entry.record)===filter;
}
function transferCategoryKey(record,prefix='Transfer'){
  const route=[record?.from,record?.to].filter(Boolean).join(' → ');
  return route?`${prefix}: ${route}`:prefix;
}

function inRange(date,range){
  if(safeTime(date)===null) return false;
  const d=new Date(date),now=new Date();
  if(range==='all') return true;
  if(range==='week'){
    const day=now.getDay();
    const monday=new Date(now);
    monday.setDate(now.getDate()-day+(day===0?-6:1));
    monday.setHours(0,0,0,0);
    return d>=monday&&d<=now;
  }
  if(range==='year') return d.getFullYear()===now.getFullYear();
  return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth();
}
function inMonth(date,cursor){
  if(safeTime(date)===null||safeTime(cursor)===null) return false;
  const d=new Date(date);
  return d.getFullYear()===cursor.getFullYear()&&d.getMonth()===cursor.getMonth();
}
function rangePurchases(range){return purchases.filter(p=>inRange(p.datetime,range));}
function normalizeRecord(type,record){
  return {
    ...record,
    updatedAt:record?.updatedAt||Date.now()
  };
}
function queuePendingUpsert(type,record){
  return normalizeRecord(type,{...record,updatedAt:Date.now()});
}
function persistLocalChange(){
  return saveLocal();
}
function refreshAllViews(){
  _buildPriceCache();
  renderDash();
  renderGroceries();
  const accountsPanel=document.getElementById('accountsPanel');
  if(accountsPanel&&!accountsPanel.hidden) renderAccountsManager();
  renderHist();
  renderSessions();
  renderCalendarView();
  renderIns();
}
function completeSetup(){
  localStorage.setItem(ONBOARDED_KEY,'1');
  document.getElementById('storageRecovery')?.remove();
  document.getElementById('setup').style.display='none';
  document.getElementById('wrap').style.display='block';
  initApp();
  refreshAllViews();
  updateHdr();
}
function bindWelcomeButtons(){
  const bindings=[
    ['welcomeStartFreshBtn',startFreshSetup],
    ['welcomeRestoreBtn',triggerWelcomeRestore]
  ];
  bindings.forEach(([id,handler])=>{
    const el=document.getElementById(id);
    if(!el || el.dataset.bound==='1') return;
    el.dataset.bound='1';
    el.addEventListener('click',handler);
  });
}
function bindStaticEventHandlers(){
  const appLockToggle=document.getElementById('appLockToggle');
  if(appLockToggle && appLockToggle.dataset.bound!=='1'){
    appLockToggle.dataset.bound='1';
    appLockToggle.addEventListener('change',()=>toggleAppLockUi(appLockToggle));
  }
  const restoreBackupInput=document.getElementById('restoreBackupInput');
  if(restoreBackupInput && restoreBackupInput.dataset.bound!=='1'){
    restoreBackupInput.dataset.bound='1';
    restoreBackupInput.addEventListener('change',handleRestoreBackup);
  }
  const greetingInput=document.getElementById('homeGreetingInput');
  if(greetingInput && greetingInput.dataset.bound!=='1'){
    greetingInput.dataset.bound='1';
    greetingInput.addEventListener('keydown',event=>{
      if(event.key==='Enter') saveProfileNameInline();
      if(event.key==='Escape') closeProfileNameInline();
    });
  }
  const addPanel=document.getElementById('addMainPanel');
  if(addPanel&&addPanel.dataset.tabsBound!=='1'){
    addPanel.dataset.tabsBound='1';
    addPanel.addEventListener('click',event=>{
      const tab=event.target.closest('[data-add-mode]');
      if(tab&&addPanel.contains(tab)) setAddMode(tab.dataset.addMode);
    });
  }
  const listTabs=document.querySelector('#v-list .subtabs[role="tablist"]');
  if(listTabs&&listTabs.dataset.bound!=='1'){
    listTabs.dataset.bound='1';
    listTabs.addEventListener('click',event=>{
      const tab=event.target.closest('[role="tab"]');
      if(tab&&listTabs.contains(tab)) showSubTab(tab.id==='st-cal'?'cal':'sess');
    });
  }
  const reportTabs=document.querySelector('.insights-tabbar[role="tablist"]');
  if(reportTabs&&reportTabs.dataset.bound!=='1'){
    reportTabs.dataset.bound='1';
    reportTabs.addEventListener('click',event=>{
      const tab=event.target.closest('[data-insights-tab]');
      if(tab&&reportTabs.contains(tab)) setInsightsTab(tab.dataset.insightsTab);
    });
  }
  if(document.documentElement.dataset.tabKeyboardBound!=='1'){
    document.documentElement.dataset.tabKeyboardBound='1';
    document.addEventListener('keydown',event=>{
      const tab=event.target.closest('[role="tab"]');
      const tablist=tab?.closest('[role="tablist"]');
      if(!tab||!tablist||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      const tabs=[...tablist.querySelectorAll('[role="tab"]')];
      const current=tabs.indexOf(tab);
      if(current<0||tabs.length<2) return;
      event.preventDefault();
      const index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(current+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      tabs[index].focus();
      tabs[index].click();
    });
  }
  bindModalFocusTraps();
}

function bindModalFocusTraps(){
  if(document.documentElement.dataset.modalFocusBound==='1') return;
  document.documentElement.dataset.modalFocusBound='1';
  let activeDialog=null;
  let returnFocus=null;
  const isVisible=dialog=>!dialog.hidden&&dialog.getClientRects().length>0;
  const syncDialog=()=>{
    const dialogs=[...document.querySelectorAll('[role="dialog"][aria-modal="true"]')];
    const nextDialog=dialogs.reverse().find(isVisible)||null;
    if(nextDialog===activeDialog) return;
    if(activeDialog&&returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
    activeDialog=nextDialog;
    returnFocus=nextDialog?document.activeElement:null;
    if(!nextDialog) return;
    if(!nextDialog.hasAttribute('tabindex')) nextDialog.setAttribute('tabindex','-1');
    requestAnimationFrame(()=>{
      if(activeDialog!==nextDialog) return;
      const first=nextDialog.querySelector('button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])');
      (first||nextDialog).focus({preventScroll:true});
    });
  };
  document.addEventListener('keydown',event=>{
    if(event.key!=='Tab'||!activeDialog) return;
    const focusable=[...activeDialog.querySelectorAll('button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')]
      .filter(element=>!element.hidden&&element.getClientRects().length>0);
    if(!focusable.length){event.preventDefault();activeDialog.focus();return;}
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&(document.activeElement===first||!activeDialog.contains(document.activeElement))){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&(document.activeElement===last||!activeDialog.contains(document.activeElement))){event.preventDefault();first.focus();}
  });
  new MutationObserver(syncDialog).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style','aria-modal']});
  syncDialog();
}
function startFreshSetup(){
  if(!saveLocal()) return;
  completeSetup();
  toast('Started fresh on this device');
}
function triggerWelcomeRestore(){
  localStorage.setItem(ONBOARDED_KEY,'pending_restore');
  triggerRestoreBackup();
}


function initApp(){
  document.getElementById('wrap')?.classList.add('home-active');
  updateBackupInfo();
  getBackupDirectoryHandle();
  updateBackupFolderInfo();
  const reportsGroceries=document.getElementById('reportsGroceriesPanel');
  const groceryShell=document.querySelector('#v-groc .grocery-shell');
  if(reportsGroceries&&groceryShell) reportsGroceries.appendChild(groceryShell);
  const activeBudget=getBudgetForMonth(budgetCursor);
  document.getElementById('binput').value=activeBudget>0?window.MoneyNestMoney.formatMoneyInput(fromPaise(activeBudget)):'';
  if(document.getElementById('expDrillDown')) renderExpDrillDown();
  renderProfileName();
  const versionEl=document.getElementById('appVersionText');
  if(versionEl) versionEl.textContent=APP_VERSION;
  const welcomeVersionEl=document.getElementById('welcomeVersionText');
  if(welcomeVersionEl) welcomeVersionEl.textContent=APP_VERSION;
  setAddMode(addMode);
  setInsightsTab('overview',true);
  updateHdr();
}

let tabNavigationHistory=[];
let tabBackNavigation=false;

function goBackFromPageHeader(){
  const activeView=document.querySelector('.view.on')?.id||'';
  const activeId=activeView.replace(/^v-/,'')||'dash';
  if(activeId==='ins'){
    const backupOpen=!document.getElementById('deviceBackupPanel')?.hidden;
    const csvOpen=!document.getElementById('csvExportPanel')?.hidden;
    const accountsOpen=!document.getElementById('accountsPanel')?.hidden;
    const reminderOpen=!document.getElementById('reminderSetupPanel')?.hidden;
    if(backupOpen||csvOpen){closeSettingsSubpage();return;}
    if(accountsOpen){closeAccountsManager();return;}
    if(reminderOpen){closeReminderSetup();return;}
  }
  if(activeId==='add'){
    const favPanel=document.getElementById('addFavoritesPanel');
    if(favPanel&&!favPanel.hidden){closeFavoritesList();return;}
    if(addMode==='expense'&&expState.l1&&!editingEntry&&!duplicatingEntry){changeEntryCategory();return;}
  }
  let previousId=tabNavigationHistory.pop();
  while(previousId===activeId&&tabNavigationHistory.length) previousId=tabNavigationHistory.pop();
  if(!previousId||previousId===activeId) previousId='dash';
  if(previousId==='dash') tabNavigationHistory=[];
  const navIds={dash:'navDash',hist:'navHist',add:'navAdd',list:'navList',ins:'navIns'};
  tabBackNavigation=true;
  return goTab(previousId,document.getElementById(navIds[previousId]));
}

function goTab(id,btn){
  const targetId=id==='groc'?'hist':id;
  const targetButton=id==='groc'?document.getElementById('navHist'):btn;
  const currentId=document.querySelector('.view.on')?.id.replace(/^v-/,'')||'dash';
  if(targetId==='ins'&&currentId==='ins'){
    const anySubOpen=!document.getElementById('deviceBackupPanel')?.hidden||!document.getElementById('csvExportPanel')?.hidden||!document.getElementById('accountsPanel')?.hidden||!document.getElementById('reminderSetupPanel')?.hidden;
    if(anySubOpen){
      closeSettingsSubpage(false);
      closeReminderSetup(false);
      closeAccountsManager(false);
      resetSettingsTopHeader();
      return;
    }
  }
  if(!tabBackNavigation&&targetId!==currentId){
    if(targetId==='dash') tabNavigationHistory=[];
    else{
      const existingIdx=tabNavigationHistory.indexOf(targetId);
      if(existingIdx>=0) tabNavigationHistory=tabNavigationHistory.slice(0,existingIdx);
      else if(tabNavigationHistory[tabNavigationHistory.length-1]!==currentId) tabNavigationHistory.push(currentId);
    }
  }
  tabBackNavigation=false;
  const pageTitles={hist:'Reports',add:'Add Entry',list:'Transactions',ins:'Settings'};
  const pageContextHeader=document.getElementById('pageContextHeader');
  const pageContextTitle=document.getElementById('pageContextTitle');
  const pageContextSubtitle=document.getElementById('pageContextSubtitle');
  const pageContextBackButton=document.getElementById('pageContextBackButton');
  const pageContextBackIcon=document.getElementById('pageContextBackIcon');
  if(pageContextHeader&&pageContextTitle){
    pageContextHeader.hidden=targetId==='dash'||!pageTitles[targetId];
    if(!pageContextHeader.hidden)pageContextTitle.textContent=pageTitles[targetId];
    if(pageContextSubtitle){pageContextSubtitle.textContent='';pageContextSubtitle.hidden=true;}
    if(pageContextBackButton){pageContextBackButton.onclick=goBackFromPageHeader;pageContextBackButton.setAttribute('aria-label','Back');}
    if(pageContextBackIcon){pageContextBackIcon.dataset.icon='arrow_back';hydrateRegisteredSvgIcons(pageContextBackButton);}
  }
  if(id!=='add')pendingRecurringReminderId=null;
  if(targetId!=='ins') closeSettingsSubpage(false);
  if(targetId!=='ins') closeReminderSetup(false);
  if(targetId!=='ins') closeAccountsManager(false);
  if(targetId!=='ins')document.getElementById('wrap')?.classList.remove('settings-subpage-open');
  const result=window.MoneyNestUI.goTab(targetId,targetButton,{
    renderDash,
    renderHist,
    renderIns,
    renderGroceries,
    renderSessions,
    setAddMode,
    getAddMode:()=>addMode,
    captureAddDraft:captureAddDraftForNavigation,
    hasAddDraft:hasPendingAddDraft
  });
  document.getElementById('wrap')?.classList.toggle('home-active',targetId==='dash');
  if(id==='groc') setInsightsTab('groceries');
  return result;
}
function setAddMode(mode){
  closeFavoritesList();
  if(mode===addMode) return;
  if(document.getElementById('expForm')?.style.display==='block'||expState.l1||editingDraft){
    if(document.getElementById('expForm')?.style.display==='block') captureEditingDraft();
    addModeDrafts[addMode]={
      expState:{...expState},
      groceryEntryMode,
      editingDraft:editingDraft?{...editingDraft,bulkRows:editingDraft.bulkRows?.map(row=>({...row}))}:null,
      editingEntry:editingEntry?{...editingEntry}:null,
      duplicatingEntry,
      favoriteSourceRecord
    };
  }
  const savedDraft=addModeDrafts[mode];
  const result=window.MoneyNestUI.setAddMode(mode,{
    setAddModeState:(value)=>{addMode=value;},
    resetExpPath
  });
  if(savedDraft){
    expState={...savedDraft.expState};
    groceryEntryMode=savedDraft.groceryEntryMode;
    editingDraft=savedDraft.editingDraft;
    editingEntry=savedDraft.editingEntry;
    duplicatingEntry=savedDraft.duplicatingEntry;
    favoriteSourceRecord=savedDraft.favoriteSourceRecord;
    delete addModeDrafts[mode];
    renderExpDrillDown();
  }
  return result;
}
function showSubTab(id){
  return window.MoneyNestUI.showSubTab(id,{renderSessions,renderCalendarView});
}
function setAppMonth(cursor){
  const monthStart=new Date(cursor.getFullYear(),cursor.getMonth(),1);
  budgetCursor=new Date(monthStart);
  sessionCursor=new Date(monthStart);
  calCursor=new Date(monthStart);
  if(sessionDateFilter&&(sessionDateFilter.getFullYear()!==monthStart.getFullYear()||sessionDateFilter.getMonth()!==monthStart.getMonth()))sessionDateFilter=null;
  if(selectedCalendarDate&&(selectedCalendarDate.getFullYear()!==monthStart.getFullYear()||selectedCalendarDate.getMonth()!==monthStart.getMonth()))selectedCalendarDate=null;
  renderDash();
  renderHist();
  renderSessions();
  renderCalendarView();
}
function shiftBudgetMonth(delta){
  setAppMonth(new Date(budgetCursor.getFullYear(),budgetCursor.getMonth()+delta,1));
}
function openMonthlyBudgetFromInsights(){
  document.getElementById('monthlyBudgetModal')?.classList.add('on');
  document.getElementById('binput')?.focus({preventScroll:true});
}
function closeMonthlyBudgetModal(){document.getElementById('monthlyBudgetModal')?.classList.remove('on');}
function setSettingsTopHeader(title,onBack){
  const wrap=document.getElementById('wrap');
  const header=document.getElementById('pageContextHeader');
  const pageTitle=document.getElementById('pageContextTitle');
  const subtitle=document.getElementById('pageContextSubtitle');
  const backButton=document.getElementById('pageContextBackButton');
  const backIcon=document.getElementById('pageContextBackIcon');
  wrap?.classList.add('settings-subpage-open');
  if(header)header.hidden=false;
  if(pageTitle)pageTitle.textContent=title;
  if(subtitle){subtitle.textContent='';subtitle.hidden=true;}
  if(backButton){backButton.onclick=onBack;backButton.setAttribute('aria-label','Back to Settings');}
  if(backIcon){backIcon.dataset.icon='chevron_left';hydrateRegisteredSvgIcons(backButton);}
}
function resetSettingsTopHeader(){
  document.getElementById('wrap')?.classList.remove('settings-subpage-open');
  const pageTitle=document.getElementById('pageContextTitle');
  const subtitle=document.getElementById('pageContextSubtitle');
  const backButton=document.getElementById('pageContextBackButton');
  const backIcon=document.getElementById('pageContextBackIcon');
  if(pageTitle)pageTitle.textContent='Settings';
  if(subtitle){subtitle.textContent='';subtitle.hidden=true;}
  if(backButton){backButton.onclick=goBackFromPageHeader;backButton.setAttribute('aria-label','Back');}
  if(backIcon){backIcon.dataset.icon='arrow_back';hydrateRegisteredSvgIcons(backButton);}
}
function openSettingsSubpage(panelId){
  const panel=document.getElementById(panelId);
  if(!panel||!['deviceBackupPanel','csvExportPanel'].includes(panelId))return;
  closeReminderSetup(false);
  closeAccountsManager(false);
  document.getElementById('settingsMain').hidden=true;
  document.getElementById('deviceBackupPanel').hidden=panelId!=='deviceBackupPanel';
  document.getElementById('csvExportPanel').hidden=panelId!=='csvExportPanel';
  setSettingsTopHeader(panelId==='deviceBackupPanel'?'Device Backup':'Export CSV',()=>closeSettingsSubpage());
  if(panelId==='csvExportPanel'){populateCsvExportFilters();updateCsvExportSummary();}
  updateBackupInfo();
  const title=panel.querySelector('h2');
  title?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'smooth'});
}
function closeSettingsSubpage(restoreFocus=true){
  const backupPanel=document.getElementById('deviceBackupPanel');
  const csvPanel=document.getElementById('csvExportPanel');
  const wasOpen=(backupPanel&&!backupPanel.hidden)||(csvPanel&&!csvPanel.hidden);
  const activePanelId=backupPanel&&!backupPanel.hidden?'deviceBackupPanel':'csvExportPanel';
  if(backupPanel)backupPanel.hidden=true;
  if(csvPanel)csvPanel.hidden=true;
  const settingsMain=document.getElementById('settingsMain');
  if(settingsMain)settingsMain.hidden=false;
  if(restoreFocus)resetSettingsTopHeader();
  if(wasOpen&&restoreFocus){
    const trigger=document.querySelector(`.settings-navigation-card[data-panel="${activePanelId}"]`);
    trigger?.focus({preventScroll:true});
  }
  if(wasOpen)window.scrollTo({top:0,behavior:'smooth'});
}
function shiftSessionMonth(delta){
  setAppMonth(new Date(sessionCursor.getFullYear(),sessionCursor.getMonth()+delta,1));
}
function openListSessions(){
  if(document.getElementById('v-hist').classList.contains('on'))sessionCursor=new Date(budgetCursor);
  return window.MoneyNestUI.openListSessions({goTab,showSubTab,renderSessions,renderCalendarView,getAddMode:()=>addMode,setAddMode,renderDash,renderHist,renderIns});
}
function openHeaderSearch(){
  if(document.getElementById('v-hist').classList.contains('on')){
    const field=document.getElementById(reportsView==='groceries'?'grocerySearch':'hSrch');
    field.scrollIntoView({block:'center'});
    field.focus({preventScroll:true});
  }else{
    openListSessions();
    document.getElementById('txSearch').focus();
  }
}
function openCalendarView(){
  if(document.getElementById('v-hist').classList.contains('on')){
    calCursor=new Date(budgetCursor);
    selectedCalendarDate=null;
  }
  return window.MoneyNestUI.openCalendarView({goTab,showSubTab,renderSessions,renderCalendarView,getAddMode:()=>addMode,setAddMode,renderDash,renderHist,renderIns});
}
function svgPie(data,size=150){
  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total) return '<div class="empty" style="padding:.5rem">No data</div>';
  const cx=size/2,cy=size/2,r=size/2-10,ir=r*0.55;
  let angle=-Math.PI/2,paths='';
  data.filter(d=>d.value>0).forEach(d=>{
    const pct=d.value/total,slice=pct*Math.PI*2;
    if(pct>=0.9999){
      paths+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${d.color}" stroke="#fff" stroke-width="1.5"/>`;
    }else{
      const a1=angle,a2=angle+slice;
      const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1);
      const x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
      const ix1=cx+ir*Math.cos(a2),iy1=cy+ir*Math.sin(a2);
      const ix2=cx+ir*Math.cos(a1),iy2=cy+ir*Math.sin(a1);
      const large=slice>Math.PI?1:0;
      paths+=`<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large},1 ${x2.toFixed(1)},${y2.toFixed(1)} L${ix1.toFixed(1)},${iy1.toFixed(1)} A${ir},${ir} 0 ${large},0 ${ix2.toFixed(1)},${iy2.toFixed(1)} Z" fill="${d.color}" stroke="#fff" stroke-width="1.5"/>`;
      angle=a2;
    }
  });
  paths+=`<circle cx="${cx}" cy="${cy}" r="${ir-1}" fill="#fff"/>`;
  return `<div class="pie-wrap"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${paths}</svg></div>`;
}

function getCatSpend(rangeOrMonth){
  let ps=purchases;
  if(!rangeOrMonth) ps=purchases;
  else if(['week','month','year','all'].includes(rangeOrMonth)) ps=rangePurchases(rangeOrMonth);
  else ps=purchases.filter(p=>mKey(p.datetime)===rangeOrMonth);
  return ps.flatMap(p=>p.items||[]).reduce((a,it)=>{
    const v=it.price||0;
    a[it.category]=(a[it.category]||0)+v;
    return a;
  },{});
}

function openReminderSetup(){
  renderReminders();
  document.getElementById('settingsMain').hidden=true;
  document.getElementById('reminderSetupPanel').hidden=false;
  setSettingsTopHeader('Recurring Reminders',()=>closeReminderSetup());
  document.getElementById('reminderSetupTitle').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'smooth'});
}
function closeReminderSetup(restoreFocus=true){
  const main=document.getElementById('settingsMain');
  const panel=document.getElementById('reminderSetupPanel');
  const wasOpen=panel&&!panel.hidden;
  if(main) main.hidden=false;
  if(panel) panel.hidden=true;
  if(wasOpen&&restoreFocus)resetSettingsTopHeader();
  if(wasOpen&&restoreFocus) document.getElementById('openReminderSetupBtn')?.focus();
}
function reminderCategoryOptions(selected=''){
  const options=[];
  const visit=(node,path)=>{
    if(node?.fields?.length){const value=JSON.stringify(path);options.push(`<option value="${safeText(value)}"${value===selected?' selected':''}>${safeText(path.join(' · '))}</option>`);return;}
    Object.entries(node?.sub||{}).forEach(([name,child])=>visit(child,[...path,name]));
  };
  Object.entries(EXPENSE_TREE).forEach(([name,node])=>visit(node,[name]));
  return options.join('');
}
function fillReminderAccountOptions(select,selected=''){
  if(!select)return;
  const usable=accounts.filter(account=>!account.archived||account.id===selected);
  select.innerHTML=usable.map(account=>`<option value="${safeText(account.id)}"${account.id===selected?' selected':''}>${safeText(account.name)}</option>`).join('');
}
function toggleReminderEntryFields(){
  const kind=document.getElementById('reminderKind')?.value||'';
  const fields=document.getElementById('reminderEntryFields');
  if(fields)fields.hidden=!kind;
  const toWrap=document.getElementById('reminderToAccountWrap');
  const categoryWrap=document.getElementById('reminderCategoryWrap');
  if(toWrap)toWrap.hidden=kind!=='transfer';
  if(categoryWrap)categoryWrap.hidden=kind==='transfer';
  fillReminderAccountOptions(document.getElementById('reminderAccount'),document.getElementById('reminderAccount')?.value);
  fillReminderAccountOptions(document.getElementById('reminderToAccount'),document.getElementById('reminderToAccount')?.value);
  const category=document.getElementById('reminderCategory');
  if(category){
    const current=category.value;
    category.innerHTML=kind==='income'?INCOME_CATEGORIES.map(name=>`<option value="${safeText(name)}">${safeText(name)}</option>`).join(''):reminderCategoryOptions();
    if([...category.options].some(option=>option.value===current))category.value=current;
  }
  const toAccount=document.getElementById('reminderToAccount');
  if(kind==='transfer'&&toAccount&&toAccount.value===document.getElementById('reminderAccount')?.value&&toAccount.options.length>1)toAccount.selectedIndex=1;
}
function addReminder(event){
  event.preventDefault();
  const title=document.getElementById('reminderTitle').value.trim();
  const dueDate=document.getElementById('reminderDate').value;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)){toast('Choose a due date');return;}
  const frequency=document.getElementById('reminderFrequency').value;
  const kind=document.getElementById('reminderKind')?.value||'';
  const existing=editingReminderId?reminders.find(item=>item.id===editingReminderId):null;
  if(editingReminderId&&!existing){toast('This reminder no longer exists');resetReminderEditor();return;}
  let recurring={};
  let amountPaise;
  const amountValue=document.getElementById('reminderAmount').value.trim();
  if(amountValue){
    try{amountPaise=toPaise(amountValue);}catch(error){toast('Enter a valid recurring amount');return;}
    if(amountPaise<=0){toast('Enter an amount greater than zero');return;}
  }
  if(kind){
    if(amountPaise===undefined){toast('Enter a recurring amount');return;}
    recurring={kind,amountPaise,accountId:document.getElementById('reminderAccount').value};
    if(kind==='transfer')recurring.toAccountId=document.getElementById('reminderToAccount').value;
    else if(kind==='income')recurring.category=document.getElementById('reminderCategory').value;
    else{
      let path=[];
      try{path=JSON.parse(document.getElementById('reminderCategory').value||'[]');}catch(error){toast('Choose an expense category');return;}
      if(!Array.isArray(path)||!path.length){toast('Choose an expense category');return;}
      recurring.category=path[0];
      if(path[1])recurring.subcategory=path[1];
      if(path[2])recurring.leaf=path[2];
    }
  }else if(amountPaise!==undefined)recurring={amountPaise};
  const reminder={...(existing||{}),id:existing?.id||uid(),title,dueDate,frequency,anchorDay:existing&&existing.dueDate===dueDate?existing.anchorDay:Number(dueDate.slice(8,10)),...recurring};
  if(!kind){
    ['kind','accountId','toAccountId','category','subcategory','leaf'].forEach(key=>delete reminder[key]);
    if(amountPaise===undefined)delete reminder.amountPaise;
  }
  const next=existing?reminders.map(item=>item.id===existing.id?reminder:item):[...reminders,reminder];
  if(!window.MoneyNestLocalStore.validReminders(next)){toast('Check the name, due date, amount and account details');return;}
  const previous=reminders;
  reminders=next;
  if(!saveLocal()){reminders=previous;return;}
  resetReminderEditor();renderReminders();toast(existing?'Reminder updated':'Reminder added');
}
function editReminder(id){
  const reminder=reminders.find(item=>item.id===id);
  if(!reminder) return;
  editingReminderId=id;
  document.getElementById('reminderTitle').value=reminder.title;
  document.getElementById('reminderDate').value=reminder.dueDate;
  document.getElementById('reminderDatePickerValue').textContent=formatEntryDateLabel(reminder.dueDate);
  document.getElementById('reminderFrequency').value=reminder.frequency;
  document.getElementById('reminderKind').value=reminder.kind||'';
  document.getElementById('reminderAmount').value=Number.isSafeInteger(reminder.amountPaise)?window.MoneyNestMoney.formatMoneyInput(window.MoneyNestMoney.fromPaise(reminder.amountPaise).toFixed(2)):'';
  toggleReminderEntryFields();
  if(reminder.kind){
    fillReminderAccountOptions(document.getElementById('reminderAccount'),reminder.accountId);
    if(reminder.kind==='transfer')fillReminderAccountOptions(document.getElementById('reminderToAccount'),reminder.toAccountId);
    else if(reminder.kind==='income')document.getElementById('reminderCategory').value=reminder.category;
    else{document.getElementById('reminderCategory').value=JSON.stringify([reminder.category,reminder.subcategory,reminder.leaf].filter(Boolean));}
  }
  document.getElementById('reminderSaveBtn').textContent='Save Changes';
  document.getElementById('reminderCancelBtn').hidden=false;
  document.getElementById('reminderTitle').focus();
}
function resetReminderEditor(){
  editingReminderId=null;
  document.querySelector('#reminderSetupPanel .reminder-form')?.reset();
  document.getElementById('reminderDatePickerValue').textContent='Choose date';
  const saveButton=document.getElementById('reminderSaveBtn');
  const cancelButton=document.getElementById('reminderCancelBtn');
  if(saveButton) saveButton.textContent='Add Reminder';
  if(cancelButton) cancelButton.hidden=true;
  toggleReminderEntryFields();
}
function nextReminderDate(reminder){
  return window.MoneyNestReminderUtils.nextReminderDate(reminder);
}
function advanceReminder(id,notice='Reminder advanced'){
  const reminder=reminders.find(item=>item.id===id);
  if(!reminder) return;
  const previous=reminders;
  const nextDate=window.MoneyNestReminderUtils.advanceReminder(reminder).dueDate;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(nextDate)){toast('Cannot advance this reminder date');return;}
  reminders=reminders.map(item=>item.id===id?{...item,dueDate:nextDate}:item);
  if(!saveLocal()){reminders=previous;return;}
  const dateInput=document.getElementById('reminderDate');
  if(editingReminderId===id&&dateInput?.value===reminder.dueDate){dateInput.value=nextDate;document.getElementById('reminderDatePickerValue').textContent=formatEntryDateLabel(nextDate);}
  renderReminders();
  toast(notice);
}
function markReminderPaid(id){advanceReminder(id,'Reminder marked paid; no transaction was created');}
function skipRecurringReminder(id){advanceReminder(id,'Occurrence skipped');}
function confirmRecurringReminder(id){
  const reminder=reminders.find(item=>item.id===id&&item.kind);
  if(!reminder)return;
  pendingRecurringReminderId=id;
  editingEntry=null;editingDraft=null;resetExpPath();
  goTab('add',document.getElementById('navAdd'));
  setAddMode(reminder.kind);
  if(reminder.kind==='expense'){
    expState={l1:reminder.category,l2:reminder.subcategory||null,l3:reminder.leaf||null};
    renderExpDrillDown();
  }
  const date=new Date(`${reminder.dueDate}T12:00:00`);
  setFormValue('date',date.toISOString());
  setFormValue('amount',window.MoneyNestMoney.fromPaise(reminder.amountPaise).toFixed(2));
  setFormValue('accountId',reminder.accountId);
  if(reminder.kind==='transfer'){
    setFormValue('transferKind','own');setFormValue('fromAccountId',reminder.accountId);setFormValue('toAccountId',reminder.toAccountId);
  }else if(reminder.kind==='income')setFormValue('incomeCategory',reminder.category);
  toast('Review the due entry, then save to confirm it');
}
async function deleteReminder(id){
  if(!reminders.some(item=>item.id===id)) return;
  if(!(await requestConfirmModal({title:'Delete reminder?',message:'This scheduled reminder will be removed from this device.',confirmLabel:'Delete',danger:true}))) return;
  const previous=reminders;
  reminders=reminders.filter(item=>item.id!==id);
  if(!saveLocal()){reminders=previous;return;}
  if(editingReminderId===id) resetReminderEditor();
  renderReminders();
  toast('Reminder deleted');
}
function formatReminderSchedule(dueDate,frequency){
  const dateObj=new Date(`${dueDate}T00:00:00`);
  const formattedDate=Number.isNaN(dateObj.getTime())?String(dueDate||''):dateObj.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
  const freq=String(frequency||'').trim();
  const prettyFreq=freq?freq.charAt(0).toUpperCase()+freq.slice(1):'';
  return prettyFreq?`${formattedDate} | ${prettyFreq}`:formattedDate;
}
function renderReminders(){
  const settingsList=document.getElementById('reminderList');
  const homeList=document.getElementById('homeReminderList');
  const homePanel=document.getElementById('homeReminderPanel');
  if(homePanel) homePanel.hidden=reminders.length===0;
  const today=toLocalDateTimeValue(new Date()).slice(0,10);
  const sorted=[...reminders].sort((first,second)=>first.dueDate.localeCompare(second.dueDate));
  const daysAhead=new Date(`${today}T00:00:00`);daysAhead.setDate(daysAhead.getDate()+7);const endDate=toLocalDateTimeValue(daysAhead).slice(0,10);
  const homeDue=sorted.slice(0,3);
  if(homePanel)homePanel.hidden=!homeDue.length;
  const overdueCount=sorted.filter(reminder=>reminder.dueDate<today).length;
  const activeCount=document.getElementById('reminderActiveCount');
  if(activeCount)activeCount.textContent=`${reminders.length} active${overdueCount?` · ${overdueCount} overdue`:''}`;
  const homeBadge=document.getElementById('homeReminderOverdueBadge');
  if(homeBadge){
    homeBadge.hidden=overdueCount===0;
    homeBadge.textContent=`${overdueCount} overdue`;
    homeBadge.setAttribute('aria-label',`${overdueCount} overdue reminder${overdueCount===1?'':'s'}`);
  }
  const settingsBadge=document.getElementById('settingsReminderOverdueBadge');
  if(settingsBadge){
    settingsBadge.hidden=overdueCount===0;
    settingsBadge.textContent=`${overdueCount}`;
    settingsBadge.setAttribute('aria-label',`${overdueCount} overdue reminder${overdueCount===1?'':'s'}`);
  }
  const rows=(allowDelete,list=sorted)=>list.map(reminder=>{
    const overdue=reminder.dueDate<today;
    const status=overdue?'Overdue':'Upcoming';
    const statusIcon=iconHtml(overdue?'event_busy':'event_upcoming');
    const action=reminder.kind?`<button type="button" data-action="confirm-recurring-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('check_circle')}Confirm</button><button type="button" class="skip-reminder" data-action="skip-recurring-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('skip_next')}Skip</button>`:`<button type="button" data-action="mark-reminder-paid" data-reminder-id="${safeText(reminder.id)}">${iconHtml('check_circle')}Mark paid</button><button type="button" class="skip-reminder" data-action="skip-recurring-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('skip_next')}Skip</button>`;
    const manage=allowDelete?`${action}<button type="button" data-action="edit-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('edit')}Edit</button><button type="button" data-action="delete-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('delete')}Delete</button>`:'';
    const controls=allowDelete?manage:action;
    if(allowDelete){
      const paid=reminder.kind?`data-action="confirm-recurring-reminder" data-reminder-id="${safeText(reminder.id)}"`:`data-action="mark-reminder-paid" data-reminder-id="${safeText(reminder.id)}"`;
      return `<article class="settings-reminder-item"><div class="settings-reminder-content"><span class="reminder-status-icon${overdue?' overdue':''}">${statusIcon}</span><div class="reminder-row-main"><strong class="settings-reminder-title">${safeText(reminder.title)}</strong><span class="settings-reminder-schedule">${safeText(formatReminderSchedule(reminder.dueDate,reminder.frequency))}</span></div><div class="settings-reminder-summary">${Number.isSafeInteger(reminder.amountPaise)?`<strong class="settings-reminder-amount">${fmt(reminder.amountPaise)}</strong>`:''}<span class="settings-reminder-status${overdue?' overdue':''}">${status}</span></div></div><div class="settings-reminder-actions"><button type="button" class="mark-paid" ${paid}>${iconHtml('check_circle')}<span>Mark paid</span></button><button type="button" class="skip-reminder" data-action="skip-recurring-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('skip_next')}<span>Skip</span></button><button type="button" class="edit-reminder" data-action="edit-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('edit')}<span>Edit</span></button><button type="button" class="delete-reminder" data-action="delete-reminder" data-reminder-id="${safeText(reminder.id)}">${iconHtml('delete')}<span>Delete</span></button></div></article>`;
    }
    return `<div class="reminder-row home-reminder-row"><span class="reminder-status-icon${overdue?' overdue':''}">${statusIcon}</span><div class="home-reminder-main"><div class="home-reminder-heading"><strong class="home-reminder-title">${safeText(reminder.title)}</strong></div><span class="home-reminder-date">${safeText(formatReminderSchedule(reminder.dueDate,reminder.frequency))}</span></div><span class="home-reminder-summary">${Number.isSafeInteger(reminder.amountPaise)?`<span class="home-reminder-amount">${fmt(reminder.amountPaise)}</span>`:''}<span class="reminder-status-pill${overdue?' overdue':''}">${status}</span></span><div class="home-reminder-actions">${controls}</div></div>`;
  }).join('');
  if(homeList) homeList.innerHTML=rows(false,homeDue);
  if(settingsList) settingsList.innerHTML=sorted.length?rows(true):'<div class="settings-reminder-empty">No reminders yet. Add one for rent, salary or a bill.</div>';
}

function saveFavorite(type,id){
  const collection=type==='purchase'?purchases:type==='expense'?expenses:type==='income'?incomes:type==='transfer'?transfers:null;
  const record=collection?.find(item=>item.id===id);
  if(!record) return;
  if(type==='purchase'&&new Set((record.items||[]).map(item=>normalizeGroceryCategoryName(item.category||'')).filter(Boolean)).size>1){toast('Mixed-category purchases cannot be saved as favourites yet',5000);return;}
  const existing=favorites.find(item=>item.type===type&&item.record.id===id);
  const favorite={id:existing?.id||uid(),type,record:JSON.parse(JSON.stringify(record))};
  const next=existing?favorites.map(item=>item.id===existing.id?favorite:item):[...favorites,favorite];
  if(!window.MoneyNestLocalStore.validFavorites(next)){toast('This entry cannot be saved as a favourite',5000);return;}
  const previous=favorites;
  favorites=next;
  if(!saveLocal()){favorites=previous;return;}
  renderFavorites();
  toast(existing?'Favourite updated':'Favourite saved');
}
async function removeFavorite(id){
  if(!favorites.some(item=>item.id===id)) return;
  if(!(await requestConfirmModal({title:'Remove favourite?',message:'This saved shortcut will be removed. Your recorded transactions stay intact.',confirmLabel:'Remove',danger:true}))) return;
  const previous=favorites;
  favorites=favorites.filter(item=>item.id!==id);
  if(!saveLocal()){favorites=previous;return;}
  renderFavorites();
  toast('Favourite removed');
}
function useFavorite(id){
  const favorite=favorites.find(item=>item.id===id);
  if(favorite){closeFavoritesList();startEdit(favorite.record.id,favorite.type,true,favorite.record);}
}
function openFavoritesList(){
  if(!document.getElementById('v-add')?.classList.contains('on')) goTab('add',document.getElementById('navAdd'));
  renderFavorites();
  const favoritesRow=document.getElementById('addFavoritesRow');
  if(favoritesRow) favoritesRow.hidden=true;
  document.getElementById('addMainPanel').hidden=true;
  document.getElementById('addFormPanel').hidden=true;
  document.getElementById('addFavoritesPanel').hidden=false;
  document.getElementById('addFavoritesTitle').scrollIntoView({block:'start'});
}
function closeFavoritesList(){
  const favoritesRow=document.getElementById('addFavoritesRow');
  const main=document.getElementById('addMainPanel');
  const formPanel=document.getElementById('addFormPanel');
  const panel=document.getElementById('addFavoritesPanel');
  if(favoritesRow) favoritesRow.hidden=addMode!=='expense'||!!expState.l1||!!editingEntry||duplicatingEntry;
  if(main) main.hidden=false;
  if(formPanel) formPanel.hidden=false;
  if(panel) panel.hidden=true;
}
function renderFavorites(){
  const list=document.getElementById('favoriteList');
  if(!list) return;
  list.innerHTML=favorites.length?favorites.map(favorite=>{
    const record=favorite.record;
    const path=favorite.type==='expense'?getExpenseDisplayPath(record):null;
    const title=favorite.type==='purchase'?getSessionPurchaseTitle(record,'Purchase'):favorite.type==='expense'?getSessionExpenseTitle(record,path.leaf||path.subcategory||path.category):favorite.type==='income'?(record.category||'Income'):`${record.direction||'Transfer'} ${record.personName||''}`.trim();
    const amount=favorite.type==='purchase'?record.total:record.amount;
    return `<div class="favorite-row"><div class="favorite-row-main"><strong>${safeText(title)}</strong><span>${safeText(favorite.type==='purchase'?'Expense':favorite.type)} · <b class="favorite-amount">${fmtP(amount)}</b></span></div><button type="button" class="obtn" data-action="use-favorite" data-favorite-id="${safeText(favorite.id)}">Add</button><button type="button" class="rbtn" data-action="remove-favorite" data-favorite-id="${safeText(favorite.id)}">Remove</button></div>`;
  }).join(''):'<div class="empty" style="padding:12px">Save a transaction as a favourite to add it again quickly.</div>';
}

const ACCOUNT_STYLE={cash:{icon:'payments',color:'#B88718',bg:'#FBF0D2'},bank:{icon:'account_balance',color:'#2457C5',bg:'#E4ECFB'},credit_card:{icon:'credit_card',color:'#B3361B',bg:'#F8E6E1'}};
const OWN_TRANSFER_STYLE={icon:'swap_horiz',color:'#2457C5',bg:'#E4ECFB'};
let accountSetupDismissed=false;
function accountById(id){return accounts.find(account=>account.id===id);}
function accountLabel(id){return accountById(id)?.name||'Unknown account';}
function accountLegacyMode(account){return account?.type==='cash'?'Cash':account?.type==='credit_card'?'Credit Card':'Debit Card';}
function accountState(){return {accounts,purchases,expenses,incomes,transfers,favorites};}
function accountMonthChanges(state,cursor){
  const changes=Object.fromEntries(state.accounts.map(account=>[account.id,0]));
  const add=(id,amount)=>{if(Object.prototype.hasOwnProperty.call(changes,id))changes[id]+=amount;};
  state.purchases.filter(record=>inMonth(record.datetime,cursor)).forEach(record=>add(record.accountId,-record.total));
  state.expenses.filter(record=>inMonth(record.datetime,cursor)).forEach(record=>add(record.accountId,-record.amount));
  state.incomes.filter(record=>inMonth(record.datetime,cursor)).forEach(record=>add(record.accountId,record.amount));
  state.transfers.filter(record=>inMonth(record.datetime,cursor)).forEach(record=>{
    if(record.kind==='own'){add(record.fromAccountId,-record.amount);add(record.toAccountId,record.amount);}
    else add(record.accountId,String(record.direction||'').toLowerCase()==='receive'?record.amount:-record.amount);
  });
  return changes;
}
function renderAccountCards(){
  const container=document.getElementById('accountCards');
  if(!container) return;
  document.getElementById('accountActivityMonth').textContent=budgetCursor.toLocaleDateString('en-IN',{month:'short',year:'numeric'});
  const changes=accountMonthChanges(accountState(),budgetCursor);
  const active=accounts.filter(account=>!account.archived);
  const liquid=accounts.filter(account=>account.type!=='credit_card'&&account.id!=='account-unspecified').reduce((sum,account)=>sum+changes[account.id],0);
  const credit=accounts.filter(account=>account.type==='credit_card').reduce((sum,account)=>sum+changes[account.id],0);
  document.getElementById('accountCashBank').textContent=fmt(liquid);
  document.getElementById('accountCreditOwed').textContent=fmt(credit);
  const unspecified=accountById('account-unspecified');
  const unspecifiedNote=document.getElementById('accountUnspecifiedNote');
  unspecifiedNote.hidden=!unspecified;
  if(unspecified) unspecifiedNote.textContent=`${unspecified.name} contains payments with an unknown account and is excluded from Cash and bank.`;
  document.getElementById('accountLegacyUpiNote').hidden=!accounts.some(account=>account.legacyUpiAccount);
  document.getElementById('accountSetupBanner').hidden=!window.__moneynestAccountsMigrated||accountSetupDismissed;
  container.innerHTML=active.map(account=>{const style=ACCOUNT_STYLE[account.type]||ACCOUNT_STYLE.bank;const change=changes[account.id];const sign=change>0?'+':'';const changeClass=change<0?'negative':change>0?'positive':'neutral';return `<div class="account-list-row"><span class="material-symbols-rounded account-list-icon" style="background:${style.bg};color:${style.color}" aria-hidden="true">${style.icon}</span><strong class="account-list-name">${safeText(account.name)}</strong><strong class="account-list-amount ${changeClass}">${sign}${fmt(change)}</strong></div>`;}).join('')||'<span class="small-note">No active accounts. Add one in Settings.</span>';
}
function dismissAccountSetup(){accountSetupDismissed=true;document.getElementById('accountSetupBanner').hidden=true;}
function openAccountsManager(){
  goTab('ins',document.getElementById('navIns'));
  closeReminderSetup(false);
  resetAccountEditor();
  document.getElementById('settingsMain').hidden=true;
  document.getElementById('accountsPanel').hidden=false;
  setSettingsTopHeader('Accounts',()=>closeAccountsManager());
  renderAccountsManager();
  document.getElementById('accountsTitle').focus({preventScroll:true});
}
function closeAccountsManager(scroll=true){
  const panel=document.getElementById('accountsPanel');
  if(!panel||panel.hidden) return;
  resetAccountEditor();
  panel.hidden=true;
  document.getElementById('settingsMain').hidden=false;
  if(scroll)resetSettingsTopHeader();
  if(scroll) window.scrollTo({top:0,behavior:'smooth'});
}
function renderAccountsManager(){
  const list=document.getElementById('accountManagerList');
  let balances;
  try{balances=window.MoneyNestAccounts.accountBalances(accountState());hideAccountRepairNotice();}
  catch(error){balances={};showAccountRepairNotice();}
  document.getElementById('accountManagerCount').textContent=`${accounts.length} total`;
  const fixedIds=new Set(['account-cash','account-bank','account-credit']);
  const movableAccounts=accounts.filter(account=>!fixedIds.has(account.id));
  list.innerHTML=accounts.map(account=>{
    const movableIndex=movableAccounts.findIndex(item=>item.id===account.id),fixed=fixedIds.has(account.id);
    const kind=account.type==='credit_card'?'credit-card':account.type;
    const displayName=account.id==='account-bank'?'Account':account.name,displayType=account.type==='bank'?'Account':account.type.replace('_',' ');
    const badgeIcon=`<span class="material-symbols-rounded" aria-hidden="true">${ACCOUNT_STYLE[account.type]?.icon||'account_balance_wallet'}</span>`;
    const openingBalance=Number.isSafeInteger(account.openingPaise)?account.openingPaise:0;
    return `<div class="account-manage-row"><span class="account-manage-icon ${kind}">${badgeIcon}</span><div class="account-manage-info"><strong>${safeText(displayName)}${account.archived?' · Archived':''}</strong><small>${safeText(displayType)}</small></div><strong class="account-manage-balance${openingBalance<0?' negative':''}">${fmt(openingBalance)}</strong><div class="account-manage-actions"><button type="button" data-action="edit-account" data-account-id="${safeText(account.id)}">${iconHtml('edit')}Edit</button><button type="button" data-action="toggle-account-archive" data-account-id="${safeText(account.id)}">${iconHtml('archive')}${account.archived?'Unarchive':'Archive'}</button><button type="button" class="account-order-button" data-action="move-account" data-account-id="${safeText(account.id)}" data-delta="-1" ${fixed||movableIndex===0?'disabled':''} aria-label="Move ${safeText(account.name)} up">${iconHtml('keyboard_arrow_up')}</button><button type="button" class="account-order-button" data-action="move-account" data-account-id="${safeText(account.id)}" data-delta="1" ${fixed||movableIndex===movableAccounts.length-1?'disabled':''} aria-label="Move ${safeText(account.name)} down">${iconHtml('keyboard_arrow_down')}</button>${!fixed&&window.MoneyNestAccounts.canDeleteAccount(accountState(),account.id)?`<button type="button" class="rbtn" data-action="delete-account" data-account-id="${safeText(account.id)}">${iconHtml('delete')}Delete</button>`:''}</div></div>`;
  }).join('');
}
function showAccountRepairNotice(){
  let notice=document.getElementById('accountIntegrityNotice');
  if(!notice){notice=document.createElement('div');notice.id='accountIntegrityNotice';notice.className='info-surface warn';notice.setAttribute('role','alert');document.getElementById('wrap')?.prepend(notice);}
  notice.innerHTML='<span>Some entries point to an unknown account.</span> <button type="button" class="obtn" data-action="repair-unknown-accounts">Repair</button>';
}
function hideAccountRepairNotice(){document.getElementById('accountIntegrityNotice')?.remove();}
function totalMismatchNoticeSignature(){
  const ids=new Set(window.__moneynestTotalMismatches||[]);
  return JSON.stringify(purchases.filter(purchase=>ids.has(purchase.id)).map(purchase=>[purchase.id,purchase.total,(purchase.items||[]).map(item=>item.price)]));
}
function showTotalMismatchNotice(){
  const noticeId='purchaseTotalMismatchNotice';
  const oldNotice=document.getElementById(noticeId);
  const mismatches=window.__moneynestTotalMismatches||[];
  if(!mismatches.length){oldNotice?.remove();return;}
  const signature=totalMismatchNoticeSignature();
  try{if(localStorage.getItem('mn_dismissed_total_mismatches')===signature){oldNotice?.remove();return;}}catch(error){/* ignore blocked storage */}
  const notice=oldNotice||document.createElement('div');
  notice.id=noticeId;
  notice.className='info-surface warn';
  notice.setAttribute('role','alert');
  notice.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap';
  notice.innerHTML=`<span>${mismatches.length} purchase total${mismatches.length===1?'':'s'} differ from line prices. Saved totals were preserved.</span><button type="button" class="obtn" data-action="dismiss-total-mismatch-notice">Dismiss</button>`;
  if(!oldNotice)document.getElementById('wrap')?.prepend(notice);
}
function dismissTotalMismatchNotice(){
  try{localStorage.setItem('mn_dismissed_total_mismatches',totalMismatchNoticeSignature());}catch(error){/* ignore blocked storage */}
  document.getElementById('purchaseTotalMismatchNotice')?.remove();
}
function repairUnknownAccounts(){
  if(!keepOriginalDataCopy()){toast('Could not preserve your original data. Nothing was changed.');return;}
  let unspecified=accounts.find(account=>account.id==='account-unspecified');
  if(!unspecified){unspecified={id:'account-unspecified',name:'Unspecified payment',type:'bank',openingPaise:0,archived:false};accounts=[...accounts,unspecified];}
  const ids=new Set(accounts.map(account=>account.id));
  const relink=record=>{const next={...record};for(const field of ['accountId','fromAccountId','toAccountId'])if(next[field]&&!ids.has(next[field]))next[field]=unspecified.id;return next;};
  purchases=purchases.map(relink);expenses=expenses.map(relink);incomes=incomes.map(relink);transfers=transfers.map(relink);
  if(!saveLocal()){toast('Repair could not be saved; your original data is preserved.');return;}
  hideAccountRepairNotice();refreshAllViews();toast('Unknown account links moved to Unspecified payment');
}
function renderTransferReviews(){
  const panel=document.getElementById('transferReviewPanel'),list=document.getElementById('transferReviewList');if(!panel||!list)return;
  const needs=transfers.filter(record=>record.kind==='own'?record.fromAccountId===record.toAccountId:record.needsDirectionReview||!['sent','receive'].includes(String(record.direction||'').trim().toLowerCase()));
  panel.hidden=!needs.length;
  list.innerHTML=needs.map(record=>`<div class="more-item"><span class="more-item-main"><strong>${safeText(record.title||record.person||'Transfer')}</strong><span>${record.kind==='own'?'Both sides map to the same account':'Direction is missing or unrecognized'}</span></span><button type="button" class="sbtn" data-action="start-edit-transfer" data-tx-id="${safeText(record.id)}">Review</button></div>`).join('');
}
function persistAccounts(next){
  const previous=accounts;
  accounts=window.MoneyNestAccounts.normalizeDefaultAccounts(next);
  if(!saveLocal()){accounts=previous;return false;}
  renderAccountsManager();renderDash();return true;
}
function addAccount(event){
  event.preventDefault();
  const existing=editingAccountId?accountById(editingAccountId):null;
  if(editingAccountId&&!existing){toast('This account no longer exists');resetAccountEditor();return;}
  const name=document.getElementById('accountName').value.trim();
  const type=document.getElementById('accountType').value;
  let openingPaise;try{openingPaise=toPaise(document.getElementById('accountOpening').value.replace(/,/g,'').trim());}catch(error){toast('Enter a valid opening balance');return;}
  if(!name||!ACCOUNT_STYLE[type]){toast('Enter a valid account name and type');return;}
  const fixedDefault=['account-cash','account-bank','account-credit'].includes(existing?.id);
  const next=existing?accounts.map(account=>account.id===existing.id?{...account,name:fixedDefault?existing.name:name.slice(0,80),openingPaise}:account):[...accounts,{id:uid(),name,type,openingPaise,archived:false}];
  if(persistAccounts(next)){resetAccountEditor();toast(existing?'Account updated':'Account added');}
}
function formatOpeningBalanceInput(input){
  const raw=String(input.value||'').replace(/,/g,'').trim();
  if(!raw||raw==='-'||raw==='.'||raw==='-.')return;
  const amount=Number(raw);
  if(Number.isFinite(amount))input.value=amount.toLocaleString('en-IN',{maximumFractionDigits:2});
}
function editAccount(id){
  const account=accountById(id);if(!account)return;
  const fixedDefault=['account-cash','account-bank','account-credit'].includes(id);
  editingAccountId=id;
  const nameInput=document.getElementById('accountName'),typeInput=document.getElementById('accountType'),openingInput=document.getElementById('accountOpening');
  nameInput.value=account.name;nameInput.disabled=fixedDefault;
  typeInput.value=account.type;typeInput.disabled=true;
  openingInput.value=window.MoneyNestMoney.formatMoneyInput(window.MoneyNestMoney.fromPaise(account.openingPaise).toFixed(2));
  document.getElementById('accountSubmitBtn').innerHTML=`${iconHtml('check_circle')}Save Changes`;
  document.getElementById('accountCancelBtn').hidden=false;
  nameInput.focus();
  document.getElementById('accountForm').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function resetAccountEditor(){
  editingAccountId=null;
  const form=document.getElementById('accountForm');if(!form)return;
  form.reset();
  const nameInput=document.getElementById('accountName'),typeInput=document.getElementById('accountType');
  nameInput.disabled=false;typeInput.disabled=false;
  document.getElementById('accountSubmitBtn').innerHTML=`${iconHtml('add_circle')}Add account`;
  document.getElementById('accountCancelBtn').hidden=true;
}
function toggleAccountArchive(id){const account=accountById(id);if(!account)return;if(persistAccounts(accounts.map(item=>item.id===id?{...item,archived:!item.archived}:item)))toast(account.archived?'Account restored':'Account archived');}
function moveAccount(id,delta){const fixedIds=new Set(['account-cash','account-bank','account-credit']);if(fixedIds.has(id))return;const movable=accounts.filter(account=>!fixedIds.has(account.id)),index=movable.findIndex(account=>account.id===id),target=index+delta;if(index<0||target<0||target>=movable.length)return;[movable[index],movable[target]]=[movable[target],movable[index]];persistAccounts([...accounts.filter(account=>fixedIds.has(account.id)),...movable]);}
let accountDeleteChoiceResolver=null;
function requestAccountDeleteChoice(){
  const modal=document.getElementById('accountDeleteConfirmModal');
  if(!modal)return Promise.resolve(false);
  return new Promise(resolve=>{
    accountDeleteChoiceResolver=resolve;
    modal.hidden=false;
    modal.classList.add('on');
    modal.querySelector('[data-account-delete-choice="cancel"]')?.focus();
    modal.addEventListener('click',event=>{if(event.target===modal)resolveAccountDeleteChoice(false);},{once:true});
    document.addEventListener('keydown',handleAccountDeleteModalKeydown);
  });
}
function handleAccountDeleteModalKeydown(event){
  if(event.key==='Escape'){event.preventDefault();resolveAccountDeleteChoice(false);}
}
function resolveAccountDeleteChoice(accepted){
  if(!accountDeleteChoiceResolver)return;
  const resolve=accountDeleteChoiceResolver;
  accountDeleteChoiceResolver=null;
  const modal=document.getElementById('accountDeleteConfirmModal');
  modal?.classList.remove('on');
  if(modal)modal.hidden=true;
  document.removeEventListener('keydown',handleAccountDeleteModalKeydown);
  resolve(accepted);
}
async function deleteAccount(id){
  if(['account-cash','account-bank','account-credit'].includes(id)||!window.MoneyNestAccounts.canDeleteAccount(accountState(),id)){toast('This account cannot be deleted');return;}
  if(await requestAccountDeleteChoice())persistAccounts(accounts.filter(account=>account.id!==id));
}

function openBackupSettings(){
  goTab('ins',document.getElementById('navIns'));
  if(typeof openSettingsSubpage==='function')openSettingsSubpage('deviceBackupPanel');
}
function renderDash(){
  if(typeof updateBackupInfo==='function')updateBackupInfo();
  renderAccountCards();
  renderHomePriceAlerts();
  renderReminders();
  renderFavorites();
  const list=purchases.filter(p=>inMonth(p.datetime,budgetCursor));
  const expList=expenses.filter(e=>inMonth(e.datetime,budgetCursor));
  const incomeList=incomes.filter(i=>inMonth(i.datetime,budgetCursor));
  const transferList=transfers.filter(t=>inMonth(t.datetime,budgetCursor));
  const combinedEntries=getCombinedEntriesForMonth(budgetCursor);
  const groceryTotal=list.reduce((s,p)=>s+p.total,0);
  const expenseTotal=expList.reduce((s,e)=>s+e.amount,0);
  const transferIncomeTotal=sumTransferIncome(transferList);
  const transferExpenseTotal=sumTransferExpense(transferList);
  const baseIncomeTotal=incomeList.reduce((s,i)=>s+i.amount,0);
  const incomeTotal=baseIncomeTotal+transferIncomeTotal;
  const total=groceryTotal+expenseTotal+transferExpenseTotal;
  const allExpenseTotal=purchases.reduce((s,p)=>s+p.total,0)+expenses.reduce((s,e)=>s+e.amount,0)+sumTransferExpense(transfers);
  const allIncomeTotal=incomes.reduce((s,i)=>s+i.amount,0)+sumTransferIncome(transfers);
  const allNet=allIncomeTotal-allExpenseTotal;
  const monthNet=incomeTotal-total;
  const activeBudget=getBudgetForMonth(budgetCursor);
  const activeCatBudgets=getCategoryBudgetsForMonth(budgetCursor);
  const remaining=activeBudget-total;
  const budgetRemainingEl=document.getElementById('dashBudgetRemaining');
  if(budgetRemainingEl){
    budgetRemainingEl.hidden=activeBudget<=0;
    budgetRemainingEl.textContent=remaining<0?`Over monthly budget by ${fmt(-remaining)}`:`Monthly budget remaining: ${fmt(remaining)}`;
  }
  const today=new Date();
  const todaySpentTotal=
    purchases.filter(p=>safeTime(p.datetime)!==null&&sameDay(new Date(p.datetime),today)).reduce((s,p)=>s+p.total,0)+
    expenses.filter(e=>safeTime(e.datetime)!==null&&sameDay(new Date(e.datetime),today)).reduce((s,e)=>s+e.amount,0)+
    sumTransferExpense(transfers.filter(t=>safeTime(t.datetime)!==null&&sameDay(new Date(t.datetime),today)));
  const todayCount=
    purchases.filter(p=>safeTime(p.datetime)!==null&&sameDay(new Date(p.datetime),today)).length+
    expenses.filter(e=>safeTime(e.datetime)!==null&&sameDay(new Date(e.datetime),today)).length+
    incomes.filter(i=>safeTime(i.datetime)!==null&&sameDay(new Date(i.datetime),today)).length+
    transfers.filter(t=>safeTime(t.datetime)!==null&&sameDay(new Date(t.datetime),today)).length;
  const heroBudget=activeBudget;
  const pctBudget=heroBudget>0?Math.min((total/heroBudget)*100,100):0;
  const over=heroBudget>0&&total>heroBudget;
  const ringColor=over?'var(--expense)':'var(--income)';
  const budgetFill=document.getElementById('dashBudgetProgressFill');
  const budgetText=document.getElementById('dashBudgetProgressText');
  if(budgetFill){budgetFill.style.width=`${pctBudget}%`;budgetFill.style.background=over?'var(--expense)':pctBudget>=80?'var(--gold)':'var(--green)';}
  if(budgetText) budgetText.textContent=heroBudget>0?`${fmt(total)} of ${fmt(heroBudget)} · ${Math.round(total/heroBudget*100)}% used`:'Set a monthly budget';

  document.getElementById('budgetMonthTitle').textContent=budgetCursor.toLocaleDateString('en-IN',{month:'short',year:'numeric'});
  document.getElementById('budgetMonthCount').textContent=`${list.length+expList.length} expense · ${incomeList.length} income · ${transferList.length} transfer`;
  document.getElementById('dm').textContent=fmt(monthNet);
  document.getElementById('dv').textContent=`${list.length+expList.length} expense in ${budgetCursor.toLocaleDateString('en-IN',{month:'short',year:'numeric'})}`;
  const incomeEntryCount=incomeList.length+transferList.filter(isTransferReceive).length;
  const expenseEntryCount=list.length+expList.length+transferList.filter(isTransferSent).length;
  document.getElementById('da').textContent=`+${fmt(incomeTotal)}`;
  document.getElementById('dc').textContent=incomeEntryCount?`${incomeEntryCount} income entr${incomeEntryCount!==1?'ies':'y'}`:'No income this month';
  const expenseEl=document.getElementById('de');
  if(expenseEl) expenseEl.textContent=`−${fmt(total)}`;
  scheduleMoneyFit();
  const expenseMetaEl=document.getElementById('dec');
  if(expenseMetaEl) expenseMetaEl.textContent=expenseEntryCount?`${expenseEntryCount} expense entr${expenseEntryCount!==1?'ies':'y'}`:'No expenses this month';
  document.getElementById('ds').textContent=(allIncomeTotal||allExpenseTotal)?fmt(allNet):'—';
  document.getElementById('dat').textContent=fmt(allExpenseTotal);

  const arcBarEl=document.getElementById('arcBar');
  if(arcBarEl){
    arcBarEl.setAttribute('stroke',ringColor);
    arcBarEl.setAttribute('stroke-dasharray',`${pctBudget.toFixed(1)} 100`);
  }
  const todaySpentEl=document.getElementById('todaySpent');
  if(todaySpentEl) todaySpentEl.textContent=fmt(todaySpentTotal);
  const todaySpentMetaEl=document.getElementById('todaySpentMeta');
  if(todaySpentMetaEl){
    todaySpentMetaEl.textContent=todayCount
      ?`${todayCount} transaction${todayCount!==1?'s':''} today`
      :'No transactions today yet.';
  }

  document.getElementById('binput').value=heroBudget>0?window.MoneyNestMoney.formatMoneyInput(fromPaise(heroBudget)):'';

  const catS=getCatSpend(mKey(budgetCursor));
  const budgetSpendByPath={};
  const addBudgetSpend=(path,amount)=>{
    const cleanPath=path.filter(Boolean);
    cleanPath.forEach((_,index)=>{
      const key=pathKey(cleanPath.slice(0,index+1));
      budgetSpendByPath[key]=(budgetSpendByPath[key]||0)+amount;
    });
  };
  list.forEach(purchase=>(purchase.items||[]).forEach(item=>{
    const path=getPurchasePath(purchase,item.category);
    addBudgetSpend([path.category,path.subcategory,path.leaf],Number(item.price)||0);
  }));
  const expCatS={};
  expList.forEach(e=>{
    const key=e.subcategory||e.category;
    expCatS[key]=(expCatS[key]||0)+e.amount;
    const path=normalizeExpensePathParts(e.category,e.subcategory,e.leaf);
    addBudgetSpend([path.category,path.subcategory,path.leaf],e.amount);
  });
  const allBudgetKeys=new Set([...Object.keys(activeCatBudgets)]);
  let alerts='';
  allBudgetKeys.forEach(cat=>{
    const lim=Number(activeCatBudgets[cat])||0;
    if(!lim) return;
    const sp=cat.includes('>')?(budgetSpendByPath[cat]||0):(catS[cat]||0)+(expCatS[cat]||0);
    const pct2=sp/lim;
    const label=safeText(cat.split('>').map((part,index,parts)=>getCategoryLabel(...parts.slice(0,index+1))).join(' · '));
    if(pct2>=1) alerts+=`<div class="alert alert-red"><strong>${label}</strong> is over budget at ${fmt(sp)} of ${fmt(lim)}.</div>`;
    else if(pct2>=0.8) alerts+=`<div class="alert"><strong>${label}</strong> is at ${Math.round(pct2*100)}% of its monthly limit.</div>`;
  });
  document.getElementById('catAlerts').innerHTML=alerts;

  const iC=new Map();
  [...list].sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(p=>(p.items||[]).forEach(it=>{const key=window.MoneyNestPriceUtils.normalizeName(it.name);if(!key)return;const value=iC.get(key)||{name:it.name,count:0,category:it.category};value.count++;iC.set(key,value);}));
  const tI=[...iC.values()].filter(item=>item.count>=2).sort((first,second)=>second.count-first.count).slice(0,5);
function getBestStoreForItem(itemName){
  if(!window.MoneyNestGrocery||!window.MoneyNestPriceUtils||!Array.isArray(groceryItems)||!itemName)return null;
  const variant=window.MoneyNestPriceUtils.normalizeItemVariant(itemName);
  const item=groceryItems.find(entry=>
    window.MoneyNestPriceUtils.normalizeItemVariant(entry.name)===variant||
    (entry.aliases||[]).some(alias=>window.MoneyNestPriceUtils.normalizeItemVariant(alias)===variant)
  );
  if(!item)return null;
  const metrics=window.MoneyNestGrocery.itemMetrics(item,purchases);
  if(!metrics?.cheapestStore||!Array.isArray(metrics.stores)||metrics.stores.length<2)return null;
  return metrics.stores[0].averagePrice<metrics.stores[1].averagePrice?metrics.stores[0].store:null;
}
   document.getElementById('tItems').innerHTML=tI.length?tI.map(({name:n,count:c})=>{
    const lp=lastPrice(n);
    const bestStore=getBestStoreForItem(n);
    return `<div class="top-item">
       <div class="top-item-details"><div class="top-item-name">${safeText(n)}</div>${lp||bestStore?`<div class="top-item-meta">${lp?`<div class="top-item-price">${fmtP(Number(lp.price))}</div>`:''}${bestStore?`<span class="best-store-badge">Best: ${safeText(bestStore)}</span>`:''}</div>`:''}</div>
      <span class="top-item-count">×${c}</span>
    </div>`;
  }).join(''):'<div class="top-items-empty"><strong>No repeat items this month</strong><span>Items recorded two or more times appear here.</span></div>';
  const recentEl=document.getElementById('recentActivity');
  if(recentEl){
    recentEl.innerHTML=combinedEntries.slice(0,3).map(({type,record})=>{
      const labels=type==='expense'?getExpenseDisplayPath(record):null;
      const title=type==='purchase'?((record.items||[]).find(item=>item.name?.trim())?.name||record.notes||'Purchase')
        :type==='expense'?(labels.leaf||labels.subcategory||labels.category)
        :type==='income'?record.category:record.kind==='own'?'Between my accounts':[record.direction,record.personName||'Transfer'].join(' ');
      const payment=type==='transfer'?[record.from,record.to].filter(Boolean).join(' → '):record.payMode;
      const tone=type==='income'?'income':type!=='transfer'?'expense':record.kind==='own'?'transfer':isTransferReceive(record)?'income':'expense';
      const prefix=tone==='income'?'+':type==='transfer'&&tone==='expense'?'−':'';
      return `<div class="overview-transaction"><div><strong>${safeText(title)}</strong><small>${safeText([fmtS(record.datetime),payment].filter(Boolean).join(' · '))}</small></div><b class="${tone}">${prefix}${fmtP(type==='purchase'?record.total:record.amount)}</b></div>`;
    }).join('')||'<div class="empty">No activity this month</div>';
  }

  updateHdr();
}

function updateHdr(state){
  const statusLabel='Offline Mode';
  document.getElementById('hsub').textContent=statusLabel;
  document.getElementById('hsub').dataset.summary='Saved locally on this device';
  document.getElementById('lNavLbl').textContent='List';
}

async function saveBudget(){
  const previousBudgets={...monthlyBudgets};
  setBudgetForMonth(budgetCursor,toPaise(document.getElementById('binput').value||0));
  if(!persistLocalChange()){
    monthlyBudgets=previousBudgets;
    return;
  }
  renderDash();
  updateHdr();
  closeMonthlyBudgetModal();
  toast('Budget saved');
}

function openCatBudget(){return openCategoriesManager();}

function resetExpPath(){
  expState={l1:null,l2:null,l3:null};
  groceryEntryMode='normal';
  editingEntry=null;
  editingDraft=null;
  duplicatingEntry=false;
  favoriteSourceRecord=null;
  document.getElementById('expForm').style.display='none';
  document.getElementById('expTotal').textContent='₹0';
  const banner=document.getElementById('editBanner');
  if(banner){
    banner.style.display='none';
    const label=document.getElementById('editBannerLabel');
    if(label) label.textContent='Editing entry';
  }
  const saveBtn=document.getElementById('expSaveBtn');
  if(saveBtn) saveBtn.textContent='Save Entry';
  renderExpDrillDown();
}

function getEntryMeta(){
  if(addMode==='income'){
    return {
      type:'income',
      fields:['date','amount','incomeCategory','notes']
    };
  }
  if(addMode==='transfer'){
    return {
      type:'transfer',
      fields:['date','amount','transferFrom','transferTo','direction','personName','notes']
    };
  }
  const {l1,l2,l3}=expState;
  if(!l1) return null;
  const level1=EXPENSE_TREE[l1]||null;
  const level2=l2?level1?.sub?.[l2]||null:null;
  const level3=l3?level2?.sub?.[l3]||null:null;
  const node=level3||level2||level1;
  const leafName=normalizeGroceryCategoryName(l3||l2||l1);
  const normalizedL2=normalizeGroceryCategoryName(l2);
  const groceryCategory=CATS.includes(leafName)?leafName:(CATS.includes(normalizedL2)?normalizedL2:'Other');
  return {
    l1,l2,l3,level1,level2,level3,node,leafName,
    path:[l1,l2,l3].filter(Boolean),
    type:'expense',
    isGrocery:!!(level3?._grocery||level2?._grocery),
    groceryCategory
  };
}

function renderExpDrillDown(){
  const bc=document.getElementById('expBreadcrumb');
  const dd=document.getElementById('expDrillDown');
  const form=document.getElementById('expForm');
  const {l1,l2,l3}=expState;

  if(addMode==='income' || addMode==='transfer'){
    bc.style.display='none';
    dd.innerHTML='';
    form.style.display='none';
    showExpForm();
    return;
  }

  // Breadcrumb
  const crumbs=[];
  if(l1) crumbs.push(`<span class="add-breadcrumb-item clickable" data-action="exp-reset-l2">${coloredIconBadge(EXPENSE_TREE[l1].icon,{label:l1,size:'sm'})}<span>${safeText(getCategoryLabel(l1))}</span></span>`);
  if(l2){
    const n2=EXPENSE_TREE[l1].sub[l2];
    crumbs.push(`<span class="add-breadcrumb-sep"><span class="material-symbols-rounded">chevron_right</span></span><span class="add-breadcrumb-item clickable" data-action="exp-reset-l3">${coloredIconBadge(n2.icon,{label:l2,size:'sm'})}<span>${safeText(getCategoryLabel(l1,l2))}</span></span>`);
  }
  if(l3&&EXPENSE_TREE[l1]?.sub?.[l2]?.sub?.[l3]) crumbs.push(`<span class="add-breadcrumb-sep"><span class="material-symbols-rounded">chevron_right</span></span><span class="add-breadcrumb-item current">${coloredIconBadge(EXPENSE_TREE[l1].sub[l2].sub[l3].icon,{label:l3,size:'sm'})}<span>${safeText(getCategoryLabel(l1,l2,l3))}</span></span>`);
  bc.style.display=crumbs.length?'flex':'none';
  bc.innerHTML=crumbs.join('');
  if(l1) bc.insertAdjacentHTML('beforeend',`<button type="button" class="add-breadcrumb-change" data-action="change-entry-category" aria-label="Back" title="Back">${iconHtml('chevron_left')}</button>`);

  // Determine which level to render
  let node=null, level=0, label='Category';
  if(!l1){
    node=EXPENSE_TREE; level=1; label='Category';
  } else if(!l2){
    const n=EXPENSE_TREE[l1];
    if(n.sub){ node=n.sub; level=2; label='Sub-Category'; }
    else{
      dd.innerHTML='';
      form.style.display='none';
      showExpForm();
      return;
    }
  } else {
    const n=EXPENSE_TREE[l1].sub[l2];
    if(!l3){
      if(n.sub){ node=n.sub; level=3; label='Sub-Category'; }
      else{
        dd.innerHTML='';
        form.style.display='none';
        showExpForm();
        return;
      }
    } else {
      dd.innerHTML='';
      form.style.display='none';
      showExpForm();
      return;
    }
  }

  if(node){
    form.style.display='none';
    dd.innerHTML=`
      <div style="margin-bottom:10px;font-size:11px;font-weight:800;letter-spacing:.7px;color:#9ba5ad;text-transform:uppercase">${label}</div>
      <div class="add-picker-grid">
        ${getSortedCategoryEntries(node,[l1,l2].filter(Boolean)).map(([name,val])=>`
          <button type="button" class="add-picker-tile" data-action="select-exp-level" data-level="${level}"
            data-n="${name.replace(/"/g,'&quot;')}"
            title="${safeText(getCategoryLabel(...[l1,l2,name].filter(Boolean)))}">
            <span class="category-icon">${coloredIconBadge(val.icon,{label:name,size:'sm'})}</span>
            <span class="add-picker-name">${safeText(getCategoryLabel(...[l1,l2,name].filter(Boolean)))}</span>
          </button>`).join('')}
      </div>`;
  }
}

function selectExpLevel(level, name){
  if(level===1) expState={l1:name,l2:null,l3:null};
  else if(level===2) expState.l2=name;
  else expState.l3=name;
  renderExpDrillDown();
}

function getLeafFields(meta){
  if(meta?.type==='income' || meta?.type==='transfer') return meta.fields||[];
  const leafFields=Array.isArray(meta?.node?.fields)
    ?meta.node.fields
    :(meta?.isGrocery?['itemName','qty','unit','price','date','notes']:[]);
  const seen=new Set();
  const ordered=['date','amount','payMode','paidBy',...leafFields.filter(field=>field!=='notes'),'notes'];
  return ordered.filter(field=>{
    if(!FIELD_DEFS[field]||seen.has(field)) return false;
    seen.add(field);
    return true;
  });
}

function getGroceryExtraFields(meta){
  return getLeafFields(meta).filter(field=>!STANDARD_ENTRY_FIELDS.includes(field));
}

function buildGroceryFieldsHtml(fields,meta){
  const paired=fields.includes('qty')&&fields.includes('unit');
  return fields.map(field=>{
    if(paired&&field==='qty') return `<div class="grocery-qty-unit">${buildFieldHtml('qty',meta)}${buildFieldHtml('unit',meta)}</div>`;
    if(paired&&field==='unit') return '';
    return buildFieldHtml(field,meta);
  }).join('');
}

function getEditingRecord(){
  if(!editingEntry) return null;
  if(favoriteSourceRecord) return favoriteSourceRecord;
  if(editingEntry.type==='purchase') return purchases.find(p=>p.id===editingEntry.id)||null;
  if(editingEntry.type==='expense') return expenses.find(e=>e.id===editingEntry.id)||null;
  if(editingEntry.type==='income') return incomes.find(i=>i.id===editingEntry.id)||null;
  if(editingEntry.type==='transfer') return transfers.find(t=>t.id===editingEntry.id)||null;
  return null;
}

function getFieldInitialValue(field){
  const nowValue=toLocalDateTimeValue(new Date());
  if(editingDraft&&editingDraft[field]!==undefined) return editingDraft[field];
  const record=getEditingRecord();
  if(record){
    if(field==='date') return safeTime(record.datetime)===null?'':toLocalDateTimeValue(record.datetime);
    if(field==='notes') return record.notes||'';
    if(field==='amount') return fromPaise(record.total??record.amount??0);
    if(field==='payMode') return record.payMode||selPy;
    if(field==='paidBy') return record.paidBy||'';
    if(record.entryDetails&&record.entryDetails[field]!==undefined) return field==='price'?fromPaise(record.entryDetails[field]):record.entryDetails[field];
    if(editingEntry?.type==='purchase'){
      const item=record.items?.[0]||{};
      if(field==='itemName') return item.name||record.sourceLeaf||'';
      if(field==='qty') return item.qty||'1';
      if(field==='unit') return item.unit||'pcs';
      if(field==='price') return fromPaise(item.price??record.total??0);
      if(field==='store') return getValidStoreName(record.store);
    }
    if(field==='incomeCategory') return record.category||INCOME_CATEGORIES[0];
    if(field==='transferFrom') return record.from||TRANSFER_CHANNELS[0];
    if(field==='transferTo') return record.to||TRANSFER_CHANNELS[1]||TRANSFER_CHANNELS[0];
    if(field==='direction') return record.direction||'Sent';
    if(field==='transferKind') return record.kind||'person';
    if(field==='personName') return record.personName||'';
  }
  if(field==='date') return nowValue;
  if(field==='payMode') return selPy;
  if(field==='paidBy') return getDefaultPayer();
  if(field==='incomeCategory') return INCOME_CATEGORIES[0];
  if(field==='transferFrom') return TRANSFER_CHANNELS[0];
  if(field==='transferTo') return TRANSFER_CHANNELS[1]||TRANSFER_CHANNELS[0];
  if(field==='direction') return 'Sent';
  return '';
}

function splitSuggestionText(value){
  const full=String(value||'').trim();
  const parts=full
    .split(/[\n,;|]/)
    .map(item=>item.trim())
    .filter(Boolean);
  return uniqueSuggestions([...parts,...(full?[full]:[])]);
}
function uniqueSuggestions(items){
  const seen=new Set();
  return items.map(item=>String(item||'').trim()).filter(item=>{
    const key=item.toLowerCase();
    if(!key||seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function isSameExpensePath(record, meta){
  if(!record||!meta) return false;
  if(meta.type==='income'||meta.type==='transfer') return false;
  const recordPath=normalizeExpensePathParts(record.category,record.subcategory,record.leaf);
  const metaCategory=meta.l1||meta.category;
  const metaSubcategory=meta.l2||meta.groceryCategory||meta.subcategory;
  const metaLeaf=meta.l3||meta.leaf;
  if(metaCategory&&recordPath.category!==metaCategory) return false;
  if(metaSubcategory&&recordPath.subcategory!==metaSubcategory) return false;
  if(metaLeaf&&recordPath.leaf!==metaLeaf) return false;
  return true;
}
function isSamePurchasePath(record, meta){
  if(!record||!meta) return false;
  if(meta.type==='income'||meta.type==='transfer') return false;
  const itemCategory=record.items?.[0]?.category||record.sourceLeaf||meta.groceryCategory||'Other';
  const recordPath=getPurchasePath(record,itemCategory);
  if(meta.l1&&recordPath.category!==meta.l1) return false;
  if((meta.l2||meta.groceryCategory)&&recordPath.subcategory!==(meta.l2||meta.groceryCategory)) return false;
  if(meta.l3&&recordPath.leaf!==meta.l3) return false;
  return true;
}
function getPastExpenseSuggestions(field, meta){
  const exact=[];
  const fallback=[];
  const textFields=['notes','itemName','customName','recipient','hospital','medicine','warranty','merchant','personName'];
  if(!textFields.includes(field)) return [];
  const add=(target,...values)=>values.flat().forEach(value=>splitSuggestionText(value).forEach(item=>target.push(item)));
  if(field==='personName'){
    transfers.filter(item=>safeTime(item.datetime)!==null).sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(transfer=>add(exact,transfer.personName));
    return uniqueSuggestions(exact);
  }
  purchases.filter(item=>safeTime(item.datetime)!==null).sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(purchase=>{
    const target=isSamePurchasePath(purchase,meta)?exact:fallback;
    const itemNames=(purchase.items||[]).map(item=>item.name);
    if(field==='itemName') add(target,itemNames,purchase.notes);
    else if(field==='notes') add(target,purchase.notes,itemNames);
    else add(target,purchase.notes,itemNames);
  });
  expenses.filter(item=>safeTime(item.datetime)!==null).sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(expense=>{
    const target=isSameExpensePath(expense,meta)?exact:fallback;
    if(field==='notes') add(target,expense.notes,expense.customName,expense.recipient,expense.hospital,expense.medicine,expense.warranty,expense.merchant);
    else if(['customName','recipient','hospital','medicine','warranty','merchant'].includes(field)) add(target,expense[field],expense.notes);
    else if(field==='itemName') add(target,expense.notes,expense.customName,expense.recipient,expense.hospital,expense.medicine);
  });
  if(field==='notes'){
    incomes.filter(item=>safeTime(item.datetime)!==null).sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(income=>add(meta?.type==='income'?exact:fallback,income.notes));
    transfers.filter(item=>safeTime(item.datetime)!==null).sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(transfer=>add(meta?.type==='transfer'?exact:fallback,transfer.notes));
  }
  return uniqueSuggestions([...exact,...fallback]);
}
function getDefaultPayer(){
  return String(localStorage.getItem(DEFAULT_PAYER_KEY)||'').trim();
}
function saveDefaultPayer(){
  const input=document.getElementById('defaultPayerInput');
  const value=String(input?.value||'').trim();
  if(value) localStorage.setItem(DEFAULT_PAYER_KEY,value);
  else localStorage.removeItem(DEFAULT_PAYER_KEY);
  if(input) input.value=value;
  toast(value?'Default payer saved':'Default payer cleared');
}
function getPaidBySuggestions(){
  const names=[getDefaultPayer()];
  const add=record=>{
    if(record?.paidBy) names.push(record.paidBy);
  };
  [...purchases,...expenses].filter(item=>safeTime(item.datetime)!==null).sort((first,second)=>safeTime(second.datetime)-safeTime(first.datetime)).forEach(add);
  return uniqueSuggestions(names);
}
function entryMatchesPaidByFilter(entry, payer){
  if(!payer) return true;
  if(entry.type!=='purchase'&&entry.type!=='expense') return false;
  const record=entry.record||{};
  const normalized=String(payer).trim().toLowerCase();
  return String(record.paidBy||'').trim().toLowerCase()===normalized;
}
function renderPaidByFilterOptions(){
  const select=document.getElementById('txPaidByFilter');
  if(!select) return;
  const selected=select.value;
  const names=getPaidBySuggestions();
  select.innerHTML=`<option value="">All payers</option>${names.map(name=>`<option value="${safeText(name)}">${safeText(name)}</option>`).join('')}`;
  if(names.some(name=>name===selected)) select.value=selected;
}
function buildSuggestionOptions(id, suggestions){
  if(!suggestions.length) return '';
  return `<datalist id="${id}">${suggestions.map(item=>`<option value="${safeText(item)}"></option>`).join('')}</datalist>`;
}
function encodeSuggestionsAttr(suggestions){
  return safeText(encodeURIComponent(JSON.stringify(suggestions||[])));
}
function buildHistorySuggestionList(field, suggestions){
  if(!suggestions.length) return '';
  return `<div class="field-history-list" data-history-list-for="${safeText(field)}"></div>`;
}

function getEntryOptionIcon(field, value){
  if(field==='incomeCategory') return INCOME_ICONS[value]||'account_balance_wallet';
  if(field==='transferFrom' || field==='transferTo' || field==='direction') return TRANSFER_ICONS[value]||TRANSFER_ICONS.Sent;
  return 'category';
}

function normalizeDateInputValue(value){
  const raw=String(value||'').trim();
  if(!raw) return '';
  const slashMatch=raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if(slashMatch){
    return `${slashMatch[3]}-${slashMatch[2]}-${slashMatch[1]}`;
  }
  const dashMatch=raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(dashMatch){
    return raw;
  }
  return '';
}

function get12HourTimeParts(value){
  const date=value?new Date(value):new Date();
  if(Number.isNaN(date.getTime())){
    return {time:'',hour:'12',minute:'00',ampm:'AM'};
  }
  const hours=date.getHours();
  const minute=String(date.getMinutes()).padStart(2,'0');
  const ampm=hours>=12?'PM':'AM';
  const hour12=String(hours%12||12).padStart(2,'0');
  return {
    time:`${hour12}:${minute}`,
    hour:hour12,
    minute,
    ampm
  };
}

function formatDateForPickerValue(value){
  const date=value?new Date(value):new Date();
  if(Number.isNaN(date.getTime())) return '';
  const year=date.getFullYear();
  const month=String(date.getMonth()+1).padStart(2,'0');
  const day=String(date.getDate()).padStart(2,'0');
  return `${year}-${month}-${day}`;
}

function toLocalDateTimeValue(value){
  const date=value?new Date(value):new Date();
  if(Number.isNaN(date.getTime())) return '';
  return `${formatDateForPickerValue(date)}T${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
}

function parse12HourDateTime(dateValue,timeValue,ampmValue){
  const datePart=normalizeDateInputValue(dateValue);
  const timePart=String(timeValue||'').trim();
  const ampm=String(ampmValue||'AM').toUpperCase();
  if(!datePart || !timePart) return '';
  const match=timePart.match(/^(\d{1,2}):(\d{2})$/);
  if(!match) return '';
  let hour=Number(match[1]);
  const minute=Number(match[2]);
  if(hour<1 || hour>12 || minute<0 || minute>59) return '';
  if(ampm==='PM' && hour!==12) hour+=12;
  if(ampm==='AM' && hour===12) hour=0;
  return `${datePart}T${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`;
}

function buildDateTimeFieldHtml(field, value){
  const pickerDateValue=value?formatDateForPickerValue(value):'';
  const displayValue=value||new Date();
  const timeParts=get12HourTimeParts(displayValue);
  return `<div class="f dt-field">
    <label>${FIELD_DEFS[field].label}</label>
    <div class="dt-shell">
      <div class="dt-grid">
        <div class="dt-cell date-picker-field">
          <small>Date</small>
          <input type="hidden" id="ef_date_date" value="${safeText(pickerDateValue)}"/>
          <button type="button" class="date-picker-trigger" id="datePickerTrigger" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false" aria-controls="entryDatePicker" data-action="toggle-entry-date-picker"><span id="datePickerValue">${safeText(formatEntryDateLabel(pickerDateValue))}</span><span class="material-symbols-rounded" aria-hidden="true">calendar_month</span></button>
          <div class="date-picker-popover" id="entryDatePicker" role="dialog" aria-label="Choose date" hidden></div>
        </div>
        <div class="dt-cell time-picker-field">
          <small>Time</small>
          <input type="hidden" id="ef_date_hour" value="${safeText(timeParts.hour)}"/>
          <input type="hidden" id="ef_date_minute" value="${safeText(timeParts.minute)}"/>
          <input type="hidden" id="ef_date_ampm" value="${safeText(timeParts.ampm)}"/>
          <button type="button" class="time-picker-trigger" id="timePickerTrigger" aria-label="Choose time" aria-haspopup="dialog" aria-expanded="false" aria-controls="entryTimePicker" data-action="toggle-entry-time-picker"><span class="time-picker-trigger-label" id="timePickerValue">${safeText(timeParts.time)} ${safeText(timeParts.ampm)}</span>${iconHtml('keyboard_arrow_down')}</button>
          <div class="time-picker-popover" id="entryTimePicker" role="dialog" aria-label="Select time" hidden></div>
        </div>
      </div>
    </div>
  </div>`;
}

let entryDatePickerMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);
let reminderDatePickerMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);
function formatEntryDateLabel(value){
  const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return match?`${match[3]}-${match[2]}-${match[1]}`:'';
}
function datePickerHeaderHtml(monthDate,previousAttribute,nextAttribute,todayAttribute){
  const monthName=monthDate.toLocaleDateString('en-IN',{month:'long'});
  const year=monthDate.getFullYear();
  const previousIcon=iconHtml('chevron_left');
  const nextIcon=iconHtml('chevron_right');
  return `<div class="date-picker-head"><strong><span>${safeText(monthName)}</span><span class="date-picker-year">${year}</span></strong><div class="date-picker-nav-pill"><button type="button" class="date-picker-nav" aria-label="Previous month" ${previousAttribute}>${previousIcon}</button><button type="button" class="date-picker-today" ${todayAttribute}>Today</button><button type="button" class="date-picker-nav" aria-label="Next month" ${nextAttribute}>${nextIcon}</button></div></div>`;
}
function positionDatePickerInViewport(trigger,picker){
  if(!trigger||!picker)return;
  if(!window.matchMedia?.('(max-width: 600px)').matches){
    ['position','left','right','top','width','max-width','max-height','overflow-y','transform'].forEach(property=>picker.style.removeProperty(property));
    return;
  }
  const triggerRect=trigger.getBoundingClientRect();
  const padding=12;
  const bottomNavHeight=document.querySelector('nav.nav')?.getBoundingClientRect?.().height||0;
  const bottomLimit=window.innerHeight-Math.max(padding,bottomNavHeight+8);
  const width=Math.max(0,Math.min(360,window.innerWidth-padding*2));
  picker.style.position='fixed';
  picker.style.left=`${padding}px`;
  picker.style.right='auto';
  picker.style.top=`${padding}px`;
  picker.style.width=`${width}px`;
  picker.style.maxWidth=`${width}px`;
  picker.style.maxHeight=`${Math.max(180,bottomLimit-padding)}px`;
  picker.style.overflowY='auto';
  picker.style.transform='none';
  const pickerHeight=picker.getBoundingClientRect().height;
  const left=Math.max(padding,Math.min(triggerRect.left,window.innerWidth-width-padding));
  let top=triggerRect.bottom+6;
  if(top+pickerHeight>bottomLimit)top=triggerRect.top-pickerHeight-6;
  top=Math.max(padding,Math.min(top,bottomLimit-pickerHeight));
  picker.style.left=`${left}px`;
  picker.style.top=`${top}px`;
}

function renderEntryDatePicker(){
  const picker=document.getElementById('entryDatePicker');
  if(!picker) return;
  const input=document.getElementById('ef_date_date');
  const selected=input?.value||'';
  const year=entryDatePickerMonth.getFullYear();
  const month=entryDatePickerMonth.getMonth();
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const today=formatDateForPickerValue(new Date());
  const weekdayNames=['S','M','T','W','T','F','S'];
  const previousMonthDays=new Date(year,month,0).getDate();
  let days=Array.from({length:firstDay},(_,index)=>`<span class="date-picker-day spillover" aria-hidden="true">${previousMonthDays-firstDay+index+1}</span>`).join('');
  for(let day=1;day<=daysInMonth;day++){
    const dateValue=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const classes=['date-picker-day',dateValue===today?'today':'',dateValue===selected?'selected':''].filter(Boolean).join(' ');
    days+=`<button type="button" class="${classes}" aria-label="${dateValue}"${dateValue===today||dateValue===selected?' aria-current="date"':''}${dateValue===selected?' aria-pressed="true"':''} data-action="select-entry-date" data-year="${year}" data-month="${month}" data-day="${day}">${day}</button>`;
  }
  const tail=(7-((firstDay+daysInMonth)%7))%7;
  days+=Array.from({length:tail},(_,index)=>`<span class="date-picker-day spillover" aria-hidden="true">${index+1}</span>`).join('');
  picker.innerHTML=`${datePickerHeaderHtml(entryDatePickerMonth,'data-date-month-shift="-1"','data-date-month-shift="1"','data-action="select-entry-date-today"')}<div class="date-picker-weekdays">${weekdayNames.map(day=>`<span>${day}</span>`).join('')}</div><div class="date-picker-days">${days}</div>`;
  picker.querySelectorAll('[data-date-month-shift]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    shiftEntryDatePickerMonth(Number(button.dataset.dateMonthShift));
  }));
  picker.querySelectorAll('[data-action="select-entry-date"]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    selectEntryDate(Number(button.dataset.year),Number(button.dataset.month),Number(button.dataset.day));
  }));
  picker.querySelector('[data-action="select-entry-date-today"]')?.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    selectEntryDateToday();
  });
  positionDatePickerInViewport(document.getElementById('datePickerTrigger'),picker);
}
function toggleEntryDatePicker(){
  const picker=document.getElementById('entryDatePicker');
  const trigger=document.getElementById('datePickerTrigger');
  if(!picker||!trigger) return;
  const opening=picker.hidden;
  const timePicker=document.getElementById('entryTimePicker');
  if(timePicker&&!timePicker.hidden){timePicker.hidden=true;document.getElementById('timePickerTrigger')?.setAttribute('aria-expanded','false');}
  picker.hidden=!opening;
  trigger.setAttribute('aria-expanded',String(opening));
  if(opening){
    const value=document.getElementById('ef_date_date')?.value||formatDateForPickerValue(new Date());
    const [year,month]=value.split('-').map(Number);
    entryDatePickerMonth=new Date(year,month-1,1);
    renderEntryDatePicker();
  }
}
function updateEntryTimeLabel(){
  const hour=document.getElementById('ef_date_hour')?.value||'12';
  const minute=document.getElementById('ef_date_minute')?.value||'00';
  const period=document.getElementById('ef_date_ampm')?.value||'AM';
  const label=document.getElementById('timePickerValue');
  if(label) label.textContent=`${hour}:${minute} ${period}`;
}
function renderEntryTimePicker(){
  const picker=document.getElementById('entryTimePicker');
  if(!picker) return;
  const values={
    hour:document.getElementById('ef_date_hour')?.value||'12',
    minute:document.getElementById('ef_date_minute')?.value||'00',
    period:document.getElementById('ef_date_ampm')?.value||'AM'
  };
  const columns=[
    {key:'hour',title:'HOUR',items:Array.from({length:12},(_,index)=>String(index+1).padStart(2,'0'))},
    {key:'minute',title:'MIN',items:Array.from({length:60},(_,index)=>String(index).padStart(2,'0'))},
    {key:'period',title:'PERIOD',items:['AM','PM']}
  ];
  picker.innerHTML=`<div class="time-picker-columns">${columns.map(column=>`<div class="time-picker-column"><span class="time-picker-column-title">${column.title}</span><div class="time-picker-options" data-time-list="${column.key}" role="listbox" aria-label="${column.title}">${column.items.map(item=>`<button type="button" class="time-picker-option" role="option" aria-selected="${item===values[column.key]}"${item===values[column.key]?' data-selected="true"':''} data-action="select-entry-time" data-time-part="${safeText(column.key)}" data-time-value="${safeText(item)}">${item}</button>`).join('')}</div></div>`).join('')}</div><div class="time-picker-footer"><button type="button" class="time-picker-action" data-action="use-current-entry-time">Use Now</button><button type="button" class="time-picker-action primary" data-action="apply-entry-time">Apply Time</button></div>`;
  picker.querySelectorAll('[data-selected="true"]').forEach(option=>option.parentElement.scrollTop=Math.max(0,option.offsetTop-option.parentElement.offsetTop-(option.parentElement.clientHeight-option.offsetHeight)/2));
  picker.querySelectorAll('[data-action="select-entry-time"]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    selectEntryTime(button.dataset.timePart,button.dataset.timeValue);
  }));
  picker.querySelector('[data-action="use-current-entry-time"]')?.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    useCurrentEntryTime();
  });
  picker.querySelector('[data-action="apply-entry-time"]')?.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    applyEntryTime();
  });
}
function toggleEntryTimePicker(){
  const picker=document.getElementById('entryTimePicker');
  const trigger=document.getElementById('timePickerTrigger');
  if(!picker||!trigger) return;
  const opening=picker.hidden;
  const datePicker=document.getElementById('entryDatePicker');
  if(datePicker&&!datePicker.hidden){datePicker.hidden=true;document.getElementById('datePickerTrigger')?.setAttribute('aria-expanded','false');}
  picker.hidden=!opening;
  trigger.setAttribute('aria-expanded',String(opening));
  if(opening) renderEntryTimePicker();
}
function selectEntryTime(part,value){
  const input=document.getElementById(`ef_date_${part==='period'?'ampm':part}`);
  if(!input) return;
  input.value=value;
  updateEntryTimeLabel();
  renderEntryTimePicker();
}
function applyEntryTime(){
  const picker=document.getElementById('entryTimePicker');
  if(picker) picker.hidden=true;
  document.getElementById('timePickerTrigger')?.setAttribute('aria-expanded','false');
}
function useCurrentEntryTime(){
  const parts=get12HourTimeParts(new Date());
  const hour=document.getElementById('ef_date_hour');
  const minute=document.getElementById('ef_date_minute');
  const period=document.getElementById('ef_date_ampm');
  if(hour) hour.value=parts.hour;
  if(minute) minute.value=parts.minute;
  if(period) period.value=parts.ampm;
  updateEntryTimeLabel();
  applyEntryTime();
}
function shiftEntryDatePickerMonth(delta){
  entryDatePickerMonth=new Date(entryDatePickerMonth.getFullYear(),entryDatePickerMonth.getMonth()+delta,1);
  renderEntryDatePicker();
}
function selectEntryDate(year,month,day){
  const input=document.getElementById('ef_date_date');
  const picker=document.getElementById('entryDatePicker');
  const trigger=document.getElementById('datePickerTrigger');
  if(!input) return;
  input.value=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  const value=document.getElementById('datePickerValue');
  if(value) value.textContent=formatEntryDateLabel(input.value);
  if(picker) picker.hidden=true;
  if(trigger) trigger.setAttribute('aria-expanded','false');
}
function selectEntryDateToday(){
  const today=new Date();
  selectEntryDate(today.getFullYear(),today.getMonth(),today.getDate());
}
function renderReminderDatePicker(){
  const picker=document.getElementById('reminderDatePicker');
  if(!picker)return;
  const selected=document.getElementById('reminderDate')?.value||'';
  const year=reminderDatePickerMonth.getFullYear();
  const month=reminderDatePickerMonth.getMonth();
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const today=formatDateForPickerValue(new Date());
  const weekdayNames=['S','M','T','W','T','F','S'];
  const previousMonthDays=new Date(year,month,0).getDate();
  let days=Array.from({length:firstDay},(_,index)=>`<span class="date-picker-day spillover" aria-hidden="true">${previousMonthDays-firstDay+index+1}</span>`).join('');
  for(let day=1;day<=daysInMonth;day++){
    const dateValue=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const classes=['date-picker-day',dateValue===today?'today':'',dateValue===selected?'selected':''].filter(Boolean).join(' ');
    days+=`<button type="button" class="${classes}" aria-label="${dateValue}" data-reminder-date="${dateValue}"${dateValue===today||dateValue===selected?' aria-current="date"':''}${dateValue===selected?' aria-pressed="true"':''}>${day}</button>`;
  }
  const tail=(7-((firstDay+daysInMonth)%7))%7;
  days+=Array.from({length:tail},(_,index)=>`<span class="date-picker-day spillover" aria-hidden="true">${index+1}</span>`).join('');
  picker.innerHTML=`${datePickerHeaderHtml(reminderDatePickerMonth,'data-date-month-shift="-1"','data-date-month-shift="1"','data-reminder-date-today')}<div class="date-picker-weekdays">${weekdayNames.map(day=>`<span>${day}</span>`).join('')}</div><div class="date-picker-days">${days}</div>`;
  picker.querySelectorAll('[data-date-month-shift]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    reminderDatePickerMonth=new Date(reminderDatePickerMonth.getFullYear(),reminderDatePickerMonth.getMonth()+Number(button.dataset.dateMonthShift),1);
    renderReminderDatePicker();
  }));
  picker.querySelectorAll('[data-reminder-date]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    const [yearValue,monthValue,dayValue]=button.dataset.reminderDate.split('-').map(Number);
    selectReminderDate(yearValue,monthValue-1,dayValue);
  }));
  picker.querySelector('[data-reminder-date-today]')?.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    selectReminderDateToday();
  });
  positionDatePickerInViewport(document.getElementById('reminderDatePickerTrigger'),picker);
}
function toggleReminderDatePicker(){
  const picker=document.getElementById('reminderDatePicker');
  const trigger=document.getElementById('reminderDatePickerTrigger');
  if(!picker||!trigger)return;
  const opening=picker.hidden;
  const entryPicker=document.getElementById('entryDatePicker');
  if(entryPicker&&!entryPicker.hidden){entryPicker.hidden=true;document.getElementById('datePickerTrigger')?.setAttribute('aria-expanded','false');}
  picker.hidden=!opening;
  trigger.setAttribute('aria-expanded',String(opening));
  if(opening){
    const value=document.getElementById('reminderDate')?.value||formatDateForPickerValue(new Date());
    const [year,month]=value.split('-').map(Number);
    reminderDatePickerMonth=new Date(year,month-1,1);
    renderReminderDatePicker();
  }
}
function selectReminderDate(year,month,day){
  const input=document.getElementById('reminderDate');
  const picker=document.getElementById('reminderDatePicker');
  const trigger=document.getElementById('reminderDatePickerTrigger');
  if(!input)return;
  input.value=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  const value=document.getElementById('reminderDatePickerValue');
  if(value)value.textContent=formatEntryDateLabel(input.value);
  if(picker)picker.hidden=true;
  if(trigger)trigger.setAttribute('aria-expanded','false');
}
function selectReminderDateToday(){
  const today=new Date();
  selectReminderDate(today.getFullYear(),today.getMonth(),today.getDate());
}
document.addEventListener('click',event=>{
  const path=typeof event.composedPath==='function'?event.composedPath():[];
  const inSelector=sel=>path.some(el=>el?.matches?.(sel))||!!event.target?.closest?.(sel);
  if(inSelector('.dt-field')||inSelector('.reminder-date-picker')) return;
  for(const which of ['start','end']){const name=which==='start'?'Start':'End',picker=document.getElementById(`csvExport${name}Picker`);if(picker&&!picker.hidden&&!inSelector('.csv-export-date-picker')){picker.hidden=true;document.getElementById(`csvExport${name}Trigger`)?.setAttribute('aria-expanded','false')}}
  const picker=document.getElementById('entryDatePicker');
  const trigger=document.getElementById('datePickerTrigger');
  if(picker&&!picker.hidden){picker.hidden=true;trigger?.setAttribute('aria-expanded','false');}
  const reminderPicker=document.getElementById('reminderDatePicker');
  if(reminderPicker&&!reminderPicker.hidden){reminderPicker.hidden=true;document.getElementById('reminderDatePickerTrigger')?.setAttribute('aria-expanded','false');}
  const timePicker=document.getElementById('entryTimePicker');
  if(timePicker&&!timePicker.hidden){timePicker.hidden=true;document.getElementById('timePickerTrigger')?.setAttribute('aria-expanded','false');}
});

function buildFieldHtml(field, meta){
  const def=FIELD_DEFS[field];
  if(!def) return '';
  const id=`ef_${field}`;
  if(field==='date'){
    return buildDateTimeFieldHtml(field,getFieldInitialValue(field));
  }
  if(field==='transferFrom'&&meta?.type==='transfer'){
    return accountFieldHtml('accountId','From',false,false);
  }
  if(field==='payMode'){
    const activeValue=getFieldInitialValue('payMode');
    return `<div class="f">
      <label>${def.label}</label>
      <input type="hidden" id="${id}" value="${safeText(activeValue)}"/>
      <div class="chips">
        ${PAYS.map(pm=>`<button type="button" class="chip py entry-chip${pm===activeValue?' on':''}" data-field="payMode" data-group="[data-field=&quot;payMode&quot;]" data-value="${safeText(pm)}">${safeText(pm)}</button>`).join('')}
      </div>
    </div>`;
  }
  if(field==='paidBy'){
    const suggestions=getPaidBySuggestions();
    const suggestionAttrs=suggestions.length?` data-history-suggest="1" data-history-suggestions="${encodeSuggestionsAttr(suggestions)}" autocomplete="off"`:'';
    return `<div class="f field-history-wrap">
      <label>${def.label}</label>
      <div class="add-paid-by-input">
        <span class="material-symbols-rounded" aria-hidden="true">edit</span>
        <input id="${id}" type="text" placeholder="${safeText(def.placeholder)}" value="${safeText(getFieldInitialValue(field))}"${suggestionAttrs}/>
      </div>
      ${buildHistorySuggestionList(field,suggestions)}
    </div>`;
  }
  if(field==='itemName'&&meta?.isGrocery){
    const suggestions=uniqueSuggestions([...groceryCatalogSuggestions(),...getPastExpenseSuggestions(field,meta),...(SUGG[meta.groceryCategory]||[])]);
    return `<div class="f"><label>${def.label}</label><input id="${id}" class="fi" type="text" list="groceryEntrySuggestions" placeholder="${safeText(def.placeholder||'Item name')}" value="${safeText(getFieldInitialValue(field))}" data-input-action="grocery-catalog-name" data-change-action="grocery-catalog-name" autocomplete="off"/><datalist id="groceryEntrySuggestions">${suggestions.map(value=>`<option value="${safeText(value)}"></option>`).join('')}</datalist></div>`;
  }
  if(def.type==='select'){
    const currentValue=getFieldInitialValue(field);
    if(meta && (meta.type==='income' || meta.type==='transfer')){
      const options=field==='transferTo'?['Cash','Account','Credit Card']:(def.options||[]);
      return `<div class="f">
        <label>${def.label}</label>
        <input type="hidden" id="${id}" value="${safeText(currentValue)}"/>
        <div class="add-option-grid">
          ${options.map(opt=>{const optionLabel=opt;return `<button type="button" class="add-option-card entry-chip${opt===currentValue?' on':''}" data-field="${safeText(field)}" data-group="[data-field=&quot;${safeText(field)}&quot;]" data-value="${safeText(opt)}">
            <span class="add-option-icon">${coloredIconBadge(getEntryOptionIcon(field,opt),{label:optionLabel,size:'xs'})}</span>
            <span class="add-option-text">${safeText(optionLabel)}</span>
          </button>`;}).join('')}
        </div>
      </div>`;
    }
    const options=field==='unit'&&currentValue&&!UNITS.includes(currentValue)?[...UNITS,currentValue]:(def.options||[]);
    const defaultValue=field==='unit'?'pcs':def.options?.[0];
    const opts=options.map(opt=>{
      const selected=(currentValue?opt===currentValue:opt===defaultValue)?' selected':'';
      return `<option value="${safeText(opt)}"${selected}>${safeText(field==='unit'?unitOptionLabel(opt):field==='direction'&&!opt?'Choose direction':opt)}</option>`;
    }).join('');
    return `<div class="f"><label>${def.label}</label><select id="${id}" class="fi">${opts}</select></div>`;
  }
  if(def.type==='textarea'){
    const suggestions=getPastExpenseSuggestions(field,meta);
    const suggestAttrs=suggestions.length
      ?` autocomplete="off" data-history-suggest="1" data-history-suggestions="${encodeSuggestionsAttr(suggestions)}"`
      :'';
    return `<div class="f field-history-wrap"><label>${def.label}</label><textarea id="${id}" class="fi" rows="${def.rows||3}" placeholder="${safeText(def.placeholder||'')}"${suggestAttrs}>${safeText(getFieldInitialValue(field))}</textarea>${buildHistorySuggestionList(field,suggestions)}</div>`;
  }
  const value=getFieldInitialValue(field);
  const isMoneyInput=field==='amount'||(field==='price'&&meta?.isGrocery);
  const inputAttrs=[
    `type="${isMoneyInput?'text':def.type||'text'}"`,
    `id="${id}"`,
    `class="fi"`
  ];
  let extraMarkup='';
  const historySuggestions=getPastExpenseSuggestions(field,meta);
  if(value) inputAttrs.push(`value="${safeText(isMoneyInput?window.MoneyNestMoney.formatMoneyInput(value):value)}"`);
  if(def.placeholder) inputAttrs.push(`placeholder="${safeText(def.placeholder)}"`);
  if(isMoneyInput) inputAttrs.push('inputmode="decimal"','data-money-input');
  if(!isMoneyInput&&def.min!==undefined) inputAttrs.push(`min="${def.min}"`);
  if(!isMoneyInput&&def.step!==undefined) inputAttrs.push(`step="${def.step}"`);
  if(['itemName','customName','recipient','hospital','medicine','warranty','merchant','personName'].includes(field)){
    const suggestions=uniqueSuggestions([
      ...historySuggestions,
      ...(field==='itemName'&&meta?.groceryCategory?(SUGG[meta.groceryCategory]||[]):[])
    ]);
    if(suggestions.length){
      inputAttrs.push('autocomplete="off"');
      inputAttrs.push('data-history-suggest="1"');
      inputAttrs.push(`data-history-suggestions="${encodeSuggestionsAttr(suggestions)}"`);
      extraMarkup=buildHistorySuggestionList(field,suggestions);
    }
  }
  const totalHook=(field==='amount'||(field==='price'&&meta?.isGrocery))
    ?` data-input-action="sync-exp-total"`
    :'';
  if(field==='amount') return `<div class="f add-amount-field"><label>AMOUNT (₹)</label><div class="add-money-input"><span aria-hidden="true">₹</span><input ${inputAttrs.join(' ')}${totalHook}/></div>${extraMarkup}</div>`;
  if(field==='price'&&meta?.isGrocery) return `<div class="f add-money-field"><label>PRICE (₹)</label><div class="add-money-input"><span aria-hidden="true">₹</span><input ${inputAttrs.join(' ')}${totalHook}/></div>${extraMarkup}</div>`;
  return `<div class="f${extraMarkup?' field-history-wrap':''}"><label>${def.label}</label><input ${inputAttrs.join(' ')}${totalHook}/>${extraMarkup}</div>`;
}

function getFormValue(field){
  if(field==='date'){
    const hour=document.getElementById('ef_date_hour')?.value || '12';
    const minute=document.getElementById('ef_date_minute')?.value || '00';
    return parse12HourDateTime(
      document.getElementById('ef_date_date')?.value,
      `${hour}:${minute}`,
      document.getElementById('ef_date_ampm')?.value
    );
  }
  const el=document.getElementById(`ef_${field}`);
  if(!el) return '';
  return (el.value||'').trim();
}

function setFormValue(field, value){
  if(field==='date'){
    const dateInput=document.getElementById('ef_date_date');
    const hourInput=document.getElementById('ef_date_hour');
    const minuteInput=document.getElementById('ef_date_minute');
    const ampmInput=document.getElementById('ef_date_ampm');
    if(!dateInput || !hourInput || !minuteInput || !ampmInput) return;
    const parts=get12HourTimeParts(value);
    dateInput.value=value?formatDateForPickerValue(value):'';
    const dateLabel=document.getElementById('datePickerValue');
    if(dateLabel) dateLabel.textContent=formatEntryDateLabel(dateInput.value);
    hourInput.value=parts.hour;
    minuteInput.value=parts.minute;
    ampmInput.value=parts.ampm;
    updateEntryTimeLabel();
    return;
  }
  const el=document.getElementById(`ef_${field}`);
  if(!el) return;
  el.value=value ?? '';
  const chipSelector=`[data-field="${field}"]`;
  document.querySelectorAll(chipSelector).forEach(node=>node.classList.toggle('on',node.dataset.value===String(value ?? '')));
  if(field==='amount' || field==='price') syncExpTotal(value);
}

function setEntryChip(field,value,selector){
  const input=document.getElementById(`ef_${field}`);
  const previous=input?.value;
  if(input) input.value=value;
  if(field==='date_ampm'){
    const ampmInput=document.getElementById('ef_date_ampm');
    if(ampmInput) ampmInput.value=value;
    updateEntryTimeLabel();
  }
  if(field==='store') selSt=value||selSt;
  if(field==='payMode') selPy=value||selPy;
  const targetSelector=selector||`[data-field="${field}"]`;
  document.querySelectorAll(targetSelector).forEach(el=>el.classList.toggle('on',el.dataset.value===value));
  if(field==='accountId') syncBankPaymentOptions(previous!==value);
}

function syncExpTotal(value){
  document.getElementById('expTotal').textContent='₹'+(Number(value)||0).toLocaleString('en-IN');
}

function setEntrySaveButtonLabel(label){
  const button=document.getElementById('expSaveBtn');
  if(button) button.innerHTML=`${iconHtml('check_circle')}<span>${safeText(label)}</span>`;
}

function showEditBanner(label){
  const banner=document.getElementById('editBanner');
  if(!banner) return;
  const textEl=document.getElementById('editBannerLabel');
  if(textEl) textEl.textContent=label;
  const changeBtn=document.getElementById('editChangeCategoryBtn');
  if(changeBtn) changeBtn.style.display=(editingEntry||duplicatingEntry)&&addMode==='expense'?'inline-flex':'none';
  banner.style.display='flex';
  const saveBtn=document.getElementById('expSaveBtn');
  if(saveBtn) setEntrySaveButtonLabel(duplicatingEntry?'Save Copy':'Update Entry');
}

async function setGroceryEntryMode(mode){
  if(mode===groceryEntryMode) return;
  const bulkRows=groceryEntryMode==='bulk'?readBulkGroceryDraftRows():null;
  if(mode==='normal'&&bulkRows?.length>1&&!(await requestConfirmModal({title:'Switch to Single Item?',message:'Single Item shows only the first item. Other rows remain in the bulk draft, but will not be saved if you save as a single item.',confirmLabel:'Continue',danger:false}))) return;
  captureEditingDraft();
  if(groceryEntryMode==='normal'&&mode==='bulk'){
    const first={name:editingDraft.itemName||'',qty:editingDraft.qty||'1',unit:editingDraft.unit||'pcs',price:editingDraft.price||''};
    editingDraft.bulkRows=[first,...(editingDraft.bulkRows||[]).slice(1)];
  }else if(groceryEntryMode==='bulk'&&mode==='normal'){
    editingDraft.bulkRows=bulkRows;
    const first=bulkRows[0]||{};
    editingDraft.itemName=first.name||'';
    editingDraft.qty=first.qty||'1';
    editingDraft.unit=first.unit||'pcs';
    editingDraft.price=first.price||'';
  }
  groceryEntryMode=mode;
  showExpForm();
}

function captureEditingDraft(){
  const draft={...(editingDraft||{})};
  const fields=['date','amount','payMode','paidBy','notes','store','itemName','qty','unit','price','bulkItems','incomeCategory','transferFrom','transferTo','direction','personName','transferKind','accountId','fromAccountId','toAccountId','liters','odometer','recipient','warranty','merchant','hospital','medicine','customName'];
  fields.forEach(field=>{
    const fieldExists=field==='date'
      ?!!document.getElementById('ef_date_date')
      :!!document.getElementById(`ef_${field}`);
    if(!fieldExists) return;
    const value=getFormValue(field);
    draft[field]=value;
  });
  editingDraft=draft;
}

function captureAddDraftForNavigation(){
  if(document.getElementById('expForm')?.style.display==='block') captureEditingDraft();
}

function hasPendingAddDraft(){
  return !!expState.l1||!!(editingDraft&&Object.keys(editingDraft).length);
}

function changeEntryCategory(){
  if(addMode!=='expense'||!expState.l1) return;
  captureEditingDraft();
  if(expState.l3) expState.l3=null;
  else if(expState.l2) expState.l2=null;
  else expState.l1=null;
  document.getElementById('expForm').style.display='none';
  document.getElementById('expTotal').textContent='₹'+(Number(editingDraft?.price||editingDraft?.amount)||0).toLocaleString('en-IN');
  renderExpDrillDown();
  toast('Choose the new category');
}

function parseBulkGroceryItems(text, category){
  return String(text||'').split('\n').map(line=>line.trim()).filter(Boolean).map(line=>{
    const parts=line.split(',').map(part=>part.trim());
    const price=positiveNumber(parts[parts.length-1]);
    const unit=parts.length>=3?parts[parts.length-2]:'pcs';
    const qty=parts.length>=4?parts[parts.length-3]:'1';
    const name=parts.length>=4?parts.slice(0,-3).join(', ').trim():parts[0]||'';
    return {
      name,
      qty:isValidPositiveNumber(qty)?qty:'1',
      unit:Object.prototype.hasOwnProperty.call(UNIT_LABELS,unit)?unit:'pcs',
      price,
      category
    };
  }).filter(item=>item.name&&item.price>0);
}

function getBulkGroceryDraftItems(meta){
  if(Array.isArray(editingDraft?.bulkRows)&&editingDraft.bulkRows.length) return editingDraft.bulkRows;
  const source=editingDraft?.bulkItems||'';
  const parsed=parseBulkGroceryItems(source,meta?.groceryCategory||'Other');
  return parsed.length?parsed:[{name:'',qty:'1',unit:'pcs',price:0,category:meta?.groceryCategory||'Other'}];
}

function buildBulkGroceryRow(item={}){
  const activeUnit=String(item.unit||'pcs');
  const unitOptions=UNITS.includes(activeUnit)?UNITS:[...UNITS,activeUnit];
  return `
    <div class="bulk-grocery-row" data-bulk-row>
      <input class="bulk-name" type="text" placeholder="Item name" value="${safeText(item.name||'')}" list="bulkGrocerySuggestions" data-input-action="grocery-name-and-bulk" data-change-action="grocery-catalog-name"/>
      <input class="bulk-qty" type="number" min="0" step="0.01" placeholder="Qty" value="${safeText(item.qty||'1')}" data-input-action="update-grocery-bulk-amount"/>
      <select class="bulk-unit" data-change-action="update-grocery-bulk-amount">
        ${unitOptions.map(unit=>`<option value="${safeText(unit)}"${activeUnit===unit?' selected':''}>${safeText(unitOptionLabel(unit))}</option>`).join('')}
      </select>
      <input class="bulk-price" type="text" inputmode="decimal" data-money-input placeholder="₹ Price" value="${safeText(window.MoneyNestMoney.formatMoneyInput(item.price||''))}" data-input-action="update-grocery-bulk-amount"/>
      <button type="button" class="bulk-row-remove" data-action="remove-bulk-grocery-row" aria-label="Remove item"><span class="material-symbols-rounded">close</span></button>
    </div>`;
}

function buildBulkGroceryRows(meta){
  return getBulkGroceryDraftItems(meta).map(item=>buildBulkGroceryRow(item)).join('');
}

function readBulkGroceryDraftRows(){
  return [...document.querySelectorAll('#bulkGroceryRows [data-bulk-row]')].map(row=>({
    name:row.querySelector('.bulk-name')?.value||'',
    qty:row.querySelector('.bulk-qty')?.value||'',
    unit:row.querySelector('.bulk-unit')?.value||'pcs',
    price:row.querySelector('.bulk-price')?.value||''
  }));
}

function readBulkGroceryRows(){
  return [...document.querySelectorAll('[data-bulk-row]')].map(row=>({
    name:row.querySelector('.bulk-name')?.value.trim()||'',
    qty:isValidPositiveNumber(row.querySelector('.bulk-qty')?.value)?row.querySelector('.bulk-qty')?.value:'1',
    unit:row.querySelector('.bulk-unit')?.value||'pcs',
    price:positiveNumber(row.querySelector('.bulk-price')?.value)
  })).filter(item=>item.name||item.price>0);
}

function syncBulkGroceryTextarea(){
  const hidden=document.getElementById('ef_bulkItems');
  if(!hidden) return [];
  const items=readBulkGroceryRows();
  hidden.value=items.map(item=>`${item.name}, ${item.qty||'1'}, ${item.unit||'pcs'}, ${item.price||0}`).join('\n');
  return items;
}

function setBulkGroceryRowsFromText(text){
  const rows=document.getElementById('bulkGroceryRows');
  const hidden=document.getElementById('ef_bulkItems');
  if(hidden) hidden.value=text||'';
  if(!rows) return;
  const meta=getEntryMeta();
  const items=parseBulkGroceryItems(text,meta?.groceryCategory||'Other');
  rows.innerHTML=(items.length?items:[{name:'',qty:'1',unit:'pcs',price:''}]).map(item=>buildBulkGroceryRow(item)).join('');
  updateGroceryBulkAmount();
}

function addBulkGroceryRow(){
  const rows=document.getElementById('bulkGroceryRows');
  if(!rows) return;
  syncBulkGroceryTextarea();
  rows.insertAdjacentHTML('beforeend',buildBulkGroceryRow({name:'',qty:'1',unit:'pcs',price:''}));
  updateGroceryBulkAmount();
  rows.querySelector('[data-bulk-row]:last-child .bulk-name')?.focus();
}

function removeBulkGroceryRow(btn){
  const rows=document.getElementById('bulkGroceryRows');
  const row=btn?.closest('[data-bulk-row]');
  if(!rows||!row) return;
  if(rows.querySelectorAll('[data-bulk-row]').length===1){
    row.querySelectorAll('input').forEach(input=>input.value=input.classList.contains('bulk-qty')?'1':'');
  }else{
    row.remove();
  }
  updateGroceryBulkAmount();
}

function updateGroceryBulkAmount(){
  const meta=getEntryMeta();
  if(!meta) return;
  const rowItems=syncBulkGroceryTextarea();
  const text=document.getElementById('ef_bulkItems')?.value||'';
  const items=rowItems.length?rowItems.filter(item=>item.name&&item.price>0):parseBulkGroceryItems(text,meta.groceryCategory);
  const total=items.reduce((sum,item)=>sum+toPaise(item.price),0);
  document.getElementById('expTotal').textContent=fmt(total);
  const totalEl=document.getElementById('bulkGroceryTotal');
  if(totalEl) totalEl.textContent=fmt(total);
  const countEl=document.getElementById('bulkGroceryCount');
  if(countEl) countEl.textContent=`${items.length} item${items.length===1?'':'s'}`;
}

function defaultAccountId(){
  let last='';try{last=localStorage.getItem('gt_last_account')||'';}catch(error){/* ignore blocked storage */}
  return accounts.find(account=>account.id===last&&!account.archived)?.id||accounts.find(account=>!account.archived)?.id||'';
}
function accountFieldHtml(field,label,asSelect=false,includeInput=true){
  const record=getEditingRecord();
  const selected=editingDraft?.[field]||record?.[field]||defaultAccountId();
  const available=accounts.filter(account=>!account.archived||account.id===record?.[field]);
  if(asSelect){
    const options=available.map(account=>`<option value="${safeText(account.id)}"${account.id===selected?' selected':''}>${safeText(account.name)}${account.archived?' (archived)':''}${field==='toAccountId'&&account.type==='credit_card'?' · Pay card bill':''}</option>`).join('');
    return `<div class="f"><label for="ef_${field}">${label}</label><select class="fi" id="ef_${field}">${options}</select></div>`;
  }
  return `<div class="f"><label>${label}</label>${includeInput?`<input type="hidden" id="ef_${field}" value="${safeText(selected)}">`:''}<div class="chips">${available.map(account=>`<button type="button" class="chip py entry-chip${account.id===selected?' on':''}" data-field="${field}" data-group="[data-field=&quot;${field}&quot;]" data-value="${safeText(account.id)}">${safeText(account.name)}${account.archived?' (archived)':''}</button>`).join('')}</div>${available.length?'':'<p class="small-note">Add an account in Settings first.</p>'}</div>`;
}
function bankPaymentFieldHtml(){
  const record=getEditingRecord();
  const accountId=editingDraft?.accountId||record?.accountId||defaultAccountId();
  const current=editingDraft?.payMode||(record?.accountId===accountId?record?.payMode:'')||'UPI';
  const options=['UPI','Debit Card'];
  if(!options.includes(current)) options.push(current);
  return `<div id="bankPaymentSection" hidden><div class="f"><label>Payment method</label><input type="hidden" id="ef_payMode" value="${safeText(current)}"><div class="chips">${options.map(option=>`<button type="button" class="chip py entry-chip${option===current?' on':''}" data-field="payMode" data-group="[data-field=&quot;payMode&quot;]" data-value="${safeText(option)}"${!['UPI','Debit Card'].includes(option)?' data-legacy-bank-payment':''}>${safeText(option)}</button>`).join('')}</div></div></div>`;
}
function syncBankPaymentOptions(accountChanged=false){
  const section=document.getElementById('bankPaymentSection');
  if(!section)return;
  const accountId=getFormValue('accountId');
  const isBank=accountById(accountId)?.type==='bank';
  section.hidden=!isBank;
  const legacy=section.querySelector('[data-legacy-bank-payment]');
  if(legacy) legacy.hidden=accountId!==getEditingRecord()?.accountId;
  if(isBank&&(accountChanged||legacy?.hidden)&&!['UPI','Debit Card'].includes(getFormValue('payMode'))) setEntryChip('payMode','UPI');
}
function setTransferKind(kind){
  const field=document.getElementById('ef_transferKind');
  if(!field) return;
  field.value=kind;
  document.querySelectorAll('[data-transfer-kind]').forEach(button=>{
    const selected=button.dataset.transferKind===kind;
    button.classList.toggle('on',selected);
    button.setAttribute('aria-pressed',String(selected));
  });
  document.querySelectorAll('[data-person-transfer-field]').forEach(element=>element.hidden=kind==='own');
  document.querySelectorAll('[data-own-transfer-field]').forEach(element=>element.hidden=kind!=='own');
}

function findLastEntryForMeta(meta){
  if(!meta)return null;
  const byNewest=(a,b)=>(safeTime(b.datetime)||0)-(safeTime(a.datetime)||0);
  if(meta.type==='income'){
    const cat=getFormValue('incomeCategory')||INCOME_CATEGORIES[0];
    const match=[...incomes].filter(i=>i.category===cat).sort(byNewest)[0];
    return match?{type:'income',record:match,label:`Repeat last: ${fmt(match.amount)}`}:null;
  }
  if(meta.isGrocery){
    const match=[...purchases].filter(p=>isSamePurchasePath(p,meta)).sort(byNewest)[0];
    if(!match)return null;
    const firstItem=match.items?.[0];
    return {type:'purchase',record:match,label:`Repeat last: ${firstItem?.name?`${firstItem.name} · `:''}${fmt(match.total)}`};
  }
  if(meta.type==='expense'){
    const match=[...expenses].filter(e=>isSameExpensePath(e,meta)).sort(byNewest)[0];
    return match?{type:'expense',record:match,label:`Repeat last: ${fmt(match.amount)}`}:null;
  }
  return null;
}
function applyRepeatLastEntry(){
  const meta=getEntryMeta();
  const found=findLastEntryForMeta(meta);
  if(!found)return;
  const rec=found.record;
  if(found.type==='income'){
    setFormValue('amount',fromPaise(rec.amount));
    if(rec.accountId)setFormValue('accountId',rec.accountId);
    if(rec.notes)setFormValue('notes',rec.notes);
  }else if(found.type==='purchase'){
    const it=rec.items?.[0];
    if(it&&groceryEntryMode!=='bulk'){
      if(it.name)setFormValue('itemName',it.name);
      if(it.qty)setFormValue('qty',it.qty);
      if(it.unit)setFormValue('unit',it.unit);
      if(it.price)setFormValue('price',fromPaise(it.price));
    }
    if(rec.store)setFormValue('store',rec.store);
    if(rec.accountId)setFormValue('accountId',rec.accountId);
    if(rec.paidBy)setFormValue('paidBy',rec.paidBy);
    if(rec.notes)setFormValue('notes',rec.notes);
  }else{
    setFormValue('amount',fromPaise(rec.amount));
    if(rec.accountId)setFormValue('accountId',rec.accountId);
    if(rec.paidBy)setFormValue('paidBy',rec.paidBy);
    if(rec.notes)setFormValue('notes',rec.notes);
    ['liters','odometer','hospital','medicine','warranty','merchant','recipient','customName'].forEach(f=>{
      if(rec[f]!==undefined&&rec[f]!=='')setFormValue(f,rec[f]);
    });
  }
  updateLiveFuelStats();
  toast('Filled from last entry — review and save');
}
function showExpForm(){
  const form=document.getElementById('expForm');
  const fieldsEl=document.getElementById('expFormFields');
  const meta=getEntryMeta();
  if(!meta) return;
  const fields=getLeafFields(meta);
  const dateFieldHtml=!meta.isGrocery&&fields.includes('date')?buildFieldHtml('date',meta):'';
  const baseFields=meta.isGrocery
    ?fields.filter(field=>field==='date')
    :fields.filter(field=>STANDARD_ENTRY_FIELDS.includes(field)&&field!=='date'&&field!=='notes'&&field!=='payMode'&&field!=='paidBy');
  const notesField=fields.includes('notes')?['notes']:[];
  const groceryExtraFields=getGroceryExtraFields(meta);
  const transferKind=editingDraft?.transferKind||getEditingRecord()?.kind||'person';
  const isVehicleFuel=meta.type==='expense'&&meta.l1==='Vehicle'&&meta.l2==='Fuel';
  const extraEntryFields=fields.filter(field=>!STANDARD_ENTRY_FIELDS.includes(field)&&field!=='notes').reduce((html,field,index,list)=>{
    if(isVehicleFuel&&field==='liters') return `${html}<div class="add-field-pair">${buildFieldHtml('liters',meta)}${buildFieldHtml('odometer',meta)}</div>`;
    if(isVehicleFuel&&field==='odometer') return html;
    const fieldHtml=meta.type==='transfer'&&['direction','personName','transferFrom','transferTo'].includes(field)
      ?`<div data-person-transfer-field${transferKind==='own'?' hidden':''}>${buildFieldHtml(field,meta)}</div>`
      :buildFieldHtml(field,meta);
    return html+fieldHtml;
  },'');
  const groceryModeBlock=meta.isGrocery?`
    <div class="f">
      <label>Entry Mode</label>
      <div class="chips">
        <div class="chip md${groceryEntryMode==='normal'?' on':''}" data-action="set-grocery-mode" data-mode="normal">Single Item</div>
        <div class="chip md${groceryEntryMode==='bulk'?' on':''}" data-action="set-grocery-mode" data-mode="bulk">Bulk Entry</div>
      </div>
    </div>`:'';
  const groceryStore=editingDraft?.store||(
    editingEntry?.type==='purchase'
    ?getValidStoreName(getEditingRecord()?.store)
    :selSt
  );
  const groceryHeaderBlock=meta.isGrocery?`
    <div class="f">
      <label>Store</label>
      <input type="hidden" id="ef_store" value="${safeText(groceryStore)}"/>
      <div class="chips">
        ${STORES.map(store=>`<button type="button" class="chip sub g-store-chip entry-chip${store===groceryStore?' on':''}" data-field="store" data-group=".g-store-chip" data-value="${safeText(store)}">${safeText(store)}</button>`).join('')}
      </div>
    </div>
    ${buildDateTimeFieldHtml('date', editingDraft?.date || (editingEntry?.type==='purchase' ? getEditingRecord()?.datetime : new Date()))}
    ${accountFieldHtml('accountId','Account')}${bankPaymentFieldHtml()}
    ${buildFieldHtml('paidBy',meta)}
  `:'';
  const nonExpenseIntro=meta.type==='transfer'?`<div class="f"><label>Transfer type</label><input type="hidden" id="ef_transferKind" value="${safeText(transferKind)}"/><div class="chips"><button type="button" class="chip md${transferKind==='person'?' on':''}" data-transfer-kind="person" aria-pressed="${transferKind==='person'}" data-action="set-transfer-kind" data-kind="person">With a person</button><button type="button" class="chip md${transferKind==='own'?' on':''}" data-transfer-kind="own" aria-pressed="${transferKind==='own'}" data-action="set-transfer-kind" data-kind="own">Between my accounts</button></div><div class="transfer-accounting-note">Own-account transfers do not count as income or spending.</div></div>`:'';
  const groceryFieldsBlock=meta.isGrocery?(
    groceryEntryMode==='bulk'
      ?`
        <div class="f">
          <label>Items</label>
          <div class="bulk-grocery-card">
            <div class="bulk-grocery-head">
              <div>
                <div class="bulk-grocery-title">Quick bill entry</div>
                <div class="bulk-grocery-helper" id="bulkGroceryCount">0 items</div>
              </div>
              <div class="bulk-grocery-total" id="bulkGroceryTotal">₹0</div>
            </div>
            <div class="bulk-grocery-rows" id="bulkGroceryRows">
              ${buildBulkGroceryRows(meta)}
            </div>
            <button type="button" class="bulk-add-row" data-action="add-bulk-grocery-row">+ Add Item</button>
            <textarea id="ef_bulkItems" style="display:none">${safeText(editingDraft?.bulkItems||'')}</textarea>
            ${buildSuggestionOptions('bulkGrocerySuggestions',uniqueSuggestions([...groceryCatalogSuggestions(),...getPastExpenseSuggestions('itemName',meta),...(SUGG[meta.groceryCategory]||[])]))}
            <div class="bulk-grocery-helper">Enter item name, quantity, unit and price. Total updates automatically.</div>
          </div>
        </div>`
      :`
        <div class="f">
          <label>Items</label>
          <div class="grocery-items-surface">
            ${buildGroceryFieldsHtml(groceryExtraFields,meta)}
          </div>
        </div>`
  ):'';
  fieldsEl.innerHTML=`
    ${nonExpenseIntro}
    ${meta.type==='transfer'?`<input type="hidden" id="ef_accountId" value="${safeText(editingDraft?.accountId||getEditingRecord()?.accountId||defaultAccountId())}"/><div data-own-transfer-field${transferKind!=='own'?' hidden':''}>${accountFieldHtml('fromAccountId','From',true)}${accountFieldHtml('toAccountId','To',true)}</div>`:''}
    ${meta.isGrocery?groceryHeaderBlock:''}
    ${dateFieldHtml}
    ${groceryModeBlock}
    ${meta.isGrocery?'':baseFields.map(field=>buildFieldHtml(field,meta)).join('')}
    ${(!meta.isGrocery&&meta.type==='expense')?`${accountFieldHtml('accountId','Account')}${bankPaymentFieldHtml()}${buildFieldHtml('paidBy',meta)}`:''}
    ${meta.type==='income'?accountFieldHtml('accountId','Account'):''}
    ${groceryFieldsBlock||(!meta.isGrocery?extraEntryFields:'')}
    ${notesField.map(field=>buildFieldHtml(field,meta)).join('')}
  `;
  if(meta.type==='income' && !editingEntry){
    setFormValue('incomeCategory',INCOME_CATEGORIES[0]);
  }
  if(meta.type==='transfer' && !editingEntry){
    setFormValue('transferFrom',TRANSFER_CHANNELS[0]);
    setFormValue('transferTo',TRANSFER_CHANNELS[1]||TRANSFER_CHANNELS[0]);
    setFormValue('direction','Sent');
  }
  if(editingDraft){
    Object.entries(editingDraft).forEach(([field,value])=>setFormValue(field,value));
  }
  syncBankPaymentOptions();
  const saveBtn=document.getElementById('expSaveBtn');
  if(saveBtn && !editingEntry && !duplicatingEntry){
    setEntrySaveButtonLabel(meta.type==='income'
      ?'Save Income'
      :meta.type==='transfer'
        ?'Save Transfer'
        :'Save Entry');
  }
  if(groceryEntryMode==='bulk') updateGroceryBulkAmount();
  if(!editingEntry){
    const repeatMatch=findLastEntryForMeta(meta);
    if(repeatMatch&&!document.getElementById('repeatLastChipRow')){
      fieldsEl?.insertAdjacentHTML('afterbegin',`<div class="repeat-last-chip-row" id="repeatLastChipRow"><button type="button" class="repeat-last-chip" data-action="repeat-last-entry">${iconHtml('history')}<span>${safeText(repeatMatch.label)}</span></button></div>`);
    }
  }
  if(meta.type==='expense'&&meta.l1==='Vehicle'&&meta.leafName==='Fuel'){
    const odoGroup=document.getElementById('ef_odometer')?.closest?.('.f')||document.getElementById('ef_liters')?.closest?.('.f');
    if(odoGroup&&!document.getElementById('fuelLiveStats')){
      odoGroup.insertAdjacentHTML('afterend','<div id="fuelLiveStats" class="fuel-live-stats" aria-live="polite" hidden></div>');
    }
    updateLiveFuelStats();
  }
  form.style.display='block';
  const categoryBreadcrumb=document.getElementById('expBreadcrumb');
  if(meta.type==='expense'&&expState.l1&&categoryBreadcrumb&&!categoryBreadcrumb.querySelector('.add-breadcrumb-change')) categoryBreadcrumb.insertAdjacentHTML('beforeend',`<button type="button" class="add-breadcrumb-change" data-action="change-entry-category" aria-label="Back" title="Back">${iconHtml('chevron_left')}</button>`);
}

function updateLiveFuelStats(){
  const box=document.getElementById('fuelLiveStats');
  if(!box)return;
  const amount=positiveNumber(getFormValue('amount'));
  const liters=positiveNumber(getFormValue('liters'));
  const odoRaw=String(getFormValue('odometer')||'').replace(/,/g,'').trim();
  const odo=odoRaw!==''&&Number.isFinite(Number(odoRaw))?Number(odoRaw):null;
  const chips=[];
  if(amount>0&&liters>0){
    chips.push(`<span>Price: <strong>₹${(amount/liters).toFixed(2)} / L</strong></span>`);
  }
  if(odo!==null&&liters>0){
    const currentId=editingEntry?.type==='expense'?editingEntry.id:null;
    const prev=expenses
      .filter(e=>e.id!==currentId&&e.category==='Vehicle'&&(e.leaf==='Fuel'||e.subcategory==='Fuel')&&e.odometer!==undefined&&e.odometer!=='')
      .map(e=>({odo:Number(String(e.odometer).replace(/,/g,'')),time:safeTime(e.datetime)||0}))
      .filter(e=>Number.isFinite(e.odo)&&e.odo<odo)
      .sort((a,b)=>b.time-a.time||b.odo-a.odo)[0];
    if(prev){
      const dist=odo-prev.odo;
      if(dist>0){
        chips.push(`<span>Mileage: <strong>${(dist/liters).toFixed(1)} km/L</strong> (${dist.toLocaleString('en-IN')} km)</span>`);
      }
    }
  }
  box.hidden=!chips.length;
  box.innerHTML=chips.join('<span>·</span>');
}
function clearEntryValidationErrors(scope=document.getElementById('expForm')){
  if(!scope)return;
  scope.querySelectorAll('.field-invalid').forEach(el=>el.classList.remove('field-invalid'));
  scope.querySelectorAll('.entry-field-error').forEach(el=>el.remove());
  scope.querySelectorAll('[aria-invalid="true"]').forEach(el=>el.removeAttribute('aria-invalid'));
}
function showEntryFieldError(field,message){
  const form=document.getElementById('expForm');
  const el=document.getElementById(`ef_${field}`)||document.getElementById(field);
  const group=el?.closest?.('.f')||el?.closest?.('.bulk-grocery-section')||form;
  if(group){
    group.classList.add('field-invalid');
    const existing=group.querySelector('.entry-field-error');
    if(existing)existing.remove();
    const note=document.createElement('p');
    note.className='entry-field-error';
    note.setAttribute('role','alert');
    note.textContent=message;
    group.appendChild(note);
    group.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  if(el){
    el.setAttribute('aria-invalid','true');
    if(typeof el.focus==='function'&&el.type!=='hidden')el.focus();
  }
  toast(message);
}
async function saveUnifiedEntry(){
  clearEntryValidationErrors();
  const meta=getEntryMeta();
  if(!meta){toast(addMode==='expense'?'Choose a category first':'Fill the form');return;}
  const date=getFormValue('date');
  if(!date){
    showEntryFieldError('date','Enter a valid date and time (hh:mm AM/PM).');
    return;
  }
  const oldRecord=getEditingRecord();
  const selectedAccount=accountById(getFormValue('accountId'));
  const kind=meta.type==='transfer'?(getFormValue('transferKind')||'person'):null;
  if(kind!=='own'&&(!selectedAccount||(selectedAccount.archived&&(!editingEntry||oldRecord?.accountId!==selectedAccount.id)))){showEntryFieldError('accountId','Choose an active account.');return;}
  if(meta.type==='transfer'&&kind!=='own'&&!['Sent','Receive'].includes(getFormValue('direction'))){showEntryFieldError('direction','Choose whether this transfer was sent or received.');return;}
  const payMode=meta.type==='expense'&&selectedAccount?.type==='bank'?getFormValue('payMode')||'UPI':oldRecord?.accountId===selectedAccount?.id&&oldRecord?.payMode?oldRecord.payMode:accountLegacyMode(selectedAccount);
  const paidBy=getFormValue('paidBy').trim();
  const notes=getFormValue('notes');
  const extraFields=getLeafFields(meta).reduce((acc,field)=>{
    if(STANDARD_ENTRY_FIELDS.includes(field)) return acc;
    const value=getFormValue(field);
    if(value!=='') acc[field]=value;
    return acc;
  },{});
  let amount=toPaise(meta.isGrocery&&groceryEntryMode!=='bulk'
    ?positiveNumber(getFormValue('price'))
    :positiveNumber(getFormValue('amount')));

  const previousEntries={purchases:[...purchases],expenses:[...expenses],incomes:[...incomes],transfers:[...transfers],groceryItems,reminders:[...reminders]};
  if(meta.type==='income'){
    if(!amount){showEntryFieldError('amount','Enter an amount greater than 0.');return;}
    const incomeRecord=queuePendingUpsert('income',{
      id:editingEntry?.type==='income'?editingEntry.id:uid(),
      datetime:date,
      category:getFormValue('incomeCategory')||INCOME_CATEGORIES[0],
      accountId:selectedAccount.id,
      amount,
      notes
    });
    if(editingEntry?.type==='income') incomes=incomes.map(i=>i.id===editingEntry.id?incomeRecord:i);
    else incomes.push(incomeRecord);
  }else if(meta.type==='transfer'){
    if(!amount){showEntryFieldError('amount','Enter an amount greater than 0.');return;}
    const fromAccount=accountById(getFormValue('fromAccountId'));
    const toAccount=accountById(getFormValue('toAccountId'));
    const unchangedMergedTransfer=editingEntry?.type==='transfer'&&oldRecord?.kind==='own'&&oldRecord.fromAccountId===fromAccount?.id&&oldRecord.toAccountId===toAccount?.id;
    if(kind==='own'&&(!fromAccount||!toAccount||(fromAccount.id===toAccount.id&&!unchangedMergedTransfer))){showEntryFieldError('toAccountId','Choose two different accounts.');return;}
    if(kind==='own'&&((fromAccount.archived&&(!editingEntry||oldRecord?.fromAccountId!==fromAccount.id))||(toAccount.archived&&(!editingEntry||oldRecord?.toAccountId!==toAccount.id)))){showEntryFieldError('fromAccountId','Choose active accounts.');return;}
    const from=kind==='own'?(oldRecord?.kind==='own'&&oldRecord.fromAccountId===fromAccount.id?oldRecord.from:(fromAccount.type==='bank'?'Account':accountLegacyMode(fromAccount))):(selectedAccount.type==='bank'?'Account':accountLegacyMode(selectedAccount));
    const to=kind==='own'?(oldRecord?.kind==='own'&&oldRecord.toAccountId===toAccount.id?oldRecord.to:(toAccount.type==='bank'?'Account':accountLegacyMode(toAccount))):getFormValue('transferTo')||TRANSFER_CHANNELS[1]||TRANSFER_CHANNELS[0];
    const transferRecord=queuePendingUpsert('transfer',{
      id:editingEntry?.type==='transfer'?editingEntry.id:uid(),
      datetime:date,
      amount,
      kind,
      ...(kind==='own'?{fromAccountId:fromAccount.id,toAccountId:toAccount.id}:{accountId:selectedAccount.id}),
      from,
      to,
      direction:kind==='own'?'':getFormValue('direction')||'Sent',
      personName:kind==='own'?'':getFormValue('personName'),
      notes
    });
    if(editingEntry?.type==='transfer') transfers=transfers.map(t=>t.id===editingEntry.id?transferRecord:t);
    else transfers.push(transferRecord);
  }else if(meta.isGrocery){
    let items=[];
    if(groceryEntryMode==='bulk'){
      items=parseBulkGroceryItems(document.getElementById('ef_bulkItems')?.value||'',meta.groceryCategory).map(item=>({
        id:uid(),
        name:item.name,
        category:meta.groceryCategory,
        qty:String(item.qty||'1'),
        unit:String(item.unit||'pcs'),
        price:toPaise(item.price)
      }));
      amount=items.reduce((sum,item)=>sum+item.price,0);
      if(!items.length){showEntryFieldError('bulkGroceryRows','Add at least one item with a price greater than 0.');return;}
    }else{
      if(!amount){showEntryFieldError('price','Enter a price greater than 0.');return;}
      const itemName=extraFields.itemName||meta.leafName;
      const qty=extraFields.qty||'1';
      const unit=extraFields.unit||'pcs';
      if(!isValidPositiveNumber(qty)){showEntryFieldError('qty','Enter a quantity greater than 0.');return;}
      items=[{
        id:uid(),
        name:itemName,
        category:meta.groceryCategory,
        qty:String(qty),
        unit:String(unit),
        price:amount
      }];
    }
    if(!amount){showEntryFieldError('price','Enter a price greater than 0.');return;}
    const linkedItems=window.MoneyNestGrocery.linkItems(groceryItems,items,uid);
    groceryItems=linkedItems.catalog;
    items=linkedItems.lines;
    const purchaseRecord=queuePendingUpsert('purchase',{
      id:(editingEntry&&(editingEntry.type==='purchase'||editingEntry.type==='expense'))?editingEntry.id:uid(),
      datetime:date,
      store:getValidStoreName(getFormValue('store')||selSt),
      payMode,
      accountId:selectedAccount.id,
      paidBy,
      total:amount,
      notes,
      sourceCategory:meta.l1,
      sourceSubcategory:meta.l2,
      sourceLeaf:meta.leafName,
      entryDetails:{...extraFields,...(extraFields.price!==undefined?{price:amount}:{}),entryMode:groceryEntryMode},
      items
    });
    if(editingEntry?.type==='purchase'){
      purchases=purchases.map(p=>p.id===editingEntry.id?purchaseRecord:p);
    }else if(editingEntry?.type==='expense'){
      expenses=expenses.filter(e=>e.id!==editingEntry.id);
      purchases.push(purchaseRecord);
    }else{
      purchases.push(purchaseRecord);
    }
  }else{
    if(!amount){showEntryFieldError('amount','Enter an amount greater than 0.');return;}
    const isTopLevelLeaf=!!(meta.l1&&!meta.l2&&!meta.l3&&meta.node?.fields);
    const expenseRecord=queuePendingUpsert('expense',{
      id:(editingEntry&&(editingEntry.type==='expense'||editingEntry.type==='purchase'))?editingEntry.id:uid(),
      datetime:date,
      category:meta.l1||'Others',
      subcategory:isTopLevelLeaf?'':(meta.l2||'Misc'),
      leaf:isTopLevelLeaf?'':(meta.l3||meta.l2||meta.leafName||'Misc'),
      amount,
      payMode,
      accountId:selectedAccount.id,
      paidBy,
      notes,
      ...extraFields
    });
    if(editingEntry?.type==='expense'){
      expenses=expenses.map(e=>e.id===editingEntry.id?expenseRecord:e);
    }else if(editingEntry?.type==='purchase'){
      purchases=purchases.filter(p=>p.id!==editingEntry.id);
      expenses.push(expenseRecord);
    }else{
      expenses.push(expenseRecord);
    }
  }

  const confirmedReminder=pendingRecurringReminderId?reminders.find(item=>item.id===pendingRecurringReminderId&&item.kind):null;
  if(confirmedReminder){
    const nextDate=nextReminderDate(confirmedReminder);
    reminders=reminders.map(item=>item.id===confirmedReminder.id?{...item,dueDate:nextDate}:item);
    if(!window.MoneyNestLocalStore.validReminders(reminders)){({purchases,expenses,incomes,transfers,groceryItems,reminders}=previousEntries);toast('Could not advance the recurring entry date');return;}
  }
  const actionLabel=editingEntry?'Entry updated':confirmedReminder?'Recurring entry confirmed':'Entry saved';
  if(!persistLocalChange()){
    ({purchases,expenses,incomes,transfers,groceryItems,reminders}=previousEntries);
    return;
  }
  pendingRecurringReminderId=null;
  try{localStorage.setItem('gt_last_account',kind==='own'?getFormValue('fromAccountId'):selectedAccount.id);}catch(error){/* ignore blocked storage */}
  delete addModeDrafts[addMode];
  editingDraft=null;
  resetExpPath();
  document.getElementById('expTotal').textContent='₹0';
  _buildPriceCache();
  renderDash();
  renderGroceries();
  renderHist();
  renderSessions();
  updateHdr('off');
  toast(actionLabel);
}

async function delExpense(id){
  if(!(await requestConfirmModal({title:'Delete expense?',message:'You can undo this for 5 seconds after deleting.',confirmLabel:'Delete',danger:true})))return;
  const previousExpenses=expenses;
  expenses=expenses.filter(e=>e.id!==id);
  if(!persistLocalChange()){expenses=previousExpenses;return;}
  if(editingEntry?.type==='expense'&&editingEntry.id===id) resetExpPath();
  renderDash();
  renderHist();
  renderSessions();
  updateHdr('off');
  toastWithAction('Expense deleted','Undo',()=>{
    expenses=previousExpenses;
    if(!persistLocalChange())return;
    renderDash();
    renderHist();
    renderSessions();
    updateHdr('off');
    toast('Expense restored');
  },5000);
}
async function delIncome(id){
  if(!(await requestConfirmModal({title:'Delete income?',message:'You can undo this for 5 seconds after deleting.',confirmLabel:'Delete',danger:true})))return;
  const previousIncomes=incomes;
  incomes=incomes.filter(i=>i.id!==id);
  if(!persistLocalChange()){incomes=previousIncomes;return;}
  if(editingEntry?.type==='income'&&editingEntry.id===id) resetExpPath();
  renderDash();
  renderSessions();
  updateHdr('off');
  toastWithAction('Income deleted','Undo',()=>{
    incomes=previousIncomes;
    if(!persistLocalChange())return;
    renderDash();
    renderSessions();
    updateHdr('off');
    toast('Income restored');
  },5000);
}
async function delTransfer(id){
  if(!(await requestConfirmModal({title:'Delete transfer?',message:'You can undo this for 5 seconds after deleting.',confirmLabel:'Delete',danger:true})))return;
  const previousTransfers=transfers;
  transfers=transfers.filter(t=>t.id!==id);
  if(!persistLocalChange()){transfers=previousTransfers;return;}
  if(editingEntry?.type==='transfer'&&editingEntry.id===id) resetExpPath();
  renderDash();
  renderSessions();
  updateHdr('off');
  toastWithAction('Transfer deleted','Undo',()=>{
    transfers=previousTransfers;
    if(!persistLocalChange())return;
    renderDash();
    renderSessions();
    updateHdr('off');
    toast('Transfer restored');
  },5000);
}

function cancelEdit(){
  resetExpPath();
  toast('Edit cancelled');
}
function startEdit(id,type='purchase',duplicate=false,templateRecord=null){
  addModeDrafts={};
  editingDraft=null;
  duplicatingEntry=false;
  favoriteSourceRecord=null;
  const record=templateRecord||(type==='expense'
    ?expenses.find(x=>x.id===id)
    :type==='income'
      ?incomes.find(x=>x.id===id)
      :type==='transfer'
        ?transfers.find(x=>x.id===id)
        :purchases.find(x=>x.id===id));
  if(!record)return;
  if(duplicate&&type==='purchase'&&new Set((record.items||[]).map(item=>normalizeGroceryCategoryName(item.category||'')).filter(Boolean)).size>1){
    toast('This purchase has multiple item categories. Add a new entry instead.',5000);
    return;
  }
  addMode=(type==='income')?'income':(type==='transfer'?'transfer':'expense');
  goTab('add',document.getElementById('navAdd'));
  favoriteSourceRecord=templateRecord;
  editingEntry={type,id};
  if(type==='purchase'){
    const itemCategory=normalizeGroceryCategoryName(record.items?.[0]?.category||record.store||'Other');
    const purchasePath=normalizeExpensePathParts(record.sourceCategory||'Groceries',record.sourceSubcategory||itemCategory,record.sourceLeaf||itemCategory);
    expState={
      l1:purchasePath.category,
      l2:purchasePath.subcategory,
      l3:purchasePath.leaf
    };
    groceryEntryMode=record.items&&record.items.length>1?'bulk':'normal';
    renderExpDrillDown();
    setFormValue('date',safeTime(record.datetime)===null?'':record.datetime);
    setFormValue('payMode',record.payMode||PAYS[1]||'Cash');
    setFormValue('notes',record.notes||'');
    if(groceryEntryMode==='bulk'){
      const bulkText=(record.items||[]).map(it=>`${it.name||''}, ${it.qty||'1'}, ${it.unit||'pcs'}, ${fromPaise(it.price||0)}`).join('\n');
      setBulkGroceryRowsFromText(bulkText);
    }else{
      const item=record.items?.[0]||{};
      setFormValue('itemName',item.name||record.sourceLeaf||itemCategory);
      setFormValue('qty',item.qty||'1');
      setFormValue('unit',item.unit||'pcs');
      setFormValue('price',fromPaise(item.price||record.total||0));
      syncExpTotal(fromPaise(item.price||record.total||0));
    }
    showEditBanner('Editing expense entry');
  }else if(type==='expense'){
    const expensePath=normalizeExpensePathParts(record.category||'Others',record.subcategory||record.leaf||'Misc',record.leaf&&record.leaf!==record.subcategory?record.leaf:null);
    expState={
      l1:expensePath.category||'Others',
      l2:expensePath.subcategory||null,
      l3:expensePath.leaf||null
    };
    renderExpDrillDown();
    setFormValue('date',safeTime(record.datetime)===null?'':record.datetime);
    setFormValue('payMode',record.payMode||PAYS[1]||'Cash');
    setFormValue('notes',record.notes||'');
    setFormValue('amount',fromPaise(record.amount||0));
    ['liters','odometer','recipient','warranty','merchant','hospital','medicine','customName'].forEach(field=>setFormValue(field,record[field]||''));
    syncExpTotal(fromPaise(record.amount||0));
    showEditBanner('Editing expense entry');
  }else if(type==='income'){
    renderExpDrillDown();
    setFormValue('date',safeTime(record.datetime)===null?'':record.datetime);
    setFormValue('amount',fromPaise(record.amount||0));
    setFormValue('incomeCategory',record.category||INCOME_CATEGORIES[0]);
    setFormValue('notes',record.notes||'');
    syncExpTotal(fromPaise(record.amount||0));
    showEditBanner('Editing income entry');
  }else if(type==='transfer'){
    renderExpDrillDown();
    setFormValue('date',safeTime(record.datetime)===null?'':record.datetime);
    setFormValue('amount',fromPaise(record.amount||0));
    setFormValue('transferFrom',record.from||TRANSFER_CHANNELS[0]);
    setFormValue('transferTo',record.to||TRANSFER_CHANNELS[1]||TRANSFER_CHANNELS[0]);
    setFormValue('direction',record.direction||'');
    setFormValue('personName',record.personName||'');
    setFormValue('notes',record.notes||'');
    syncExpTotal(fromPaise(record.amount||0));
    showEditBanner('Editing transfer entry');
  }
  if(duplicate){
    setFormValue('date',toLocalDateTimeValue(new Date()));
    captureEditingDraft();
    editingEntry=null;
    duplicatingEntry=true;
    favoriteSourceRecord=null;
    showEditBanner('Duplicating entry — review before saving');
  }
  window.scrollTo(0,0);
  toast(duplicate?'Review and save the copy':'Editing entry');
}

function getFieldHistorySuggestions(input){
  try{
    return JSON.parse(decodeURIComponent(input.dataset.historySuggestions||'[]'));
  }catch(_err){
    return [];
  }
}
function getFieldHistoryList(input){
  return input.closest('.field-history-wrap')?.querySelector('.field-history-list');
}
function hideFieldHistorySuggestions(exceptInput=null){
  document.querySelectorAll('.field-history-list').forEach(list=>{
    if(exceptInput && list===getFieldHistoryList(exceptInput)) return;
    list.classList.remove('on');
    list.replaceChildren();
  });
}
function renderFieldHistorySuggestions(input){
  const list=getFieldHistoryList(input);
  if(!list) return;
  const query=String(input.value||'').trim().toLowerCase();
  list.replaceChildren();
  if(!query){
    list.classList.remove('on');
    return;
  }
  const queryWords=query.split(/\s+/).filter(Boolean);
  const matches=getFieldHistorySuggestions(input)
    .map((item,index)=>{
      const value=String(item||'').trim();
      const normalized=value.toLowerCase();
      const words=normalized.split(/[^a-z0-9]+/).filter(Boolean);
      if(!value||!queryWords.every(word=>normalized.includes(word))) return null;
      const score=normalized.startsWith(query)?0
        :words.some(word=>word.startsWith(query))?1
          :queryWords.every(word=>words.some(candidate=>candidate.startsWith(word)))?2
            :3;
      return {value,score,index};
    })
    .filter(Boolean)
    .sort((first,second)=>first.score-second.score||first.index-second.index)
    .slice(0,8)
    .map(match=>match.value);
  if(!matches.length){
    list.classList.remove('on');
    return;
  }
  matches.forEach(value=>{
    const option=document.createElement('button');
    option.type='button';
    option.className='field-history-option';
    option.dataset.suggestValue=value;
    option.textContent=value;
    list.appendChild(option);
  });
  list.classList.add('on');
}
function selectFieldHistorySuggestion(button){
  const input=button.closest('.field-history-wrap')?.querySelector('[data-history-suggest="1"]');
  if(!input) return;
  input.value=button.dataset.suggestValue||'';
  input.dispatchEvent(new Event('input',{bubbles:true}));
  hideFieldHistorySuggestions();
  input.focus();
}
document.addEventListener('click',e=>{
  document.querySelectorAll('.acl').forEach(l=>{
    if(!l.parentElement?.contains(e.target)) l.style.display='none';
  });
  const chipBtn=e.target.closest('.entry-chip');
  if(chipBtn){
    setEntryChip(chipBtn.dataset.field||'',chipBtn.dataset.value||'',chipBtn.dataset.group||'');
  }
  const historyOption=e.target.closest('.field-history-option');
  if(historyOption){
    selectFieldHistorySuggestion(historyOption);
    return;
  }
  if(!e.target.closest('.field-history-wrap')){
    hideFieldHistorySuggestions();
  }
});
document.addEventListener('input',e=>{
  const input=e.target.closest('[data-history-suggest="1"]');
  if(input) renderFieldHistorySuggestions(input);
});
document.addEventListener('focusin',e=>{
  const input=e.target.closest('[data-history-suggest="1"]');
  if(input) renderFieldHistorySuggestions(input);
});

function wrapSwipeCard(id, txType, txId, innerHtml){
  return `<div class="swipe-wrap" data-swipe-id="${safeText(id)}">
    <div class="swipe-bg left"><button class="swipe-btn" data-action="swipe-edit" data-tx-type="${safeText(txType)}" data-tx-id="${safeText(txId)}">Edit</button></div>
    <div class="swipe-bg right"><button class="swipe-btn" data-action="swipe-delete" data-tx-type="${safeText(txType)}" data-tx-id="${safeText(txId)}">Delete</button></div>
    <div class="swipe-card">${innerHtml}</div>
  </div>`;
}

function initSwipeCards(scope){
  const root=scope||document;
  root.querySelectorAll('.swipe-wrap').forEach(wrap=>{
    if(wrap.dataset.swipeWired==='1') return;
    wrap.dataset.swipeWired='1';
    const card=wrap.querySelector('.swipe-card');
    if(!card) return;
    let startX=0;
    let currentX=0;
    let dragging=false;
    const limit=84;
    const reset=()=>{
      wrap.dataset.swipeOpen='0';
      card.style.transition='transform .18s ease';
      card.style.transform='translateX(0px)';
      setTimeout(()=>{ card.style.transition=''; },180);
    };
    const open=(dir)=>{
      wrap.dataset.swipeOpen='1';
      wrap.dataset.lastSwipeAt=String(Date.now());
      card.style.transition='transform .18s ease';
      card.style.transform=`translateX(${dir==='right'?limit:-limit}px)`;
      setTimeout(()=>{ card.style.transition=''; },180);
    };
    const pointX=e=>('touches' in e && e.touches.length ? e.touches[0].clientX : e.clientX);
    const onStart=e=>{
      startX=pointX(e);
      currentX=startX;
      dragging=true;
      card.style.transition='none';
    };
    const onMove=e=>{
      if(!dragging) return;
      currentX=pointX(e);
      const dx=Math.max(-limit,Math.min(limit,currentX-startX));
      card.style.transform=`translateX(${dx}px)`;
    };
    const onEnd=()=>{
      if(!dragging) return;
      dragging=false;
      const dx=currentX-startX;
      if(dx>56) open('right');
      else if(dx<-56) open('left');
      else reset();
    };
    card.addEventListener('touchstart',onStart,{passive:true});
    card.addEventListener('touchmove',onMove,{passive:true});
    card.addEventListener('touchend',onEnd);
    card.addEventListener('mousedown',onStart);
    card.addEventListener('mousemove',onMove);
    card.addEventListener('mouseup',onEnd);
    card.addEventListener('mouseleave',onEnd);
    card.addEventListener('click',e=>{
      const transform=card.style.transform||'';
      const lastSwipeAt=parseInt(wrap.dataset.lastSwipeAt||'0',10);
      if(Date.now()-lastSwipeAt<320){
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if(transform && transform!=='translateX(0px)'){
        card.style.transform='translateX(0px)';
        wrap.dataset.swipeOpen='0';
        e.preventDefault();
        e.stopPropagation();
      }
    });
  });
}

function getSessionCategoryFilterType(mode='Expense'){
  return mode==='Income'?'income':mode==='Transfer'?'transfer':'expense';
}
function entryMatchesSessionCategoryFilter(entry, categoryFilter){
  const key=String(categoryFilter?.key||'').trim();
  const label=String(categoryFilter?.label||key).trim();
  const candidates=[key,label].filter(Boolean);
  if(!candidates.length) return true;
  const matchesValue=value=>candidates.includes(String(value||'').trim());
  if(entry.type==='purchase'){
    const p=entry.record||{};
    const rootPath=getPurchasePath(p);
    return matchesValue(p.sourceLeaf)
      || matchesValue(p.sourceSubcategory)
      || matchesValue(p.sourceCategory)
      || matchesValue(rootPath.category)
      || matchesValue(getCategoryLabel(rootPath.category))
      || (p.items||[]).some(it=>{
        const path=getPurchasePath(p,it.category);
        return matchesValue(it.category)
          || matchesValue(getPurchaseItemCategoryLabel(p,it))
          || matchesValue(path.category)
          || matchesValue(getCategoryLabel(path.category))
          || matchesValue(getCategoryLabel(path.category,path.subcategory))
          || matchesValue(getCategoryLabel(path.category,path.subcategory,path.leaf));
      });
  }
  if(entry.type==='expense'){
    const e=entry.record||{};
    const labels=getExpenseDisplayPath(e);
    const norm=normalizeExpensePathParts(e.category,e.subcategory,e.leaf);
    return matchesValue(e.leaf)||matchesValue(e.subcategory)||matchesValue(e.category)
      || matchesValue(labels.leaf)||matchesValue(labels.subcategory)||matchesValue(labels.category)
      || matchesValue(norm.category)||matchesValue(getCategoryLabel(norm.category))
      || matchesValue(getCategoryLabel(norm.category,norm.subcategory))
      || matchesValue(getCategoryLabel(norm.category,norm.subcategory,norm.leaf));
  }
  if(entry.type==='income') return matchesValue(entry.record?.category);
  const t=entry.record||{};
  return matchesValue(`${t.from||''} → ${t.to||''}`.trim())
    || matchesValue(t.direction)
    || matchesValue(transferCategoryKey(t,isTransferReceive(t)?'Transfer Receive':'Transfer Sent'));
}
function toggleTransactionFilters(){
  const panel=document.getElementById('txFilterSheet');
  const button=document.getElementById('txFilterToggle');
  if(!panel||!button) return;
  const opening=panel.hidden;
  panel.hidden=!opening;
  button.setAttribute('aria-expanded',String(opening));
  button.setAttribute('aria-label',opening?'Hide filters':'Show filters');
}

function renderSessions(){
  const c=document.getElementById('sessContainer');
  const raw=getCombinedEntriesForMonth(sessionCursor);
  const accountFilterEl=document.getElementById('txAccountFilter');
  const selectedAccountFilter=accountFilterEl?.value||'';
  if(accountFilterEl){accountFilterEl.innerHTML=`<option value="">All accounts</option>${accounts.map(account=>`<option value="${safeText(account.id)}">${safeText(account.name)}${account.archived?' (archived)':''}</option>`).join('')}`;accountFilterEl.value=selectedAccountFilter;}
  const accountFilter=accountFilterEl?.value||'';
  const q=(document.getElementById('txSearch')?.value||'').trim().toLowerCase();
  renderPaidByFilterOptions();
  const paidByFilter=document.getElementById('txPaidByFilter')?.value||'';
  const filterEl=document.getElementById('txFilter');
  let filter=(filterEl?.value||'all').toLowerCase();
  const categoryFilterType=sessionCategoryFilter?getSessionCategoryFilterType(sessionCategoryFilter.mode):'';
  if(sessionCategoryFilter && categoryFilterType && filter==='all'){
    filter=categoryFilterType;
    if(filterEl){filterEl.value=categoryFilterType;if(typeof syncCustomSelect==='function')syncCustomSelect(filterEl);}
  }
  if(sessionCategoryFilter && (filter==='all' || (categoryFilterType && filter!==categoryFilterType))){
    sessionCategoryFilter=null;
  }
  const activeCategoryFilter=sessionCategoryFilter&&getSessionCategoryFilterType(sessionCategoryFilter.mode)===filter
    ?sessionCategoryFilter
    :null;
  const filtered=raw.filter(entry=>{
    if(sessionDateFilter&&(safeTime(entry.datetime)===null||!sameDay(new Date(entry.datetime),sessionDateFilter))) return false;
    if(!entryMatchesUiFilter(entry,filter)) return false;
    if(accountFilter&&![entry.record.accountId,entry.record.fromAccountId,entry.record.toAccountId].includes(accountFilter)) return false;
    if(activeCategoryFilter&&!entryMatchesSessionCategoryFilter(entry,activeCategoryFilter)) return false;
    if(!entryMatchesPaidByFilter(entry,paidByFilter)) return false;
    if(!q) return true;
    if(entry.type==='purchase'){
      const p=entry.record;
      const hay=[
        p.store,
        p.payMode,
        p.paidBy,
        p.notes,
        p.sourceCategory,
        p.sourceSubcategory,
        p.sourceLeaf,
        ...(p.items||[]).flatMap(it=>[it.name,it.category,it.unit])
      ].join(' ').toLowerCase();
      return hay.includes(q);
    }
    if(entry.type==='expense'){
      const e=entry.record;
      const labels=getExpenseDisplayPath(e);
      const hay=[e.category,e.subcategory,e.leaf,e.payMode,e.paidBy,e.notes,labels.category,labels.subcategory,labels.leaf,e.recipient,e.customName,e.merchant,e.hospital,e.medicine].join(' ').toLowerCase();
      return hay.includes(q);
    }
    if(entry.type==='income'){
      const i=entry.record;
      return [i.category,i.notes].join(' ').toLowerCase().includes(q);
    }
    const t=entry.record;
    return [t.direction,t.personName,t.from,t.to,t.notes].join(' ').toLowerCase().includes(q);
  });
  const categoryLabel=activeCategoryFilter?.label||activeCategoryFilter?.key||'';
  const dateLabel=sessionDateFilter?.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})||'';
  const countSuffix=[categoryLabel,dateLabel].filter(Boolean).map(safeText).join(' · ');
  const filterBannerEl=document.getElementById('sessionFilterBanner');
  if(filterBannerEl){
    filterBannerEl.classList.toggle('on',!!activeCategoryFilter||!!sessionDateFilter);
    filterBannerEl.innerHTML=[
      activeCategoryFilter?`<span>Filtered by <strong>${safeText(categoryLabel)}</strong></span><button type="button" data-action="clear-session-category-filter"><span class="material-symbols-rounded" aria-hidden="true">close</span>Clear</button>`:'',
      sessionDateFilter?`<span>Entries for <strong>${safeText(dateLabel)}</strong></span><button type="button" data-action="clear-session-date-filter"><span class="material-symbols-rounded" aria-hidden="true">close</span>Clear date</button>`:''
    ].filter(Boolean).join('');
  }
  const countEl=document.getElementById('sessCount');
  if(countEl) countEl.textContent=`${filtered.length} transaction${filtered.length!==1?'s':''}${countSuffix?` · ${countSuffix}`:''}`;
  const titleEl=document.getElementById('sessionMonthTitle');
  const countTopEl=document.getElementById('sessionMonthCount');
  if(titleEl) titleEl.textContent=sessionCursor.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
  if(countTopEl) countTopEl.textContent=`${filtered.length} transaction${filtered.length!==1?'s':''}${countSuffix?` · ${countSuffix}`:''}`;
  const txIncome=filtered.reduce((sum,entry)=>sum+entryIncomeAmount(entry),0);
  const txExpense=filtered.reduce((sum,entry)=>sum+entryExpenseAmount(entry),0);
  const txNet=txIncome-txExpense;
  const txIncomeEl=document.getElementById('txIncome');
  const txExpenseEl=document.getElementById('txExpense');
  const txNetEl=document.getElementById('txNet');
  if(txIncomeEl) txIncomeEl.textContent=fmt(txIncome);
  if(txExpenseEl) txExpenseEl.textContent=fmt(txExpense);
  if(txNetEl) txNetEl.textContent=fmt(txNet);
  scheduleMoneyFit();
  if(txIncomeEl) txIncomeEl.style.color='var(--income)';
  if(txExpenseEl) txExpenseEl.style.color='var(--expense)';
  if(txNetEl) txNetEl.style.color=txNet<0?'var(--expense)':'var(--income)';
  if(!filtered.length){c.innerHTML='<div class="empty">No transactions in this range</div>';return;}
  const groups={};
  filtered.forEach(entry=>{
    const dk=new Date(entry.datetime).toLocaleDateString('en-IN',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});
    if(!groups[dk]) groups[dk]=[];
    groups[dk].push(entry);
  });
  c.innerHTML=Object.entries(groups).map(([date,ps])=>`
    <section class="session-day-card">
    <div class="sdate session-date-divider"><span class="material-symbols-rounded" aria-hidden="true">calendar_month</span><strong>${safeText(date)}</strong><span class="session-date-dot"></span></div>
    <div class="session-day-transactions">
    ${ps.map(entry=>entry.type==='purchase'?(()=>{
      const p=entry.record;
      const purchasePath=getPurchasePath(p,p.items?.[0]?.category);
      const purchaseIcon=getExpenseIcon(purchasePath.category,purchasePath.subcategory,purchasePath.leaf);
      const categoryLabel=getCategoryLabel(purchasePath.category);
      const subcategoryLabel=getCategoryLabel(purchasePath.category,purchasePath.subcategory);
      const leafLabel=getCategoryLabel(purchasePath.category,purchasePath.subcategory,purchasePath.leaf);
      const title=getSessionPurchaseTitle(p,leafLabel||subcategoryLabel||categoryLabel);
      return wrapSwipeCard(`sess-${p.id}`,'purchase',p.id,sessionTransactionCard({
        kind:'purchase',
        detailType:'purchase',
        id:p.id,
        title,
        icon:purchaseIcon,
        label:leafLabel||subcategoryLabel||categoryLabel||title,
        amount:p.total,
        datetime:p.datetime,
        metaHtml:sessionAccountIcon(p)+sessionPaymentChip(p.payMode,p.paidBy)+sessionAccountText(p),
        amountTone:'expense'
      }));
    })():entry.type==='expense'?(()=>{
      const e=entry.record;
      const labels=getExpenseDisplayPath(e);
      const icon=getExpenseIcon(e.category,e.subcategory,e.leaf);
      const titleLabel=labels.leaf||labels.subcategory||labels.category;
      const title=getSessionExpenseTitle(e,titleLabel);
      return wrapSwipeCard(`sess-${e.id}`,'expense',e.id,sessionTransactionCard({
        kind:'expense',
        detailType:'expense',
        id:e.id,
        title,
        icon,
        label:titleLabel||title,
        amount:e.amount,
        datetime:e.datetime,
        metaHtml:sessionAccountIcon(e)+sessionPaymentChip(e.payMode,e.paidBy)+sessionAccountText(e),
        amountTone:'expense'
      }));
    })():entry.type==='income'?(()=>{
      const i=entry.record;
      const incomeMeta=i.notes?`<span class="session-tx-meta session-tx-note">${safeText(i.notes)}</span>`:'';
      return wrapSwipeCard(`sess-${i.id}`,'income',i.id,sessionTransactionCard({
        kind:'income',
        detailType:'income',
        id:i.id,
        title:i.category||'Income',
        icon:INCOME_ICONS[i.category]||'account_balance_wallet',
        label:i.category||'Income',
        amount:i.amount,
        datetime:i.datetime,
        metaHtml:sessionAccountIcon(i)+incomeMeta+sessionAccountText(i),
        amountPrefix:'+',
        amountTone:'income'
      }));
    })():(()=>{
      const t=entry.record;
      return wrapSwipeCard(`sess-${t.id}`,'transfer',t.id,sessionTransactionCard({
        kind:'transfer',
        detailType:'transfer',
        id:t.id,
        title:t.kind==='own'?'Between my accounts':`${t.direction||'Transfer'} ${t.personName||'Transfer'}`.trim(),
        icon:'swap_horiz',
        label:t.direction||'Transfer',
        amount:t.amount,
        datetime:t.datetime,
        metaHtml:sessionAccountIcon(t)+sessionRouteChip(t)+sessionAccountText(t),
        amountPrefix:t.kind==='own'?'':isTransferReceive(t)?'+':'−',
        amountTone:t.kind==='own'?'transfer':isTransferReceive(t)?'income':'expense'
      }));
    })()).join('')}
    </div>
    </section>
  `).join('');
  initSwipeCards(c);
}

