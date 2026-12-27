const menuButton=document.querySelector("#menu-toggle"),navLinks=document.querySelector("#main-nav-links");
if(menuButton&&navLinks){
 const nav=menuButton.closest(".nav");
 const setMenu=(open)=>{
  menuButton.setAttribute("aria-expanded",String(open));
  nav.classList.toggle("is-menu-open",open);
 };
 menuButton.hidden=false;
 nav.classList.add("is-menu-ready");
 setMenu(false);
 menuButton.addEventListener("click",()=>setMenu(menuButton.getAttribute("aria-expanded")!=="true"));
 navLinks.addEventListener("click",event=>{
  if(event.target.closest("a[href]"))setMenu(false);
 });
 nav.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&menuButton.getAttribute("aria-expanded")==="true"){
   setMenu(false);
   menuButton.focus({preventScroll:true});
  }
 });
}
const form=document.querySelector("#filters"),query=document.querySelector("#query"),category=document.querySelector("#category"),target=document.querySelector("#projects"),status=document.querySelector("#results-status");
const toggle=document.querySelector("#theme-toggle");
const savedTheme=()=>{try{return localStorage.getItem("ledger-color");}catch{return null;}};
const setTheme=(dark)=>{
 document.documentElement.dataset.color=dark?"dark":"light";
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.content=dark?"#251f20":"#f5f0e8";
 if(toggle){toggle.textContent=dark?"Light mode":"Dark mode";toggle.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");}
};
setTheme(savedTheme()==="dark");
if(toggle){toggle.hidden=false;toggle.addEventListener("click",()=>{
 const dark=document.documentElement.dataset.color!=="dark";
 setTheme(dark);try{localStorage.setItem("ledger-color",dark?"dark":"light");}catch{}
});}
if(form){
form.hidden=false;
let pending,timer;
async function filter(){
 pending?.abort();
 const request=new AbortController();pending=request;
 try{
  const params=new URLSearchParams({q:query.value,type:category.value});
  const res=await fetch("/api/projects?"+params.toString(),{signal:request.signal,headers:{Accept:"application/json"}});
  if(!res.ok)throw new Error("Network response");
  const body=await res.json();
  if(pending!==request)return;
  target.innerHTML=body.html;
  status.textContent=body.total+(body.total===1?" project":" projects");
 }catch(err){if(!request.signal.aborted)status.textContent="Couldn’t refresh projects. Try again.";}
}
form.addEventListener("submit",e=>{e.preventDefault();clearTimeout(timer);filter();});
query.addEventListener("input",()=>{pending?.abort();clearTimeout(timer);timer=setTimeout(filter,180);});
category.addEventListener("change",()=>{clearTimeout(timer);filter();});
}
