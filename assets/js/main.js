
(function(){
  "use strict";

  /* Mobile menu */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobileMenu");
  burger.addEventListener("click", function(){
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.addEventListener("click", function(e){
    if (e.target.closest("a")) {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* Project filter */
  var filterBtns = document.querySelectorAll(".filters button");
  var cards = document.querySelectorAll("#projectsGrid .project");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(card){
        var show = (f === "all" || card.getAttribute("data-cat") === f);
        card.hidden = !show;
        if (show) { card.classList.add("in"); }
      });
    });
  });

  /* Copy email */
  var copyBtn = document.getElementById("copyEmail");
  var copyLabel = document.getElementById("copyLabel");
  copyBtn.addEventListener("click", function(){
    var email = "roshankhatiwada907@gmail.com";
    function done(){
      copyLabel.textContent = "Copied ✓";
      setTimeout(function(){ copyLabel.textContent = "Copy email"; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch(e) { copyLabel.textContent = email; }
      document.body.removeChild(ta);
    }
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* Active nav link */
  var navLinks = document.querySelectorAll(".nav-links a[data-nav]");
  if ("IntersectionObserver" in window && navLinks.length) {
    var secIO = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) {
          navLinks.forEach(function(a){
            a.classList.toggle("active", a.getAttribute("data-nav") === en.target.id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    ["about","skills","projects","experience","education"].forEach(function(id){
      var s = document.getElementById(id);
      if (s) secIO.observe(s);
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
