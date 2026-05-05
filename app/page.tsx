const INSTAGRAM_CHANNELS = [
  {
    handle: "@infusedevents",
    label: "Infused Events",
    description: "Curated, culture-rich events you won't forget.",
    url: "https://www.instagram.com/infusedevents",
    emoji: "🎉",
  },
  {
    handle: "@adventureswithmariajuanita",
    label: "Adventures with Maria Juanita",
    description: "Island life, travel, and unforgettable experiences.",
    url: "https://www.instagram.com/adventureswithmariajuanita",
    emoji: "🌴",
  },
  {
    handle: "@rmprivatechef",
    label: "RM Private Chef",
    description: "Private dining experiences crafted with passion.",
    url: "https://www.instagram.com/rmprivatechef",
    emoji: "🍽️",
  },
];

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col items-center px-6 py-16"
      style={{ backgroundColor: "#284139", fontFamily: "var(--font-lato)" }}
    >
      {/* Logo / Brand */}
      <header className="flex flex-col items-center gap-4 mb-12">
        {/* Logo placeholder — replace /public/logo.png and swap this div for an <Image> */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg select-none"
          style={{ backgroundColor: "#F8D794", color: "#284139", fontFamily: "var(--font-playfair)" }}
          aria-label="Maria Juanita logo"
        >
          MJ
        </div>

        <h1
          className="text-4xl sm:text-5xl font-bold tracking-wide text-center"
          style={{ color: "#F8D794", fontFamily: "var(--font-playfair)" }}
        >
          Maria Juanita
        </h1>
      </header>

      {/* Coming Soon Banner */}
      <section
        className="w-full max-w-xl rounded-2xl px-8 py-6 mb-14 text-center shadow-md"
        style={{ backgroundColor: "#111A19", border: "1px solid #809076" }}
      >
        <p
          className="text-xs uppercase tracking-widest mb-2"
          style={{ color: "#809076" }}
        >
          Our full website is
        </p>
        <h2
          className="text-2xl sm:text-3xl font-semibold"
          style={{ color: "#F8D794", fontFamily: "var(--font-playfair)" }}
        >
          Coming Soon ✨
        </h2>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: "#c4c4c4" }}>
          Something beautiful is in the works. While we put the finishing
          touches on our website, follow us on Instagram to stay connected.
        </p>
      </section>

      {/* Instagram Channel Cards */}
      <section className="w-full max-w-xl flex flex-col gap-5">
        <p
          className="text-center text-xs uppercase tracking-widest mb-1"
          style={{ color: "#809076" }}
        >
          Find us on Instagram
        </p>

        {INSTAGRAM_CHANNELS.map((channel) => (
          <a
            key={channel.handle}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl px-6 py-5 shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            style={{
              backgroundColor: "#111A19",
              border: "1px solid #809076",
            }}
          >
            <span className="text-3xl" aria-hidden="true">
              {channel.emoji}
            </span>
            <div className="flex flex-col flex-1 min-w-0">
              <span
                className="font-bold text-base truncate"
                style={{ fontFamily: "var(--font-playfair)", color: "#F8D794" }}
              >
                {channel.label}
              </span>
              <span className="text-xs truncate" style={{ color: "#BB6830" }}>
                {channel.handle}
              </span>
              <span className="text-xs mt-0.5" style={{ color: "#c4c4c4" }}>
                {channel.description}
              </span>
            </div>

            {/* Instagram icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#809076"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 shrink-0"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="#809076" stroke="none" />
            </svg>
          </a>
        ))}
      </section>

      {/* Footer */}
      <footer className="mt-16 text-center text-xs" style={{ color: "#809076" }}>
        &copy; {new Date().getFullYear()} Maria Juanita. All rights reserved.
      </footer>
    </main>
  );
}
