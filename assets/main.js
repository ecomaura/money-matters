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
