// ====== SETTINGS: change these ======
const BKASH_NUMBER="01405262805";   // your bKash Payment/Personal number
const DELIVERY_FEE=60, FREE_ABOVE=1500;
// ====================================
const MENU=[
{n:"Kacchi Biryani",c:"Rice",p:380,e:"🍛",d:"Mutton and fragrant rice slow-cooked together."},
{n:"Chicken Morog Polao",c:"Rice",p:290,e:"🍗",d:"Buttery polao with roast chicken."},
{n:"Plain Khichuri",c:"Rice",p:180,e:"🥣",d:"Rice and lentils with ghee."},
{n:"Ilish Bhapa",c:"Fish",p:520,e:"🐟",d:"Hilsa steamed in mustard paste."},
{n:"Rui Kalia",c:"Fish",p:320,e:"🐠",d:"Rohu in a spicy onion and ginger gravy."},
{n:"Chingri Malai Curry",c:"Fish",p:460,e:"🍤",d:"Prawns in creamy coconut milk."},
{n:"Beef Bhuna",c:"Curry",p:340,e:"🥩",d:"Slow-cooked beef with roasted spices."},
{n:"Chicken Roast",c:"Curry",p:250,e:"🍖",d:"Sweet and mild Dhaka classic."},
{n:"Shobji Bhaji",c:"Curry",p:140,e:"🥦",d:"Seasonal vegetables stir-fried."},
{n:"Bhapa Pitha",c:"Sweets",p:120,e:"🍡",d:"Steamed rice cake with date molasses."},
{n:"Firni",c:"Sweets",p:110,e:"🍮",d:"Chilled rice pudding with cardamom."},
{n:"Lassi",c:"Drinks",p:90,e:"🥛",d:"Thick sweet yogurt drink."},
{n:"Borhani",c:"Drinks",p:80,e:"🧃",d:"Spiced mint yogurt drink."},
{n:"Masala Tea",c:"Drinks",p:50,e:"🍵",d:"Hot milk tea with ginger."}];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let cart={};try{cart=JSON.parse(localStorage.getItem("sk-cart")||"{}")}catch(e){}
let cat="All",q="";
const cats=["All",...new Set(MENU.map(m=>m.c))];
const price=n=>MENU.find(m=>m.n===n).p;

// split headline into animated words
$$("[data-split]").forEach(h=>{h.innerHTML=h.textContent.split(" ").map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`).join(" ")});

// toast
let tt;function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>el.classList.remove("on"),2200)}

// menu
function tabs(){$("#tabs").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("")}
function dishes(){
  const list=MENU.filter(m=>(cat==="All"||m.c===cat)&&m.n.toLowerCase().includes(q));
  $("#dishes").innerHTML=list.length?list.map((m,i)=>`<article class="dish glass" style="animation-delay:${i*.04}s"><span class="e">${m.e}</span><h3>${m.n}</h3><p>${m.d}</p><div class="row"><b>৳${m.p}</b><button class="add" data-add="${m.n}">+ Add</button></div></article>`).join(""):`<p class="empty">No dish found.</p>`;
}
$("#search").oninput=e=>{q=e.target.value.toLowerCase().trim();dishes()};

// 3D tilt on dish cards
$("#dishes").addEventListener("mousemove",e=>{
  const c=e.target.closest(".dish");if(!c)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`;
});
$("#dishes").addEventListener("mouseout",e=>{const c=e.target.closest(".dish");if(c)c.style.transform=""});

// cart
function totals(){
  const sub=Object.keys(cart).reduce((s,k)=>s+price(k)*cart[k],0);
  const delivery=document.querySelector('[name=otype]:checked')?.value==="delivery"&&sub>0&&sub<FREE_ABOVE?DELIVERY_FEE:0;
  return{sub,delivery,total:sub+delivery};
}
function render(){
  const ks=Object.keys(cart);
  $("#items").innerHTML=ks.length?ks.map(k=>`<li><span>${k}<br><small>৳${price(k)} each</small></span><span class="q"><button data-m="${k}" aria-label="Less">−</button>${cart[k]}<button data-p="${k}" aria-label="More">+</button></span></li>`).join(""):"<li><small>Your cart is empty. Add something tasty.</small></li>";
  const t=totals();
  $("#sub").textContent=t.sub;$("#fee").textContent=t.delivery?"৳"+t.delivery:(t.sub?"Free":"৳0");$("#total").textContent=t.total;
  $("#cartCount").textContent=ks.reduce((s,k)=>s+cart[k],0);
  localStorage.setItem("sk-cart",JSON.stringify(cart));
}
function bump(){const b=$("#cartBtn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset.c){cat=t.dataset.c;tabs();dishes()}
  if(t.dataset.add){cart[t.dataset.add]=(cart[t.dataset.add]||0)+1;render();bump();toast(t.dataset.add+" added")}
  if(t.dataset.p){cart[t.dataset.p]++;render()}
  if(t.dataset.m){if(--cart[t.dataset.m]<=0)delete cart[t.dataset.m];render()}
});
const drawer=$("#drawer"),scrim=$("#scrim");
function openCart(o){drawer.classList.toggle("open",o);scrim.classList.toggle("on",o);drawer.setAttribute("aria-hidden",!o)}
$("#cartBtn").onclick=()=>openCart(true);$("#closeCart").onclick=()=>openCart(false);scrim.onclick=()=>openCart(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape")openCart(false)});

// nav, theme, scroll effects
$("#burger").onclick=()=>$("#nav").classList.toggle("show");
$("#nav").onclick=()=>$("#nav").classList.remove("show");
const root=document.documentElement;
const saved=localStorage.getItem("sk-theme");if(saved)root.dataset.theme=saved;
const setIcon=()=>$("#theme").textContent=root.dataset.theme==="light"?"☀️":"🌙";setIcon();
$("#theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="light"?"dark":"light";localStorage.setItem("sk-theme",root.dataset.theme);setIcon()};
addEventListener("scroll",()=>{
  const h=document.documentElement;
  $("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
  $("#top").classList.toggle("small",h.scrollTop>40);
},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));

// stat counters
$$("[data-count]").forEach(el=>{
  const end=+el.dataset.count;let t0;
  const step=t=>{t0=t0||t;const p=Math.min((t-t0)/1500,1);el.textContent=Math.floor(end*(1-Math.pow(1-p,3))).toLocaleString()+(p===1&&end>1000?"+":"");if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
});

// checkout
const dlg=$("#dlg"),of=$("#ordForm");
$("#bkNum").textContent=BKASH_NUMBER;
function sync(){
  const t=totals(),bk=of.pay.value==="bkash",del=of.otype.value==="delivery";
  $("#bkBox").hidden=!bk;$("#addrWrap").hidden=!del;$("#bkWrap").hidden=of.otype.value!=="dinein";$("#loginHint").hidden=!!user();
  $("#bkAmt").textContent=t.total;$("#payTot").textContent=t.total;render();
}
$("#checkout").onclick=()=>{
  if(!Object.keys(cart).length){toast("Add at least one dish first");return}
  openCart(false);of.hidden=false;$("#done").hidden=true;$("#ordErr").textContent="";useBooking();sync();prefill();dlg.showModal();
};
of.addEventListener("change",sync);
$("#closeDlg").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
$("#copy").onclick=()=>{navigator.clipboard?.writeText(BKASH_NUMBER.replace(/\D/g,""));toast("bKash number copied")};
of.onsubmit=e=>{
  e.preventDefault();
  const bad=[],v=n=>of[n].value.trim(),ph=/^01\d{9}$/;
  if(!v("name"))bad.push("name");
  if(!ph.test(v("phone")))bad.push("phone");
  if(of.otype.value==="delivery"&&!v("addr"))bad.push("addr");
  if(of.otype.value==="dinein"&&v("bkid")&&!findBooking(v("bkid")))bad.push("bkid");
  if(of.pay.value==="bkash"){if(!ph.test(v("bknum")))bad.push("bknum");if(!/^[A-Za-z0-9]{8,12}$/.test(v("trx")))bad.push("trx")}
  ["name","phone","addr","bknum","trx","bkid"].forEach(n=>of[n].classList.toggle("bad",bad.includes(n)));
  if(bad.length){$("#ordErr").textContent="Please check the highlighted fields (phone: 01XXXXXXXXX, TrxID: 8 to 12 letters or digits, booking ID must exist).";return}
  const id="SK"+Date.now().toString().slice(-6);
  $("#oid").textContent=id;
  $("#dmsg").textContent=of.pay.value==="bkash"?"We will verify your bKash payment and confirm by phone.":"Please keep cash ready. We will call to confirm.";
  of.hidden=true;$("#done").hidden=false;
  saveOrder(id);activeBooking="";paintBanner();cart={};render();of.reset();
};
$("#closeDone").onclick=()=>{dlg.close();location.hash="#menu"};

// reservation
const rf=$("#resForm");rf.date.min=new Date().toISOString().split("T")[0];

tabs();dishes();render();

// ====== ACCOUNT (saved in this browser only, demo) ======
const getUsers=()=>{try{return JSON.parse(localStorage.getItem("sk-users")||"{}")}catch(e){return{}}};
const putUsers=u=>localStorage.setItem("sk-users",JSON.stringify(u));
let me=localStorage.getItem("sk-session")||"";
async function hash(s){
  try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+"sk-salt"));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
  catch(e){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return"x"+h}
}
const user=()=>getUsers()[me];
const initials=n=>n.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase()||"SK";
function paintUser(){
  const u=user();
  $("#acctName").textContent=u?u.name.split(" ")[0]:"Login";
}
const authDlg=$("#authDlg"),af=$("#authForm");
function authMode(m){
  const su=m==="signup";
  $("#nameWrap").hidden=!su;$("#confWrap").hidden=!su;
  $("#authTitle").textContent=su?"Create your account":"Welcome back";
  $("#authBtn").textContent=su?"Create account":"Login";
  $("#authErr").textContent="";
  af.pass.autocomplete=su?"new-password":"current-password";
}
$("#authTabs").addEventListener("change",e=>authMode(e.target.value));
$("#closeAuth").onclick=()=>authDlg.close();
authDlg.addEventListener("click",e=>{if(e.target===authDlg)authDlg.close()});
af.onsubmit=async e=>{
  e.preventDefault();
  const su=document.querySelector('[name=am]:checked').value==="signup";
  const name=af.name.value.trim(),phone=af.phone.value.trim(),pass=af.pass.value;
  const err=m=>$("#authErr").textContent=m;
  if(!/^01\d{9}$/.test(phone))return err("Enter a valid phone number like 01XXXXXXXXX.");
  if(pass.length<6)return err("Password must be at least 6 characters.");
  const users=getUsers(),h=await hash(pass);
  if(su){
    if(name.length<2)return err("Please enter your name.");
    if(pass!==af.conf.value)return err("Passwords do not match.");
    if(users[phone])return err("This phone number already has an account. Please login.");
    users[phone]={name,hash:h,since:new Date().toISOString(),orders:[]};putUsers(users);
    toast("Account created. Welcome, "+name.split(" ")[0]+"!");
  }else{
    if(!users[phone]||users[phone].hash!==h)return err("Wrong phone number or password.");
    toast("Welcome back, "+users[phone].name.split(" ")[0]+"!");
  }
  me=phone;localStorage.setItem("sk-session",me);af.reset();authDlg.close();paintUser();
};
const acctDlg=$("#acctDlg");
function openAcct(){
  const u=user();if(!u)return;
  $("#avatar").textContent=initials(u.name);
  $("#pName").textContent=u.name;$("#pPhone").textContent=me;
  $("#pSince").textContent="Member since "+new Date(u.since).toLocaleDateString(undefined,{month:"short",year:"numeric"});
  $("#pPts").textContent=u.orders.reduce((s,o)=>s+Math.floor(o.total/10),0);
  $("#editForm").name.value=u.name;
  renderOrders(u);renderBookings();
  if(!acctDlg.open)acctDlg.showModal();
}
$("#acctBtn").onclick=()=>{if(user())openAcct();else{authMode("login");document.querySelector('[name=am][value=login]').checked=true;authDlg.showModal()}};
$("#closeAcct").onclick=()=>acctDlg.close();
acctDlg.addEventListener("click",e=>{if(e.target===acctDlg)acctDlg.close()});
$("#editForm").onsubmit=e=>{
  e.preventDefault();const n=e.target.name.value.trim();if(n.length<2)return;
  const users=getUsers();users[me].name=n;putUsers(users);paintUser();openAcct();toast("Name updated");
};
$("#logout").onclick=()=>{me="";localStorage.removeItem("sk-session");acctDlg.close();paintUser();toast("Logged out")};
function prefill(){const u=user();if(!u)return;of.name.value=u.name;of.phone.value=me}
paintUser();

// ====== TABLE BOOKING + ORDER COMMENTS + REVIEWS ======
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TABLES=[{id:1,seats:2},{id:2,seats:2},{id:3,seats:4},{id:4,seats:4},{id:5,seats:4},{id:6,seats:6},{id:7,seats:6},{id:8,seats:10}];
const getBk=()=>{try{return JSON.parse(localStorage.getItem("sk-bookings")||"[]")}catch(e){return[]}};
const putBk=b=>localStorage.setItem("sk-bookings",JSON.stringify(b));
const findBooking=id=>getBk().find(b=>b.id.toLowerCase()===String(id).trim().toLowerCase());
const mins=t=>{const[a,b]=t.split(":");return +a*60+ +b};
let activeBooking="";
rf.table.innerHTML=TABLES.map(t=>`<option value="${t.id}">Table ${t.id} · ${t.seats} seats</option>`).join("");
const clash=(tb,date,time)=>getBk().some(x=>x.table==tb&&x.date===date&&Math.abs(mins(x.time)-mins(time))<90);
rf.onsubmit=e=>{
  e.preventDefault();let ok=true;
  ["name","phone","date","time"].forEach(f=>{const el=rf[f],bad=!el.value.trim()||(f==="phone"&&!/^01\d{9}$/.test(el.value.trim()));el.classList.toggle("bad",bad);if(bad)ok=false});
  const m=$("#resMsg"),act=$("#resAct");act.innerHTML="";
  if(!ok){m.textContent="Please fill all fields. Phone must look like 01XXXXXXXXX.";return}
  const guests=parseInt(rf.guests.value),tb=+rf.table.value,seats=TABLES.find(t=>t.id===tb).seats;
  if(guests>seats){m.textContent=`Table ${tb} has only ${seats} seats. Please choose a bigger table.`;return}
  const date=rf.date.value,time=rf.time.value;
  if(clash(tb,date,time)){
    const free=TABLES.filter(t=>t.seats>=guests&&!clash(t.id,date,time)).map(t=>"Table "+t.id);
    m.textContent=`Table ${tb} is already booked around that time. `+(free.length?`Free tables: ${free.join(", ")}.`:"No table is free then. Please try another time.");return
  }
  const bk={id:"BK"+Date.now().toString().slice(-5),name:rf.name.value.trim(),phone:rf.phone.value.trim(),date,time,guests:rf.guests.value,table:tb,user:me};
  const all=getBk();all.push(bk);putBk(all);
  m.textContent=`Booked! ID ${bk.id}: Table ${tb} for ${rf.guests.value} on ${date} at ${time}. Save this ID.`;
  act.innerHTML=`<button type="button" class="btn small" data-orderbk="${bk.id}">Order food for this table</button>`;
  toast("Table booked");rf.reset();
};
function paintBanner(){
  const b=activeBooking&&findBooking(activeBooking),el=$("#bkBanner");
  el.hidden=!b;
  if(b)el.innerHTML=`🪑 Ordering for <b>${b.id}</b> · Table ${b.table} · ${b.date} ${b.time} <button type="button" class="link" data-clearbk>Change</button>`;
}
function useBooking(){
  if(activeBooking){of.otype.value="dinein";of.bkid.value=activeBooking}
}
function renderBookings(){
  const list=getBk().filter(b=>b.user===me||b.phone===me);
  $("#mybk").innerHTML=list.length?list.map(b=>`<li><div><b>${b.id}</b> <small>Table ${b.table} · ${b.guests} guests</small></div><div class="ot"><span>${b.date} at ${b.time}${b.date<new Date().toISOString().split("T")[0]?" · Past":""}</span></div><div class="bkact"><button class="btn small" data-orderbk="${b.id}">Order for this table</button><button class="btn small ghost" data-cancelbk="${b.id}">Cancel</button></div></li>`).join(""):"<li><small>No bookings yet. Book a table from the Reserve section.</small></li>";
}
const typeName={delivery:"Delivery",pickup:"Pickup",dinein:"Dine in"};
function renderOrders(u){
  $("#orders").innerHTML=u.orders.length?u.orders.map(o=>{
    const got=o.status==="received",ft=o.type==="dinein"?"I finished my meal":"I received my order";
    const badge=`<span class="badge ${got?"ok":""}">${got?(o.type==="dinein"?"Completed":"Delivered"):"Placed"}</span>`;
    let rv;
    if(o.review)rv=`<div class="rv"><span class="stars">${"★".repeat(o.review.stars)}${"☆".repeat(5-o.review.stars)}</span> <small>${esc(o.review.text)}</small></div>`;
    else if(got)rv=`<details open><summary>Rate &amp; comment on this order</summary><select aria-label="Stars"><option value="5">★★★★★ Excellent</option><option value="4">★★★★ Good</option><option value="3">★★★ Okay</option><option value="2">★★ Poor</option><option value="1">★ Bad</option></select><textarea maxlength="300" rows="2" placeholder="How was your food and service?"></textarea><button type="button" class="btn small" data-subrev="${o.id}">Submit comment</button></details>`;
    else rv=`<div class="bkact"><button type="button" class="btn small" data-recv="${o.id}">${ft}</button></div><small>You can comment after you receive your order.</small>`;
    return `<li><div><b>${o.id}</b> ${badge} <small>${o.date}${o.type?" · "+typeName[o.type]:""}${o.bkid?" · "+esc(o.bkid):""}</small></div><small>${o.items.join(", ")}</small>${o.note?`<small>📝 ${esc(o.note)}</small>`:""}<div class="ot"><span>${o.pay==="bkash"?"bKash":"Cash"}</span><b>৳${o.total}</b></div>${rv}</li>`}).join(""):"<li><small>No orders yet. Your next order will show here.</small></li>";
}
function saveOrder(id){
  const u=user();if(!u)return;
  const users=getUsers(),t=totals();
  users[me].orders.unshift({id,date:new Date().toLocaleDateString(),items:Object.entries(cart).map(([k,v])=>v+"× "+k),total:t.total,pay:of.pay.value,type:of.otype.value,bkid:of.otype.value==="dinein"?of.bkid.value.trim():"",note:of.note.value.trim(),status:"placed"});
  putUsers(users);
}
// reviews shown on the site
const revBox=$("#revs"),revStatic=revBox.innerHTML;
function paintReviews(){
  let list=[];try{list=JSON.parse(localStorage.getItem("sk-reviews")||"[]")}catch(e){}
  revBox.innerHTML=revStatic+list.slice(0,6).map(r=>`<blockquote class="glass">${esc(r.text)}<span class="stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</span><cite>${esc(r.name)} · verified order</cite></blockquote>`).join("");
}
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset.orderbk){activeBooking=t.dataset.orderbk;paintBanner();acctDlg.close();histDlg.close();location.hash="#menu";toast("Add dishes, then checkout for dine in")}
  if(t.dataset.clearbk!==undefined){activeBooking="";paintBanner()}
  if(t.dataset.cancelbk){putBk(getBk().filter(b=>b.id!==t.dataset.cancelbk));if(activeBooking===t.dataset.cancelbk){activeBooking="";paintBanner()}renderBookings();toast("Booking cancelled")}
  if(t.dataset.subrev){
    const li=t.closest("li"),stars=+li.querySelector("select").value,text=li.querySelector("textarea").value.trim();
    if(text.length<3){toast("Please write a short comment");return}
    const users=getUsers(),o=users[me].orders.find(x=>x.id===t.dataset.subrev);
    o.review={stars,text};putUsers(users);
    let list=[];try{list=JSON.parse(localStorage.getItem("sk-reviews")||"[]")}catch(x){}
    list.unshift({name:users[me].name.split(" ")[0],stars,text});localStorage.setItem("sk-reviews",JSON.stringify(list.slice(0,30)));
    paintReviews();openHist();toast("Thanks for your comment!");
  }
});
paintReviews();paintBanner();

// ====== HISTORY BUTTON ======
const histDlg=$("#histDlg");
function openHist(){
  if(!user()){toast("Please login to see your history");authMode("login");document.querySelector('[name=am][value=login]').checked=true;authDlg.showModal();return}
  renderOrders(user());renderBookings();
  if(!histDlg.open)histDlg.showModal();
}
$("#histBtn").onclick=openHist;
$("#toHist").onclick=()=>{acctDlg.close();openHist()};
$("#closeHist").onclick=()=>histDlg.close();
histDlg.addEventListener("click",e=>{if(e.target===histDlg)histDlg.close()});
$("#histTabs").addEventListener("change",e=>{const o=e.target.value==="orders";$("#orders").hidden=!o;$("#mybk").hidden=o});
document.addEventListener("click",e=>{
  const id=e.target.dataset.recv;if(!id)return;
  const users=getUsers(),o=users[me].orders.find(x=>x.id===id);
  o.status="received";putUsers(users);openHist();toast("Thank you! You can now rate this order.");
});