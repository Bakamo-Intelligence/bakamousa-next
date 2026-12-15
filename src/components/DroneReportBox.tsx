import Link from "next/link";

// The Drone Report box on What we do. The picture shows the makers in February
// 2026: every hill is a maker and every dot is a post that names it. Posts of
// The Tech Scout are teal, posts of The Defender are pink, and all other posts
// are grey. A maker stands further left when more of its posts come from The
// Tech Scout. x and y are percentages of the picture and mark the middle of
// the hill.
const MAKERS: { name: string; posts: number; x: number; y: number; debated?: boolean }[] = [
  { name: "Stark Defence", posts: 42, x: 9.3, y: 73.5 },
  { name: "Hensoldt", posts: 85, x: 16.3, y: 27.8 },
  { name: "Rheinmetall", posts: 73, x: 28.2, y: 73.5, debated: true },
  { name: "Quantum Systems", posts: 15, x: 31.0, y: 22.6, debated: true },
  { name: "Helsing", posts: 34, x: 39.8, y: 46.5, debated: true },
  { name: "KNDS", posts: 18, x: 42.7, y: 83.5, debated: true },
  { name: "Airbus", posts: 24, x: 47.2, y: 18.7, debated: true },
  { name: "Tytan", posts: 4, x: 69.7, y: 73.5, debated: true },
  { name: "Diehl", posts: 19, x: 84.2, y: 38.3 },
  { name: "MBDA", posts: 6, x: 55.3, y: 57.0, debated: true },
];

export default function DroneReportBox({ headingClassName }: { headingClassName: string }) {
  return (
    <Link
      href="/drones"
      className="group block overflow-hidden rounded-sm border border-border-grey bg-[#0c0f14] transition-colors hover:border-accent/70"
      data-analytics-event="cta_click"
      data-analytics-label="Take an early look"
      data-analytics-location="what_we_do_drone_report"
      data-analytics-destination="/drones"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-4 text-[10px] uppercase tracking-[0.08em] md:px-8 md:text-[11px] md:tracking-[0.16em]">
        <span className="text-[#4fd1b5]">The Tech Scout</span>
        <span className="text-center text-[#e0b050]">Both</span>
        <span className="text-right text-[#f08bab]">The Defender</span>
      </div>
      <div className="relative h-[204px] overflow-hidden md:h-auto md:aspect-[1200/460]">
        <div className="absolute left-1/2 top-0 aspect-[1200/460] h-full -translate-x-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/drone-report/february-map.svg"
            alt="Map of the drone makers in the German conversation of February 2026. Makers that The Tech Scout talks about are on the left, makers that The Defender talks about are on the right."
            width={1200}
            height={460}
            loading="lazy"
            className="h-full w-full max-w-none"
          />
          {MAKERS.map((maker) => (
            <span
              key={maker.name}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[13px] font-semibold leading-tight text-white [text-shadow:0_0_3px_#000,0_0_6px_#000,0_0_12px_#000] md:text-lg"
              style={{ left: `${maker.x}%`, top: `${maker.y}%` }}
            >
              {maker.name}
              <span className={`block text-[11px] font-normal md:text-xs ${maker.debated ? "text-[#e0b050]" : "text-white/80"}`}>
                {maker.posts} posts
              </span>
            </span>
          ))}
        </div>
      </div>
      <p className="border-t border-border-grey px-5 pt-4 text-xs text-text-muted md:px-8">
        The makers in February 2026. Each dot is a post, coloured by who wrote it.
      </p>
      <div className="grid gap-6 px-5 py-8 md:grid-cols-[1.4fr_1fr] md:items-end md:px-8 md:py-10">
        <div>
          <h2 className={`${headingClassName} text-5xl leading-none text-white md:text-6xl`}>
            The Drone Report
          </h2>
        </div>
        <div>
          <p className="text-base font-light leading-relaxed text-text-secondary">
            What Germany says about military drones, month by month. We&apos;re still building it, but
            you can already take a look.
          </p>
          <span className="mt-5 inline-flex text-sm uppercase tracking-[0.16em] text-accent transition-colors group-hover:text-white">
            Take an early look &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
