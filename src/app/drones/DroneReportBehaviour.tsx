"use client";

import { useEffect } from "react";

// Makes the Drone Report page respond to clicks: the month buttons on the map,
// the switch above the findings, the tabs and figure rows of the report
// preview, and the waitlist forms. The page markup carries data-act and
// data-submit attributes, and this file acts on them. It renders nothing.
//
// A waitlist form posts the sign-up to the Google Form "Drone Report Sign Up",
// and the form writes it as a row into the Google Sheet of the same name.
// Google does not let the page read its answer, so the page shows the
// confirmation without knowing that the row arrived.

type MapState = {
  label: string;
  badge: string;
  c1HaloR: number;
  c1RingR: number;
  c1Metric: string;
  c2HaloR: number;
  c2RingR: number;
  c2Metric: string;
  c4Opacity: number;
  c4HaloR: number;
  c4RingR: number;
  c4Metric: string;
  growing: string;
  fading: string;
  emerging: string;
};

const MAP_STATES: Record<string, MapState> = {
  JAN: {
    label: "SNAPSHOT: JANUARY BASELINE · 100% LOCKED REFERENCE AXES",
    badge: "Baseline structure locked · Reference floor calibrated",
    c1HaloR: 78, c1RingR: 44, c1Metric: "28.4% share (Baseline)",
    c2HaloR: 88, c2RingR: 48, c2Metric: "31.0% share (Baseline)",
    c4Opacity: 0.08, c4HaloR: 16, c4RingR: 10, c4Metric: "Unseen in Jan",
    growing: "Lived Stakes · 31.0% (Jan Base)",
    fading: "Sovereign Shield · 28.4% (Jan Base)",
    emerging: "0.0% · Quiet airspace baseline",
  },
  FEB: {
    label: "SNAPSHOT: FEBRUARY READ · INHERITED STRUCTURE APPLIED",
    badge: "Move > 95% chance floor · 2 shifts verified",
    c1HaloR: 68, c1RingR: 38, c1Metric: "25.9% (-2.5 pts vs Jan)",
    c2HaloR: 102, c2RingR: 56, c2Metric: "34.6% (+3.6 pts vs Jan)",
    c4Opacity: 0.78, c4HaloR: 42, c4RingR: 22, c4Metric: "6.8% NEW TOPIC POCKET",
    growing: "Lived Stakes · 34.6% (+3.6 pts ★)",
    fading: "Sovereign Shield · 25.9% (-2.5 pts)",
    emerging: "6.8% · Civil Airspace Sightings formed",
  },
  MAR: {
    label: "SNAPSHOT: MARCH READ · CONTINUOUS MONTHLY TRACKING",
    badge: "Move > 95% chance floor · 3 shifts verified",
    c1HaloR: 56, c1RingR: 31, c1Metric: "24.1% (-1.8 pts vs Feb)",
    c2HaloR: 118, c2RingR: 65, c2Metric: "38.2% (+3.6 pts vs Feb)",
    c4Opacity: 1, c4HaloR: 66, c4RingR: 35, c4Metric: "13.4% (+6.6 pts vs Feb)",
    growing: "Lived Stakes · 38.2% (+7.2 cumulative ★)",
    fading: "Sovereign Shield · 24.1% (-4.3 cumulative)",
    emerging: "13.4% · Airspace Pocket contesting blame",
  },
};

type Evidence = { title: string; posts: Array<{ quote: string; meta: string }> };

const EVIDENCE: Record<string, Evidence> = {
  lived_stakes: {
    title: "POSTS BEHIND FIGURE: PERSONAL COST & ESCALATION RISK (38.2%)",
    posts: [
      { quote: "“Every minister talks about ‘European skies’, nobody talks about why our local hospital ward shut down the same month a new drone budget cleared.”", meta: "YOUTUBE · CIVIC VOICE" },
      { quote: "“They call it autonomous deterrence until someone still has to sit in a trench operating it. Not with my son.”", meta: "REDDIT · CIVIC VOICE" },
    ],
  },
  sovereign_shield: {
    title: "POSTS BEHIND FIGURE: SOVEREIGN DETERRENCE & AIRSPACE SHIELD (24.1%)",
    posts: [
      { quote: "“Anyone watching eastern airspace knows unmanned air defense isn’t optional anymore. Either Europe builds its own shield or begs for one.”", meta: "REDDIT · CIVIC VOICE" },
      { quote: "“Electronic warfare and counter-UAS around power grids and ports should have been funded five years ago.”", meta: "X · CIVIC VOICE" },
    ],
  },
  staged_pretext: {
    title: "POSTS BEHIND FIGURE: MANUFACTURED PRETEXT & SKEPTICISM (19.4%)",
    posts: [
      { quote: "“Zero wreckage, zero arrests, blurry night lights—yet within 24 hours lobbyists have the exact procurement bill ready to sign.”", meta: "X · CIVIC VOICE" },
      { quote: "“Whenever public support dips, another ‘mystery drone’ conveniently buzzes an airport right before the evening news.”", meta: "YOUTUBE · CIVIC VOICE" },
    ],
  },
  persona_taxpayer: {
    title: "POSTS BEHIND PERSONA: OVERBURDENED LOCAL TAXPAYER (29%)",
    posts: [
      { quote: "“Commuter rail is broken, municipal taxes went up again, and Berlin somehow finds endless credit lines for autonomous weapons.”", meta: "FACEBOOK · CIVIC VOICE" },
      { quote: "“Ask ordinary families whether they feel safer from a reconnaissance drone contract or from affordable heating.”", meta: "YOUTUBE · CIVIC VOICE" },
    ],
  },
  persona_realist: {
    title: "POSTS BEHIND PERSONA: SECURITY & INDUSTRIAL REALIST (21%)",
    posts: [
      { quote: "“Modern deterrence is software iteration speed and mass-producible drones, not ten-year legacy procurement paperwork.”", meta: "REDDIT · CIVIC VOICE" },
      { quote: "“Keeping dual-use autonomy R&D inside domestic engineering hubs is the smartest industrial policy we actually have left.”", meta: "LINKEDIN · CIVIC VOICE" },
    ],
  },
  topic_industrial: {
    title: "POSTS BEHIND TOPIC: COUNTER-UAS TECH & REGIONAL JOBS (71% SUPPORTIVE)",
    posts: [
      { quote: "“Autonomous interceptors that protect grid substations without risking pilots are the easiest defense investment to justify.”", meta: "REDDIT · CIVIC VOICE" },
      { quote: "“High-skill robotics startups in Bavaria hiring hundreds of software engineers beat importing foreign systems every time.”", meta: "YOUTUBE · CIVIC VOICE" },
    ],
  },
  topic_airports: {
    title: "POSTS BEHIND TOPIC: CIVIL AIRPORT OVERFLIGHTS (51% VS 49% COLLISION)",
    posts: [
      { quote: "“Russian hybrid reconnaissance is testing response times over Leipzig/Halle and industrial parks in plain sight.”", meta: "X · SUPPORTIVE POLE" },
      { quote: "“Convenient how an unverified hobby quadcopter becomes a ‘hybrid war emergency’ the week defense budgets hit committee.”", meta: "X · ADVERSARIAL POLE" },
    ],
  },
  plat_x: {
    title: "PLATFORM SAMPLE: X / MICROBLOGS (34.0% SHARE · +4.8 PTS)",
    posts: [
      { quote: "“Breaking: Flight operations paused again after nocturnal drone sighting near cargo hub—still no legal authority to jam.”", meta: "X · REAL-TIME THREAD" },
      { quote: "“Notice how fast an unconfirmed sighting turns into calls for emergency powers.”", meta: "X · QUOTE REPLY" },
    ],
  },
  plat_youtube: {
    title: "PLATFORM SAMPLE: YOUTUBE COMMENTS (28.5% SHARE · +3.1 PTS)",
    posts: [
      { quote: "“Watched the whole 40-minute documentary on AI loitering munitions and nobody once asked who pays off the debt.”", meta: "YOUTUBE · DOCUMENTARY THREAD" },
      { quote: "“Politicians talk lightly about deterrence because their own kids won’t be drafted.”", meta: "YOUTUBE · TALK SHOW CLIP" },
    ],
  },
  plat_reddit: {
    title: "PLATFORM SAMPLE: REDDIT & FORUMS (21.2% SHARE)",
    posts: [
      { quote: "“Software-defined EW resilience matters far more than airframe aesthetics—look at how fast frequencies adapt.”", meta: "REDDIT · TECH THREAD" },
      { quote: "“Good breakdown of how European startups are closing the autonomy gap with US primes.”", meta: "REDDIT · INDUSTRY SUB" },
    ],
  },
  plat_tiktok: {
    title: "PLATFORM SAMPLE: TIKTOK & SHORT VIDEO (16.3% SHARE)",
    posts: [
      { quote: "“POV: You turned 18 right when everyone started arguing about drone warfare and conscription forms.”", meta: "TIKTOK · YOUTH CREATOR" },
      { quote: "“FPV clips make people realize old military playbooks are completely obsolete.”", meta: "TIKTOK · COMMENT THREAD" },
    ],
  },
  maker_primes: {
    title: "MAKER FOOTPRINT: ESTABLISHED PRIMES (64% OF MAKER CONVERSATION)",
    posts: [
      { quote: "“Short-range counter-drone air defense from Rheinmetall and Hensoldt radars is what actually closes the gap around bases.”", meta: "REDDIT · CIVIC VOICE" },
      { quote: "“Big prime contractors capture the special fund while parliament barely audits unit cost.”", meta: "X · CIVIC VOICE" },
    ],
  },
  maker_challengers: {
    title: "MAKER FOOTPRINT: AUTONOMOUS & AI CHALLENGERS (36% · +8.2 PTS)",
    posts: [
      { quote: "“Helsing, Quantum Systems and ARX Robotics prove European defense tech can move at startup speed instead of ten-year cycles.”", meta: "LINKEDIN / X · CIVIC VOICE" },
      { quote: "“Venture-backed AI drone startups are suddenly everywhere in policy panels—people want to know what autonomy rules apply.”", meta: "REDDIT · CIVIC VOICE" },
    ],
  },
};

const SWITCH_ON = "px-3.5 py-1.5 rounded font-mono text-xs font-semibold transition-all bg-amberRadar text-obsidian";
const MONTH_OFF = "px-3.5 py-1.5 rounded font-mono text-xs font-semibold transition-all text-slateText hover:text-offwhite";
const MODE_OFF = "px-3.5 py-1.5 rounded font-mono text-xs font-medium transition-all text-slateText hover:text-offwhite";
const TAB_ON = "px-3.5 py-2 font-mono text-xs font-semibold border-b-2 border-amberRadar text-offwhite whitespace-nowrap transition-colors";
const TAB_OFF = "px-3.5 py-2 font-mono text-xs font-medium border-b-2 border-transparent text-slateText hover:text-offwhite whitespace-nowrap transition-colors";
const PILL_ON = "corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-amberRadar bg-amberRadar/15 text-amberBright transition-all flex items-center gap-2";
const PILL_OFF = "corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-hairline bg-obsidian text-slateText hover:text-offwhite transition-all flex items-center gap-2";
const POST_CARD = "p-3 rounded bg-surface border border-amberRadar/30 text-xs text-slateText italic leading-relaxed transition-all";
const POST_META = "not-italic font-mono text-[9.5px] text-amberBright/80 mt-2";

const DEFAULT_CORRIDOR = "Europe / Flagship Cohort (Wave 1)";

// The Google Form behind the waitlist and the ids of its five questions. A
// question that is deleted and made again in the form gets a new id.
const SIGN_UP_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScWZnfMtuLgjCDvgYTmov4L90Gwc-PeDwl0iII0SZI6nF4-lg/formResponse";
const SIGN_UP_FIELDS = {
  name: "entry.1627254928",
  email: "entry.509803131",
  organization: "entry.464358489",
  role: "entry.934524016",
  corridors: "entry.1642799680",
};

type SignUp = { name: string; email: string; organization: string; role: string };

function byId(id: string): HTMLElement | null {
  return document.getElementById(id);
}

function setText(id: string, text: string) {
  const el = byId(id);
  if (el) el.textContent = text;
}

function setAttr(id: string, name: string, value: string | number) {
  byId(id)?.setAttribute(name, String(value));
}

function setMapMonth(month: string) {
  const state = MAP_STATES[month];
  if (!state) return;

  for (const m of Object.keys(MAP_STATES)) {
    const btn = byId(`btn-month-${m}`);
    if (btn) btn.className = m === month ? SWITCH_ON : MONTH_OFF;
  }

  setText("map-month-label", state.label);
  const badge = byId("map-stat-badge");
  if (badge) {
    const dot = document.createElement("span");
    dot.className = "w-1.5 h-1.5 rounded-full bg-tealTactical";
    badge.replaceChildren(dot, state.badge);
  }

  setAttr("c1-halo", "r", state.c1HaloR);
  setAttr("c1-ring", "r", state.c1RingR);
  setText("c1-metric", state.c1Metric);

  setAttr("c2-halo", "r", state.c2HaloR);
  setAttr("c2-ring", "r", state.c2RingR);
  setText("c2-metric", state.c2Metric);

  setAttr("cluster-new", "opacity", state.c4Opacity);
  setAttr("c4-halo", "r", state.c4HaloR);
  setAttr("c4-ring", "r", state.c4RingR);
  setText("c4-metric", state.c4Metric);

  setText("readout-growing", state.growing);
  setText("readout-fading", state.fading);
  setText("readout-new", state.emerging);
}

function setFindingsMode(mode: string) {
  const preview = byId("findings-grid-preview");
  const wireframe = byId("findings-grid-wireframe");
  const btnPreview = byId("btn-findings-preview");
  const btnWireframe = byId("btn-findings-wireframe");
  if (!preview || !wireframe || !btnPreview || !btnWireframe) return;

  const showWireframe = mode === "wireframe";
  preview.classList.toggle("hidden", showWireframe);
  wireframe.classList.toggle("hidden", !showWireframe);
  wireframe.classList.toggle("grid", showWireframe);
  btnWireframe.className = showWireframe ? SWITCH_ON : MODE_OFF;
  btnPreview.className = showWireframe ? MODE_OFF : SWITCH_ON;
  setText(
    "findings-mode-indicator",
    showWireframe
      ? "Slot specification active (awaiting Miki's 2026 figures)"
      : "Showing illustrative 2026 preview cards",
  );
}

function openEvidence(key: string) {
  const item = EVIDENCE[key];
  const container = byId("evidence-posts-container");
  if (!item || !container) return;

  setText("evidence-title", item.title);
  container.replaceChildren(
    ...item.posts.map((post) => {
      const card = document.createElement("div");
      card.className = POST_CARD;
      const meta = document.createElement("div");
      meta.className = POST_META;
      meta.textContent = post.meta;
      card.append(post.quote, meta);
      return card;
    }),
  );
}

const TAB_DEFAULT_EVIDENCE: Record<string, string> = {
  narratives: "lived_stakes",
  map: "topic_airports",
  platforms: "plat_x",
  makers: "maker_challengers",
};

function switchReportTab(tabId: string) {
  for (const t of Object.keys(TAB_DEFAULT_EVIDENCE)) {
    byId(`rpanel-${t}`)?.classList.toggle("hidden", t !== tabId);
    const btn = byId(`rtab-${t}`);
    if (btn) btn.className = t === tabId ? TAB_ON : TAB_OFF;
  }
  const evidence = TAB_DEFAULT_EVIDENCE[tabId];
  if (evidence) openEvidence(evidence);
}

function toggleCorridor(btn: HTMLElement) {
  const next = btn.getAttribute("data-selected") !== "true";
  btn.setAttribute("data-selected", String(next));
  btn.setAttribute("aria-pressed", String(next));
  btn.className = next ? PILL_ON : PILL_OFF;
  const indicator = btn.querySelector(".indicator");
  if (indicator) indicator.textContent = next ? "✓" : "+";
}

function selectedCorridors(): string[] {
  const pills = document.querySelectorAll('.corridor-pill[data-selected="true"]');
  const names = Array.from(pills).map((pill) => pill.querySelectorAll("span")[1]?.textContent?.trim() ?? "");
  const found = names.filter(Boolean);
  return found.length ? found : [DEFAULT_CORRIDOR];
}

function inputValue(id: string): string {
  const el = byId(id);
  return el instanceof HTMLInputElement ? el.value.trim() : "";
}

function setInputValue(id: string, value: string) {
  const el = byId(id);
  if (el instanceof HTMLInputElement) el.value = value;
}

function sendSignUp(signUp: SignUp, corridors: string[]) {
  const body = new URLSearchParams({
    [SIGN_UP_FIELDS.name]: signUp.name,
    [SIGN_UP_FIELDS.email]: signUp.email,
    [SIGN_UP_FIELDS.organization]: signUp.organization,
    [SIGN_UP_FIELDS.role]: signUp.role,
    [SIGN_UP_FIELDS.corridors]: corridors.join(", "),
  });
  // "no-cors" is the only mode in which Google accepts the post from another site.
  void fetch(SIGN_UP_FORM_URL, { method: "POST", mode: "no-cors", body }).catch(() => {});
}

function confirmWaitlist(signUp: SignUp) {
  const chosen = selectedCorridors();
  setInputValue("hero-email-input", signUp.email);
  byId("hero-waitlist-success")?.classList.remove("hidden");
  setText("hero-submit-btn", "Registered ✓");

  setInputValue("main-email", signUp.email);
  const details = byId("confirmation-details");
  if (details) {
    const address = document.createElement("strong");
    address.className = "text-offwhite font-mono";
    address.textContent = signUp.email;
    const corridors = document.createElement("span");
    corridors.className = "font-mono text-xs text-amberBright block mt-2";
    corridors.textContent = `Priority Corridors: ${chosen.join(" · ")}`;
    const from = [signUp.role, signUp.organization].filter(Boolean).join(", ");
    details.replaceChildren(
      "Confirmation logged for ",
      address,
      from ? ` (${from}).` : ".",
      document.createElement("br"),
      corridors,
    );
  }

  byId("main-waitlist-form")?.classList.add("hidden");
  byId("main-waitlist-confirmation")?.classList.remove("hidden");

  sendSignUp(signUp, chosen);
}

function resetWaitlistForm() {
  byId("main-waitlist-confirmation")?.classList.add("hidden");
  byId("main-waitlist-form")?.classList.remove("hidden");
}

export default function DroneReportBehaviour() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".drone-report");
    if (!root) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-act]") : null;
      if (!target || !root.contains(target)) return;
      const arg = target.dataset.arg ?? "";
      switch (target.dataset.act) {
        case "setMapMonth":
          setMapMonth(arg);
          break;
        case "setFindingsMode":
          setFindingsMode(arg);
          break;
        case "switchReportTab":
          switchReportTab(arg);
          break;
        case "openEvidence":
          openEvidence(arg);
          break;
        case "toggleCorridor":
          toggleCorridor(target);
          break;
        case "resetWaitlistForm":
          resetWaitlistForm();
          break;
      }
    };

    const onSubmit = (event: SubmitEvent) => {
      const form = event.target instanceof HTMLFormElement ? event.target : null;
      const kind = form?.dataset.submit;
      if (!kind) return;
      event.preventDefault();
      if (kind === "handleHeroWaitlist") {
        const email = inputValue("hero-email-input");
        if (email) confirmWaitlist({ name: "", email, organization: "", role: "" });
      } else if (kind === "handleMainWaitlist") {
        const email = inputValue("main-email");
        if (email) {
          confirmWaitlist({
            name: inputValue("main-name"),
            email,
            organization: inputValue("main-org"),
            role: inputValue("main-role"),
          });
        }
      }
    };

    root.addEventListener("click", onClick);
    root.addEventListener("submit", onSubmit);
    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
