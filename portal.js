import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const loginForm=document.querySelector("#loginForm");
const loginCard=document.querySelector("#loginCard");
const dashboard=document.querySelector("#dashboard");
const errorBox=document.querySelector("#loginError");
const isAdmin=location.pathname.endsWith("/admin.html") || location.pathname.endsWith("admin.html");
let auth=null, db=null;

function showError(message){ if(errorBox) errorBox.textContent=message; }
function showDashboard(user){
  loginCard?.classList.add("hidden"); dashboard?.classList.remove("hidden");
  const target=document.querySelector(isAdmin?"#adminEmail":"#employeeEmail");
  if(target) target.textContent=user.email || "";
}
function configReady(){return firebaseConfig.apiKey!=="YOUR_FIREBASE_API_KEY" && firebaseConfig.projectId!=="YOUR_PROJECT_ID";}

if(!configReady()){
  showError("أضف إعدادات Firebase في assets/js/firebase-config.js أولاً.");
} else {
  const app=initializeApp(firebaseConfig); auth=getAuth(app); db=getFirestore(app);
  onAuthStateChanged(auth,async user=>{
    if(!user) return;
    try{
      const snap=await getDoc(doc(db,"users",user.uid));
      const role=snap.exists()?snap.data().role:null;
      if((isAdmin && role!=="admin") || (!isAdmin && role!=="employee")){
        await signOut(auth); showError("هذا الحساب لا يملك صلاحية الدخول إلى هذه البوابة."); return;
      }
      showDashboard(user);
    }catch(e){showError("تعذر التحقق من الصلاحيات. راجع اتصال Firebase وقواعد Firestore.");}
  });
  loginForm?.addEventListener("submit",async e=>{
    e.preventDefault(); showError("");
    const btn=loginForm.querySelector("button"); btn.disabled=true; btn.textContent="جارٍ التحقق...";
    try{await signInWithEmailAndPassword(auth,document.querySelector("#email").value.trim(),document.querySelector("#password").value);}
    catch(err){showError("تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور أو إعدادات Firebase.");}
    finally{btn.disabled=false;btn.textContent=isAdmin?"تسجيل الدخول":"دخول";}
  });
  document.querySelector("#logoutBtn")?.addEventListener("click",()=>signOut(auth).then(()=>location.reload()));
}