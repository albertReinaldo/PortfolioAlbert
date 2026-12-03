(function(){
  // WhatsApp click-to-chat API: replace the number (country code, digits only)
  var NUMBER = "6281281111362";
  var msg = document.getElementById("msg"), wa = document.getElementById("wa");
  function setLink(){ wa.href = "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(msg.value); }
  msg.addEventListener("input", setLink); setLink();

  // smooth on-scroll reveal for education, project, skills and contact
  if ("IntersectionObserver" in window && !reduce){
    var groups = ["#education h2, #education .item", "#projects h2, #projects details", "#skills h2, #skills .skills > div", "#contact h2, #contact > p, #contact .wa, #contact .reach"];
    var rv = new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); rv.unobserve(en.target); } });
    },{threshold:.15, rootMargin:"0px 0px -8% 0px"});
    groups.forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(el,i){
        el.classList.add("reveal");
        el.style.transitionDelay = Math.min(i,5)*90 + "ms";
        rv.observe(el);
      });
    });
  }

  // quick bar appears after the header
  var bar = document.getElementById("bar"), topEl = document.querySelector(".top");
  function barState(){ bar.classList.toggle("show", topEl.getBoundingClientRect().bottom < 40); }
  addEventListener("scroll", barState, {passive:true}); barState();

  // photo preview
  // document.getElementById("pick").addEventListener("change", function(e){
  //   var f = e.target.files[0]; if(!f) return;
  //   document.getElementById("me").src = URL.createObjectURL(f);
  // });

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var desktop = matchMedia("(min-width:52rem)");
  var cards = [].slice.call(document.querySelectorAll(".card"));

  // desktop: reveal equal columns on scroll
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    },{threshold:.2});
    cards.forEach(function(c,i){ c.style.transitionDelay = (i*140)+"ms"; io.observe(c); });
  } else cards.forEach(function(c){ c.classList.add("in"); });

  // mobile: cards pile up, earlier ones shrink slightly as the next slides over
  function pile(){
    if (desktop.matches || reduce){ cards.forEach(function(c){ c.style.transform=""; }); return; }
    cards.forEach(function(c,i){
      var n = cards[i+1]; if(!n){ c.style.transform=""; return; }
      var h = c.offsetHeight, gap = n.getBoundingClientRect().top - c.getBoundingClientRect().top;
      var p = Math.min(1, Math.max(0, (h - gap) / h));
      c.style.transform = "scale(" + (1 - p*0.06) + ")";
    });
  }
  var tick = false;
  function onScroll(){ if(tick) return; tick = true; requestAnimationFrame(function(){ pile(); tick = false; }); }
  addEventListener("scroll", onScroll, {passive:true}); addEventListener("resize", onScroll); pile();

  // smooth accordion
  var ease = "cubic-bezier(.4,0,.2,1)";
  document.querySelectorAll("details").forEach(function(d){
    var s = d.querySelector("summary"), c = d.querySelector(".detail"), anim = null;
    function finish(open){ anim = null; c.style.height = ""; if(!open) d.open = false; }
    function run(from, to, open){
      if (reduce || !c.animate){ finish(open); return; }
      anim = c.animate([{height:from+"px",opacity:open?0:1},{height:to+"px",opacity:open?1:0}],{duration:350,easing:ease});
      anim.onfinish = function(){ finish(open); };
      anim.oncancel = function(){ anim = null; };
    }
    s.addEventListener("click", function(e){
      e.preventDefault();
      var open = !d.classList.contains("is-open"), cur = c.getBoundingClientRect().height;
      if (anim) anim.cancel();
      d.classList.toggle("is-open", open);
      if (open){ d.open = true; run(cur, c.scrollHeight, true); } else run(cur, 0, false);
    });
  });
})();
