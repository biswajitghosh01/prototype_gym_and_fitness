/* ══════════════════════════════════════════════════════════════
   PULSE — app.js
   ►►► CHANGE THIS NUMBER to your gym's WhatsApp number ◄◄◄
   Format: country code + number, digits only (no +, no spaces)
   Example India: 91 98765 43210  →  "919876543210"
   ══════════════════════════════════════════════════════════════ */
const WHATSAPP_NUMBER = "919876543210";
const STUDIO_NAME = "PULSE Gym & Fitness Studio";

/* ---------- DATA ---------- */
const PROGRAMS = [
  { name:"Iron Strength", cat:"Strength", tag:"Most popular", img:"photo-1526506118085-60ce8714f8c5", desc:"Barbell-first strength blocks. Squat, press, pull — get measurably stronger in 8 weeks.", time:"60 min", level:"All levels", cal:"~420 kcal" },
  { name:"Power HIIT", cat:"HIIT", tag:"🔥 Fat burn", hot:true, img:"photo-1518611012118-696072aa579a", desc:"35 minutes of intervals, sleds and sweat. Short, savage, stupidly effective.", time:"35 min", level:"Intermediate+", cal:"~550 kcal" },
  { name:"Sunrise Yoga", cat:"Mind & Body", img:"photo-1544367567-0f2fcb009e0b", desc:"Mobility, breathwork and flow to start the day right. Mats and chai on us after.", time:"50 min", level:"All levels", cal:"~180 kcal" },
  { name:"Boxing Lab", cat:"Combat", img:"photo-1583864697784-a0efc8379f70", desc:"Footwork, pads and conditioning with ex-competition boxers. Gloves provided.", time:"55 min", level:"All levels", cal:"~600 kcal" },
  { name:"Mobility & Core", cat:"Mind & Body", img:"photo-1571019613454-1cb2f99b2d8b", desc:"Fix your desk posture, bulletproof your back, unlock hips that forgot how.", time:"45 min", level:"Beginner friendly", cal:"~220 kcal" },
  { name:"Personal Training", cat:"Strength", tag:"1-on-1", img:"photo-1571731956672-f2b94d7dd0cb", desc:"A coach, a plan, a WhatsApp line straight to them. Maximum results, zero guessing.", time:"Flexible", level:"Personalised", cal:"Varies" },
  { name:"Spin & Sprint", cat:"HIIT", img:"photo-1558611848-73f7eb4001a1", desc:"Rhythm rides with hills, sprints and a playlist that won't let you coast.", time:"40 min", level:"All levels", cal:"~480 kcal" },
  { name:"Functional CrossTrain", cat:"Combat", img:"photo-1599058917212-d750089bc07e", desc:"Kettlebells, ropes, sleds, gymnastics conditioning. Varied daily, always fun.", time:"60 min", level:"Intermediate+", cal:"~520 kcal" },
  { name:"Weightlifting Club", cat:"Strength", img:"photo-1541534741688-6078c6bfb5c5", desc:"Olympic lifting technique coaching for serious lifters. Platforms always open.", time:"75 min", level:"Advanced", cal:"~380 kcal" },
];

const TRAINERS = [
  { name:"Arjun Mehta", role:"Head Coach · Strength", spec:"Powerlifting · 9 yrs", img:"photo-1567013127542-490d757e51fc", stars:"4.9 (312 clients)", wa:"Hi Coach Arjun! I want to get stronger. Can we talk about a plan?" },
  { name:"Sara Khan", role:"HIIT & Conditioning", spec:"Fat loss · Athletics", img:"photo-1594381898411-846e7d193883", stars:"4.9 (268 clients)", wa:"Hi Coach Sara! I'm interested in HIIT / fat-loss coaching. Can you guide me?" },
  { name:"Kabir Singh", role:"Boxing & Combat", spec:"Ex-competition boxer", img:"photo-1584466977773-e625c37cdd50", stars:"4.8 (194 clients)", wa:"Hi Coach Kabir! I want to try boxing classes. When can I start?" },
  { name:"Ananya Rao", role:"Yoga & Mobility", spec:"RYT-500 · Breathwork", img:"photo-1544367567-0f2fcb009e0b", stars:"5.0 (221 clients)", wa:"Hi Coach Ananya! I'd like to join sunrise yoga. Please share details." },
];

const PLANS = [
  { name:"Starter", monthly:1499, annual:999, billedM:"per month · cancel anytime", billedA:"₹11,988 / year · one payment", feats:["Full gym floor access (5 AM–11 PM)","1 group class / day","Locker & showers","PULSE app + workout logging","Free fitness assessment"], off:["Personal training sessions","Nutrition coaching"], cta:"Start with Starter", key:"pricing" },
  { name:"Pro", monthly:2499, annual:1666, featured:true, billedM:"per month · cancel anytime", billedA:"₹19,992 / year · one payment", feats:["Everything in Starter","Unlimited group classes","1 PT session / month","Monthly body-composition scan","WhatsApp coach support","Bring a friend Fridays"], off:["Custom nutrition meal plans"], cta:"Go Pro — most loved", key:"pricing" },
  { name:"Elite", monthly:3999, annual:2999, billedM:"per month · cancel anytime", billedA:"₹35,988 / year · one payment", feats:["Everything in Pro","4 PT sessions / month","Custom nutrition + meal plans","Priority class booking","Recovery zone & physio partner","No joining fee, ever"], off:[], cta:"Go Elite", key:"pricing" },
];

const SCHEDULE = {
  Mon:[["06:00","Sunrise Yoga","Ananya Rao","12 spots left"],["07:00","Iron Strength","Arjun Mehta","3 spots left"],["12:30","Mobility & Core","Ananya Rao","8 spots left"],["18:00","Power HIIT","Sara Khan","5 spots left"],["19:30","Boxing Lab","Kabir Singh","FULL"]],
  Tue:[["06:00","Spin & Sprint","Sara Khan","10 spots left"],["07:00","Functional CrossTrain","Arjun Mehta","6 spots left"],["12:30","Iron Strength","Arjun Mehta","9 spots left"],["18:00","Yoga Flow","Ananya Rao","14 spots left"],["19:30","Weightlifting Club","Kabir Singh","4 spots left"]],
  Wed:[["06:00","Sunrise Yoga","Ananya Rao","11 spots left"],["07:00","Power HIIT","Sara Khan","2 spots left"],["12:30","Mobility & Core","Ananya Rao","8 spots left"],["18:00","Iron Strength","Arjun Mehta","7 spots left"],["19:30","Boxing Lab","Kabir Singh","6 spots left"]],
  Thu:[["06:00","Spin & Sprint","Sara Khan","10 spots left"],["07:00","Functional CrossTrain","Arjun Mehta","5 spots left"],["12:30","Iron Strength","Arjun Mehta","9 spots left"],["18:00","Yoga Flow","Ananya Rao","12 spots left"],["19:30","Power HIIT","Sara Khan","8 spots left"]],
  Fri:[["06:00","Sunrise Yoga","Ananya Rao","9 spots left"],["07:00","Iron Strength","Arjun Mehta","4 spots left"],["12:30","Mobility & Core","Ananya Rao","10 spots left"],["18:00","Boxing Lab","Kabir Singh","6 spots left"],["19:30","Functional CrossTrain","Sara Khan","3 spots left"]],
  Sat:[["08:00","Weekend Warrior HIIT","Sara Khan","15 spots left"],["09:30","Iron Strength","Arjun Mehta","8 spots left"],["17:00","Open Mat Mobility","Ananya Rao","12 spots left"],["18:30","Boxing Lab","Kabir Singh","FULL"]],
  Sun:[["09:00","Long Slow Yoga","Ananya Rao","10 spots left"],["10:30","Family Functional","Arjun Mehta","7 spots left"],["17:00","Spin & Sprint","Sara Khan","9 spots left"]],
};

const STORIES = [
  { quote:"\"I joined for a week trial and stayed for two years. The coaches know my name, my numbers, and exactly when to push. Down 14 kg and deadlifting double bodyweight.\"", name:"Rohan Verma", detail:"Member since 2023 · Strength program", img:"https://randomuser.me/api/portraits/men/32.jpg", result:"−14 kg · +40 kg deadlift" },
  { quote:"\"As a total beginner I was terrified of gyms. PULSE fixed that in week one — WhatsApp check-ins, gentle coaching, zero judgement. Now I train 5× a week.\"", name:"Priya Sharma", detail:"Member since 2024 · HIIT + Yoga", img:"https://randomuser.me/api/portraits/women/44.jpg", result:"−9 kg · first pull-up ✓" },
  { quote:"\"The 6 AM crew is my second family. Sara texts me form videos between sessions. Booking a class takes ten seconds in my account. Best money I spend monthly.\"", name:"Daniel Mathew", detail:"Member since 2022 · CrossTrain", img:"https://randomuser.me/api/portraits/men/75.jpg", result:"+6 kg lean muscle" },
  { quote:"\"Postpartum, I needed patience and a plan. Ananya rebuilt my strength around my recovery — and my energy through the day is unrecognisable.\"", name:"Meera Nair", detail:"Member since 2024 · Yoga & Mobility", img:"https://randomuser.me/api/portraits/women/68.jpg", result:"Stronger core · zero pain" },
];

const TRANSFORMS = [
  { img:"photo-1517836357463-d25dfeac3438", label:"−12 kg in 5 months", who:"Fat-loss journey" },
  { img:"photo-1583454110551-21f2fa2afe61", label:"+5 kg muscle gained", who:"Strength program" },
  { img:"photo-1550345332-09e3ac987658", label:"First marathon finished", who:"Endurance coaching" },
  { img:"photo-1549060279-7e168fcee0c2", label:"−8% body fat", who:"Elite plan member" },
];

const WA_MESSAGES = {
  general:"Hi PULSE! 👋 I have a question about the gym.",
  trial:"Hi PULSE! 🎟️ I'd like to book my FREE 7-day trial. Please share the details.",
  pricing:"Hi PULSE! 💰 Please share membership prices and current offers.",
  discount:"Hi PULSE! Are there student / couple discounts available right now?",
  trainer:"Hi PULSE! 🧑‍🏫 I'd like to talk to a personal trainer about my goals.",
  tour:"Hi PULSE! 📍 I'd like to book a free studio tour. When works?",
  plan:"Hi PULSE! 💳 I'm interested in a membership plan. Please guide me.",
  member:()=>"Hi! This is {NAME} from PULSE. I have a question for my coach. 🙋",
};

/* ---------- HELPERS ---------- */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const inr = n => "₹" + n.toLocaleString("en-IN");
const imgURL = (id,w=900) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

function waLink(message){
  let msg = typeof message === "function" ? message() : message;
  const user = currentUser();
  if(user) msg = msg.replace("{NAME}", user.name.split(" ")[0]);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
function openWA(message){
  window.open(waLink(message), "_blank");
  toast("Opening WhatsApp… 💬", true);
}
let toastTimer;
function toast(text, wa=false){
  const t = $("#toast");
  t.textContent = text; t.className = "toast show" + (wa ? " wa" : "");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=> t.classList.remove("show"), 3200);
}

/* ══════════ AUTH (localStorage prototype) ══════════
   Production: replace with Firebase / Supabase / your backend.
   Passwords are hashed lightly here ONLY for prototype demo. */
const USERS_KEY = "pulse_users_v1";
const SESSION_KEY = "pulse_session_v1";
const BOOKINGS_KEY = email => "pulse_bookings_" + email;
const hash = s => { let h=0; for(const c of s) h=(h*31 + c.charCodeAt(0))>>>0; return "h"+h; };
const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
const saveUsers = u => localStorage.setItem(USERS_KEY, JSON.stringify(u));
const currentUser = () => { const em = localStorage.getItem(SESSION_KEY); return em ? getUsers().find(u=>u.email===em) || null : null; };
const getBookings = email => JSON.parse(localStorage.getItem(BOOKINGS_KEY(email)) || "[]");
const saveBookings = (email,b) => localStorage.setItem(BOOKINGS_KEY(email), JSON.stringify(b));

function refreshAuthUI(){
  const user = currentUser(), area = $("#authArea");
  if(user){
    area.innerHTML = `<button class="user-chip" onclick="openDashboard()"><span class="avatar">${user.name[0].toUpperCase()}</span>${user.name.split(" ")[0]} ▾</button>`;
  } else {
    area.innerHTML = `<button class="btn btn-ghost btn-sm" onclick="openAuth('login')">Log in</button><button class="btn btn-primary btn-sm" onclick="openAuth('signup')">Join now</button>`;
  }
  renderDashboard();
}

function openAuth(tab){
  if(currentUser()){ openDashboard(); return; }
  $("#authModal").classList.add("open");
  switchAuthTab(tab || "signup");
  document.body.style.overflow = "hidden";
}
function closeAuth(){ $("#authModal").classList.remove("open"); document.body.style.overflow = ""; }
function switchAuthTab(tab){
  const login = tab === "login";
  $("#tabLogin").classList.toggle("active", login);
  $("#tabSignup").classList.toggle("active", !login);
  $("#loginForm").classList.toggle("hidden", !login);
  $("#signupForm").classList.toggle("hidden", login);
  $("#loginErr").textContent = $("#signupErr").textContent = "";
}
$("#authModal").addEventListener("click", e => { if(e.target.id==="authModal") closeAuth(); });

$("#signupForm").addEventListener("submit", e => {
  e.preventDefault();
  const name=$("#sName").value.trim(), email=$("#sEmail").value.trim().toLowerCase(),
        phone=$("#sPhone").value.trim(), pass=$("#sPass").value, goal=$("#sGoal").value;
  const err=$("#signupErr");
  if(name.split(" ").length < 1 || name.length < 2) return err.textContent = "Please enter your full name.";
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return err.textContent = "Please enter a valid email.";
  if(phone.replace(/\D/g,"").length < 10) return err.textContent = "Please enter a valid WhatsApp number.";
  if(pass.length < 6) return err.textContent = "Password needs at least 6 characters.";
  const users = getUsers();
  if(users.some(u=>u.email===email)) return err.textContent = "Account already exists — log in instead.";
  users.push({ name, email, phone, pass:hash(pass), goal, plan:"Free trial week", joined:new Date().toISOString().slice(0,10), streak:1 });
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, email);
  closeAuth(); refreshAuthUI();
  toast(`Welcome to PULSE, ${name.split(" ")[0]}! 🎉 Your free week starts now.`);
  openDashboard();
  setTimeout(()=> openWA(`Hi PULSE! I'm ${name}. I just created my account — I'd like to activate my FREE trial week. My goal: ${goal}.`), 900);
});

$("#loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email=$("#lEmail").value.trim().toLowerCase(), pass=$("#lPass").value, err=$("#loginErr");
  const user = getUsers().find(u=>u.email===email);
  if(!user) return err.textContent = "No account found with that email. Create one first!";
  if(user.pass !== hash(pass)) return err.textContent = "Wrong password — try again.";
  localStorage.setItem(SESSION_KEY, email);
  closeAuth(); refreshAuthUI();
  toast(`Welcome back, ${user.name.split(" ")[0]}! 💪`);
  openDashboard();
});

$("#demoLoginBtn").addEventListener("click", () => {
  let users = getUsers();
  let demo = users.find(u=>u.email==="demo@pulse.fit");
  if(!demo){
    demo = { name:"Alex Carter", email:"demo@pulse.fit", phone:"9876543210", pass:hash("demo1234"), goal:"Muscle gain", plan:"Pro member", joined:"2025-11-02", streak:6 };
    users.push(demo); saveUsers(users);
    saveBookings(demo.email, [
      { id:Date.now()-86400000, day:"Today", time:"18:00", name:"Power HIIT", coach:"Sara Khan" },
      { id:Date.now()-3600000, day:"Tomorrow", time:"07:00", name:"Iron Strength", coach:"Arjun Mehta" },
    ]);
  }
  localStorage.setItem(SESSION_KEY, demo.email);
  closeAuth(); refreshAuthUI();
  toast("Logged in as demo member ⚡");
  openDashboard();
});

function logout(){
  localStorage.removeItem(SESSION_KEY);
  closeDashboard(); refreshAuthUI();
  toast("Logged out. See you at the gym! 👋");
}
function editGoal(){
  const user = currentUser(); if(!user) return;
  const goals = ["Fat loss","Muscle gain","Strength","General fitness","Sports performance"];
  const next = goals[(goals.indexOf(user.goal)+1) % goals.length];
  user.goal = next; saveUsers(getUsers().map(u=>u.email===user.email?user:u));
  refreshAuthUI(); toast(`Goal updated to: ${next} 🎯`);
}

/* ---------- DASHBOARD ---------- */
function openDashboard(){ if(!currentUser()){ openAuth("login"); return; } renderDashboard(); $("#dashboard").classList.add("open"); $("#drawerOverlay").classList.add("open"); }
function closeDashboard(){ $("#dashboard").classList.remove("open"); $("#drawerOverlay").classList.remove("open"); }
function renderDashboard(){
  const user = currentUser(); if(!user) return;
  $("#dashName").textContent = user.name;
  $("#dashEmail").textContent = user.email + " · 📱 " + user.phone;
  $("#dashAvatar").textContent = user.name[0].toUpperCase();
  $("#dashPlan").textContent = user.plan || "Free trial";
  $("#statGoal").textContent = (user.goal||"—").split(" ")[0];
  $("#statStreak").textContent = (user.streak||1) + " 🔥";
  const bookings = getBookings(user.email);
  $("#statBookings").textContent = bookings.length;
  $("#myBookings").innerHTML = bookings.length ? bookings.map(b=>`
    <div class="booking-item"><div><strong>${b.name}</strong><small>${b.day} · ${b.time} · Coach ${b.coach}</small></div>
    <button onclick="cancelBooking(${b.id})">Cancel</button></div>`).join("")
    : `<div class="dash-empty">No classes booked yet.<br/><button class="linklike" onclick="closeDashboard();document.getElementById('schedule').scrollIntoView({behavior:'smooth'})">Browse today's classes →</button></div>`;
}
function cancelBooking(id){
  const user = currentUser(); if(!user) return;
  saveBookings(user.email, getBookings(user.email).filter(b=>b.id!==id));
  renderDashboard(); renderSchedule();
  toast("Booking cancelled. Spot released ✓");
}
function bookClass(cls){
  const user = currentUser();
  if(!user){
    sessionStorage.setItem("pulse_pending_booking", JSON.stringify(cls));
    toast("Create a free account to book instantly ⚡");
    openAuth("signup"); return;
  }
  const bookings = getBookings(user.email);
  if(bookings.some(b=>b.day===cls.day && b.time===cls.time && b.name===cls.name)){ toast("Already booked ✓ See you there!"); openDashboard(); return; }
  bookings.push({ id:Date.now(), ...cls });
  saveBookings(user.email, bookings);
  user.streak = Math.min((user.streak||1)+1, 99); saveUsers(getUsers().map(u=>u.email===user.email?user:u));
  renderDashboard(); renderSchedule();
  toast(`Booked! ${cls.name} · ${cls.day} ${cls.time} 🎉`);
  setTimeout(()=> openWA(`Hi PULSE! I'm ${user.name}. I booked "${cls.name}" (${cls.day} at ${cls.time} with Coach ${cls.coach}) from my account. Please confirm 💪`), 700);
}

/* ══════════ RENDER: PROGRAMS ══════════ */
const CATS = ["All","Strength","HIIT","Mind & Body","Combat"];
let activeCat = "All";
function renderFilters(){
  $("#programFilters").innerHTML = CATS.map(c=>`<button class="${c===activeCat?"active":""}" onclick="setCat('${c}')">${c}</button>`).join("");
}
function setCat(c){ activeCat=c; renderFilters(); renderPrograms(); }
function renderPrograms(){
  const list = PROGRAMS.filter(p=>activeCat==="All" || p.cat===activeCat);
  $("#programGrid").innerHTML = list.map(p=>`
    <article class="card reveal in">
      <div class="card-img"><img src="${imgURL(p.img)}" alt="${p.name}" loading="lazy" />${p.tag?`<span class="card-tag ${p.hot?"hot":""}">${p.tag}</span>`:""}</div>
      <div class="card-body"><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="card-meta"><span>🕐 ${p.time}</span><span>📊 ${p.level}</span><span>🔥 ${p.cal}</span></div>
        <div class="card-actions">
          <button class="btn btn-primary" onclick="bookProgram('${p.name}')">Book class</button>
          <button class="wa-mini" onclick="openWA('Hi PULSE! 💬 I\\'m interested in the ${p.name} program. Can you share timings and details?')">💬 Ask</button>
        </div></div>
    </article>`).join("");
}
function bookProgram(name){
  const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const today = days[(new Date().getDay()+6)%7];
  const slot = (SCHEDULE[today]||[]).find(s=>s[1]===name);
  if(slot) bookClass({ day:today, time:slot[0], name:slot[1], coach:slot[2] });
  else { document.getElementById("schedule").scrollIntoView({behavior:"smooth"}); toast(`"${name}" — pick a time below 👇`); }
}

/* ══════════ RENDER: TRAINERS ══════════ */
function renderTrainers(){
  $("#trainerGrid").innerHTML = TRAINERS.map(t=>`
    <article class="card trainer-card reveal in">
      <div class="card-img"><img src="${imgURL(t.img,700)}" alt="${t.name}" loading="lazy" /><span class="trainer-spec">${t.spec}</span></div>
      <div class="card-body"><h3>${t.name}</h3><p style="min-height:auto">${t.role}<br/><small>★ ${t.stars}</small></p>
      <div class="card-actions" style="margin-top:16px">
        <button class="wa-mini" style="flex:1;justify-content:center" onclick="openWA(\`${t.wa}\`)">💬 Chat with coach</button>
      </div></div>
    </article>`).join("");
}

/* ══════════ RENDER: PLANS ══════════ */
let annual = false;
function renderPlans(){
  $("#planGrid").innerHTML = PLANS.map(p=>`
    <article class="card plan-card ${p.featured?"featured":""} reveal in">
      ${p.featured?'<span class="plan-pop">👑 MOST POPULAR</span>':""}
      <span class="plan-name">${p.featured?"👑 ":""}${p.name}${p.featured?" — BEST VALUE":""}</span>
      <div class="plan-price"><strong>${inr(annual?p.annual:p.monthly)}</strong><span>/ month</span></div>
      <p class="plan-billed">${annual?p.billedA:p.billedM}</p>
      ${p.featured?`<span class="plan-save-pill">💰 Save ${inr((p.monthly-p.annual)*12)} a year on annual</span>`:""}
      <ul class="plan-feats">${p.feats.map(f=>`<li>${f}</li>`).join("")}${p.off.map(f=>`<li class="off">${f}</li>`).join("")}</ul>
      <button class="btn ${p.featured?"btn-primary":"btn-wa"} w100" onclick="choosePlan('${p.name}', ${annual?p.annual:p.monthly})">💬 ${p.cta}</button>
    </article>`).join("");
}
function choosePlan(name, price){
  const user = currentUser();
  if(user){
    user.plan = name + " member"; saveUsers(getUsers().map(u=>u.email===user.email?user:u)); refreshAuthUI();
    toast(`Nice choice! ${name} selected ✓ Now confirm on WhatsApp.`);
  }
  openWA(`Hi PULSE! 💳 I'd like the "${name}" membership (${inr(price)}/month). Please share how to complete payment.`);
}
$("#billingSwitch").addEventListener("click", () => {
  annual = !annual;
  $("#billingSwitch").classList.toggle("on", annual);
  $("#labelMonthly").classList.toggle("active", !annual);
  $("#labelAnnual").classList.toggle("active", annual);
  renderPlans();
});

/* ══════════ RENDER: SCHEDULE ══════════ */
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
let activeDay = DAYS[(new Date().getDay()+6)%7];
DAYS[(new Date().getDay()+6)%7] = activeDay; // today
function renderDays(){
  $("#dayRow").innerHTML = DAYS.map(d=>`<button class="${d===activeDay?"active":""}" onclick="setDay('${d}')">${d}${d===DAYS[(new Date().getDay()+6)%7]?" · Today":""}</button>`).join("");
}
function setDay(d){ activeDay=d; renderDays(); renderSchedule(); }
function renderSchedule(){
  const user = currentUser();
  const booked = user ? getBookings(user.email) : [];
  const rows = SCHEDULE[activeDay] || [];
  const tbody = $("#scheduleTableBody");
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="5" class="empty-td">😴 No classes this day — open gym all day!</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(([time,name,coach,spots])=>{
    const isFull = spots==="FULL";
    const mine = booked.some(b=>b.day===activeDay && b.time===time && b.name===name);
    const spotsCls = spots==="3 spots left"||spots==="2 spots left"?"low":"";
    return `<tr class="sched-row">
      <td class="sched-time">${time}</td>
      <td class="sched-name"><strong>${name}</strong><small>${activeDay} · 45–60 min</small></td>
      <td class="sched-coach">Coach ${coach}</td>
      <td class="sched-spots ${spotsCls}">${spots}</td>
      <td class="sched-action">
        ${mine ? `<button class="btn booked" disabled>✓ Booked</button>`
          : isFull ? `<button class="btn btn-ghost" onclick="openWA('Hi PULSE! ${name} on ${activeDay} at ${time} is full — please add me to the waitlist 🙏')">Waitlist 💬</button>`
          : `<button class="btn btn-primary" onclick='bookClass({day:"${activeDay}",time:"${time}",name:"${name}",coach:"${coach}"})'>Book spot</button>`}
      </td>
    </tr>`;
  }).join("");
}

/* ══════════ BMI ══════════ */
function calcBMI(){
  const h=+$("#heightInput").value, w=+$("#weightInput").value, a=+$("#ageInput").value;
  $("#hVal").textContent=h; $("#wVal").textContent=w; $("#aVal").textContent=a;
  const bmi = w/Math.pow(h/100,2);
  $("#bmiValue").textContent = bmi.toFixed(1);
  let state, hint, color;
  if(bmi<18.5){ state="Underweight"; color="#4db8ff"; hint="Let's build you up, safely — muscle-building plan + calorie surplus coaching is free this month."; }
  else if(bmi<25){ state="Healthy ✓"; color="var(--volt)"; hint="You're in a great base zone. Strength training + protein will take your fitness far."; }
  else if(bmi<30){ state="Overweight"; color="#ffb020"; hint="Totally fixable — most members in your zone lose 4–8 kg in 12 weeks with HIIT + habit coaching."; }
  else { state="High"; color="#ff5c28"; hint="No judgement, just a plan. Book a free assessment — we'll map a safe, steady route down."; }
  const st=$("#bmiState"); st.textContent=state; st.style.background=color;
  $("#bmiHint").textContent=hint;
  const pct = Math.min(100, Math.max(0, (bmi-14)/(40-14)*100));
  $("#bmiMarker").style.left = `calc(${pct}% - 2px)`;
  return { bmi:bmi.toFixed(1), state, h, w, a };
}
["heightInput","weightInput","ageInput"].forEach(id=> $("#"+id).addEventListener("input", calcBMI));
$("#bmiWaBtn").addEventListener("click", ()=>{
  const r = calcBMI();
  openWA(`Hi PULSE! 💬 I used your BMI calculator: BMI ${r.bmi} (${r.state}), ${r.h}cm / ${r.w}kg, age ${r.a}. I'd like a free coach consultation.`);
});

/* ══════════ STORIES ══════════ */
let storyIdx = 0, storyTimer;
function renderStory(){
  const s = STORIES[storyIdx];
  $("#storyStage").innerHTML = `
    <img src="${s.img}" alt="${s.name}" />
    <div><div class="story-stars">★★★★★</div><p class="story-quote">${s.quote}</p>
    <div class="story-who"><strong>${s.name}</strong><small>${s.detail}</small></div>
    <span class="story-result">🏆 ${s.result}</span></div>`;
}
function stepStory(dir){
  storyIdx = (storyIdx + dir + STORIES.length) % STORIES.length;
  renderStory(); restartStoryTimer();
}
function restartStoryTimer(){ clearInterval(storyTimer); storyTimer = setInterval(()=>stepStory(1), 6000); }
$("#storyNext").addEventListener("click", ()=>stepStory(1));
$("#storyPrev").addEventListener("click", ()=>stepStory(-1));
$("#transformStrip").innerHTML = TRANSFORMS.map(t=>`<figure><img src="${imgURL(t.img,600)}" alt="${t.label}" loading="lazy"/><figcaption>${t.label}<br/><small style="font-weight:600;color:#c8f542">${t.who}</small></figcaption></figure>`).join("");

/* ══════════ HERO LIVE CARD + COUNTERS ══════════ */
function tickHero(){
  const now = new Date(), idx = (now.getDay()+6)%7, dayName = DAYS[idx];
  const rows = SCHEDULE[dayName] || SCHEDULE.Mon;
  const mins = now.getHours()*60 + now.getMinutes();
  let next = rows[0], diff = 0;
  for(const r of rows){
    const [hh,mm] = r[0].split(":").map(Number);
    const d = hh*60+mm - mins;
    if(d > 0){ next=r; diff=d; break; }
    next=r; diff=0;
  }
  $("#nextClassName").textContent = next[1];
  $("#nextClassCoach").textContent = "Coach " + next[2];
  $("#nextClassTime").textContent = diff>0 ? `${next[0]} · in ${diff}m` : "Starting soon";
  const m = next[3].match(/(\d+)/);
  const filled = m ? 20 - +m[1] : (next[3]==="FULL"?20:12);
  $("#capacityLabel").textContent = `${filled} / 20`;
  $("#capacityBar").style.width = (filled/20*100) + "%";
  const bc = $("#heroBookBtn");
  bc.textContent = next[3]==="FULL" ? "Full — join waitlist on WhatsApp" : "Reserve my spot";
  bc.onclick = () => next[3]==="FULL"
    ? openWA(`Hi PULSE! "${next[1]}" today at ${next[0]} looks full. Please waitlist me 🙏`)
    : bookClass({ day:dayName, time:next[0], name:next[1], coach:next[2] });
}
function animateCounters(){
  $$("[data-count]").forEach(el=>{
    const target = +el.dataset.count; let cur = 0;
    const iv = setInterval(()=>{
      cur += Math.ceil(target/40);
      if(cur>=target){ cur=target; clearInterval(iv); }
      el.textContent = cur.toLocaleString("en-IN") + (target>=1000?"+":"");
    }, 35);
  });
}

/* ══════════ MARQUEE / REVEAL / NAV ══════════ */
(function(){
  const words = ["NO EXCUSES","FREE FIRST WEEK","STRENGTH","HIIT","YOGA","BOXING","PERSONAL TRAINING","OPEN 5 AM – 11 PM"];
  const seq = words.map(w=>`<span>${w} ✦</span>`).join("");
  $("#marqueeTrack").innerHTML = seq + seq;
})();
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("in"); }),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));
window.addEventListener("scroll", ()=> $("#header").classList.toggle("scrolled", scrollY>10));
$("#burger").addEventListener("click", ()=> $("#navLinks").classList.toggle("open"));
$$("#navLinks a").forEach(a=>a.addEventListener("click", ()=> $("#navLinks").classList.remove("open")));

/* ══════════ WHATSAPP WIRING ══════════ */
$$("[data-wa]").forEach(el=>{
  el.addEventListener("click", ()=>{
    const key = el.dataset.wa;
    openWA(WA_MESSAGES[key] || WA_MESSAGES.general);
  });
});
$("#waFab").addEventListener("click", ()=> $("#waMenu").classList.toggle("open"));
document.addEventListener("click", e=>{
  if(!e.target.closest(".wa-widget")) $("#waMenu").classList.remove("open");
});
$("#footerPhone").textContent = "+91 " + WHATSAPP_NUMBER.slice(2).replace(/(\d{5})(\d{5})/,"$1 $2");

/* Trial form → WhatsApp */
$("#trialForm").addEventListener("submit", e=>{
  e.preventDefault();
  const name=$("#tName").value.trim(), phone=$("#tPhone").value.trim(),
        goal=$("#tGoal").value, time=$("#tTime").value, msg=$("#tMsg").value.trim();
  const user = currentUser();
  if(user && !user.phone) { /* keep form data */ }
  openWA(`Hi PULSE! 🎟️ I'd like to book my FREE trial.\n\n👤 Name: ${name}\n📱 Phone: ${phone}\n🎯 Goal: ${goal}\n🕐 Preferred: ${time}${msg?`\n📝 Note: ${msg}`:""}\n\nPlease confirm my slot. Thank you!`);
  toast("Opening WhatsApp with your trial request 💬", true);
});

/* ══════════ INIT ══════════ */
renderFilters(); renderPrograms(); renderTrainers(); renderPlans(); renderDays(); renderSchedule(); renderStory(); restartStoryTimer();
calcBMI(); tickHero(); setInterval(tickHero, 60000);
refreshAuthUI();
animateCounters();
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeAuth(); closeDashboard(); $("#waMenu").classList.remove("open"); }});
/* Resume a booking made just before signup */
(function(){
  const pending = sessionStorage.getItem("pulse_pending_booking");
  const user = currentUser();
  if(pending && user){
    sessionStorage.removeItem("pulse_pending_booking");
    const cls = JSON.parse(pending);
    setTimeout(()=>bookClass(cls), 600);
  }
})();
