import React from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Verse", href: "#atanda-verse" },
  { label: "Sessions", href: "#sessions" },
  { label: "Vault", href: "https://vault.atanda.site" },
];

const featuredPosts = [
  {
    category: "Clarity",
    title: "What becomes visible when you stop rushing your thoughts",
    excerpt:
      "A reflection on making room for slower thinking, clearer choices, and a steadier sense of self.",
    readingTime: "5 min read",
    href: "#featured-writings",
  },
  {
    category: "Identity",
    title: "The quiet work of becoming more honest with yourself",
    excerpt:
      "Growth rarely arrives as spectacle. Sometimes it begins with naming what you already know.",
    readingTime: "6 min read",
    href: "#featured-writings",
  },
  {
    category: "Relationships",
    title: "How thoughtful communication preserves what matters",
    excerpt:
      "A note on saying meaningful things with care, and choosing timing that respects both people and context.",
    readingTime: "4 min read",
    href: "#featured-writings",
  },
  {
    category: "Growth",
    title: "Progress without noise: building a more intentional inner life",
    excerpt:
      "There is a version of growth that does not perform. It deepens quietly and changes everything.",
    readingTime: "7 min read",
    href: "#featured-writings",
  },
  {
    category: "Digital Life",
    title: "Creating gentler digital habits in a world designed for urgency",
    excerpt:
      "A practical reflection on protecting attention, preserving perspective, and using technology with intention.",
    readingTime: "5 min read",
    href: "#featured-writings",
  },
];

const ecosystemItems = [
  {
    label: "Atanda",
    description: "The parent brand for reflection, clarity, and intentional expression.",
  },
  {
    label: "Verse",
    description:
      "Clarity blog and guided sessions for navigating identity, growth, and real-life decisions.",
  },
  {
    label: "Vault",
    description: "A more private place for what should be preserved and delivered with care.",
  },
];

const pathCards = [
  {
    title: "Atanda Verse",
    tag: "Public Writing",
    description:
      "Thoughtful writing and reflections for clarity, identity, growth, and modern life.",
    cta: "Explore Atanda Verse",
    href: "#featured-writings",
    style:
      "bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,243,236,0.92))] border-stone-200/90",
    accent: "from-amber-100/80 via-transparent to-transparent",
    tone: "Atanda Verse - Clarity Blog",
  },
  {
    title: "Atanda Vault",
    tag: "Private Product",
    description:
      "A private place for words, messages, and files you are not ready to share yet, delivered on your terms.",
    cta: "Enter Vault",
    href: "https://vault.atanda.site",
    style:
      "border-stone-800/70 bg-[linear-gradient(180deg,rgba(28,25,23,0.98),rgba(18,18,18,0.98))] text-white",
    accent: "from-amber-300/20 via-transparent to-transparent",
    tone: "For what remains unsaid.",
  },
];

function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.34em] ${
        light ? "text-stone-300" : "text-stone-500"
      }`}
    >
      {children}
    </p>
  );
}

function SectionHeading({ eyebrow, title, description, align = "left", light = false }) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";
  const titleColor = light ? "text-white" : "text-stone-950";
  const descriptionColor = light ? "text-stone-300" : "text-stone-600";

  return (
    <div className={alignment}>
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2 className={`mt-4 font-serif text-3xl leading-[1.05] sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

function ButtonLink({ href, children, variant = "primary" }) {
  const styles =
    variant === "primary"
      ? "border border-stone-950 bg-stone-950 text-white shadow-[0_22px_60px_-26px_rgba(28,25,23,0.8)] hover:-translate-y-0.5 hover:bg-black"
      : variant === "secondary-dark"
        ? "border border-white/15 bg-white text-stone-950 hover:-translate-y-0.5 hover:bg-stone-100"
      : variant === "ghost"
        ? "border border-stone-300/90 bg-white/70 text-stone-900 hover:-translate-y-0.5 hover:border-stone-400 hover:bg-white"
        : "border border-white/15 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/10";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition duration-300 ${styles}`}
    >
      {children}
    </a>
  );
}

function BrandDivider({ light = false, className = "" }) {
  return (
    <div
      className={`h-px w-full bg-gradient-to-r ${
        light
          ? "from-transparent via-white/25 to-transparent"
          : "from-transparent via-amber-300/70 to-transparent"
      } ${className}`}
    />
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/60 bg-[rgba(250,247,241,0.72)] backdrop-blur-xl">
      <Container className="flex min-h-[4.85rem] items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3 text-stone-950 transition hover:opacity-80">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-300/80 bg-white/80 font-serif text-base">
            A
          </span>
          <span className="font-serif text-2xl tracking-tight">Atanda</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-stone-600 transition hover:text-stone-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ButtonLink href="https://vault.atanda.site" variant="ghost">
          Explore Vault
        </ButtonLink>
      </Container>
    </header>
  );
}

function HeroPanel() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-stone-900/70 bg-[radial-gradient(circle_at_top,rgba(184,154,85,0.16),transparent_28%),linear-gradient(180deg,rgba(28,25,23,0.98),rgba(17,17,17,0.98))] p-7 text-white shadow-[0_34px_110px_-58px_rgba(15,15,15,0.95)] sm:p-8">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-amber-300/12 to-transparent" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <Eyebrow light>Brand Ecosystem</Eyebrow>
          <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-stone-300">
            Quietly premium
          </span>
        </div>

        <BrandDivider light className="mt-6" />

        <div className="mt-6 space-y-4">
          {ecosystemItems.map((item) => (
            <div key={item.label} className="grid gap-2 sm:grid-cols-[88px_1fr] sm:gap-4">
              <p className="font-serif text-xl text-white">{item.label}</p>
              <p className="text-sm leading-7 text-stone-300">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
          <p className="text-[11px] uppercase tracking-[0.3em] text-amber-200/90">
            Featured From Atanda Verse - Clarity Blog
          </p>
          <h3 className="mt-4 font-serif text-2xl leading-tight text-white">
            Clarity is often less about finding more, and more about removing what
            distorts your view.
          </h3>
          <p className="mt-4 text-sm leading-7 text-stone-300">
            A closer look at attention, pace, and why quieter habits often produce the
            deepest forms of self-understanding.
          </p>
          <a
            href="#featured-writings"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-amber-200"
          >
            Read the reflection
            <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function SessionsCard() {
  return (
    <div
      id="sessions"
      className="relative overflow-hidden rounded-[1.75rem] border border-stone-200/80 bg-white/78 p-6 shadow-[0_22px_70px_-52px_rgba(28,25,23,0.48)] backdrop-blur-sm"
    >
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-amber-100/70 to-transparent" />
      <div className="relative">
        <Eyebrow>Clarity Sessions</Eyebrow>
        <h3 className="mt-5 max-w-sm font-serif text-3xl leading-tight text-stone-950">
          Clarity does not end with reading.
        </h3>
        <p className="mt-5 max-w-sm text-sm leading-7 text-stone-600">
          If something resonates, go deeper through a guided clarity session.
        </p>
        <div className="mt-6">
          <ButtonLink href="#sessions">Book a Clarity Session</ButtonLink>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(circle_at_15%_15%,rgba(184,154,85,0.18),transparent_24%),radial-gradient(circle_at_85%_22%,rgba(33,33,33,0.06),transparent_20%),linear-gradient(180deg,#fbfaf7_0%,#f6f2eb_44%,#f3efe7_100%)]" />
      <div className="absolute left-1/2 top-28 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-amber-100/40 blur-3xl" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-end">
          <div className="max-w-3xl pt-6 lg:pt-16">
            <div className="inline-flex items-center gap-3 rounded-full border border-amber-200/80 bg-white/80 px-4 py-2 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-stone-600">
                Clarity platform
              </span>
            </div>

            <h1 className="mt-8 max-w-4xl font-serif text-6xl leading-[0.9] tracking-[-0.04em] text-stone-950 sm:text-7xl lg:text-[6.4rem]">
              Beyond confusion.
              <span className="mt-2 block pl-0 text-stone-700 sm:pl-12">Into clarity.</span>
            </h1>

            <p className="mt-5 text-xs font-medium uppercase tracking-[0.34em] text-amber-700">
              Clarity Blog
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_180px]">
              <p className="max-w-lg text-lg leading-8 text-stone-600 sm:text-xl">
                Atanda Verse is where ideas challenge assumptions and help you think
                clearly about real life, growth, and direction.
              </p>
              <div className="border-l border-amber-200 pl-5 text-sm leading-7 text-stone-500">
                Clarity blog and sessions through <span className="text-stone-900">Atanda Verse</span>.
                Private preservation through <span className="text-stone-900">Atanda Vault</span>.
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
              <ButtonLink href="#featured-writings">Read Atanda Verse</ButtonLink>
              <ButtonLink href="https://vault.atanda.site" variant="ghost">
                Explore Vault
              </ButtonLink>
            </div>

            <div className="mt-10 max-w-xl">
              <SessionsCard />
            </div>
          </div>

          <HeroPanel />
        </div>
      </Container>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <Container>
        <div className="grid gap-8 rounded-[2rem] border border-stone-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(245,241,233,0.96))] p-8 shadow-[0_24px_90px_-60px_rgba(28,25,23,0.45)] sm:p-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(260px,0.55fr)] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Why Atanda Exists"
              title="A calmer place for clear thinking in a world that rarely slows down."
              description="Atanda exists to create space for clear thinking, honest reflection, and meaningful perspective in a world that rewards speed more than depth. It is built for people who want to preserve what matters, express themselves with care, and stay close to what feels true."
            />
          </div>
          <div className="flex flex-col justify-between rounded-[1.5rem] border border-amber-200/70 bg-white/75 p-6">
            <Eyebrow>Brand Note</Eyebrow>
            <p className="mt-5 font-serif text-2xl leading-tight text-stone-950">
              Not built for noise. Built for clear direction.
            </p>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              The public site stays airy and editorial, while carrying the composure,
              conviction, and usefulness of a clarity platform built for both thinking
              and action.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PathsSection() {
  return (
    <section id="atanda-verse" className="relative py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.35)_15%,rgba(255,255,255,0.1)_100%)]" />
      <Container>
        <SectionHeading
          eyebrow="Two Paths"
          title="One public path for thoughtful writing. One private path for what is not ready to be shared."
          description="Atanda Verse invites a wider conversation around identity, growth, relationships, and modern life. Atanda Vault offers a more private space to preserve words, messages, and files with intention, on your terms."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {pathCards.map((card) => {
            const isVault = card.title.includes("Vault");

            return (
              <article
                key={card.title}
                className={`group relative overflow-hidden rounded-[2.25rem] border p-8 transition duration-300 hover:-translate-y-1 sm:p-10 ${card.style}`}
              >
                <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${card.accent}`} />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <Eyebrow light={isVault}>{card.tag}</Eyebrow>
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.28em] ${
                        isVault
                          ? "border-white/10 text-stone-300"
                          : "border-stone-300/80 text-stone-500"
                      }`}
                    >
                      {isVault ? "Private" : "Open"}
                    </span>
                  </div>

                  <h3 className={`mt-8 font-serif text-4xl leading-none ${isVault ? "text-white" : "text-stone-950"}`}>
                    {card.title}
                  </h3>
                  <p className={`mt-6 max-w-xl text-base leading-8 ${isVault ? "text-stone-300" : "text-stone-600"}`}>
                    {card.description}
                  </p>

                  <BrandDivider light={isVault} className="mt-8" />

                  <p className={`mt-8 font-serif text-2xl ${isVault ? "text-stone-100" : "text-stone-900"}`}>
                    {card.tone}
                  </p>

                  <a
                    href={card.href}
                    className={`mt-10 inline-flex items-center gap-2 text-sm font-medium transition ${
                      isVault ? "text-white hover:text-amber-200" : "text-stone-900 hover:text-stone-700"
                    }`}
                  >
                    {card.cta}
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function FeaturedPosts() {
  const leadPost = featuredPosts[0];
  const remainingPosts = featuredPosts.slice(1);

  return (
    <section id="featured-writings" className="relative py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Writings"
            title="Editorial reflections for a more intentional digital life."
            description="A clearer journal surface for ideas around identity, growth, relationships, digital life, and the discipline of paying better attention."
          />
          <p className="max-w-sm text-sm leading-7 text-stone-500">
            Placeholder writing cards are kept in-code for now so the collection can be
            replaced with live Atanda Verse entries later.
          </p>
        </div>

        <div className="mt-12 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <article className="relative overflow-hidden rounded-[2.25rem] border border-stone-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(244,239,230,0.95))] p-8 shadow-[0_24px_90px_-60px_rgba(28,25,23,0.55)] sm:p-10">
            <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_center,rgba(184,154,85,0.18),transparent_60%)] xl:block" />
            <div className="relative max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-stone-500">
                <span>{leadPost.category}</span>
                <span className="h-1 w-1 rounded-full bg-amber-500" />
                <span>{leadPost.readingTime}</span>
              </div>
              <h3 className="mt-8 max-w-xl font-serif text-4xl leading-tight text-stone-950 sm:text-[2.75rem]">
                {leadPost.title}
              </h3>
              <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
                {leadPost.excerpt}
              </p>
              <a
                href={leadPost.href}
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-stone-900 transition hover:text-stone-700"
              >
                Read more
                <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            {remainingPosts.map((post) => (
              <article
                key={post.title}
                className="group rounded-[1.75rem] border border-stone-200/90 bg-white/75 p-6 transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.28em] text-stone-500">
                  <span>{post.category}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="mt-5 font-serif text-2xl leading-tight text-stone-950">
                  {post.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-stone-600">{post.excerpt}</p>
                <a
                  href={post.href}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-stone-900 transition group-hover:text-stone-700"
                >
                  Read more
                  <span aria-hidden="true">-&gt;</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <div className="grid gap-8 rounded-[2.4rem] border border-stone-900/80 bg-[radial-gradient(circle_at_top,rgba(184,154,85,0.16),transparent_30%),linear-gradient(180deg,rgba(28,25,23,0.98),rgba(16,16,16,0.98))] px-8 py-12 text-white shadow-[0_28px_120px_-56px_rgba(28,25,23,0.88)] sm:px-12 sm:py-14 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
          <div>
            <Eyebrow light>A quieter digital posture</Eyebrow>
            <h2 className="mt-6 max-w-4xl font-serif text-3xl leading-tight sm:text-4xl">
              Atanda is not built for noise, performance, or constant urgency. It is
              built for clarity, preservation, and intentional expression.
            </h2>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
              <ButtonLink href="#featured-writings" variant="secondary-dark">
                Read Atanda Verse
              </ButtonLink>
              <ButtonLink href="https://vault.atanda.site" variant="secondary-dark">
                Explore Vault
              </ButtonLink>
            </div>
          </div>

          <blockquote className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
            <p className="font-serif text-2xl leading-tight text-white">
              The point is not to say more.
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-300">
              The point is to say what matters, preserve it with care, and let timing be
              part of the meaning.
            </p>
          </blockquote>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-stone-200/80 py-10">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_220px] lg:items-start">
        <div>
          <p className="font-serif text-3xl text-stone-950">Atanda</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-stone-600">
            A clarity platform for public writing, guided sessions, private preservation,
            and more intentional digital expression.
          </p>
        </div>

        <nav aria-label="Footer" className="grid gap-3 text-sm text-stone-600 sm:grid-cols-2">
          <a href="#home" className="transition hover:text-stone-950">
            Home
          </a>
          <a href="#featured-writings" className="transition hover:text-stone-950">
            Atanda Verse - Clarity Blog
          </a>
          <a href="#sessions" className="transition hover:text-stone-950">
            Sessions
          </a>
          <a href="https://vault.atanda.site" className="transition hover:text-stone-950">
            Vault
          </a>
          <a href="#about" className="transition hover:text-stone-950">
            About
          </a>
          <a href="mailto:hello@atanda.site" className="transition hover:text-stone-950">
            Contact
          </a>
        </nav>

        <div className="text-sm text-stone-500 lg:text-right">
          <p className="text-[11px] uppercase tracking-[0.3em] text-stone-400">Atanda.site</p>
          <p className="mt-3">© 2026 Atanda. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f2eb] text-stone-900 antialiased">
      <Navbar />
      <Hero />
      <Philosophy />
      <PathsSection />
      <FeaturedPosts />
      <ClosingSection />
      <Footer />
    </main>
  );
}
