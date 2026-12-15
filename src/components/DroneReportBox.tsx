import Link from "next/link";

// The Drone Report box on What we do. The picture is the report map of
// February 2026: every hill is a topic and every dot is a post. It was drawn
// from the tracking data, with the posts of The Defender on the left and the
// posts of The System Critic on the right. x and y are percentages of the
// picture and mark the place of the name, on its hill or next to it.
// A phone shows only the middle of the picture, so it shows fewer names.
const HILLS: {
  name: string;
  posts: number;
  x: number;
  y: number;
  debated?: boolean;
  show?: "desktop";
}[] = [
  { name: "Efficiency of Ukrainian drone defence", posts: 275, x: 19.6, y: 53.0, show: "desktop" },
  { name: "Heavy weapons still have a role", posts: 241, x: 34.4, y: 14.5, show: "desktop" },
  { name: "Ukraine is losing the war", posts: 112, x: 26.9, y: 88.5, show: "desktop" },
  { name: "Bundeswehr acquisitions", posts: 98, x: 36.5, y: 56.0, debated: true },
  { name: "Iran's asymmetric warfare", posts: 164, x: 63.2, y: 42.5, debated: true },
  { name: "Western hypocrisy", posts: 49, x: 82.6, y: 36.4, show: "desktop" },
  { name: "Anti-elite pacifism", posts: 39, x: 63.4, y: 11.5, debated: true, show: "desktop" },
  { name: "Drones in everyday life", posts: 57, x: 12.7, y: 88.1, show: "desktop" },
  { name: "Domestic drone defence", posts: 90, x: 7.3, y: 73.9, show: "desktop" },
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
        <span className="text-[#4fd1b5]">The Defender</span>
        <span className="text-center text-[#e0b050]">Debated</span>
        <span className="text-right text-[#f08bab]">The System Critic</span>
      </div>
      <div className="relative h-[300px] overflow-hidden md:h-auto md:aspect-[1200/460]">
        <div className="absolute left-1/2 top-0 aspect-[1200/460] h-full -translate-x-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/drone-report/february-map.svg"
            alt="Map of the German conversation about drones in February 2026. Topics held by The Defender are on the left, topics held by The System Critic are on the right, and debated topics are in the middle."
            width={1200}
            height={460}
            loading="lazy"
            className="h-full w-full max-w-none"
          />
          {HILLS.map((hill) => (
            <span
              key={hill.name}
              className={`${hill.show === "desktop" ? "hidden md:block" : ""} pointer-events-none absolute w-32 md:w-40 -translate-x-1/2 -translate-y-1/2 text-center text-xs font-medium leading-tight text-white [text-shadow:0_0_4px_#000,0_0_8px_#000]`}
              style={{ left: `${hill.x}%`, top: `${hill.y}%` }}
            >
              {hill.name}
              <span className={`mt-0.5 block text-[11px] font-normal ${hill.debated ? "text-[#e0b050]" : "text-white/70"}`}>
                {hill.posts} posts
              </span>
            </span>
          ))}
        </div>
      </div>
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
