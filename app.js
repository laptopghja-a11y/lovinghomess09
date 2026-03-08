

const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];

const store = {
  get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
};


let scale = store.get("pp_scale", 1);
document.documentElement.style.setProperty("--scale", String(scale));


function openDrawer(open){
  const d = $("#drawer");
  if(!d) return;
  d.classList.toggle("active", open);
}

document.addEventListener("click", (e)=>{
  const a = e.target.closest("[data-action]");
  if(!a) return;

  const act = a.getAttribute("data-action");
  if(act === "menu") openDrawer(true);
  if(act === "closeMenu") openDrawer(false);

  if(act === "fontUp"){
    scale = Math.min(1.2, Math.round((scale + 0.05) * 100) / 100);
    store.set("pp_scale", scale);
    document.documentElement.style.setProperty("--scale", String(scale));
  }
  if(act === "fontDown"){
    scale = Math.max(0.9, Math.round((scale - 0.05) * 100) / 100);
    store.set("pp_scale", scale);
    document.documentElement.style.setProperty("--scale", String(scale));
  }
});


document.addEventListener("click", (e)=>{
  const d = $("#drawer");
  if(!d || !d.classList.contains("active")) return;
  const panel = e.target.closest(".drawerPanel");
  const menuBtn = e.target.closest('[data-action="menu"]');
  if(!panel && !menuBtn) openDrawer(false);
});

document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape"){
    openDrawer(false);
    const lb = $("#lightbox");
    if(lb) lb.classList.remove("active");
  }
});


(function(){
  const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  $$(".nav a").forEach(a=>{
    const href = (a.getAttribute("href")||"").toLowerCase();
    if(href === file) a.classList.add("active");
  });
})();


$$("[data-scroll]").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const id = btn.getAttribute("data-scroll");
    const el = id ? $(id) : null;
    if(el) el.scrollIntoView({behavior:"smooth", block:"start"});
  });
});


(function setupLightbox(){
  const lb = $("#lightbox");
  const img = $("#lbImg");
  const title = $("#lbTitle");
  const close = $("#lbClose");
  if(!lb || !img || !title || !close) return;

  function open(src, t){
    title.textContent = t || "صورة";
    img.src = src;
    img.alt = t || "صورة";
    lb.classList.add("active");
  }
  function shut(){
    lb.classList.remove("active");
    img.src = "";
  }

  $$(".gItem").forEach(b=>{
    b.addEventListener("click", ()=>{
      const src = b.dataset.src;
      const t = b.dataset.title || "";
      if(src) open(src, t);
    });
  });

  close.addEventListener("click", shut);
  lb.addEventListener("click", (e)=>{ if(e.target === lb) shut(); });
})();


(function(){
  const form = $("#registerForm");
  if(!form) return;
  const msg = $("#formMsg");

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    msg && (msg.textContent = "", msg.className="help");

    let ok = true;

    $$("[data-req='1']", form).forEach(inp=>{
      inp.style.borderColor = "";
      if(!(inp.value||"").trim()){
        ok = false;
        inp.style.borderColor = "rgba(255,123,146,.95)";
      }
    });

    const phone = $("#ownerPhone");
    if(phone && phone.value.trim() && !/^[0-9+\-\s]{7,18}$/.test(phone.value.trim())){
      ok = false;
      phone.style.borderColor = "rgba(255,123,146,.95)";
    }

    if(!ok){
      if(msg){
        msg.textContent = "عبّي الحقول المطلوبة بشكل صحيح.";
        msg.className = "error";
      }
      return;
    }

    if(msg){
      msg.textContent = "تم إرسال الطلب ✅ رح نتواصل معك قريبًا.";
      msg.className = "success";
    }
    form.reset();
  });
})();
function selectPackage(packageName){

alert("لقد اخترت حزمة: " + packageName);

}
document.getElementById("dogForm").addEventListener("submit", function(e){

e.preventDefault();

alert("تم استلام معلومات كلبك بنجاح 🐾 سنكون بانتظاركم في الموعد المحدد.");

});
const buttons = document.querySelectorAll(".video-btn");
const videos = document.querySelectorAll(".dog-video");

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const currentVideo = videos[index];

    videos.forEach((video, i) => {
      if (i !== index) {
        video.pause();
      }
    });

    if (currentVideo.paused) {
      currentVideo.play();
    } else {
      currentVideo.pause();
    }
  });
});
const images = document.querySelectorAll(".photo img");

images.forEach(img => {
img.addEventListener("click", function(){

alert("صورة من خدمات فندق Loving Homes");

});
});