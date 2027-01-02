// "Seen on TikTok" list for the homepage.
// Add one entry per video. A video only shows once its date has arrived,
// and the newest one is shown first as "Today's video".
// products = keys from assets/links.js. guide = page with the full write-up (optional).
window.TIKTOK_VIDEOS = [
  { date: "2026-12-09", title: "Gifts contractors actually use", products: ["led-headlamp", "magnetic-wristband", "insulated-tumbler", "gel-knee-pads"], guide: "contractor-gifts.html" },
  { date: "2026-12-09", title: "3 tools every new plumber should buy first", products: ["basin-wrench", "tubing-cutter", "pipe-wrench"], guide: "new-plumber-tools.html" },
  { date: "2026-12-09", title: "Stop losing tools on the job (tool bags)", products: ["open-top-tool-bag", "closed-top-tool-bag", "tool-backpack"], guide: "job-site-tool-bag.html" },
  { date: "2026-12-10", title: "The headlamp every tradesman needs", products: ["led-headlamp"] },
  { date: "2026-12-11", title: "Stocking stuffers he'll actually use", products: ["magnetic-wristband", "magnetic-pickup", "carhartt-beanie", "led-headlamp", "insulated-tumbler"], guide: "stocking-stuffers-for-contractors.html" },
  { date: "2026-12-12", title: "The hat every tradesman wears", products: ["carhartt-beanie"] },
  { date: "2026-12-12", title: "No more cables: the magnetic power bank", products: ["magnetic-power-bank"], guide: "cool-finds.html" },
  { date: "2026-12-12", title: "Check every hotel room before you unpack", products: ["camera-detector"], guide: "cool-finds.html" },
  { date: "2026-12-12", title: "The jar opener every grandparent needs", products: ["jar-opener"], guide: "cool-finds.html" },
  { date: "2026-12-13", title: "Your knees will thank you by Friday", products: ["gel-knee-pads"] },
  { date: "2026-12-13", title: "Check if it's live before you touch it", products: ["voltage-tester"] },
  { date: "2026-12-13", title: "One tool on your belt beats a trip to the truck", products: ["leatherman-wingman"] },
  { date: "2026-12-13", title: "The beanie every tradesman wears all winter", products: ["carhartt-beanie"] },
  { date: "2026-12-13", title: "Working in the dark? Hands-free headlamp", products: ["led-headlamp"] },
  { date: "2026-12-13", title: "Stop dropping screws off the ladder", products: ["magnetic-wristband"] },
  { date: "2026-12-14", title: "The big gift: drill + impact driver kit", products: ["dewalt-combo"] },
  { date: "2026-12-15", title: "Contractor Estimate Template — totals, tax & deposit calculate", products: [], shop: { label: "Contractor Estimate Template → BlueprintDeck on Etsy", url: "https://blueprintdeck.etsy.com" } },
  { date: "2026-12-15", title: "Dropped a screw where your hand can't reach? Magnetic pickup tool with LED light", products: ["magnetic-pickup"] },
  { date: "2026-12-16", title: "Top 5 Christmas gifts for tradesmen", products: ["carhartt-beanie", "leatherman-wingman", "dewalt-combo", "magnetic-pickup", "magnetic-wristband"], guide: "christmas-gifts.html" },
  { date: "2026-12-16", title: "Screws wobbling? Magnetic bit holder / screw holder bit", products: ["magnetic-bit-holder"] },
  { date: "2026-12-17", title: "Gifts for the plumber in your life", products: ["led-headlamp", "basin-wrench", "tubing-cutter", "gel-knee-pads", "magnetic-pickup", "leatherman-wingman"], guide: "best-gifts-for-plumbers.html" },
  { date: "2026-12-17", title: "Tight Spots? Right-Angle Drill Attachment", products: ["right-angle-drill-attachment"] },
  { date: "2026-12-18", title: "Gifts for the electrician in your life", products: ["voltage-tester", "wire-stripper", "led-headlamp", "leatherman-wingman", "magnetic-wristband", "dewalt-combo"], guide: "gifts-for-electricians.html" },
  { date: "2026-12-18", title: "Strip, crimp, done: Multi-Function Wire Stripper", products: ["multi-function-wire-stripper"] },
  { date: "2026-12-19", title: "Stocking stuffers: real tools, not junk", products: ["magnetic-wristband", "magnetic-pickup", "carhartt-beanie", "led-headlamp", "insulated-tumbler"], guide: "stocking-stuffers-for-contractors.html" },
  { date: "2026-12-19", title: "Hole in the wall? SiliMax Wall Repair Pro Kit", products: ["drywall-patch-kit"] },
  { date: "2026-12-20", title: "3 gifts he doesn't have yet", products: ["magnetic-wristband", "magnetic-pickup", "insulated-tumbler"], guide: "christmas-gifts.html" },
  { date: "2026-12-21", title: "Small gift or big gift?", products: ["magnetic-pickup", "dewalt-combo"], guide: "christmas-gifts.html" },
  { date: "2026-12-22", title: "3 last-minute gifts for him", products: ["carhartt-beanie", "leatherman-wingman", "magnetic-pickup"], guide: "christmas-gifts.html" },
  { date: "2026-12-23", title: "Last call: top 5 gifts for tradesmen", products: ["carhartt-beanie", "leatherman-wingman", "dewalt-combo", "magnetic-pickup", "magnetic-wristband"], guide: "christmas-gifts.html" },
  { date: "2026-12-20", title: "No More Guessing? JAXWQ Stud Finder Wall Scanner", products: ["stud-finder"] },
  { date: "2026-12-20", title: "Your knees will thank you by Friday — REXBETI Knee Pads", products: ["rexbeti-knee-pads"] },
  { date: "2026-12-20", title: "Feet and Inches, Not Decimals: MILESEEY Laser Measure", products: ["laser-measure"] },
  { date: "2026-12-21", title: "Length Times Width: MILESEEY Laser Measure Does the Area", products: ["laser-measure"] },
  { date: "2026-12-22", title: "Square on Your Hip, Not on the Floor: Holstery SquareMaster Pro", products: ["square-holder"] },
  { date: "2026-12-23", title: "Working in the Dark? LHOTSE LED Work Light", products: ["led-work-light"] },
  { date: "2026-12-24", title: "Swap Bits, Not Drivers? Klein Tools 11-in-1 Screwdriver", products: ["klein-11-in-1-screwdriver"] },
  { date: "2026-12-26", title: "Contour Gauge Copies Any Shape — Feely 12-inch Contour Gauge", products: ["contour-gauge"] },
  { date: "2026-12-27", title: "Working in the Dark? Milwaukee USB Rechargeable Headlamp", products: ["led-headlamp"] },
  { date: "2026-12-28", title: "Stop Dropping Screws \u2014 RAK Magnetic Wristband", products: ["magnetic-wristband"] },
  { date: "2026-12-29", title: "Low Tire on the Job? AstroAI L7 Tire Inflator \u2014 $22.99", products: ["astroai-l7-tire-inflator"] },
  { date: "2026-12-30", title: "Outlet Wired Wrong? Klein Tools RT210 Outlet Tester \u2014 $10.98", products: ["klein-rt210"] },
  { date: "2026-12-31", title: "Crooked Lines? Fanttik D2 Pocket Green Beam Laser Level", products: ["fanttik-d2"] },
  { date: "2027-01-02", title: "Which Breaker Controls That Outlet? Klein Tools ET310 Breaker Finder", products: ["klein-et310"] }
];

window.PRODUCT_NAMES = {
  "basin-wrench": "RIDGID basin wrench",
  "tubing-cutter": "RIDGID tubing cutter",
  "pipe-wrench": "RIDGID 14\" pipe wrench",
  "open-top-tool-bag": "CLC open-top tool bag",
  "closed-top-tool-bag": "DEWALT closed-top tool bag",
  "tool-backpack": "DEWALT tool backpack",
  "led-headlamp": "Milwaukee rechargeable headlamp",
  "magnetic-wristband": "RAK magnetic wristband",
  "insulated-tumbler": "YETI Rambler 30 oz tumbler",
  "gel-knee-pads": "DEWALT gel knee pads",
  "voltage-tester": "Klein voltage tester",
  "wire-stripper": "Klein wire stripper",
  "carhartt-beanie": "Carhartt knit beanie",
  "leatherman-wingman": "Leatherman Wingman multi-tool",
  "dewalt-combo": "DEWALT 20V drill + impact kit",
  "magnetic-pickup": "Magnetic pickup tool with light",
  "magnetic-bit-holder": "Magnetic bit holder / screw holder bit",
  "right-angle-drill-attachment": "Right-angle drill attachment",
  "multi-function-wire-stripper": "Multi-Function Wire Stripper",
  "drywall-patch-kit": "SiliMax Wall Repair Pro Kit",
  "stud-finder": "JAXWQ Stud Finder Wall Scanner",
  "rexbeti-knee-pads": "REXBETI Knee Pads",
  "laser-measure": "MILESEEY Laser Measure",
  "square-holder": "Holstery SquareMaster Pro",
  "jar-opener": "Electric jar opener",
  "camera-detector": "Hidden camera detector",
  "magnetic-power-bank": "Magnetic power bank for iPhone",
  "led-work-light": "LHOTSE 2-Pack Rechargeable LED Work Light",
  "klein-11-in-1-screwdriver": "Klein Tools 11-in-1 Screwdriver",
  "contour-gauge": "Feely 12-inch Contour Gauge",
  "klein-clamp-meter": "Klein Tools CL800 Clamp Meter",
  "astroai-l7-tire-inflator": "AstroAI L7 Tire Inflator",
  "klein-rt210": "Klein Tools RT210 Outlet Tester",
  "fanttik-d2": "Fanttik D2 Pocket Green Beam Laser Level",
  "klein-et310": "Klein Tools ET310 AC Circuit Breaker Finder"
};

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("tiktok-list");
  if (!box) return;
  const links = window.AFFILIATE_CONFIG?.links ?? {};
  const names = window.PRODUCT_NAMES;
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Product thumbnails next to matching shopping/download links (hrefs and order unchanged).
setTimeout(()=>{
const thumbs=[
["DEWALT 20V drill + impact kit","assets/products/drill-impact-kit.jpg","Illustrative picture of a drill and impact driver kit"],
["RAK magnetic wristband","assets/products/magnetic-wristband.jpg","Illustrative picture of a magnetic wristband"],
["Milwaukee rechargeable headlamp","assets/products/rechargeable-headlamp.jpg","Illustrative picture of a rechargeable headlamp"],
["Carhartt knit beanie","assets/products/knit-beanie.jpg","Illustrative picture of a knit beanie"],
["Leatherman Wingman multi-tool","assets/products/folding-multitool.jpg","Illustrative picture of a folding multi-tool"],
["Klein voltage tester","assets/products/voltage-tester.jpg","Illustrative picture of a voltage tester"],
["DEWALT gel knee pads","assets/products/gel-knee-pads.jpg","Illustrative picture of gel knee pads"],
["4635331130","assets/products/blueprintdeck-bundle.jpg","Illustrative picture of the Contractor Business Templates Bundle"],
["4635276327","assets/products/blueprintdeck-starter.jpg","Illustrative picture of the Contractor Business Starter Kit"],
["free-contractor-invoice.zip","assets/products/free-invoice-template.jpg","Illustrative picture of a free contractor invoice template"],
["Browse all templates","assets/products/blueprintdeck-shop.jpg","Illustrative picture of BlueprintDeck contractor templates"]
];
document.querySelectorAll("a").forEach(a=>{
if(a.dataset.thumb)return;
const hit=thumbs.find(t=>a.textContent.includes(t[0])||a.href.includes(t[0]));
if(!hit)return;
a.dataset.thumb="1";
const label=a.textContent.trim();
const img=document.createElement("img");
img.src=hit[1];img.alt=hit[2];img.className="product-thumb";img.loading="lazy";img.width=56;img.height=56;
const span=document.createElement("span");
span.className="product-link-text";span.textContent=label;
a.textContent="";a.append(img,span);
a.classList.add(hit[0]==="Browse all templates"?"product-link-inline":"product-link");
});
const sub=document.querySelector(".tt-sub");
if(!document.querySelector(".thumb-disclosure")){
const p=document.createElement("p");
p.className="tt-sub thumb-disclosure";
p.textContent="Product pictures are illustrative demo images, not exact manufacturer photos.";
if(sub)sub.after(p);else{const box=document.getElementById("tiktok-list");if(box)box.before(p);}
}
});

  const videos = window.TIKTOK_VIDEOS
    .map((v, i) => ({ ...v, i }))
    .filter(v => v.date <= today)
    .sort((a, b) => (b.date.localeCompare(a.date)) || (b.i - a.i));

  videos.forEach((video, index) => {
    const card = document.createElement("article");
    card.className = "tt-card" + (index === 0 ? " tt-latest" : "");

    const label = document.createElement("p");
    label.className = "tt-label";
    label.textContent = index === 0 ? "▶ Latest video" : new Date(video.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
    card.append(label);

    const title = document.createElement("h3");
    title.textContent = video.title;
    card.append(title);

    for (const key of video.products) {
      const url = links[key];
      if (!url) continue;
      const a = document.createElement("a");
      a.className = "btn-amazon tt-btn";
      a.href = url;
      a.rel = "sponsored nofollow noopener";
      a.target = "_blank";
      a.textContent = `${names[key] ?? key} → Amazon`;
      a.addEventListener("click", () => window.goatcounter?.count?.({ path: `click-${key}`, title: names[key] ?? key, event: true, no_session: true }));
      card.append(a);
    }

    if (video.shop) {
      const a = document.createElement("a");
      a.className = "btn-amazon tt-btn";
      a.href = video.shop.url;
      a.rel = "noopener";
      a.target = "_blank";
      a.textContent = video.shop.label;
      card.append(a);
    }

    if (video.guide) {
      const more = document.createElement("a");
      more.className = "tt-more";
      more.href = video.guide;
      more.textContent = "Why I picked these →";
      card.append(more);
    }
    box.append(card);
  });

  if (!videos.length) document.getElementById("tiktok")?.remove();
});
