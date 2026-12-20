(function(){
  var d=document;
  var btn=d.querySelector(".menu-btn"), nav=d.getElementById("nav");
  if(btn&&nav){
    btn.addEventListener("click",function(){
      var open=nav.classList.toggle("open");
      btn.setAttribute("aria-expanded",open?"true":"false");
    });
    nav.addEventListener("click",function(e){
      if(e.target.closest("a")){nav.classList.remove("open");btn.setAttribute("aria-expanded","false");}
    });
  }
  var here=(location.pathname.split("/").pop()||"index.html");
  if(here!=="index.html"){
    d.querySelectorAll(".nav a").forEach(function(a){
      if(a.classList.contains("nav-cta")){return;}
      if(a.getAttribute("href")===here){a.classList.add("on");}
    });
  }
  var y=d.getElementById("year"); if(y){y.textContent=new Date().getFullYear();}
  var els=d.querySelectorAll(".reveal");
  if(!els.length){return;}
  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(calm||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in");});return;}
  var io=new IntersectionObserver(function(list){
    list.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});
  },{threshold:.12});
  els.forEach(function(e){io.observe(e);});
})();
