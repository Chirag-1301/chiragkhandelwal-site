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
    n: "$2Mn+",
    l: "saved every year",
    w: "Dell Technologies",
    s: "Spearheaded Microsoft license optimisation with 20+ members and recovered 20K+ licenses.",
  },
  {
    n: "82%",
    l: "sales increase",
    w: "Cocoblu Retail",
    s: "Diagnosed a brand pricing gap with root cause analysis and aligned 4+ Quick Commerce apps. Units velocity rose 97%.",
  },
  {
    n: "Top 0.1%",
    l: "of 1.5L+ employees",
    w: "Dell Technologies",
    s: "Fast-track promotion in 18 months against an average of 30, rated 5-star across 2 cycles.",
  },
  {
    n: "240K+",
    l: "users reached",
    w: "Dell Technologies",
    s: "Enforced a group expiration policy for 240K+ and built 2 Outlook add-ins with Cisco via MS Graph API.",
  },
  {
    n: "6.9L+",
    l: "products analysed",
    w: "Cocoblu Retail",
    s: "Architected a Python web scraper across 6+ apps that cut brand research turnaround by 95%.",
  },
  {
    n: "9 TB+",
    l: "ownerless data cleaned",
    w: "Dell Technologies",
    s: "Pioneered M365 Asset Lifecycle governance and automated cleanup of 120K+ objects.",
  },
  {
    n: "Top 4",
    l: "of 1.9K+ teams",
    w: "ICICI Lombard Case Comp.",
    s: "National Finalist from IIMB, prototyping SME and Motor Insurance solutions.",
  },
  {
    n: "3.39",
    l: "GPA out of 4.00 at IIMB",
    w: "IIM Bangalore",
    s: "Till term IV. Before that, 9.63/10.00 in B.Tech CSE at KIIT with department rank 12/850+.",
  },
];
const board = document.getElementById("board"),
  story = document.getElementById("story");
board.innerHTML = stats
  .map(
    (x, i) =>
      `<button class="tile" type="button" data-i="${i}" aria-pressed="false"><b>${esc(x.n)}</b><span>${esc(x.l)}</span></button>`,
  )
  .join("");
const pick = (i) => {
  board
    .querySelectorAll(".tile")
    .forEach((t) =>
      t.setAttribute("aria-pressed", t.dataset.i == i ? "true" : "false"),
    );
  const x = stats[i];
  story.classList.remove("swap");
  void story.offsetWidth;
  story.classList.add("swap");
  story.innerHTML = `<i>${esc(x.w)}</i><p>${esc(x.s)}<small>${esc(x.n)} ${esc(x.l)}</small></p>`;
};
board.addEventListener("click", (e) => {
  const t = e.target.closest(".tile");
  if (t) {
    pick(t.dataset.i);
    story.scrollIntoView({ block: "nearest" });
  }
});
pick(0);
const cases = [
  {
    o: "Dell Technologies",
    h: "Recovering 20K+ Microsoft licenses",
    b: "$2Mn+",
    bl: "saved every year",
    w: "Microsoft license optimisation across the company.",
    how: "Led 20+ members; built a no-cost license classifier in Power Automate for 10K+ requests a year.",
    r: "20K+ licenses recovered and license request handling time cut by 90%.",
  },
  {
    o: "Cocoblu Retail",
    h: "Fixing a brand pricing gap on Quick Commerce",
    b: "+82%",
    bl: "sales",
    w: "A brand priced inconsistently across Quick Commerce apps.",
    how: "Root cause analysis, alignment across 4+ apps, and interviews with 15+ brand managers for a 7-step launch playbook.",
    r: "Sales up 82%, units velocity up 97%, 5+ brands onboarded with the playbook.",
  },
  {
    o: "Cocoblu Retail",
    h: "Choosing what to launch on Amazon Now",
    b: "150+",
    bl: "ASINs picked",
    w: "Pick the right brands and products to launch.",
    how: "Python scraper over 6.9L+ products on 6+ apps, then a Power BI ranker on 15+ KPIs.",
    r: "Brand research turnaround down 95%; top 150+ ASINs across 10+ brands at ₹1Cr+ sales a week.",
  },
  {
    o: "Dell Technologies",
    h: "A Copilot bot for faster answers",
    b: "90%",
    bl: "less info lookup",
    w: "Information scattered across 5+ SharePoint sites.",
    how: "Hosted an MS Copilot bot built on Azure OpenAI.",
    r: "1K+ users engaged and 90% less time spent looking things up.",
  },
  {
    o: "Dell Technologies",
    h: "Cleaning up a 240K-user Microsoft 365 estate",
    b: "50K+",
    bl: "inactive groups purged",
    w: "Inactive groups, ownerless data and external accounts.",
    how: "Directed 5+ teams and 10+ PMs; audited 3K+ non-Dell mailboxes with 50+ leaders.",
    r: "Expiration policy for 240K+, 9 TB+ of data and 120K+ objects cleaned, 2K+ external accounts purged.",
  },
];
document.getElementById("caselist").innerHTML = cases
  .map(
    (c, i) =>
      `<article class="case" style="--i:${i}"><div class="cl"><div class="org">${esc(c.o)}</div><h3>${esc(c.h)}</h3><div class="big">${esc(c.b)}</div><div class="bl">${esc(c.bl)}</div></div><div class="cr"><div><b>What</b><p>${esc(c.w)}</p></div><div><b>How</b><p>${esc(c.how)}</p></div><div><b>Result</b><p>${esc(c.r)}</p></div></div></article>`,
  )
  .join("");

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
document.getElementById("aw").innerHTML = aw
  .map(
    (a) =>
      `<div class="a"><b>${esc(a[0])}</b><h3>${esc(a[1])}</h3><p>${esc(a[2])}</p><small>${esc(a[3])}</small></div>`,
  )
  .join("");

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
const icons = [
  "M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6M12 3v18",
  "M2 18l7-7 4 4 9-10m-7 0h7v7",
  "M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v7m-5 0h10",
  "M2 21v-2q0-5 7-5t7 5v2M9 3a4 4 0 1 0 .01 0M16 3q7 4 0 8m2 4q4 0 4 6",
  "M2 7l10-5 10 5v11l-10 5-10-5zM2 7l10 5 10-5M12 12v11",
  "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6",
  "M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z",
  "M1 9l11-6 11 6-11 6zM6 12v6q6 5 12 0v-6",
];
const svg = (d) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
all(".tile").forEach((tile, i) =>
  tile.insertAdjacentHTML("afterbegin", svg(icons[i])),
);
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
  links.forEach((a) => a.classList.toggle("active", a === active));
  if (active) glide(active);
}
addEventListener("scroll", scrollState, { passive: true });
scrollState();
const filters = all(".filters button"),
  clearSaved = $("#clear"),
  cards = all(".case");
let saved = new Set(),
  onlySaved = false;
try {
  saved = new Set(JSON.parse(localStorage.saved));
} catch {}
$("#caselist").insertAdjacentHTML(
  "afterend",
  '<p id="empty" role="status">No saved case studies yet. Select a heart to save one on this device.</p>',
);
cards.forEach((card, i) => {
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
    if (card.hidden) filters[1].focus();
  };
  card.append(heart);
});
function renderSaved() {
  store("saved", JSON.stringify([...saved]));
  cards.forEach((card, i) => {
    const selected = saved.has(cases[i].h);
    card.hidden = onlySaved && !selected;
    card.querySelector(".heart").setAttribute("aria-pressed", selected);
  });
  filters[1].textContent = "Saved (" + saved.size + ")";
  filters[0].setAttribute("aria-pressed", !onlySaved);
  filters[1].setAttribute("aria-pressed", onlySaved);
  glide(filters[+onlySaved]);
  clearSaved.hidden = !onlySaved || !saved.size;
  $("#empty").hidden = !onlySaved || saved.size > 0;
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
let hold;
function cancelHold() {
  clearTimeout(hold);
  clearSaved.classList.remove("holding");
}
function resetSaved() {
  cancelHold();
  saved.clear();
  renderSaved();
  filters[1].focus();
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
const dialog = $("dialog"),
  input = $("input");
const entries = all("section").map((section) => ({
  name: section.querySelector("h2").textContent,
  hash: "#" + section.id,
  text:
    section.textContent +
    (section.id === "impact" ? JSON.stringify(stats) : ""),
}));
entries.push(
  ...cases.map((c, i) => ({
    name: c.h,
    hash: "#case-" + i,
    text: Object.values(c).join(" "),
  })),
);
input.oninput = () => {
  const hits = entries.filter((entry) =>
    entry.text.toLowerCase().includes(input.value.trim().toLowerCase()),
  );
  $("#results").innerHTML =
    hits
      .map((entry) => `<a href="${entry.hash}">${esc(entry.name)}</a>`)
      .join("") || "No results";
};
$("#find").onclick = () => {
  input.value = "";
  input.oninput();
  dialog.showModal();
};
$("#results").onclick = (e) => {
  if (e.target.closest("a")) {
    filters[0].click();
    dialog.close();
  }
};
input.onkeydown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    $("#results a")?.click();
  }
};
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    $("#find").click();
  }
});
addEventListener(
  "pointermove",
  (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    root.style.setProperty("--x", e.clientX + "px");
    root.style.setProperty("--y", e.clientY + "px");
  },
  { passive: true },
);
all(".btn,.tile,.case").forEach((el) => {
  let last, timer;
  el.onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(),
      x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2;
    if (el.matches(".btn"))
      el.style.transform = `translate(${x * 0.075}px,${y * 0.12}px)`;
    else if (last) {
      const tilt = (d) =>
        Math.max(
          -4,
          Math.min(4, (d * 4) / Math.max(1, e.timeStamp - last.timeStamp)),
        );
      el.style.transform = `perspective(900px) rotateX(${tilt(last.clientY - e.clientY)}deg) rotateY(${tilt(e.clientX - last.clientX)}deg)`;
      clearTimeout(timer);
      timer = setTimeout(() => (el.style.transform = ""), 160);
    }
    last = e;
  };
  el.onpointerleave = () => {
    last = null;
    el.style.transform = "";
  };
});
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
