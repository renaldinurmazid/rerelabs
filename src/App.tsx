import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* ---------------- Data ---------------- */

const EMAIL = "rerelabstudio@gmail.com";
const INSTAGRAM = "https://www.instagram.com/rerelabscom/";

const NAV = [
  { label: "Beranda", href: "#top" },
  { label: "Produk", href: "#produk" },
  { label: "Layanan", href: "#layanan" },
  // { label: "Harga", href: "#harga" },
  { label: "FAQ", href: "#faq" },
];

const PRODUCTS = [
  {
    name: "Orenta",
    logo: "/logo/orenta-logo.svg",
    url: "https://orenta.rerelabs.com",
    domain: "orenta.rerelabs.com",
    shot: "/produk/orenta.jpg",
    tone: "violet",
    badge: "Coba gratis 14 hari",
    headline: "Kelola rental kendaraan tanpa jadwal bentrok.",
    text: "Portal booking, kalender armada, pembayaran, dan invoice WhatsApp dalam satu dashboard.",
    points: ["Portal booking", "Kalender armada", "Pembayaran", "Invoice WhatsApp"],
    cta: "Coba Orenta",
  },
  {
    name: "Rerelabs Shop",
    logo: "",
    url: "https://shop.rerelabs.com",
    domain: "shop.rerelabs.com",
    shot: "/produk/shop.jpg",
    tone: "orange",
    badge: "Unduh instan",
    headline: "Produk digital siap unduh, tinggal pakai.",
    text: "UI kit, template, dan e-book. Cukup isi email saat bayar, tanpa daftar akun, lalu langsung unduh.",
    points: ["UI Kit", "Template", "E-book", "Tanpa akun"],
    cta: "Kunjungi Shop",
  },
];

const STACK = [
  { name: "React", file: "react-original-wordmark" },
  { name: "Next.js", file: "nextjs-original-wordmark" },
  { name: "Vue.js", file: "vuejs-original-wordmark" },
  { name: "Svelte", file: "svelte-original" },
  { name: "Node.js", file: "nodejs-plain" },
  { name: "Laravel", file: "laravel-plain-wordmark" },
  { name: "Go", file: "go-original-wordmark" },
  { name: "Python", file: "python-original-wordmark" },
  { name: "Spring", file: "spring-original-wordmark" },
  { name: "Flutter", file: "flutter-original" },
  { name: "Dart", file: "dart-original-wordmark" },
  { name: "Kotlin", file: "kotlin-original-wordmark" },
  { name: "Swift", file: "swift-original-wordmark" },
  { name: "HTML5", file: "html5-original-wordmark" },
  { name: "CSS3", file: "css3-original-wordmark" },
  { name: "Tailwind CSS", file: "tailwindcss-original-wordmark" },
  { name: "Bootstrap", file: "bootstrap-original-wordmark" },
  { name: "MySQL", file: "mysql-plain-wordmark" },
  { name: "Redis", file: "redis-original-wordmark" },
  { name: "Docker", file: "docker-original-wordmark" },
  { name: "GitLab", file: "gitlab-original-wordmark" },
];

const SERVICES = [
  {
    title: "Product Strategy",
    text: "Validasi ide, petakan pengguna, dan tentukan fitur MVP yang benar-benar perlu dibangun lebih dulu.",
  },
  {
    title: "UI/UX Design",
    text: "Antarmuka yang bersih dan mudah dipakai, lengkap dengan design system supaya produk tetap konsisten saat tumbuh.",
  },
  {
    title: "Web App Development",
    text: "Aplikasi web yang cepat, aman, dan siap multi-tenant, dibangun dengan stack modern yang mudah dirawat.",
  },
  {
    title: "API & Integrasi",
    text: "Hubungkan produk Anda dengan payment gateway, email, CRM, dan layanan pihak ketiga lainnya.",
  },
  {
    title: "Maintenance & Scaling",
    text: "Monitoring, perbaikan bug, dan optimasi performa agar produk tetap stabil seiring bertambahnya pengguna.",
  },
];

const STEPS = [
  {
    title: "Discovery",
    text: "Kami mendengar masalah, target pengguna, dan tujuan bisnis Anda.",
  },
  {
    title: "Design",
    text: "Wireframe dan prototipe interaktif untuk disetujui sebelum satu baris kode ditulis.",
  },
  {
    title: "Build",
    text: "Pengembangan dalam sprint singkat dengan demo rutin, jadi progres selalu terlihat.",
  },
  {
    title: "Launch & Grow",
    text: "Rilis, pantau metrik, lalu iterasi berdasarkan data pengguna nyata.",
  },
];

const PLANS = [
  {
    name: "MVP Sprint",
    tagline: "Untuk validasi ide dengan cepat.",
    price: "Rp 25 jt",
    unit: "/ proyek",
    features: [
      "Discovery & prioritas fitur",
      "Desain UI inti",
      "Autentikasi & dashboard dasar",
      "Deploy ke cloud",
      "2 minggu dukungan setelah rilis",
    ],
    featured: false,
  },
  {
    name: "Product Partner",
    tagline: "Tim produk lengkap untuk SaaS Anda.",
    price: "Rp 15 jt",
    unit: "/ bulan",
    features: [
      "Permintaan desain & fitur tanpa batas",
      "Sprint mingguan & demo rutin",
      "Integrasi pembayaran & billing",
      "Monitoring & perbaikan bug",
      "Jeda atau berhenti kapan saja",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    tagline: "Untuk produk skala besar & kebutuhan khusus.",
    price: "Custom",
    unit: "",
    features: [
      "Tim khusus & SLA",
      "Arsitektur multi-tenant skala besar",
      "SSO, audit log & kepatuhan",
      "Migrasi dari sistem lama",
      "Prioritas dukungan 24/7",
    ],
    featured: false,
  },
];

const FAQS = [
  {
    q: "Berapa lama waktu untuk membangun aplikasi SaaS?",
    a: "MVP biasanya selesai dalam 4–8 minggu, tergantung kompleksitas fitur. Setelah discovery, kami memberi estimasi waktu yang jelas dan memecahnya menjadi sprint mingguan.",
  },
  {
    q: "Apakah kode sumber menjadi milik saya?",
    a: "Ya. Seluruh kode, desain, dan aset yang kami buat menjadi milik Anda sepenuhnya setelah pembayaran, tanpa lock-in.",
  },
  {
    q: "Teknologi apa yang kalian gunakan?",
    a: "Kami memakai stack modern seperti React, Next.js, Node.js, Laravel, Go, dan Flutter, dengan database MySQL dan Redis. Bila Anda sudah punya stack tertentu, kami bisa menyesuaikan.",
  },
  {
    q: "Bisakah rerelabs membantu produk yang sudah berjalan?",
    a: "Tentu. Kami bisa mengambil alih, merapikan, menambah fitur, atau meningkatkan performa produk yang sudah ada.",
  },
  {
    q: "Bagaimana skema pembayaran dan dukungan setelah rilis?",
    a: "Proyek dibayar bertahap per milestone. Setelah rilis, tersedia masa dukungan gratis dan paket maintenance bulanan bila diperlukan.",
  },
];


const FOOTER_COLS = [
  {
    title: "Produk",
    links: PRODUCTS.map((p) => ({ label: p.name, href: p.url })),
  },
  {
    title: "Studio",
    links: [
      { label: "Layanan", href: "#layanan" },
      { label: "Tentang kami", href: "#tentang" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Kontak",
    links: [
      { label: EMAIL, href: `mailto:${EMAIL}` },
      { label: "Instagram", href: INSTAGRAM },
    ],
  },
];

// Ikon garis untuk tiap layanan, urutannya sama dengan SERVICES.
const SERVICE_ICONS = [
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  "M4 5h16v14H4V5Zm0 5h16M10 10v9",
  "m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14",
  "M9 7V3m6 4V3M7 7h10v4a5 5 0 0 1-10 0V7Zm5 9v5",
  "M4 19h16M5 15l5-5 3 3 6-7m0 0h-5m5 0v5",
];

const external = (href: string) =>
  href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

/* ---------------- Helpers ---------------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ "--d": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}

const Arrow = () => (
  <svg
    className="arrow"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Check = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const MAIL_PATH = "M3 6h18v12H3V6Zm0 1 9 7 9-7";

const InstagramIcon = ({ size = 20 }: { size?: number }) => (
  <Icon
    size={size}
    d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM17.2 6.8h.01"
  />
);

function Browser({
  url,
  src,
  alt,
  priority = false,
}: {
  url: string;
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <img
        src={src}
        alt={alt}
        width={800}
        height={515}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </div>
  );
}

/* ---------------- Sections ---------------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-logo" aria-label="rerelabs">
          <img src="/logo/rerelabs-badge-r.svg" alt="rerelabs" />
        </a>
        <nav
          className={`nav-links ${open ? "open" : ""}`}
          aria-label="Menu utama"
        >
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#kontak" className="nav-mobile" onClick={() => setOpen(false)}>
            Hubungi kami
          </a>
        </nav>
        <div className="nav-actions">
          <a
            href={INSTAGRAM}
            className="icon-btn"
            aria-label="Instagram rerelabs"
            {...external(INSTAGRAM)}
          >
            <InstagramIcon />
          </a>
          <a href="#kontak" className="btn btn-primary btn-sm nav-cta">
            Hubungi kami
          </a>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon d={open ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <Reveal>
            <span className="eyebrow">👋 Hai! Kami rerelabs</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1>
              Membangun produk SaaS yang <mark>mudah dipakai</mark> &amp; tumbuh
              bersama bisnis Anda
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="hero-sub">
              rerelabs adalah studio yang merancang dan membangun aplikasi SaaS,
              dari ide pertama sampai produk yang siap melayani ribuan pengguna.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="hero-cta">
            <a href="#kontak" className="btn btn-primary">
              Mulai proyek <Arrow />
            </a>
            <a href="#produk" className="btn btn-ghost">
              Lihat produk
            </a>
          </Reveal>
          <Reveal delay={0.3} className="hero-live">
            <span>Sudah live</span>
            {PRODUCTS.map((p) => (
              <a key={p.url} href={p.url} {...external(p.url)}>
                <i />
                {p.domain}
              </a>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.2} className="hero-visual">
          <Browser
            url="orenta.rerelabs.com"
            src="/produk/orenta.jpg"
            alt="Orenta, aplikasi manajemen rental kendaraan"
            priority
          />
          <div className="phone">
            <img
              src="/produk/shop-mobile.jpg"
              alt="Rerelabs Shop, toko produk digital, di layar ponsel"
              width={400}
              height={866}
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...STACK, ...STACK];
  return (
    <section className="marquee-sec" aria-label="Teknologi yang kami pakai">
      <p className="marquee-label">Teknologi yang kami andalkan</p>
      <div className="marquee">
        <div className="marquee-track">
          {items.map((s, i) => (
            <img
              key={i}
              src={`/logo/programming-language/${s.file}.png`}
              alt={i < STACK.length ? s.name : ""}
              title={s.name}
              width={64}
              height={64}
              fetchPriority="low"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="produk">
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <span className="eyebrow">Produk kami</span>
            <h2>Kami juga membangun produk sendiri.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              Cara kami bekerja bisa Anda lihat langsung dari produk yang kami
              rancang, bangun, dan jalankan.
            </p>
          </Reveal>
        </div>
        <div className="products">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <article className="product">
                <div className={`product-stage ${p.tone}`}>
                  <span className="badge">{p.badge}</span>
                  <Browser
                    url={p.domain}
                    src={p.shot}
                    alt={`Halaman depan ${p.name}`}
                  />
                </div>
                <div className="product-body">
                  <h3 className="product-name">
                    {p.logo ? <img src={p.logo} alt={p.name} /> : p.name}
                  </h3>
                  <p className="product-headline">{p.headline}</p>
                  <p>{p.text}</p>
                  <ul className="chips">
                    {p.points.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a
                    href={p.url}
                    className="btn btn-primary"
                    {...external(p.url)}
                  >
                    {p.cta} <Arrow />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="layanan">
      <div className="wrap services-grid">
        <Reveal className="services-head">
          <span className="eyebrow dark">Layanan</span>
          <h2>Layanan lengkap untuk mewujudkan visi produk Anda.</h2>
          <a href="#kontak" className="btn btn-lime">
            Diskusikan proyek <Arrow />
          </a>
        </Reveal>
        <div className="service-list">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className="service">
                <span className="service-icon">
                  <Icon d={SERVICE_ICONS[i]} size={24} />
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section>
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <span className="eyebrow">Proses</span>
            <h2>Cara kami bekerja</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>Proses yang transparan dari hari pertama sampai peluncuran.</p>
          </Reveal>
        </div>
        <ol className="timeline">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <span className="timeline-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Culture() {
  return (
    <section className="about" id="tentang">
      <div className="wrap about-grid">
        <Reveal className="statement">
          <span className="eyebrow">Budaya kami</span>
          <h2>
            Di rerelabs, kami percaya produk yang hebat lahir dari masalah nyata
            dan eksekusi yang rapi.
          </h2>
          <p>
            Kami bekerja sebagai partner, bukan sekadar vendor. Setiap fitur
            dirancang dengan tujuan jelas, dibangun dengan kode yang bersih, dan
            diukur dampaknya bagi pengguna Anda.
          </p>
        </Reveal>
        <div className="stats">
          {[
            ["4–8", "minggu menuju MVP"],
            ["100%", "kode jadi milik Anda"],
            ["1:1", "komunikasi langsung"],
          ].map(([value, label], i) => (
            <Reveal key={label} delay={i * 0.08}>
              <div className="stat">
                <b>{value}</b>
                <span>{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="harga" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head center">
          <Reveal>
            <h2>Pilih paket yang tepat untuk Anda.</h2>
          </Reveal>
        </div>
        <div className="pricing">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div className={`plan ${p.featured ? "featured" : ""}`}>
                <div>
                  <h3>{p.name}</h3>
                  <p className="tagline">{p.tagline}</p>
                </div>
                <div className="price">
                  {p.price}
                  {p.unit && <small>{p.unit}</small>}
                </div>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#kontak"
                  className={`btn ${p.featured ? "btn-light" : "btn-ghost"}`}
                >
                  Pilih paket
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="price-note">
          Harga bersifat contoh dan final setelah sesi discovery gratis.
        </p>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq">
      <div className="wrap faq">
        <Reveal className="faq-head">
          <span className="eyebrow">FAQ</span>
          <h2>Pertanyaan yang sering ditanyakan</h2>
          <p>Masih ada yang ingin ditanyakan? Kami siap menjawab.</p>
        </Reveal>
        <div>
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <div className={`faq-item ${open === i ? "open" : ""}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {f.q}
                  <span className="plus">
                    <Icon d="M12 5v14M5 12h14" size={18} />
                  </span>
                </button>
                <div className="faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="kontak">
      <div className="wrap">
        <Reveal>
          <div className="contact-box">
            <h2>Siap mengambil langkah pertama membangun produk hebat?</h2>
            <div className="contact-cards">
              <a href={`mailto:${EMAIL}`} className="contact-card">
                <span className="contact-icon">
                  <Icon d={MAIL_PATH} size={24} />
                </span>
                <span>
                  <small>Email</small>
                  <b>{EMAIL}</b>
                </span>
                <Arrow />
              </a>
              <a
                href={INSTAGRAM}
                className="contact-card"
                {...external(INSTAGRAM)}
              >
                <span className="contact-icon">
                  <InstagramIcon size={24} />
                </span>
                <span>
                  <small>Instagram</small>
                  <b>@rerelabscom</b>
                </span>
                <Arrow />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/logo/rerelabs-badge-r.svg" alt="rerelabs" />
            <p>
              Studio pembuat aplikasi SaaS. Dari ide sampai produk yang siap
              tumbuh.
            </p>
          </div>
          {FOOTER_COLS.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...external(l.href)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} rerelabs. All rights reserved.
          </span>
          <span>Syarat &amp; Ketentuan · Kebijakan Privasi</span>
        </div>
      </div>
      <div className="footer-mark" aria-hidden="true">
        rerelabs
      </div>
    </footer>
  );
}

/* ---------------- App ---------------- */

// Ubah ke true untuk menampilkan section harga.
const SHOW_PRICING: boolean = false;

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <Services />
        <Process />
        <Culture />
        {SHOW_PRICING && <Pricing />}
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
