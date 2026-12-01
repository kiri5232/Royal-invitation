(() => {
  const data = window.WEDDING_DATA || {};
  document.querySelectorAll("[data-bride]").forEach(el => el.textContent = data.brideName || "सिद्धि माही");
  document.querySelectorAll("[data-groom]").forEach(el => el.textContent = data.groomName || "आकाश माही");
  const venue = document.querySelector(".venue h3");
  const address = document.querySelector(".venue p");
  if (venue) venue.textContent = data.venueName || "‘पार्टी जोन’";
  if (address) address.textContent = data.venueAddress || "गौशाला चौक, सीतामढ़ी";
  const map = document.getElementById("mapLink");
  if (map && data.mapUrl) map.href = data.mapUrl;

  const gate = document.getElementById("gate");
  const invitation = document.getElementById("invitation");
  const openButton = document.getElementById("openInvite");
  let opened = false;
  openButton.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    if (window.gsap) {
      gsap.timeline()
        .to(".scroll-fabric", {scaleY:.03, opacity:.3, duration:.45, transformOrigin:"center", ease:"power2.in"})
        .to(gate, {opacity:0, duration:.45, onComplete:() => {
          gate.style.display = "none";
          invitation.classList.remove("hidden");
          window.scrollTo(0,0);
          if (window.gsap) gsap.fromTo(invitation,{opacity:0,y:35},{opacity:1,y:0,duration:1,ease:"power3.out"});
        }});
    } else {
      gate.style.display = "none";
      invitation.classList.remove("hidden");
      window.scrollTo(0,0);
    }
  });

  const target = new Date(data.weddingDate || "2026-12-09T00:00:00+05:30").getTime();
  const fields = ["days","hours","minutes","seconds"].map(id => document.getElementById(id));
  const note = document.getElementById("countNote");
  function updateCountdown() {
    let diff = target - Date.now();
    if (diff <= 0) {
      fields.forEach(el => el.textContent = "०");
      if (note) note.textContent = "मंगल परिणय का शुभ दिन आ पहुँचा है।";
      return;
    }
    const values = [Math.floor(diff/86400000), Math.floor(diff%86400000/3600000), Math.floor(diff%3600000/60000), Math.floor(diff%60000/1000)];
    const hindiDigits = n => String(n).replace(/\d/g, d => "०१२३४५६७८९"[d]);
    fields.forEach((el,i) => el.textContent = hindiDigits(values[i]));
  }
  updateCountdown();
  setInterval(updateCountdown,1000);

  document.getElementById("shareButton").addEventListener("click", async () => {
    const shareData = {title:"शाही विवाह निमंत्रण", text:"सिद्धि माही एवं आकाश माही के शुभ विवाह में सादर आमंत्रण।", url:location.href};
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); alert("निमंत्रण का लिंक कॉपी हो गया।"); }
      else prompt("इस लिंक को साझा करें:", location.href);
    } catch(e) { /* उपयोगकर्ता ने शेयर विंडो बंद की */ }
  });
  document.getElementById("backTop").addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

  // हल्की, धीमी पुष्प-पंखुड़ी वर्षा
  const petalRoot = document.getElementById("petals");
  const symbols = ["✿","❀","✽","❁"];
  function makePetal() {
    if (!petalRoot || document.hidden) return;
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    p.style.left = Math.random()*100 + "vw";
    p.style.fontSize = (12+Math.random()*13) + "px";
    p.style.setProperty("--drift",(Math.random()*150-75)+"px");
    p.style.animationDuration = (9+Math.random()*8)+"s";
    petalRoot.appendChild(p);
    setTimeout(()=>p.remove(),18000);
  }
  for(let i=0;i<10;i++) setTimeout(makePetal,i*450);
  setInterval(makePetal,1100);

  // Scroll पर हल्के reveal effects
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
    }),{threshold:.12});
    document.querySelectorAll(".events,.count-section,.couple-section,.venue,.family-note").forEach(el=>observer.observe(el));
  }
})();
