import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getDatabase, ref, set, get, update } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const cfg = window.DARK_CITY_CONFIG;
const toast = (msg) => { const el=document.getElementById('toast'); el.textContent=msg; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),3200); };
const firebaseReady = cfg?.firebase?.apiKey && !cfg.firebase.apiKey.startsWith('PASTE_') && cfg.firebase.appId && !cfg.firebase.appId.startsWith('PASTE_');
let auth=null, db=null, currentUser=null, selectedCharacter=null, profile={};
if(firebaseReady){ const app=initializeApp(cfg.firebase); auth=getAuth(app); db=getDatabase(app); }

const $=id=>document.getElementById(id);
function showAuth(mode='login'){ $('authView').classList.remove('hidden'); $('appView').classList.add('hidden'); document.querySelectorAll('.auth-tab').forEach(x=>x.classList.toggle('active',x.dataset.auth===mode)); $('loginForm').classList.toggle('hidden',mode!=='login'); $('registerForm').classList.toggle('hidden',mode!=='register'); }
function showApp(){ $('authView').classList.add('hidden'); $('appView').classList.remove('hidden'); $('avatar').textContent=(profile.username||profile.fullName||'DC').slice(0,2).toUpperCase(); $('dashUsername').textContent=profile.username||'Member'; }
async function saveProfile(user, data){ await set(ref(db,`users/${user.uid}/profile`),{fullName:data.fullName,username:data.username,email:user.email,phone:data.phone,createdAt:Date.now()}); }
async function loadProfile(user){ const snap=await get(ref(db,`users/${user.uid}/profile`)); profile=snap.exists()?snap.val():{username:user.email?.split('@')[0]||'Member'}; }
function go(page){ document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden')); $(page+'Page')?.classList.remove('hidden'); document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===page)); const names={dashboard:'Dashboard',characters:'Characters',spin:'Gamecoin Spin',shop:'Item Shop',rename:'Name Change'}; $('pageTitle').textContent=names[page]||'Dashboard'; }
document.querySelectorAll('.auth-tab').forEach(b=>b.addEventListener('click',()=>showAuth(b.dataset.auth)));
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
$('registerForm').addEventListener('submit',async e=>{e.preventDefault(); if(!firebaseReady)return toast('Add your Firebase Web App config in app-config.js first.'); const fullName=$('regName').value.trim(),username=$('regUsername').value.trim(),email=$('regEmail').value.trim(),phone=$('regPhone').value.trim(),password=$('regPassword').value; if(password!==$('regPassword2').value)return toast('Passwords do not match.'); if(!/^[a-zA-Z0-9_]{3,24}$/.test(username))return toast('Username: 3–24 letters, numbers or underscore.'); try{const cred=await createUserWithEmailAndPassword(auth,email,password); await saveProfile(cred.user,{fullName,username,phone}); toast('Account created successfully.');}catch(err){toast(err.message||'Registration failed.');}});
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();if(!firebaseReady)return toast('Add your Firebase Web App config in app-config.js first.');try{await signInWithEmailAndPassword(auth,$('loginEmail').value.trim(),$('loginPassword').value);}catch(err){toast(err.message||'Login failed.');}});
$('logoutBtn').addEventListener('click',async()=>{if(auth)await signOut(auth);});
if(auth) onAuthStateChanged(auth,async user=>{ currentUser=user; if(user){try{await loadProfile(user);showApp();go('dashboard');await refreshWallet();}catch(e){toast('Could not load your profile.');}}else{profile={};showAuth();}});
async function api(path,method='GET',body=null){if(!currentUser)throw new Error('Please sign in.');const token=await currentUser.getIdToken();const res=await fetch(`${cfg.API_BASE_URL.replace(/\/$/,'')}/api/${path}`,{method,headers:{'Authorization':`Bearer ${token}`,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const data=await res.json();if(!res.ok)throw new Error(data.error||'API request failed');return data;}
async function refreshWallet(){ $('headerCoins').textContent='—';$('dashCoins').textContent='—';$('shopCoins').textContent='—';try{const d=await api('wallet.php');$('headerCoins').textContent=d.gamecoins;$('dashCoins').textContent=d.gamecoins;$('shopCoins').textContent=d.gamecoins;}catch(e){}}
$('spinBtn').addEventListener('click',()=>toast('Spin is locked until the Owl reward integration is configured.'));
$('renameBtn').addEventListener('click',()=>toast('Name change is locked until live character and wallet integration is configured.'));
const items=[['🎒','Duffel Bag','Carry your essentials','100 GC'],['🩺','Medical Bag','Be ready to help','150 GC'],['🔑','House Key','Access your property','250 GC'],['🏢','Business Key','Access your business','350 GC'],['🚘','Vehicle Key','Manage your vehicle','200 GC']];
$('shopGrid').innerHTML=items.map(([icon,name,desc,cost])=>`<article class="shop-item"><div class="item-art">${icon}</div><h3>${name}</h3><p>${desc}</p><strong>${cost}</strong><button class="primary" disabled title="Configure Owl inventory integration first">COMING SOON</button></article>`).join('');
