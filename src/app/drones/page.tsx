import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader } from "next/font/google";
import { pageOpenGraph } from "@/lib/seo";
import DroneReportBehaviour from "./DroneReportBehaviour";
import "./drone-report.css";

// The Drone Report: Bakamo's monthly report on the public conversation about
// military drones. The markup follows the mock that Daniel approved on
// 14 December 2026 (outputs/drone-page-mock/google-site-source). The buttons,
// tabs and forms are wired up in DroneReportBehaviour.tsx through the
// data-act and data-submit attributes.

const PAGE_PATH = "/drones";
const TITLE = "The Drone Report: Monthly Public Perception and Narrative Intelligence";
const DESCRIPTION =
  "The Drone Report tracks, month by month, how the public talks about military drones and the companies that make them, including Rheinmetall, Quantum Systems, Helsing, Stark Defence, KNDS, Hensoldt, Airbus, MBDA, Diehl Defence, Tytan Technologies, Auterion and ARX Robotics.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: pageOpenGraph(PAGE_PATH, `${TITLE} | Bakamo`, DESCRIPTION),
};

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export default function DroneReportPage() {
  return (
    <div
      className={`drone-report ${newsreader.variable} ${jetbrainsMono.variable} pt-16 selection:bg-amberRadar/30 selection:text-offwhite`}
    >
        <header className="sticky top-0 z-40 backdrop-blur-md bg-obsidian/90 border-b border-hairline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="#part-1" className="flex items-center gap-2.5 group">
              <span className="hidden sm:inline font-mono font-bold tracking-[0.2em] text-sm text-offwhite group-hover:text-amberBright transition-colors">BAKAMO</span>
              <span className="hidden sm:inline text-hairline font-mono">/</span>
              <span className="font-mono text-xs tracking-wider px-2.5 py-1 rounded bg-surface border border-hairline text-amberBright font-medium whitespace-nowrap">
                THE DRONE REPORT
              </span>
            </a>
            <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-xs font-mono tracking-wide text-slateText whitespace-nowrap">
              <a href="#part-1" className="hover:text-offwhite transition-colors"><span className="text-amberRadar mr-1">01</span>Why Track</a>
              <a href="#part-2" className="hover:text-offwhite transition-colors"><span className="text-amberRadar mr-1">02</span>The Reading Machine</a>
              <a href="#part-3" className="hover:text-offwhite transition-colors"><span className="text-amberRadar mr-1">03</span>2026 Findings</a>
              <a href="#part-4" className="hover:text-offwhite transition-colors"><span className="text-amberRadar mr-1">04</span>The Report</a>
            </nav>
            <div className="flex items-center gap-3">
              <a href="#waitlist" className="inline-flex items-center gap-2 px-4 py-2 rounded bg-amberRadar hover:bg-amberBright text-obsidian font-mono text-xs font-semibold tracking-wide transition-all shadow-sm whitespace-nowrap">
                <span>Join the Waitlist</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
            </div>
          </div>
        </header>
        <main>
          <section id="part-1" className="relative bg-radar-grid border-b border-hairline">
            <div className="absolute inset-0 bg-gradient-to-b from-amberRadar/[0.04] via-transparent to-obsidian pointer-events-none"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded bg-surface/90 border border-hairline mb-7">
                <span className="w-2 h-2 rounded-full bg-amberRadar pulse-dot"></span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-amberBright">
                  BAKAMO SYNDICATED INTELLIGENCE · MONTHLY CADENCE · WAITLIST OPEN
                </span>
              </div>
              <div className="max-w-4xl">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.07] tracking-tight text-offwhite font-medium mb-6">
                  When people talk about drones, they mean the war.
                </h1>
                <p className="text-lg sm:text-xl text-slateText leading-relaxed max-w-3xl font-normal">
                  Very few posts discuss the drone as a piece of technology. Across Europe’s decisive defense debate, people use drones to talk about the war—and about their own country’s role in it.
                </p>
              </div>
              <div className="mt-9 max-w-2xl">
                <form id="hero-waitlist-form" className="flex flex-col sm:flex-row gap-3" data-submit="handleHeroWaitlist">
                  <input 
                    type="email" 
                    id="hero-email-input"
                    required
                    placeholder="Enter your work email (e.g. name@company.com)" 
                    className="flex-1 px-4 py-3 rounded bg-surface border border-hairline text-sm text-offwhite placeholder:text-slateText/60 focus:outline-none focus:border-amberRadar transition-colors"
                  />
                  <button 
                    type="submit" 
                    id="hero-submit-btn"
                    className="px-6 py-3 rounded bg-amberRadar hover:bg-amberBright text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap"
                  >
                    Join the Waitlist →
                  </button>
                </form>
                <div id="hero-waitlist-success" className="hidden mt-3 px-4 py-2.5 rounded bg-tealTactical/10 border border-tealTactical/30 text-tealTactical font-mono text-xs flex items-center justify-between">
                  <span>✓ Registered on the priority waitlist. Select your priority corridors below if desired.</span>
                  <a href="#waitlist" className="underline hover:text-offwhite ml-3">Customize ↓</a>
                </div>
                <p className="mt-2.5 font-mono text-[11px] text-slateText/80">
                  Launching with Issue 01 · Built for Corporate Affairs, Defense Strategy &amp; Government Relations.
                </p>
              </div>
              <div className="mt-16 pt-12 border-t border-hairline">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-amberRadar">
                    PART 01 · WHY THIS FIELD MUST BE STUDIED, MONITORED &amp; TRACKED
                  </span>
                  <span className="hidden sm:inline-block font-mono text-[11px] text-slateText">
                    EMPIRICAL PROVING GROUND: EUROPE / GERMANY FRONTIER
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-5 bg-surface border border-hairline rounded-lg p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-slateText">01A · THE THREAT CAMPAIGN TRAP</span>
                        <span className="px-2 py-0.5 rounded bg-coralSignal/10 border border-coralSignal/30 font-mono text-[10px] text-coralSignal">WASTED SPEND</span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-[26px] leading-snug text-offwhite mb-4">
                        Everyone already believes the war is here. They split on who is to blame.
                      </h2>
                      <p className="text-sm sm:text-[15px] text-slateText leading-relaxed mb-4">
                        Both sides of the public conversation start from the same premise: the conflict has already arrived. In Germany—Europe’s frontline industrial and political proving ground—one side points at Russia, and the other side points at Berlin.
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-hairline">
                      <p className="text-sm font-medium text-offwhite leading-relaxed border-l-2 border-amberRadar pl-3.5">
                        A campaign that warns people about a threat is wasted, because everyone already believes that there is a threat.
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-7 bg-surface border border-hairline rounded-lg p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-slateText">01B · THE LANGUAGE DISCONNECT</span>
                        <span className="font-mono text-[10px] text-amberBright uppercase tracking-wider">ASYMMETRIC RELATABILITY</span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-[26px] leading-snug text-offwhite mb-3">
                        The people who decide and the rest of us do not speak the same language.
                      </h2>
                      <p className="text-sm sm:text-[15px] text-slateText leading-relaxed mb-6">
                        Drone makers and their institutional supporters argue in abstract ideals. Their opponents argue from immediate personal stakes.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-elevated/70 border border-hairline rounded p-4">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-slateText mb-2 flex items-center justify-between">
                            <span>DRONE MAKERS &amp; SUPPORTERS</span>
                            <span className="text-slateText/60">ABSTRACT IDEALS</span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="px-2.5 py-1 rounded bg-obsidian border border-hairline font-serif italic text-sm text-slateText">“Democracy”</span>
                            <span className="px-2.5 py-1 rounded bg-obsidian border border-hairline font-serif italic text-sm text-slateText">“Freedom”</span>
                            <span className="px-2.5 py-1 rounded bg-obsidian border border-hairline font-serif italic text-sm text-slateText">“A sovereign Europe”</span>
                          </div>
                        </div>
                        <div className="bg-elevated border border-amberRadar/40 rounded p-4 relative">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-amberBright mb-2 flex items-center justify-between">
                            <span>OPPONENTS &amp; SKEPTICS</span>
                            <span>LIVED STAKES</span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="px-2.5 py-1 rounded bg-obsidian border border-amberRadar/30 font-serif italic text-sm text-offwhite">“My money”</span>
                            <span className="px-2.5 py-1 rounded bg-obsidian border border-amberRadar/30 font-serif italic text-sm text-offwhite">“My town”</span>
                            <span className="px-2.5 py-1 rounded bg-obsidian border border-amberRadar/30 font-serif italic text-sm text-offwhite">“My son”</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-amberRadar">PLAIN VERDICT</span>
                      <span className="text-sm sm:text-base font-semibold text-offwhite">The opponents have the more relatable argument.</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-surface/80 border border-hairline rounded-lg p-6 hover:border-slateText/40 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-semibold text-amberRadar tracking-wider">01 / STUDIED</span>
                      <span className="font-mono text-[10px] text-slateText px-2 py-0.5 rounded bg-elevated border border-hairline">UNPROMPTED</span>
                    </div>
                    <h3 className="font-serif text-xl text-offwhite mb-2.5">A question already changes the answer.</h3>
                    <p className="text-sm text-slateText leading-relaxed">
                      That is why this conversation has to be studied. To say something that matters to people, you first have to know how they see the world. Listening is the best way to find out, because a survey question already changes the answer.
                    </p>
                  </div>
                  <div className="bg-surface/80 border border-hairline rounded-lg p-6 hover:border-slateText/40 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-semibold text-amberRadar tracking-wider">02 / MONITORED</span>
                      <span className="font-mono text-[10px] text-slateText px-2 py-0.5 rounded bg-elevated border border-hairline">SPLIT REALITY</span>
                    </div>
                    <h3 className="font-serif text-xl text-offwhite mb-2.5">One event is read in opposite ways.</h3>
                    <p className="text-sm text-slateText leading-relaxed">
                      It has to be monitored, because a single incident splits immediately across worldviews. A drone over Leipzig/Halle airport is a Russian threat for some people—and a staged pretext for others.
                    </p>
                  </div>
                  <div className="bg-surface/80 border border-hairline rounded-lg p-6 hover:border-slateText/40 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-semibold text-amberRadar tracking-wider">03 / TRACKED</span>
                      <span className="font-mono text-[10px] text-slateText px-2 py-0.5 rounded bg-elevated border border-hairline">FIXED YARDSTICK</span>
                    </div>
                    <h3 className="font-serif text-xl text-offwhite mb-2.5">A change in the figures is a change in belief.</h3>
                    <p className="text-sm text-slateText leading-relaxed">
                      It has to be tracked, because the conversation moves. When the exact same measurement is taken every month, a change in the figures is a real change in what people say—not noise in how the data was pulled.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="part-2" className="py-20 lg:py-28 border-b border-hairline bg-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12 max-w-3xl">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-amberRadar block mb-3">
                  PART 02 · METHODOLOGY
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-offwhite font-medium">
                  The Reading Machine locks on to a narrative and follows it month by month.
                </h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-surface border border-hairline rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-6 h-6 rounded bg-amberRadar/15 border border-amberRadar/40 font-mono text-xs text-amberBright flex items-center justify-center font-semibold">1</span>
                      <h3 className="font-sans font-semibold text-base text-offwhite">Human meaning, mapped across the whole field</h3>
                    </div>
                    <p className="text-sm text-slateText leading-relaxed">
                      An analyst reads the posts and defines the narratives, the personas, and the topics of the conversation—separating real civic voices from media, politicians, and coordinated repeat accounts. The Reading Machine places every post in a map of meaning, where posts that say similar things sit close together. From the analyst’s examples, it finds the posts that tell each narrative.
                    </p>
                  </div>
                  <div className="bg-surface border border-hairline rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-6 h-6 rounded bg-amberRadar/15 border border-amberRadar/40 font-mono text-xs text-amberBright flex items-center justify-center font-semibold">2</span>
                      <h3 className="font-sans font-semibold text-base text-offwhite">Locked monthly continuity</h3>
                    </div>
                    <p className="text-sm text-slateText leading-relaxed">
                      Each new month is read with the structure that the analyst left the month before. The same narrative is therefore measured in the exact same way in January, in February, and in March. Each issue shows which narratives and topics grew, which fell, and which topics are brand new.
                    </p>
                  </div>
                  <div className="bg-surface border border-hairline rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-6 h-6 rounded bg-amberRadar/15 border border-amberRadar/40 font-mono text-xs text-amberBright flex items-center justify-center font-semibold">3</span>
                      <h3 className="font-sans font-semibold text-base text-offwhite">Proven against chance</h3>
                    </div>
                    <p className="text-sm text-slateText leading-relaxed">
                      The same map lets us measure the analyst’s interpretation. For every post we measure how close it sits to the core tensions in the conversation, deep behavioral archetypes, and inner vs. outer directedness. We mark only the moves that are larger than statistical chance—proving interpretation with hard figures.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-7 bg-surface border border-hairline rounded-lg overflow-hidden shadow-2xl">
                  <div className="px-5 py-4 bg-elevated border-b border-hairline flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-offwhite font-semibold flex items-center gap-2">
                        <span>LOCKED STRUCTURE SEMANTIC MAP</span>
                        <span className="text-slateText font-normal">· BASELINE HELD</span>
                      </div>
                      <p className="font-mono text-[10px] text-slateText mt-0.5">Click months to inspect narrative drift over fixed coordinates</p>
                    </div>
                    <div className="inline-flex rounded bg-obsidian p-1 border border-hairline" role="tablist">
                      <button data-act="setMapMonth" data-arg="JAN" id="btn-month-JAN" className="px-3.5 py-1.5 rounded font-mono text-xs font-semibold transition-all bg-amberRadar text-obsidian">
                        JAN
                      </button>
                      <button data-act="setMapMonth" data-arg="FEB" id="btn-month-FEB" className="px-3.5 py-1.5 rounded font-mono text-xs font-semibold transition-all text-slateText hover:text-offwhite">
                        FEB
                      </button>
                      <button data-act="setMapMonth" data-arg="MAR" id="btn-month-MAR" className="px-3.5 py-1.5 rounded font-mono text-xs font-semibold transition-all text-slateText hover:text-offwhite">
                        MAR
                      </button>
                    </div>
                  </div>
                  <div className="relative bg-obsidian bg-fine-grid p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span id="map-month-label" className="font-mono text-xs text-amberBright font-medium">
                        SNAPSHOT: JANUARY BASELINE · 100% LOCKED REFERENCE AXES
                      </span>
                      <span id="map-stat-badge" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-tealTactical/10 border border-tealTactical/30 font-mono text-[10px] text-tealTactical">
                        <span className="w-1.5 h-1.5 rounded-full bg-tealTactical"></span>
                        Move &gt; 95% chance floor · Verified
                      </span>
                    </div>
                    <div className="w-full overflow-hidden rounded border border-hairline/80 bg-[#090B0F]">
                      <svg viewBox="0 0 680 370" className="w-full h-auto block select-none" aria-label="Semantic Map Simulation">
                        <defs>
                          <radialGradient id="gradTeal" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.34"/>
                            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0"/>
                          </radialGradient>
                          <radialGradient id="gradSlate" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#949FB1" stopOpacity="0.28"/>
                            <stop offset="100%" stopColor="#949FB1" stopOpacity="0"/>
                          </radialGradient>
                          <radialGradient id="gradAmber" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#D99B26" stopOpacity="0.42"/>
                            <stop offset="100%" stopColor="#D99B26" stopOpacity="0"/>
                          </radialGradient>
                        </defs>
                        <line x1="340" y1="15" x2="340" y2="355" stroke="#232A38" strokeDasharray="3 3" strokeWidth="1"/>
                        <line x1="20" y1="185" x2="660" y2="185" stroke="#232A38" strokeDasharray="3 3" strokeWidth="1"/>
                        <text x="340" y="13" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono" fontSize="9">INSTITUTIONAL / COLLECTIVE DUTY ↑</text>
                        <text x="340" y="365" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono" fontSize="9">↓ PERSONAL COST / LIVED STAKES</text>
                        <text x="24" y="179" textAnchor="start" fill="#64748B" fontFamily="JetBrains Mono" fontSize="9">← EXTERNAL THREAT</text>
                        <text x="656" y="179" textAnchor="end" fill="#64748B" fontFamily="JetBrains Mono" fontSize="9">DOMESTIC ESCALATION →</text>
                        <g opacity="0.45" stroke="#334155" fill="none" strokeWidth="1">
                          <ellipse cx="195" cy="115" rx="95" ry="58" strokeDasharray="4 3"/>
                          <ellipse cx="195" cy="115" rx="62" ry="36"/>
                          <ellipse cx="470" cy="245" rx="115" ry="66" strokeDasharray="4 3"/>
                          <ellipse cx="470" cy="245" rx="76" ry="42"/>
                          <ellipse cx="205" cy="265" rx="75" ry="44" strokeDasharray="4 3"/>
                        </g>
                        <g id="cluster-sovereign">
                          <circle id="c1-halo" className="map-cluster" cx="195" cy="115" r="78" fill="url(#gradSlate)"/>
                          <circle id="c1-ring" className="map-cluster" cx="195" cy="115" r="44" fill="none" stroke="#949FB1" strokeWidth="1.5"/>
                          <circle cx="195" cy="115" r="4" fill="#F1F3F7"/>
                          <text x="195" y="60" textAnchor="middle" fill="#CBD5E1" fontFamily="JetBrains Mono" fontSize="10" fontWeight="600">NARRATIVE A: SOVEREIGN SHIELD</text>
                          <text id="c1-metric" x="195" y="74" textAnchor="middle" fill="#949FB1" fontFamily="JetBrains Mono" fontSize="10">28.4% share (Baseline)</text>
                        </g>
                        <g id="cluster-lived">
                          <circle id="c2-halo" className="map-cluster" cx="470" cy="245" r="88" fill="url(#gradTeal)"/>
                          <circle id="c2-ring" className="map-cluster" cx="470" cy="245" r="48" fill="none" stroke="#2DD4BF" strokeWidth="1.8"/>
                          <circle cx="470" cy="245" r="4.5" fill="#2DD4BF"/>
                          <text x="470" y="324" textAnchor="middle" fill="#F1F3F7" fontFamily="JetBrains Mono" fontSize="10" fontWeight="600">NARRATIVE B: MY TOWN, MY TAX, MY SON</text>
                          <text id="c2-metric" x="470" y="338" textAnchor="middle" fill="#2DD4BF" fontFamily="JetBrains Mono" fontSize="10">31.0% share (Baseline)</text>
                        </g>
                        <g id="cluster-tech">
                          <circle cx="205" cy="265" r="22" fill="none" stroke="#475569" strokeWidth="1.2"/>
                          <circle cx="205" cy="265" r="3" fill="#64748B"/>
                          <text x="205" y="302" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono" fontSize="9.5">PURE TECH / SPECS (4.1%)</text>
                        </g>
                        <g id="cluster-new" className="map-cluster" opacity="0.08">
                          <circle id="c4-halo" className="map-cluster" cx="465" cy="105" r="16" fill="url(#gradAmber)"/>
                          <circle id="c4-ring" className="map-cluster" cx="465" cy="105" r="10" fill="none" stroke="#E5A93C" strokeWidth="1.8" strokeDasharray="3 2"/>
                          <circle cx="465" cy="105" r="4" fill="#E5A93C"/>
                          <text x="465" y="54" textAnchor="middle" fill="#E5A93C" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">★ NEW POCKET: CIVIL AIRSPACE INCIDENTS</text>
                          <text id="c4-metric" x="465" y="68" textAnchor="middle" fill="#F1F3F7" fontFamily="JetBrains Mono" fontSize="9.5">Unseen in Jan</text>
                        </g>
                      </svg>
                    </div>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="bg-surface border border-hairline rounded p-3">
                        <div className="font-mono text-[10px] text-slateText uppercase">GROWING NARRATIVE</div>
                        <div id="readout-growing" className="font-mono text-xs text-tealTactical font-semibold mt-1">Lived Stakes · 31.0% (Jan Base)</div>
                      </div>
                      <div className="bg-surface border border-hairline rounded p-3">
                        <div className="font-mono text-[10px] text-slateText uppercase">FADING NARRATIVE</div>
                        <div id="readout-fading" className="font-mono text-xs text-coralSignal font-semibold mt-1">Sovereign Shield · 28.4% (Jan Base)</div>
                      </div>
                      <div className="bg-surface border border-hairline rounded p-3">
                        <div className="font-mono text-[10px] text-slateText uppercase">EMERGING TOPIC POCKET</div>
                        <div id="readout-new" className="font-mono text-xs text-amberBright font-semibold mt-1">0.0% · Quiet airspace baseline</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="part-3" className="py-20 lg:py-28 border-b border-hairline bg-radar-grid">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-amberRadar block mb-3">
                    PART 03 · 2026 SIGNALS
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-offwhite font-medium">
                    Findings from the 2026 analysis.
                  </h2>
                </div>
                <div className="flex flex-col items-start lg:items-end gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slateText">EDITORIAL REVIEW MODE</span>
                  <div className="inline-flex rounded-md bg-surface p-1 border border-hairline">
                    <button 
                      id="btn-findings-preview" 
                      data-act="setFindingsMode" data-arg="preview"
                      className="px-3.5 py-1.5 rounded font-mono text-xs font-medium transition-all bg-amberRadar text-obsidian font-semibold"
                    >
                      Layout Preview (Illustrative)
                    </button>
                    <button 
                      id="btn-findings-wireframe" 
                      data-act="setFindingsMode" data-arg="wireframe"
                      className="px-3.5 py-1.5 rounded font-mono text-xs font-medium transition-all text-slateText hover:text-offwhite"
                    >
                      Wireframe Slots (Awaiting Miki’s Read)
                    </button>
                  </div>
                </div>
              </div>
              <div id="findings-spec-banner" className="mb-8 px-4 py-3 rounded bg-surface/90 border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs text-slateText">
                  <strong className="text-amberBright font-semibold">LAYOUT RULE:</strong> Each card pairs <span className="text-offwhite">1 figure with its month-on-month move</span> + <span className="text-offwhite">1 sentence</span> + <span className="text-offwhite">1 verbatim post</span>.
                </span>
                <span id="findings-mode-indicator" className="font-mono text-[11px] text-amberRadar">
                  Showing illustrative 2026 preview cards
                </span>
              </div>
              <div id="findings-grid-preview" className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                <article className="bg-surface border border-hairline rounded-lg p-7 flex flex-col justify-between hover:border-amberRadar/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="px-2.5 py-0.5 rounded bg-tealTactical/15 border border-tealTactical/30 font-mono text-[10px] font-semibold text-tealTactical tracking-wider">
                        OPENING
                      </span>
                      <span className="font-mono text-[11px] text-tealTactical bg-obsidian px-2.5 py-1 rounded border border-hairline">
                        +6.4 pts vs. prior month
                      </span>
                    </div>
                    <div className="mb-5 pb-5 border-b border-hairline">
                      <div className="font-mono text-4xl font-bold text-offwhite tracking-tight">38.2%</div>
                      <div className="font-mono text-[11px] text-slateText mt-1">of civic voices in household-cost &amp; escalation frame</div>
                    </div>
                    <p className="font-serif text-xl leading-snug text-offwhite mb-6">
                      Arguments tying autonomous defense budgets directly to local municipal cuts and conscription anxiety grew faster than any geopolitical deterrence frame.
                    </p>
                  </div>
                  <div className="bg-obsidian border border-hairline rounded p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] text-slateText mb-2">
                      <span>REDDIT / CIVIC VOICE · FEB 2026</span>
                      <span className="text-amberBright/80">ILLUSTRATIVE</span>
                    </div>
                    <blockquote className="text-xs sm:text-[13px] text-slateText italic leading-relaxed">
                      “Billions materialize overnight for AI drone contracts and ‘European sovereignty’, while our town closes two youth centers and my 17-year-old gets a military questionnaire in the mail.”
                    </blockquote>
                    <div className="mt-2.5 pt-2 border-t border-hairline/60 font-mono text-[9.5px] text-slateText/60">
                      Illustrative verbatim — awaiting Miki’s 2026 selection
                    </div>
                  </div>
                </article>
                <article className="bg-surface border border-hairline rounded-lg p-7 flex flex-col justify-between hover:border-amberRadar/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="px-2.5 py-0.5 rounded bg-amberRadar/15 border border-amberRadar/40 font-mono text-[10px] font-semibold text-amberBright tracking-wider">
                        DEVELOPING
                      </span>
                      <span className="font-mono text-[11px] text-amberBright bg-obsidian px-2.5 py-1 rounded border border-hairline">
                        +9.1 pts vs. prior month
                      </span>
                    </div>
                    <div className="mb-5 pb-5 border-b border-hairline">
                      <div className="font-mono text-4xl font-bold text-offwhite tracking-tight">51 / 49</div>
                      <div className="font-mono text-[11px] text-slateText mt-1">blame split on domestic airport &amp; base sightings</div>
                    </div>
                    <p className="font-serif text-xl leading-snug text-offwhite mb-6">
                      Unidentified drone flights over domestic airports triggered an immediate two-way split between demands for counter-drone shields and suspicion of staged escalation.
                    </p>
                  </div>
                  <div className="bg-obsidian border border-hairline rounded p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] text-slateText mb-2">
                      <span>X / CIVIC VOICE · FEB 2026</span>
                      <span className="text-amberBright/80">ILLUSTRATIVE</span>
                    </div>
                    <blockquote className="text-xs sm:text-[13px] text-slateText italic leading-relaxed">
                      “Funny how mysterious lights appear over Leipzig/Halle right on schedule the exact week parliament debates emergency procurement rules. Either our air defense is blind or we’re being played.”
                    </blockquote>
                    <div className="mt-2.5 pt-2 border-t border-hairline/60 font-mono text-[9.5px] text-slateText/60">
                      Illustrative verbatim — awaiting Miki’s 2026 selection
                    </div>
                  </div>
                </article>
                <article className="bg-surface border border-hairline rounded-lg p-7 flex flex-col justify-between hover:border-amberRadar/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="px-2.5 py-0.5 rounded bg-slateText/15 border border-slateText/30 font-mono text-[10px] font-semibold text-offwhite tracking-wider">
                        HOLDING
                      </span>
                      <span className="font-mono text-[11px] text-tealTactical bg-obsidian px-2.5 py-1 rounded border border-hairline">
                        +3.8 pts vs. prior month
                      </span>
                    </div>
                    <div className="mb-5 pb-5 border-b border-hairline">
                      <div className="font-mono text-4xl font-bold text-offwhite tracking-tight">22.6%</div>
                      <div className="font-mono text-[11px] text-slateText mt-1">of maker mentions anchored in regional jobs &amp; dual-use tech</div>
                    </div>
                    <p className="font-serif text-xl leading-snug text-offwhite mb-6">
                      Software-defined drone challengers earn visibly higher civic permission when framed around domestic engineering jobs rather than abstract NATO commitments.
                    </p>
                  </div>
                  <div className="bg-obsidian border border-hairline rounded p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] text-slateText mb-2">
                      <span>YOUTUBE COMMENT · FEB 2026</span>
                      <span className="text-amberBright/80">ILLUSTRATIVE</span>
                    </div>
                    <blockquote className="text-xs sm:text-[13px] text-slateText italic leading-relaxed">
                      “Say what you want about defense spending, at least companies like Quantum Systems and Helsing are keeping top robotics engineers in Munich instead of losing another industry abroad.”
                    </blockquote>
                    <div className="mt-2.5 pt-2 border-t border-hairline/60 font-mono text-[9.5px] text-slateText/60">
                      Illustrative verbatim — awaiting Miki’s 2026 selection
                    </div>
                  </div>
                </article>
              </div>
              <div id="findings-grid-wireframe" className="hidden grid-cols-1 lg:grid-cols-3 gap-7">
                <div className="bg-surface/50 border-2 border-dashed border-amberRadar/40 rounded-lg p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-2.5 py-0.5 rounded bg-amberRadar/10 border border-amberRadar/30 font-mono text-[10px] text-amberBright">
                        [H-O-L-D TAG · SLOT 01]
                      </span>
                      <span className="font-mono text-[11px] text-slateText">[±X.X pts vs. M-1]</span>
                    </div>
                    <div className="mb-5 pb-5 border-b border-dashed border-hairline">
                      <div className="font-mono text-3xl font-bold text-slateText/70">[XX.X%]</div>
                      <div className="font-mono text-[11px] text-slateText/60 mt-1">[Metric denominator &amp; chance-test flag]</div>
                    </div>
                    <div className="p-4 rounded bg-obsidian/60 border border-dashed border-hairline mb-6">
                      <div className="font-mono text-[10px] text-amberRadar uppercase mb-1">ELEMENT 2 · ONE SENTENCE</div>
                      <p className="text-sm text-slateText">
                        Awaiting Miki’s 2026 Finding #1 — strict single-sentence analytical claim summarizing the primary shift.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded bg-obsidian/60 border border-dashed border-hairline">
                    <div className="font-mono text-[10px] text-amberRadar uppercase mb-1">ELEMENT 3 · ONE VERBATIM POST</div>
                    <p className="text-xs text-slateText/80 italic">
                      “[Selected civic post proving Finding #1, stamped with platform and month.]”
                    </p>
                  </div>
                </div>
                <div className="bg-surface/50 border-2 border-dashed border-amberRadar/40 rounded-lg p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-2.5 py-0.5 rounded bg-amberRadar/10 border border-amberRadar/30 font-mono text-[10px] text-amberBright">
                        [H-O-L-D TAG · SLOT 02]
                      </span>
                      <span className="font-mono text-[11px] text-slateText">[±X.X pts vs. M-1]</span>
                    </div>
                    <div className="mb-5 pb-5 border-b border-dashed border-hairline">
                      <div className="font-mono text-3xl font-bold text-slateText/70">[XX.X%]</div>
                      <div className="font-mono text-[11px] text-slateText/60 mt-1">[Metric denominator &amp; chance-test flag]</div>
                    </div>
                    <div className="p-4 rounded bg-obsidian/60 border border-dashed border-hairline mb-6">
                      <div className="font-mono text-[10px] text-amberRadar uppercase mb-1">ELEMENT 2 · ONE SENTENCE</div>
                      <p className="text-sm text-slateText">
                        Awaiting Miki’s 2026 Finding #2 — strict single-sentence analytical claim summarizing fault-line or incident reading.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded bg-obsidian/60 border border-dashed border-hairline">
                    <div className="font-mono text-[10px] text-amberRadar uppercase mb-1">ELEMENT 3 · ONE VERBATIM POST</div>
                    <p className="text-xs text-slateText/80 italic">
                      “[Selected civic post proving Finding #2, stamped with platform and month.]”
                    </p>
                  </div>
                </div>
                <div className="bg-surface/50 border-2 border-dashed border-amberRadar/40 rounded-lg p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="px-2.5 py-0.5 rounded bg-amberRadar/10 border border-amberRadar/30 font-mono text-[10px] text-amberBright">
                        [H-O-L-D TAG · SLOT 03]
                      </span>
                      <span className="font-mono text-[11px] text-slateText">[±X.X pts vs. M-1]</span>
                    </div>
                    <div className="mb-5 pb-5 border-b border-dashed border-hairline">
                      <div className="font-mono text-3xl font-bold text-slateText/70">[XX.X%]</div>
                      <div className="font-mono text-[11px] text-slateText/60 mt-1">[Metric denominator &amp; chance-test flag]</div>
                    </div>
                    <div className="p-4 rounded bg-obsidian/60 border border-dashed border-hairline mb-6">
                      <div className="font-mono text-[10px] text-amberRadar uppercase mb-1">ELEMENT 2 · ONE SENTENCE</div>
                      <p className="text-sm text-slateText">
                        Awaiting Miki’s 2026 Finding #3 — strict single-sentence analytical claim on maker standing or new topic emergence.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 rounded bg-obsidian/60 border border-dashed border-hairline">
                    <div className="font-mono text-[10px] text-amberRadar uppercase mb-1">ELEMENT 3 · ONE VERBATIM POST</div>
                    <p className="text-xs text-slateText/80 italic">
                      “[Selected civic post proving Finding #3, stamped with platform and month.]”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="part-4" className="py-20 lg:py-28 border-b border-hairline bg-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-14">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-amberRadar block mb-3">
                  PART 04 · SYNDICATED DELIVERABLE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-offwhite font-medium mb-4">
                  The Drone Report, every month.
                </h2>
                <p className="text-base sm:text-lg text-slateText leading-relaxed">
                  Each issue compares the month directly with the month before, on the exact same platforms and locked baseline structure.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="divide-y divide-hairline border-y border-hairline">
                    <div className="py-4 flex items-start gap-3.5">
                      <span className="font-mono text-xs text-amberRadar mt-0.5">01</span>
                      <div>
                        <h3 className="text-sm font-semibold text-offwhite">The Personas</h3>
                        <p className="text-sm text-slateText mt-0.5">Who is speaking—and which publics grew or shrank since the month before.</p>
                      </div>
                    </div>
                    <div className="py-4 flex items-start gap-3.5">
                      <span className="font-mono text-xs text-amberRadar mt-0.5">02</span>
                      <div>
                        <h3 className="text-sm font-semibold text-offwhite">The Narratives</h3>
                        <p className="text-sm text-slateText mt-0.5">What people say, and which underlying worldviews rose or fell.</p>
                      </div>
                    </div>
                    <div className="py-4 flex items-start gap-3.5">
                      <span className="font-mono text-xs text-amberRadar mt-0.5">03</span>
                      <div>
                        <h3 className="text-sm font-semibold text-offwhite">Themes &amp; Topics</h3>
                        <p className="text-sm text-slateText mt-0.5">What the conversation is about right now, and which topics are brand new.</p>
                      </div>
                    </div>
                    <div className="py-4 flex items-start gap-3.5">
                      <span className="font-mono text-xs text-amberRadar mt-0.5">04</span>
                      <div>
                        <h3 className="text-sm font-semibold text-offwhite">Contested Terrain Map</h3>
                        <p className="text-sm text-slateText mt-0.5">One map showing where the supportive side and the adversarial side hold and contest the conversation across topics.</p>
                      </div>
                    </div>
                    <div className="py-4 flex items-start gap-3.5">
                      <span className="font-mono text-xs text-amberRadar mt-0.5">05</span>
                      <div>
                        <h3 className="text-sm font-semibold text-offwhite">Platform Breakdown</h3>
                        <p className="text-sm text-slateText mt-0.5">A cross-platform table showing where different publics actually speak.</p>
                      </div>
                    </div>
                    <div className="py-4 flex items-start gap-3.5">
                      <span className="font-mono text-xs text-amberRadar mt-0.5">06</span>
                      <div>
                        <h3 className="text-sm font-semibold text-offwhite">The Makers</h3>
                        <p className="text-sm text-slateText mt-0.5">How the conversation treats the 12 core drone makers and defense players.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-surface border border-amberRadar/35 rounded-lg p-6">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-amberBright mb-2">
                      ACCOUNTABLE INTELLIGENCE
                    </div>
                    <p className="text-sm text-offwhite leading-relaxed font-medium mb-3">
                      Every figure opens the posts behind it.
                    </p>
                    <p className="text-sm text-slateText leading-relaxed">
                      Before each month runs, the lead analyst writes down dated expectations on the record—and the next issue scores whether the month actually supported them.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="bg-surface border border-hairline rounded-xl overflow-hidden shadow-2xl">
                    <div className="px-5 py-3.5 bg-elevated border-b border-hairline flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-amberRadar"></span>
                        <span className="font-mono text-xs font-semibold text-offwhite tracking-wide">THE DRONE REPORT · ISSUE PREVIEW</span>
                      </div>
                      <span className="font-mono text-[10px] text-amberBright bg-obsidian px-2.5 py-1 rounded border border-hairline">
                        CLICK ANY FIGURE ROW TO OPEN POSTS
                      </span>
                    </div>
                    <div className="px-5 pt-3 bg-elevated/60 border-b border-hairline flex gap-1 overflow-x-auto">
                      <button data-act="switchReportTab" data-arg="narratives" id="rtab-narratives" className="px-3.5 py-2 font-mono text-xs font-semibold border-b-2 border-amberRadar text-offwhite whitespace-nowrap transition-colors">
                        Narratives &amp; Personas
                      </button>
                      <button data-act="switchReportTab" data-arg="map" id="rtab-map" className="px-3.5 py-2 font-mono text-xs font-medium border-b-2 border-transparent text-slateText hover:text-offwhite whitespace-nowrap transition-colors">
                        Contested Map
                      </button>
                      <button data-act="switchReportTab" data-arg="platforms" id="rtab-platforms" className="px-3.5 py-2 font-mono text-xs font-medium border-b-2 border-transparent text-slateText hover:text-offwhite whitespace-nowrap transition-colors">
                        Platforms
                      </button>
                      <button data-act="switchReportTab" data-arg="makers" id="rtab-makers" className="px-3.5 py-2 font-mono text-xs font-medium border-b-2 border-transparent text-slateText hover:text-offwhite whitespace-nowrap transition-colors">
                        Makers &amp; Scorecard
                      </button>
                    </div>
                    <div className="p-5 sm:p-6 bg-obsidian/60 min-h-[370px] flex flex-col justify-between">
                      <div id="rpanel-narratives" className="space-y-5">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[10px] text-slateText uppercase mb-2.5">
                            <span>NARRATIVE SHARE (CIVIC VOICES · ILLUSTRATIVE)</span>
                            <span>VS. PRIOR MONTH</span>
                          </div>
                          <div className="space-y-2">
                            <button data-act="openEvidence" data-arg="lived_stakes" className="w-full text-left p-3 rounded bg-surface hover:bg-elevated border border-hairline hover:border-amberRadar/50 transition-all flex items-center justify-between group">
                              <div>
                                <div className="text-xs sm:text-sm font-medium text-offwhite group-hover:text-amberBright flex items-center gap-2">
                                  <span>Personal Cost &amp; Escalation Risk (“My money, my son”)</span>
                                  <span className="font-mono text-[10px] text-slateText underline">Inspect posts ↗</span>
                                </div>
                                <div className="w-48 sm:w-64 h-1.5 bg-obsidian rounded mt-2 overflow-hidden">
                                  <div className="h-full bg-coralSignal" style={{ width: "38%" }}></div>
                                </div>
                              </div>
                              <div className="text-right font-mono">
                                <div className="text-sm font-bold text-offwhite">38.2%</div>
                                <div className="text-[11px] text-tealTactical">+6.4 pts</div>
                              </div>
                            </button>
                            <button data-act="openEvidence" data-arg="sovereign_shield" className="w-full text-left p-3 rounded bg-surface hover:bg-elevated border border-hairline hover:border-amberRadar/50 transition-all flex items-center justify-between group">
                              <div>
                                <div className="text-xs sm:text-sm font-medium text-offwhite group-hover:text-amberBright flex items-center gap-2">
                                  <span>Sovereign Deterrence &amp; Airspace Shield</span>
                                  <span className="font-mono text-[10px] text-slateText underline">Inspect posts ↗</span>
                                </div>
                                <div className="w-48 sm:w-64 h-1.5 bg-obsidian rounded mt-2 overflow-hidden">
                                  <div className="h-full bg-tealTactical" style={{ width: "24%" }}></div>
                                </div>
                              </div>
                              <div className="text-right font-mono">
                                <div className="text-sm font-bold text-offwhite">24.1%</div>
                                <div className="text-[11px] text-coralSignal">-4.3 pts</div>
                              </div>
                            </button>
                            <button data-act="openEvidence" data-arg="staged_pretext" className="w-full text-left p-3 rounded bg-surface hover:bg-elevated border border-hairline hover:border-amberRadar/50 transition-all flex items-center justify-between group">
                              <div>
                                <div className="text-xs sm:text-sm font-medium text-offwhite group-hover:text-amberBright flex items-center gap-2">
                                  <span>Manufactured Pretext &amp; Procurement Skepticism</span>
                                  <span className="font-mono text-[10px] text-slateText underline">Inspect posts ↗</span>
                                </div>
                                <div className="w-48 sm:w-64 h-1.5 bg-obsidian rounded mt-2 overflow-hidden">
                                  <div className="h-full bg-amberRadar" style={{ width: "19%" }}></div>
                                </div>
                              </div>
                              <div className="text-right font-mono">
                                <div className="text-sm font-bold text-offwhite">19.4%</div>
                                <div className="text-[11px] text-tealTactical">+2.9 pts</div>
                              </div>
                            </button>
                          </div>
                        </div>
                        <div>
                          <div className="font-mono text-[10px] text-slateText uppercase mb-2">ACTIVE PERSONAS (CLICK TO INSPECT)</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <button data-act="openEvidence" data-arg="persona_taxpayer" className="p-2.5 rounded bg-surface hover:bg-elevated border border-hairline hover:border-amberRadar/50 text-left flex items-center justify-between">
                              <span className="text-xs text-offwhite">Overburdened Local Taxpayer</span>
                              <span className="font-mono text-xs text-tealTactical">29% (+4.1)</span>
                            </button>
                            <button data-act="openEvidence" data-arg="persona_realist" className="p-2.5 rounded bg-surface hover:bg-elevated border border-hairline hover:border-amberRadar/50 text-left flex items-center justify-between">
                              <span className="text-xs text-offwhite">Security &amp; Industrial Realist</span>
                              <span className="font-mono text-xs text-slateText">21% (-1.2)</span>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div id="rpanel-map" className="hidden space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                          <span className="text-slateText">TOPIC LANDSCAPE · STANCE DOMINANCE OVERLAY</span>
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1 text-tealTactical"><span className="w-2 h-2 rounded-full bg-tealTactical"></span>Supportive Lead</span>
                            <span className="flex items-center gap-1 text-amberBright"><span className="w-2 h-2 rounded-full bg-amberBright"></span>50/50 Contested</span>
                            <span className="flex items-center gap-1 text-coralSignal"><span className="w-2 h-2 rounded-full bg-coralSignal"></span>Adversarial Lead</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <button data-act="openEvidence" data-arg="topic_industrial" className="p-4 rounded bg-surface hover:bg-elevated border border-tealTactical/30 text-left transition-all">
                            <div className="flex items-center justify-between font-mono text-[10px] text-tealTactical mb-1">
                              <span>SUPPORTIVE · 71% vs 29%</span>
                              <span>INSPECT ↗</span>
                            </div>
                            <div className="text-sm font-semibold text-offwhite">Counter-UAS Tech &amp; Regional Engineering Jobs</div>
                            <div className="font-mono text-[11px] text-slateText mt-1">16.8% of monthly volume</div>
                          </button>
                          <button data-act="openEvidence" data-arg="topic_airports" className="p-4 rounded bg-surface hover:bg-elevated border border-amberRadar/40 text-left transition-all">
                            <div className="flex items-center justify-between font-mono text-[10px] text-amberBright mb-1">
                              <span>DIRECT COLLISION · 51% vs 49%</span>
                              <span>INSPECT ↗</span>
                            </div>
                            <div className="text-sm font-semibold text-offwhite">Civil Airport &amp; Critical Site Overflights</div>
                            <div className="font-mono text-[11px] text-slateText mt-1">24.5% of monthly volume · NEW SURGE</div>
                          </button>
                          <button data-act="openEvidence" data-arg="lived_stakes" className="p-4 rounded bg-surface hover:bg-elevated border border-coralSignal/35 text-left transition-all">
                            <div className="flex items-center justify-between font-mono text-[10px] text-coralSignal mb-1">
                              <span>ADVERSARIAL · 22% vs 78%</span>
                              <span>INSPECT ↗</span>
                            </div>
                            <div className="text-sm font-semibold text-offwhite">Debt Brake, Municipal Cuts &amp; Procurement</div>
                            <div className="font-mono text-[11px] text-slateText mt-1">31.2% of monthly volume</div>
                          </button>
                          <button data-act="openEvidence" data-arg="staged_pretext" className="p-4 rounded bg-surface hover:bg-elevated border border-coralSignal/35 text-left transition-all">
                            <div className="flex items-center justify-between font-mono text-[10px] text-coralSignal mb-1">
                              <span>ADVERSARIAL · 18% vs 82%</span>
                              <span>INSPECT ↗</span>
                            </div>
                            <div className="text-sm font-semibold text-offwhite">Long-Range Strike Policy &amp; Conscription</div>
                            <div className="font-mono text-[11px] text-slateText mt-1">27.5% of monthly volume</div>
                          </button>
                        </div>
                      </div>
                      <div id="rpanel-platforms" className="hidden space-y-3">
                        <div className="font-mono text-[10px] text-slateText uppercase mb-2">
                          WHERE PEOPLE SPEAK · CROSS-PLATFORM DISTRIBUTION (CLICK ANY ROW)
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-hairline font-mono text-[10px] text-slateText">
                                <th className="py-2 pr-3">PLATFORM</th>
                                <th className="py-2 px-3">VOICE SHARE</th>
                                <th className="py-2 px-3">DOMINANT NARRATIVE</th>
                                <th className="py-2 pl-3 text-right">M-o-M</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline text-xs">
                              <tr data-act="openEvidence" data-arg="plat_x" className="hover:bg-surface cursor-pointer transition-colors">
                                <td className="py-3 pr-3 font-medium text-offwhite">X / Microblogs</td>
                                <td className="py-3 px-3 font-mono text-offwhite">34.0%</td>
                                <td className="py-3 px-3 text-slateText">Airspace Pretext vs. Sabotage</td>
                                <td className="py-3 pl-3 font-mono text-right text-tealTactical">+4.8 pts ↗</td>
                              </tr>
                              <tr data-act="openEvidence" data-arg="plat_youtube" className="hover:bg-surface cursor-pointer transition-colors">
                                <td className="py-3 pr-3 font-medium text-offwhite">YouTube Comments</td>
                                <td className="py-3 px-3 font-mono text-offwhite">28.5%</td>
                                <td className="py-3 px-3 text-slateText">Household Cost &amp; Conscription</td>
                                <td className="py-3 pl-3 font-mono text-right text-tealTactical">+3.1 pts ↗</td>
                              </tr>
                              <tr data-act="openEvidence" data-arg="plat_reddit" className="hover:bg-surface cursor-pointer transition-colors">
                                <td className="py-3 pr-3 font-medium text-offwhite">Reddit &amp; Defense Forums</td>
                                <td className="py-3 px-3 font-mono text-offwhite">21.2%</td>
                                <td className="py-3 px-3 text-slateText">Sovereign Deterrence &amp; Maker Tech</td>
                                <td className="py-3 pl-3 font-mono text-right text-slateText">-0.9 pts ↗</td>
                              </tr>
                              <tr data-act="openEvidence" data-arg="plat_tiktok" className="hover:bg-surface cursor-pointer transition-colors">
                                <td className="py-3 pr-3 font-medium text-offwhite">TikTok &amp; Short Video</td>
                                <td className="py-3 px-3 font-mono text-offwhite">16.3%</td>
                                <td className="py-3 px-3 text-slateText">Youth Draft &amp; Escalation Fear</td>
                                <td className="py-3 pl-3 font-mono text-right text-coralSignal">-7.0 pts ↗</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div id="rpanel-makers" className="hidden space-y-4">
                        <div>
                          <div className="font-mono text-[10px] text-slateText uppercase mb-2">
                            MAKER STANDING SNAPSHOT (CLICK TO INSPECT VERBATIMS)
                          </div>
                          <div className="space-y-2">
                            <button data-act="openEvidence" data-arg="maker_primes" className="w-full p-3 rounded bg-surface hover:bg-elevated border border-hairline text-left flex items-center justify-between">
                              <div>
                                <div className="text-xs font-semibold text-offwhite">Established Primes (Rheinmetall, Airbus, Hensoldt, Diehl)</div>
                                <div className="text-[11px] text-slateText">Tied to parliamentary procurement, air-defense shields &amp; budget debates</div>
                              </div>
                              <span className="font-mono text-xs text-amberBright whitespace-nowrap ml-3">64% share ↗</span>
                            </button>
                            <button data-act="openEvidence" data-arg="maker_challengers" className="w-full p-3 rounded bg-surface hover:bg-elevated border border-hairline text-left flex items-center justify-between">
                              <div>
                                <div className="text-xs font-semibold text-offwhite">Autonomous &amp; AI Challengers (Helsing, Quantum Systems, Stark, ARX)</div>
                                <div className="text-[11px] text-slateText">Rising visibility around software autonomy, European tech &amp; venture capital</div>
                              </div>
                              <span className="font-mono text-xs text-tealTactical whitespace-nowrap ml-3">36% (+8.2) ↗</span>
                            </button>
                          </div>
                        </div>
                        <div className="p-3.5 rounded bg-surface border border-hairline">
                          <div className="flex items-center justify-between font-mono text-[10px] mb-2">
                            <span className="text-amberBright">PRIOR MONTH ANALYST CALLS · ON THE RECORD</span>
                            <span className="text-tealTactical font-semibold">2 OF 3 SUPPORTED</span>
                          </div>
                          <ul className="space-y-1.5 text-xs text-slateText">
                            <li className="flex items-center justify-between">
                              <span>1. Airport sightings will split blame ~50/50 rather than rally unity</span>
                              <span className="font-mono text-[10px] text-tealTactical">✓ SUPPORTED</span>
                            </li>
                            <li className="flex items-center justify-between">
                              <span>2. Software-drone makers will outpace primes in civic job framing</span>
                              <span className="font-mono text-[10px] text-tealTactical">✓ SUPPORTED</span>
                            </li>
                            <li className="flex items-center justify-between">
                              <span>3. Procurement skepticism will recede after parliamentary vote</span>
                              <span className="font-mono text-[10px] text-coralSignal">✕ NOT SUPPORTED</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div id="inline-evidence-drawer" className="mt-5 pt-4 border-t border-hairline">
                        <div className="flex items-center justify-between mb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amberRadar"></span>
                            <span id="evidence-title" className="font-mono text-[11px] font-semibold text-amberBright uppercase">
                              POSTS BEHIND FIGURE: PERSONAL COST &amp; ESCALATION RISK (38.2%)
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-slateText">AUDIT TRAIL · ILLUSTRATIVE</span>
                        </div>
                        <div id="evidence-posts-container" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="p-3 rounded bg-surface border border-hairline text-xs text-slateText italic leading-relaxed">
                            “Every minister talks about ‘European skies’, nobody talks about why our local hospital ward shut down the same month a new drone budget cleared.”
                            <div className="not-italic font-mono text-[9.5px] text-slateText/60 mt-2">YOUTUBE · CIVIC VOICE</div>
                          </div>
                          <div className="p-3 rounded bg-surface border border-hairline text-xs text-slateText italic leading-relaxed">
                            “They call it autonomous deterrence until someone still has to sit in a trench operating it. Not with my son.”
                            <div className="not-italic font-mono text-[9.5px] text-slateText/60 mt-2">REDDIT · CIVIC VOICE</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-16 pt-12 border-t border-hairline">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-amberRadar font-semibold">
                    TRACKED MAKERS &amp; AUTONOMOUS DEFENSE PLAYERS (12)
                  </span>
                  <span className="font-mono text-[11px] text-slateText">
                    Explicit mentions &amp; broader semantic association tracked monthly
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Rheinmetall</span><span className="text-[10px] text-slateText/50">01</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Quantum Systems</span><span className="text-[10px] text-slateText/50">02</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Helsing</span><span className="text-[10px] text-slateText/50">03</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Stark Defence</span><span className="text-[10px] text-slateText/50">04</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>KNDS</span><span className="text-[10px] text-slateText/50">05</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Hensoldt</span><span className="text-[10px] text-slateText/50">06</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Airbus</span><span className="text-[10px] text-slateText/50">07</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>MBDA</span><span className="text-[10px] text-slateText/50">08</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Diehl Defence</span><span className="text-[10px] text-slateText/50">09</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Tytan Technologies</span><span className="text-[10px] text-slateText/50">10</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>Auterion</span><span className="text-[10px] text-slateText/50">11</span>
                  </div>
                  <div className="px-3.5 py-3 rounded bg-surface border border-hairline font-mono text-xs text-offwhite flex items-center justify-between hover:border-amberRadar/40 transition-colors">
                    <span>ARX Robotics</span><span className="text-[10px] text-slateText/50">12</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="waitlist" className="py-20 lg:py-28 bg-radar-grid relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-surface border border-amberRadar/40 rounded-xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-amberRadar/15 border-b border-l border-amberRadar/30 font-mono text-[10px] text-amberBright tracking-wider uppercase">
                  SYNDICATE WAITLIST · 2026 COHORT
                </div>
                <div className="max-w-2xl mb-8 mt-2">
                  <h2 className="font-serif text-3xl sm:text-4xl text-offwhite font-medium mb-3">
                    Reserve access to The Drone Report.
                  </h2>
                  <p className="text-sm sm:text-base text-slateText leading-relaxed">
                    Join the waitlist to receive the inaugural 2026 briefing note, sample issue preview, and early subscription terms when the monthly syndicate opens.
                  </p>
                </div>
                <form id="main-waitlist-form" data-submit="handleMainWaitlist" className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="main-name" className="block font-mono text-[11px] uppercase tracking-wider text-slateText mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="main-name"
                        autoComplete="name"
                        placeholder="First and last name"
                        className="w-full px-4 py-3 rounded bg-obsidian border border-hairline text-sm text-offwhite placeholder:text-slateText/50 focus:outline-none focus:border-amberRadar transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="main-email" className="block font-mono text-[11px] uppercase tracking-wider text-slateText mb-2">
                        Work Email <span className="text-amberRadar">*</span>
                      </label>
                      <input
                        type="email"
                        id="main-email"
                        required
                        autoComplete="email"
                        placeholder="name@organization.com"
                        className="w-full px-4 py-3 rounded bg-obsidian border border-hairline text-sm text-offwhite placeholder:text-slateText/50 focus:outline-none focus:border-amberRadar transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="main-org" className="block font-mono text-[11px] uppercase tracking-wider text-slateText mb-2">
                        Organization
                      </label>
                      <input
                        type="text"
                        id="main-org"
                        autoComplete="organization"
                        placeholder="e.g. Defense Manufacturer"
                        className="w-full px-4 py-3 rounded bg-obsidian border border-hairline text-sm text-offwhite placeholder:text-slateText/50 focus:outline-none focus:border-amberRadar transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="main-role" className="block font-mono text-[11px] uppercase tracking-wider text-slateText mb-2">
                        Role
                      </label>
                      <input
                        type="text"
                        id="main-role"
                        autoComplete="organization-title"
                        placeholder="e.g. VP Corporate Affairs"
                        className="w-full px-4 py-3 rounded bg-obsidian border border-hairline text-sm text-offwhite placeholder:text-slateText/50 focus:outline-none focus:border-amberRadar transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-slateText mb-2.5">
                      Priority Coverage Corridors <span className="text-slateText/60 font-normal">(Select all of interest)</span>
                    </label>
                    <div className="flex flex-wrap gap-2.5" id="corridor-pills">
                      <button type="button" data-act="toggleCorridor" data-selected="true" className="corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-amberRadar bg-amberRadar/15 text-amberBright transition-all flex items-center gap-2">
                        <span className="indicator">✓</span>
                        <span>Europe / Flagship Cohort (Wave 1)</span>
                      </button>
                      <button type="button" data-act="toggleCorridor" data-selected="false" className="corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-hairline bg-obsidian text-slateText hover:text-offwhite transition-all flex items-center gap-2">
                        <span className="indicator">+</span>
                        <span>United Kingdom</span>
                      </button>
                      <button type="button" data-act="toggleCorridor" data-selected="false" className="corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-hairline bg-obsidian text-slateText hover:text-offwhite transition-all flex items-center gap-2">
                        <span className="indicator">+</span>
                        <span>France</span>
                      </button>
                      <button type="button" data-act="toggleCorridor" data-selected="false" className="corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-hairline bg-obsidian text-slateText hover:text-offwhite transition-all flex items-center gap-2">
                        <span className="indicator">+</span>
                        <span>Nordics &amp; Eastern Flank</span>
                      </button>
                      <button type="button" data-act="toggleCorridor" data-selected="false" className="corridor-pill px-3.5 py-2 rounded font-mono text-xs border border-hairline bg-obsidian text-slateText hover:text-offwhite transition-all flex items-center gap-2">
                        <span className="indicator">+</span>
                        <span>North America</span>
                      </button>
                    </div>
                  </div>
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button 
                      type="submit" 
                      className="px-7 py-3.5 rounded bg-amberRadar hover:bg-amberBright text-obsidian font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg"
                    >
                      Join the Waitlist →
                    </button>
                    <span className="font-mono text-[11px] text-slateText">
                      Zero spam · Executive briefings &amp; syndicate launch updates only.
                    </span>
                  </div>
                </form>
                <div id="main-waitlist-confirmation" className="hidden py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-tealTactical/15 border border-tealTactical/40 text-tealTactical mx-auto flex items-center justify-center font-mono text-lg font-bold">
                    ✓
                  </div>
                  <h3 className="font-serif text-2xl text-offwhite">You are on the priority waitlist for The Drone Report.</h3>
                  <p id="confirmation-details" className="text-sm text-slateText max-w-lg mx-auto leading-relaxed"></p>
                  <div className="pt-3">
                    <button data-act="resetWaitlistForm" className="font-mono text-xs text-amberBright underline hover:text-offwhite">
                      Update email or corridor preferences
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="border-t border-hairline bg-obsidian py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono font-bold tracking-[0.2em] text-xs text-offwhite">BAKAMO</span>
              <span className="text-hairline">·</span>
              <span className="font-mono text-xs text-slateText">bakamosocial.com</span>
            </div>
            <div className="font-mono text-[11px] text-slateText/80 text-center sm:text-right">
              Bakamo Public Mood Intelligence · Standalone Micro-Page Mock-Up (Dec 2026)
            </div>
          </div>
        </footer>
      <DroneReportBehaviour />
    </div>
  );
}
