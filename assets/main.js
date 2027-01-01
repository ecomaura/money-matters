// Set your WhatsApp number: country code + number, digits only. e.g. 91XXXXXXXXXX
const WHATSAPP_NUMBER = "";
const $$ = s => document.querySelectorAll(s);
const waURL = t => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`;
$$("[data-wa]").forEach(a => { a.href = waURL(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
const m = document.querySelector(".menu"), n = document.querySelector("nav");
m.onclick = () => m.setAttribute("aria-expanded", n.classList.toggle("open"));
if ("IntersectionObserver" in window) {
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }));
  $$("main section:not(.hero):not(.banner) .w").forEach(el => { el.classList.add("rv"); o.observe(el); });
}
const inr = v => "₹" + Math.round(v).toLocaleString("en-IN");
$$("[data-calc]").forEach(c => {
  const inp = c.querySelectorAll("input"), out = c.querySelectorAll("output");
  const run = () => {
    const [a, rate, y] = [...inp].map(i => +i.value), r = rate / 1200, N = y * 12;
    inp.forEach((i, k) => out[k].textContent = (+i.value).toLocaleString("en-IN"));
    c.querySelector(".res").textContent = c.dataset.calc === "sip"
      ? `Invested ${inr(a * N)}, estimated value ${inr(a * ((1 + r) ** N - 1) / r * (1 + r))}`
      : `Monthly EMI ${inr(a * r * (1 + r) ** N / ((1 + r) ** N - 1))}`;
  };
  c.oninput = run; run();
});
const f = document.getElementById("f");
if (f) f.onsubmit = e => { e.preventDefault(); const d = new FormData(f); window.open(waURL(`Name: ${d.get("n")}\nPhone: ${d.get("p")}\nInterest: ${d.get("s")}\n${d.get("m")}`), "_blank"); };

// effects
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const bar = document.body.appendChild(Object.assign(document.createElement("i"), { className: "bar2" }));
const onScroll = () => {
  bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  document.querySelector("header").classList.toggle("sc", scrollY > 10);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$$(".card,.box,.hero,.banner").forEach(el => {
  const tilt = el.matches(".card,.box");
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--x", x + "px"); el.style.setProperty("--y", y + "px");
    if (tilt && !calm && e.pointerType === "mouse") el.style.transform = `perspective(700px) rotateX(${(.5 - y / r.height) * 8}deg) rotateY(${(x / r.width - .5) * 8}deg) translateY(-6px)`;
  });
  el.addEventListener("pointerleave", () => el.style.transform = "");
});
if (!calm) {
  $$(".hero,.banner").forEach(h => { for (let i = 0; i < 18; i++) h.insertAdjacentHTML("beforeend", `<i class="spark" style="left:${Math.random() * 96}%;top:${35 + Math.random() * 60}%;animation-delay:${Math.random() * 8}s"></i>`); });
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    co.unobserve(e.target);
    const full = e.target.dataset.n, num = full.match(/[\d,.]+/)[0], end = +num.replace(/,/g, ""), dec = num.includes(".") ? 1 : 0;
    let t0;
    const step = t => {
      t0 ??= t; const p = Math.min((t - t0) / 1500, 1);
      e.target.textContent = p < 1 ? full.replace(num, (end * p).toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec })) : full;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }));
  $$("[data-n]").forEach(el => co.observe(el));
}
