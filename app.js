const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const stats = [
  {
    q: "How could Dell spend less on Microsoft licenses?",
    n: "$2Mn+",
    l: "saved every year",
    w: "Dell Technologies",
    s: "I led a team of 20+ to recover unused Microsoft licenses. We reclaimed 20,000+ licenses, cutting annual costs by more than $2 million.",
  },
  {
    q: "What happened when a brand aligned its prices across apps?",
    n: "82%",
    l: "sales increase",
    w: "Cocoblu Retail",
    s: "I traced a pricing gap to inconsistent prices across quick commerce apps. We aligned prices across 4+ apps, and unit velocity rose 97%.",
  },
  {
    q: "How did my performance at Dell compare with my peers?",
    action: "See the details",
    n: "Top 0.1%",
    l: "of 1.5L+ employees",
    w: "Dell Technologies",
    s: "Fast-track promotion in 18 months against an average of 30, rated 5-star across 2 cycles.",
  },
  {
    q: "How many people did the new group policy reach?",
    n: "240K+",
    l: "users reached",
    w: "Dell Technologies",
    s: "Enforced a group expiration policy for 240K+ and built 2 Outlook add-ins with Cisco via MS Graph API.",
  },
  {
    q: "How could the team research brands faster?",
    n: "6.9L+",
    l: "products analysed",
    w: "Cocoblu Retail",
    s: "Architected a Python web scraper across 6+ apps that cut brand research turnaround by 95%.",
  },
  {
    q: "How much ownerless data could we remove?",
    n: "9 TB+",
    l: "ownerless data cleaned",
    w: "Dell Technologies",
    s: "Pioneered M365 Asset Lifecycle governance and automated cleanup of 120K+ objects.",
  },
  {
    q: "How did our insurance prototypes fare nationally?",
    action: "See the details",
    n: "Top 4",
    l: "of 1.9K+ teams",
    w: "ICICI Lombard Case Comp.",
    s: "National Finalist from IIMB, prototyping SME and Motor Insurance solutions.",
  },
  {
    q: "How am I doing academically at IIM Bangalore?",
    action: "See the details",
    n: "3.39",
    l: "GPA out of 4.00 at IIMB",
    w: "IIM Bangalore",
    s: "Till term IV. Before that, 9.63/10.00 in B.Tech CSE at KIIT with department rank 12/850+.",
  },
];
const cases = [
  {
    q: "Which products should launch on Amazon Now?",
    o: "Cocoblu Retail",
    h: "Choosing what to launch on Amazon Now",
    b: "150+",
    bl: "ASINs selected",
    w: "The team needed to compare brands and products across 6+ quick commerce apps.",
    how: "I used Python to collect data on 690,000+ products, then ranked them in Power BI using 15+ KPIs.",
    r: "Brand research took 95% less time. The 150+ shortlisted ASINs covered 10+ brands with ₹1Cr+ in weekly sales.",
  },
  {
    q: "How could we classify 10,000+ license requests at no extra cost?",
    o: "Dell Technologies",
    h: "Recovering 20K+ Microsoft licenses",
    b: "$2Mn+",
    bl: "saved every year",
    w: "Microsoft license optimisation across the company.",
    how: "I led a team of 20+ and built a Power Automate classifier that handled 10,000+ requests a year at no extra cost.",
    r: "20K+ licenses recovered and license request handling time cut by 90%.",
  },
  {
    q: "How could a pricing fix become a repeatable launch process?",
    o: "Cocoblu Retail",
    h: "Fixing a brand pricing gap on Quick Commerce",
    b: "+82%",
    bl: "sales",
    w: "A brand priced inconsistently across Quick Commerce apps.",
    how: "I identified the pricing gap, aligned prices across 4+ apps and interviewed 15+ brand managers to build a seven-step launch playbook.",
    r: "Sales up 82%, units velocity up 97%, 5+ brands onboarded with the playbook.",
  },
  {
    q: "How could employees find answers across 5+ SharePoint sites?",
    o: "Dell Technologies",
    h: "A Copilot bot for faster answers",
    b: "90%",
    bl: "less info lookup",
    w: "Information scattered across 5+ SharePoint sites.",
    how: "I hosted a Microsoft Copilot bot built on Azure OpenAI.",
    r: "1K+ users engaged and 90% less time spent looking things up.",
  },
  {
    q: "How could Dell retire inactive Microsoft 365 groups at scale?",
    o: "Dell Technologies",
    h: "Cleaning up a 240K-user Microsoft 365 estate",
    b: "50K+",
    bl: "inactive groups purged",
    w: "Inactive groups, ownerless data and external accounts.",
    how: "I directed 5+ teams and 10+ PMs and audited 3,000+ non-Dell mailboxes with 50+ leaders.",
    r: "Expiration policy for 240K+, 9 TB+ of data and 120K+ objects cleaned, 2K+ external accounts purged.",
  },
];
const jr = [
  {
    t: "2005 to 2017",
    h: "M.P. Birla Foundation, Kolkata",
    p: "94.00% in ICSE and 89.50% in ISC. Gold Medalist in Class XI, co-founded the LMNTRIX tech club.",
  },
  {
    t: "2021",
    h: "B.Tech CSE, KIIT",
    p: "9.63/10.00, department rank 12/850+, qualified GATE. Won Dell Hack-2-Hire and a Pre-Placement Offer, 7/21 out of 4K+.",
  },
  {
    t: "2021 to 2025",
    h: "Software Engineer II, Dell",
    p: "46 months across governance, automation and AI. President’s Award and Game Changer Award.",
  },
  {
    t: "2025 to 2027",
    h: "MBA (PGP), IIM Bangalore",
    p: "3.39/4.00 till term IV. Student exchange at RSM Erasmus University, Netherlands, selected 1/2 of 550+.",
  },
  {
    t: "Apr to May 2026",
    h: "Vendor Manager Intern, Cocoblu",
    p: "Amazon Now. Launched 10+ brands and 150+ ASINs and converted the internship into a PPO.",
    now: 1,
  },
];
document.getElementById("jr").innerHTML = jr
  .map(
    (s) =>
      `<div class="st${s.now ? " now" : ""}"><time>${esc(s.t)}</time><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`,
  )
  .join("");

const aw = [
  [
    "Top 4",
    "National Finalist, ICICI Lombard Case Comp.",
    "Top 4 of 1.9K+ teams; prototyped SME and Motor Insurance solutions.",
    "IIMB 2026",
  ],
  [
    "1/90+",
    "Data Beyond Boundaries analytics case comp.",
    "Qualified among 1.4K+ teams, with 72K+ registrations.",
    "IIMB 2025",
  ],
  [
    "Top 0.1%",
    "Top Performer",
    "Rated 5-star by manager for 4 consecutive appraisal cycles, among 1.5L+ employees globally.",
    "Dell 2024",
  ],
  [
    "18 months",
    "Fast-track promotion",
    "Promoted ahead of cycle for innovation and standout delivery, versus an average of 30 months.",
    "Dell 2023",
  ],
  [
    "₹40K",
    "President\u2019s Award",
    "1/10 of 1/300+ teams; curated dev templates for 5K+ apps and an SMTP migration.",
    "Dell 2024",
  ],
  [
    "₹60K",
    "Game Changer Award",
    "Email auto-expiry rollout for 150K+ users with 85% tag adoption.",
    "Dell 2023",
  ],
  [
    "Winner",
    "Dell Hack-2-Hire",
    "Built a product recommender extension; 1/21 of 200+ to secure an internship.",
    "KIIT 2019",
  ],
  [
    "16/5K+",
    "Masai Road to Code Challenge",
    "College winner (1/125+) and 16th nationally out of 5K+.",
    "KIIT 2021",
  ],
  [
    "68/70",
    "Merit Scholar",
    "Scored 9+ grade points in 68 of 70 courses; department rank 12/850+.",
    "KIIT 2021",
  ],
  [
    "GATE",
    "Qualified GATE, Computer Science",
    "National exam for postgraduate and PSU roles.",
    "KIIT 2021",
  ],
  [
    "Runner-up",
    "Google Hash Code 2019 qualifier",
    "College runner-up among 100+ teams of 4.",
    "KIIT 2019",
  ],
  [
    "Rank 1",
    "Batch and subject topper",
    "Rank 1/250+ in Class XI across Commerce and Science; Computer Science topper in Classes XI and XII.",
    "MPB 2016\u201317",
  ],
];
const hl = (id, a) => {
  document.getElementById(id).innerHTML = a
    .map(
      (x) =>
        `<div class="h"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`,
    )
    .join("");
};
hl("hl-c", [
  [
    "₹2Cr+",
    "Programmed a weekly business review scorecard pipeline: 30+ KPIs across 3 categories for 2 GLs, tracking GMS/week of ₹2Cr+",
  ],
  [
    "6.5%",
    "Product ranker for Amazon Now shortlisted 150+ ASINs and contributed 6.5% of GMS/week",
  ],
  [
    "2K+",
    "Man-hours a year saved by automating festival assortment across 50+ categories and 30+ brands",
  ],
  [
    "95%",
    "Faster brand research with an AI web scraping tool over 6.9L+ listings from 6+ Quick Commerce apps",
  ],
]);
hl("hl-d", [
  [
    "20K+",
    "Users logged on a Virtual Asset Dashboard in its first month, enabling deletion of 10K+ mailboxes",
  ],
  [
    "4K+",
    "Man-hours saved by piloting Microsoft email automation with 10+ teams, automating 60+ manual tasks",
  ],
  [
    "9K+",
    "Issues reduced with a support ticket tracker built with 10+ teams, saving 3K+ man-hours a year",
  ],
  [
    "20K+",
    "Monthly views on 10+ Power Platform BI dashboards used by 1K+ leaders",
  ],
  [
    "100K+",
    "Mailing lists brought under a 2-owner policy as PM for mailing list governance, removing 20K+ inactive lists",
  ],
  [
    "$300K+",
    "Saved yearly by programming 2K+ hierarchy-based mailing list memberships from 50+ Workday fields",
  ],
  [
    "200+",
    "Vendors brought onto standardised alert management across 10+ BUs, saving 1K+ man-hours a year",
  ],
  [
    "75%",
    "Infra cost cut by revamping the CEO\u2019s mailbox monitoring app on MS Graph API, with 95% better efficiency",
  ],
]);

const li = (a) =>
  a
    .map(
      (x) =>
        `<li><b>${esc(x[0])}</b><i>${esc(x[2])}</i><span>${esc(x[1])}</span></li>`,
    )
    .join("");
document.getElementById("lead").innerHTML = li([
  [
    "Event POC, Adobe Sprint\u201926 and Prodathon\u201926",
    "PM case competitions with 3.5K+ registrations from 50+ colleges and ₹2.3L+ in prizes.",
    "IIMB",
  ],
  [
    "Treasurer, Sigma PM & Tech Club",
    "1/14 of 600+. Budgeted ₹1.8L+, ran 10+ events and co-authored the club\u2019s PM Casebook.",
    "IIMB",
  ],
  [
    "Core Member, ISPMA University Chapter",
    "1/10 of 600+. Organised the SPM Summit India PM conference with 1K+ footfall.",
    "IIMB",
  ],
  [
    "Controller, Finals Facilitation Team",
    "1/4 volunteers. Ran backend tech systems for 100+ firms and helped place 250+.",
    "IIMB",
  ],
  [
    "Volunteer, IIMBue",
    "1/15 of 1,200+. 2-day alumni conclave with a ₹2Cr+ budget and 1K+ alumni footfall.",
    "IIMB",
  ],
  [
    "Intern Coach, ITDP Program",
    "Mentored 6 interns to 100% PPO conversion, highest rated coach in a cohort of 10+.",
    "Dell",
  ],
  [
    "Orchestrator, Dell Digital Summit",
    "Hyderabad and Bangalore, 1K+ global leaders and top talent, ₹1Cr+ budget.",
    "Dell",
  ],
  [
    "Operations Lead, KIIT Fest 6.0",
    "Managed 100+ volunteers, 20+ events and concerts, ₹1.4Cr+ budget, 25K+ footfall.",
    "KIIT",
  ],
  [
    "Head Coordinator, Konnexions",
    "Organised 20+ cloud and web development tutorials with 5+ faculty; completed 5+ projects.",
    "KIIT",
  ],
  [
    "Director, Sparsh",
    "Organised HOOPS, a basketball fundraiser for 50+ students from 10+ schools, raising ₹300K+.",
    "MPB",
  ],
]);
document.getElementById("give").innerHTML = li([
  [
    "Program Head, NSS Target JEE",
    "Taught 4 subjects to 700+ tribal students of Classes XI and XII at KISS, over 4K+ hours.",
    "KIIT",
  ],
  [
    "Coordinator, coding for underprivileged students",
    "Tutored 300+ students from Classes 5 to 12 in coding, leading 25+ volunteers.",
    "Dell",
  ],
  [
    "Skill Mentor, TIDE Initiative",
    "100+ hours of Power Platform training for 5+ BUs, up-skilling 30+ learners.",
    "Dell",
  ],
  [
    "Committee Head, Social & CSR",
    "200+ participants, 5+ events across 2 locations, ₹1 Cr+ budget.",
    "Dell",
  ],
  [
    "Organiser, solar lamps and greeting cards",
    "500+ made for underprivileged children, 400+ footfall.",
    "Dell",
  ],
]);

const clock = document.getElementById("clock");
const tick = () => {
  try {
    clock.textContent =
      "Bangalore, IN · " +
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
  } catch (e) {}
};
tick();
const clockTimer = setInterval(tick, 30000);

const cp = document.getElementById("cp"),
  cpm = document.getElementById("cpm");
const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const theme = $("#theme");
function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
function updateTheme() {
  theme.setAttribute("aria-pressed", root.dataset.theme === "light");
}
updateTheme();
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  store("theme", root.dataset.theme);
  updateTheme();
};
const photo = $(".ph img");
if (!photo.complete) {
  photo.parentElement.classList.add("loading");
  photo.onload = photo.onerror = () =>
    photo.parentElement.classList.remove("loading");
}
const svg = (d) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const menu = $("#menu"),
  more = $("#more");
function positionMenu() {
  const rect = more.getBoundingClientRect(),
    x = rect.left + rect.width / 2,
    left = Math.min(innerWidth - 210, x - 100);
  Object.assign(menu.style, { left: left + "px", top: rect.bottom + 8 + "px" });
  menu.style.setProperty("--origin", x - left + "px");
}
menu.onbeforetoggle = positionMenu;
menu.onclick = () => menu.hidePopover();
function glide(el) {
  const parent = el.parentElement;
  parent.style.setProperty("--left", el.offsetLeft + "px");
  parent.style.setProperty("--width", el.offsetWidth + "px");
}
const links = all(".links a");
function scrollState() {
  root.style.setProperty(
    "--progress",
    scrollY / Math.max(1, root.scrollHeight - innerHeight),
  );
  let active = links
    .filter((a) => $(a.hash).getBoundingClientRect().top < 150)
    .pop();
  // On desktop both sections share a row. Respect the chosen anchor.
  if (
    active?.hash === "#cases" &&
    location.hash === "#impact" &&
    $("#impact").offsetTop === $("#cases").offsetTop
  )
    active = links.find((a) => a.hash === "#impact");
  links.forEach((a) => a.classList.toggle("active", a === active));
  if (active) glide(active);
}
addEventListener("hashchange", scrollState);
addEventListener("scroll", scrollState, { passive: true });
scrollState();
// Keep slide navigation outside the changing content so keyboard focus stays put.
function makeDeck(container, items, content) {
  container.innerHTML = `
    <div class="slides" aria-live="polite" aria-atomic="true">
      ${items.map((item, i) => `<article hidden class="slide">${content(item, i)}</article>`).join("")}
    </div>
    <div class="pager">
      <button aria-label="Previous ${container.id === "board" ? "impact" : "case study"}">← Previous</button>
      <span></span>
      <button aria-label="Next ${container.id === "board" ? "impact" : "case study"}">Next →</button>
    </div>`;
  const slides = [...container.querySelectorAll(".slide")];
  const pager = container.querySelector(".pager");
  let active = 0,
    indices = items.map((_, i) => i);
  function show(index) {
    if (index !== active) slides[active].querySelector("details").open = false;
    active = index;
    slides.forEach((slide, i) => (slide.hidden = i !== active));
    const position = indices.indexOf(active) + 1;
    pager.querySelector("span").textContent = position + " / " + indices.length;
    slides[active].setAttribute(
      "aria-label",
      position + " of " + indices.length,
    );
    pager
      .querySelectorAll("button")
      .forEach((b) => (b.disabled = indices.length < 2));
  }
  function move(step) {
    show(
      indices[
        (indices.indexOf(active) + step + indices.length) % indices.length
      ],
    );
  }
  pager.firstElementChild.onclick = () => move(-1);
  pager.lastElementChild.onclick = () => move(1);
  show(0);
  return {
    slides,
    filter(predicate) {
      indices = items.map((_, i) => i).filter((i) => predicate(items[i]));
      show(indices.includes(active) ? active : indices[0]);
    },
  };
}
function decision(
  org,
  question,
  number,
  label,
  body,
  action = "See the decision",
) {
  return `<div class="org">${esc(org)}</div>
    <h3>${esc(question)}</h3>
    <div class="metric"><b>${esc(number)}</b> ${esc(label)}</div>
    <details><summary><span class="closed">${action}</span><span class="opened">Show less</span></summary>
      <div class="answer">${body}</div>
    </details>`;
}
makeDeck($("#board"), stats, (item) =>
  decision(
    item.w,
    item.q,
    item.n,
    item.l,
    `<p>${esc(item.s)}</p>`,
    item.action,
  ),
);
const caseDeck = makeDeck($("#caselist"), cases, (item) =>
  decision(
    item.o,
    item.q,
    item.b,
    item.bl,
    `<h4>Challenge</h4><p>${esc(item.w)}</p><h4>Decision</h4><p>${esc(item.how)}</p><h4>Outcome</h4><p>${esc(item.r)}</p>`,
  ),
);
const filters = all(".filters button"),
  clearSaved = $("#clear");
let saved = new Set(),
  onlySaved = false;
try {
  const previous = JSON.parse(localStorage.getItem("saved") || "[]");
  saved = new Set(cases.filter((c) => previous.includes(c.h)).map((c) => c.h));
} catch {}
caseDeck.slides.forEach((card, i) => {
  card.id = "case-" + i;
  const heart = document.createElement("button");
  heart.className = "heart";
  heart.innerHTML = svg("M12 21 3 12C-3 4 7 0 12 7C17 0 27 4 21 12Z");
  const title = cases[i].h;
  heart.setAttribute("aria-label", "Save " + title);
  heart.onclick = () => {
    if (saved.has(title)) saved.delete(title);
    else saved.add(title);
    renderSaved();
    if (card.hidden) $("#cases .slide:not([hidden]) .heart").focus();
  };
  card.append(heart);
});
function renderSaved() {
  store("saved", JSON.stringify([...saved]));
  if (!saved.size) onlySaved = false;
  caseDeck.slides.forEach((card, i) =>
    card
      .querySelector(".heart")
      .setAttribute("aria-pressed", saved.has(cases[i].h)),
  );
  caseDeck.filter((c) => !onlySaved || saved.has(c.h));
  $(".filters").hidden = !saved.size;
  filters[1].textContent = "Saved (" + saved.size + ")";
  filters[0].setAttribute("aria-pressed", !onlySaved);
  filters[1].setAttribute("aria-pressed", onlySaved);
  clearSaved.hidden = !onlySaved;
  glide(filters[+onlySaved]);
}
filters.slice(0, 2).forEach(
  (button, i) =>
    (button.onclick = () => {
      onlySaved = !!i;
      renderSaved();
    }),
);
renderSaved();
addEventListener("resize", () => {
  positionMenu();
  scrollState();
  glide(filters[+onlySaved]);
});

const awards = $("#aw"),
  showAwards = $("#show-awards");
awards.innerHTML = aw
  .map(
    ([score, title, detail, date]) => `
  <details class="a"><summary><span><small>${esc(date)}</small><b>${esc(score)}</b>${esc(title)}</span></summary>
  <p>${esc(detail)}</p></details>`,
  )
  .join("");
function expandAwards(expanded) {
  showAwards.setAttribute("aria-expanded", expanded);
  showAwards.textContent = expanded
    ? "Show fewer −"
    : `View all ${aw.length} +`;
  all("#aw details").forEach((card, i) => {
    card.hidden = !expanded && i >= 3;
    if (card.hidden) card.open = false;
  });
}
showAwards.onclick = () =>
  expandAwards(showAwards.getAttribute("aria-expanded") !== "true");
expandAwards(false);
function openDestination(hash) {
  if (["#do", "#journey", "#beyond"].includes(hash)) {
    const dest = $(hash);
    (dest.matches("details") ? dest : dest.querySelector("details")).open =
      true;
  }
}
openDestination(location.hash);
addEventListener("hashchange", () => openDestination(location.hash));
all("#menu a").forEach((link) =>
  link.addEventListener("click", () => openDestination(link.hash)),
);
new ResizeObserver(scrollState).observe(document.body);

let hold;
function cancelHold() {
  clearTimeout(hold);
  clearSaved.classList.remove("holding");
}
function resetSaved() {
  cancelHold();
  saved.clear();
  renderSaved();
  $("#cases .slide:not([hidden]) .heart")?.focus();
}
clearSaved.onpointerdown = (e) => {
  if (e.button !== 0) return;
  clearSaved.classList.add("holding");
  hold = setTimeout(resetSaved, 850);
};
clearSaved.onpointerup =
  clearSaved.onpointerleave =
  clearSaved.onpointercancel =
  window.onblur =
    cancelHold;
clearSaved.onclick = (e) => {
  if (!e.detail && confirm("Clear saved case studies?")) resetSaved();
};

// Match the original pointer's size and easing. Stop the loop once the ring settles.
const dot = $("#cur"),
  ring = $("#ring");
const mouseEnabled = matchMedia(
  "(hover: hover) and (pointer: fine) and (forced-colors: none)",
);
let x, y, rx, ry, frame;
function hidePointer() {
  root.classList.remove("has-cur");
  ring.classList.remove("down", "big");
  cancelAnimationFrame(frame);
  frame = 0;
}
function follow() {
  rx += (x - rx) * 0.14;
  ry += (y - ry) * 0.14;
  ring.style.transform = `translate(${rx}px,${ry}px)`;
  frame =
    Math.abs(x - rx) + Math.abs(y - ry) > 0.2
      ? requestAnimationFrame(follow)
      : 0;
}
function point(event) {
  if (
    event.pointerType !== "mouse" ||
    reduced.matches ||
    !mouseEnabled.matches ||
    event.target.closest("#menu")
  ) {
    hidePointer();
    return;
  }
  x = event.clientX;
  y = event.clientY;
  if (!root.classList.contains("has-cur")) {
    rx = x;
    ry = y;
    root.classList.add("has-cur");
  }
  dot.style.transform = `translate(${x}px,${y}px)`;
  ring.classList.toggle(
    "big",
    !!event.target.closest("a,button,summary,.deck,.a,.pl"),
  );
  if (!frame) frame = requestAnimationFrame(follow);
}
document.addEventListener("pointermove", point, { passive: true });
document.addEventListener("pointerover", point);
document.addEventListener("pointerleave", hidePointer);
window.addEventListener("blur", hidePointer);
reduced.addEventListener("change", hidePointer);
mouseEnabled.addEventListener("change", hidePointer);
window.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") ring.classList.add("down");
  else hidePointer();
});
window.addEventListener("pointerup", () => ring.classList.remove("down"));
window.addEventListener("pointercancel", hidePointer);

cp.onclick = async () => {
  cp.disabled = true;
  cp.classList.add("busy");
  cp.textContent = "Copying…";
  try {
    await navigator.clipboard.writeText($(".mail").textContent);
    cpm.textContent = "Copied";
  } catch {
    cpm.textContent = "Select the address above to copy it";
  } finally {
    await new Promise((resolve) => setTimeout(resolve, 450));
    cp.disabled = false;
    cp.classList.remove("busy");
    cp.textContent = "Copy email";
  }
};
