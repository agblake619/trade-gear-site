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
  { date: "2026-12-15", title: "Grab dropped screws (with a light)", products: ["magnetic-pickup"] },
  { date: "2026-12-16", title: "Top 5 Christmas gifts for tradesmen", products: ["carhartt-beanie", "leatherman-wingman", "dewalt-combo", "magnetic-pickup", "magnetic-wristband"], guide: "christmas-gifts.html" },
  { date: "2026-12-17", title: "Gifts for the plumber in your life", products: ["led-headlamp", "basin-wrench", "tubing-cutter", "gel-knee-pads", "magnetic-pickup", "leatherman-wingman"], guide: "best-gifts-for-plumbers.html" },
  { date: "2026-12-18", title: "Gifts for the electrician in your life", products: ["voltage-tester", "wire-stripper", "led-headlamp", "leatherman-wingman", "magnetic-wristband", "dewalt-combo"], guide: "gifts-for-electricians.html" },
  { date: "2026-12-19", title: "Stocking stuffers: real tools, not junk", products: ["magnetic-wristband", "magnetic-pickup", "carhartt-beanie", "led-headlamp", "insulated-tumbler"], guide: "stocking-stuffers-for-contractors.html" },
  { date: "2026-12-20", title: "3 gifts he doesn't have yet", products: ["magnetic-wristband", "magnetic-pickup", "insulated-tumbler"], guide: "christmas-gifts.html" },
  { date: "2026-12-21", title: "Small gift or big gift?", products: ["magnetic-pickup", "dewalt-combo"], guide: "christmas-gifts.html" },
  { date: "2026-12-22", title: "3 last-minute gifts for him", products: ["carhartt-beanie", "leatherman-wingman", "magnetic-pickup"], guide: "christmas-gifts.html" },
  { date: "2026-12-23", title: "Last call: top 5 gifts for tradesmen", products: ["carhartt-beanie", "leatherman-wingman", "dewalt-combo", "magnetic-pickup", "magnetic-wristband"], guide: "christmas-gifts.html" }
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
  "jar-opener": "Electric jar opener",
  "camera-detector": "Hidden camera detector",
  "magnetic-power-bank": "Magnetic power bank for iPhone"
};

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("tiktok-list");
  if (!box) return;
  const links = window.AFFILIATE_CONFIG?.links ?? {};
  const names = window.PRODUCT_NAMES;
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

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
