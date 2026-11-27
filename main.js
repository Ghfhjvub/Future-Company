const $=(s)=>document.querySelector(s);
const body=document.body;
$("#year").textContent=new Date().getFullYear();
$("#themeBtn").addEventListener("click",()=>{body.classList.toggle("light");$("#themeBtn").innerHTML=body.classList.contains("light")?'<i class="fa-regular fa-sun"></i>':'<i class="fa-regular fa-moon"></i>';});
$("#langBtn").addEventListener("click",()=>{
 const en=document.documentElement.lang!=="en"; document.documentElement.lang=en?"en":"ar";document.documentElement.dir=en?"ltr":"rtl";$("#langBtn").textContent=en?"AR":"EN";
 document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.innerHTML=en?el.dataset.en:el.dataset.ar;});
});
$("#menuBtn").addEventListener("click",()=>$("#mobileMenu").classList.toggle("open"));
document.querySelectorAll("#mobileMenu a").forEach(a=>a.addEventListener("click",()=>$("#mobileMenu").classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.13});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const back=$("#backTop");window.addEventListener("scroll",()=>back.classList.toggle("show",window.scrollY>500));back.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));