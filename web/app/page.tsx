
const services = [
  "Business Research & Strategy",
  "UI/UX & Product Design",
  "Web Development",
  "Android & iOS Applications",
  "Branding & Digital Marketing",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717]">

      {/* Navigation */}
      <header className="container flex h-24 items-center justify-between">
        <a href="/" className="text-2xl font-bold tracking-tight">
  AWANISH<span className="text-[#7777ff]">.</span>D
</a>

        <nav className="hidden items-center gap-9 text-sm font-medium text-[#686868] md:flex">
          <a href="#about" className="hover:text-black">About</a>
          <a href="#services" className="hover:text-black">Services</a>
          <a href="/projects" className="hover:text-black">Projects</a>
          <a href="#process" className="hover:text-black">Process</a>
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#7777ff]"
        >
          Let's Talk ↗
        </a>
      </header>

      {/* Hero */}
      <section className="container flex min-h-[720px] flex-col justify-center py-24">

        <div className="mb-10 flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#21845a]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#686868]">
            Founder & Digital Product Strategist
          </span>
        </div>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.065em] sm:text-7xl lg:text-[100px]">
          Ideas deserve
          <br />
          <span className="text-[#7777ff]">more than just</span>
          <br />
          development.
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">

          <p className="max-w-xl text-lg leading-8 text-[#686868]">
            I help founders and businesses turn ambitious ideas into
            market-ready digital products through research, strategy,
            design, development and growth.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-[#7777ff] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#6565ed]"
            >
              Start a Project ↗
            </a>

            <a
              href="/projects"
              className="rounded-full border border-[#d7d7d0] px-7 py-4 text-sm font-semibold transition hover:border-black"
            >
              Explore My Work
            </a>
          </div>

        </div>

        <div className="mt-24 border-t border-[#deded8] pt-7">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#929292]">
            What I bring to the table
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-[#686868]">
            <span>Strategy</span>
            <span>Product Design</span>
            <span>Web Development</span>
            <span>Mobile Applications</span>
            <span>Digital Growth</span>
          </div>
        </div>

      </section>

      {/* Services Preview */}
      <section id="services" className="bg-[#111318] py-28 text-white">
        <div className="container">

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9999ff]">
            Capabilities
          </p>

          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Everything your idea needs to become a product.
            </h2>

            <p className="max-w-sm text-base leading-7 text-[#a6a6ac]">
              From the first business question to the final product launch,
              every stage is approached with purpose.
            </p>
          </div>

          <div className="mt-16 border-t border-white/15">
            {services.map((service, index) => (
              <div
                key={service}
                className="flex items-center justify-between border-b border-white/15 py-7 transition hover:px-3"
              >
                <div className="flex items-center gap-6">
                  <span className="text-sm text-[#7777ff]">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-medium md:text-2xl">
                    {service}
                  </h3>
                </div>
                <span className="text-xl text-[#7777ff]">↗</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* About Preview */}
      <section id="about" className="container py-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#7777ff]">
          A little about me
        </p>

        <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          Building digital experiences with a business-first mindset.
        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686868]">
          I believe successful digital products start with understanding
          the problem, the people and the opportunity before writing a
          single line of code.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#7777ff] py-24 text-white">
        <div className="container">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
            Have an idea in mind?
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Let's build something meaningful.
          </h2>

          <a
            href="mailto:hello@awanish-d.vercel.app"
            className="mt-10 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-[#171717] transition hover:-translate-y-1"
          >
            Start a Conversation ↗
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111318] py-8 text-white">
        <div className="container flex flex-col justify-between gap-4 text-sm text-[#a6a6ac] md:flex-row">
          <span>© 2026 Awanish D. All rights reserved.</span>
          <span>Built with purpose.</span>
        </div>
      </footer>

    </main>
  );
}
