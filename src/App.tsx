import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* ---------------- Data ---------------- */

const NAV = [
  { label: "Beranda", href: "#top" },
  // { label: "Produk", href: "#produk" },
  { label: "Layanan", href: "#layanan" },
  // { label: "Harga", href: "#harga" },
  { label: "FAQ", href: "#faq" },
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

const WORKS = [
  {
    title: "Orenta",
    logo: "/logo/orenta-logo.svg",
    tags: ["SaaS", "Produk rerelabs"],
    variant: "v1",
    status: "live",
    statusLabel: "Sudah live",
  },
  {
    title: "Zentro",
    logo: "/logo/zentro-logo.svg",
    tags: ["SaaS", "Produk rerelabs"],
    variant: "v3",
    status: "building",
    statusLabel: "Sedang dibangun",
  },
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
    title: "Perusahaan",
    links: ["Tentang kami", "Karier", "Blog", "Kontak"],
  },
  {
    title: "Layanan",
    links: ["Product Strategy", "UI/UX Design", "Web App", "Maintenance"],
  },
  {
    title: "Sosial",
    links: ["Instagram", "LinkedIn", "GitHub", "X / Twitter"],
  },
];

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
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-logo" aria-label="rerelabs">
          <img src="/logo/rerelabs-badge-r.svg" alt="rerelabs" />
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#kontak" className="btn btn-primary btn-sm nav-cta">
          Hubungi kami
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">👋 Hai! Kami rerelabs</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1>
            Membangun produk SaaS yang mudah dipakai &amp; tumbuh bersama bisnis
            Anda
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
            Lihat karya
          </a>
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Culture() {
  return (
    <section>
      <div className="wrap culture">
        <Reveal>
          <div className="culture-visual" aria-hidden="true">
            <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice">
              <circle cx="320" cy="90" r="120" fill="#fff" opacity=".1" />
              <circle cx="60" cy="380" r="140" fill="#fff" opacity=".08" />
              <path
                d="M140 320V210A82 82 0 0 1 222 128H250"
                fill="none"
                stroke="#fff"
                strokeWidth="58"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="285" cy="280" r="32" fill="#D7C3FF" />
              <circle cx="310" cy="206" r="15" fill="#B493FF" />
            </svg>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="culture-text">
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
          <div className="stats">
            <div className="stat">
              <b>4–8</b>
              <span>minggu menuju MVP</span>
            </div>
            <div className="stat">
              <b>100%</b>
              <span>kode jadi milik Anda</span>
            </div>
            <div className="stat">
              <b>1:1</b>
              <span>komunikasi langsung</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WorkMock({ variant }: { variant: string }) {
  if (variant === "v1") {
    return (
      <div className="mock">
        <div className="mock-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="mock-row">
          <div className="mock-card">
            <i />
            <b />
          </div>
          <div className="mock-card">
            <i />
            <b />
          </div>
        </div>
        <div className="mock-chart">
          {[40, 62, 48, 80, 66, 94, 74].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }
  if (variant === "v2") {
    return (
      <div className="mock">
        <div className="mock-bar">
          <i />
          <i />
          <i />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div className="mock-line" key={i}>
            <i />
            <b />
            <em />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="mock">
      <div className="mock-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="mock-card" style={{ height: 70 }}>
        <i />
        <b />
      </div>
      {[0, 1, 2].map((i) => (
        <div className="mock-line" key={i}>
          <i />
          <b />
          <em />
        </div>
      ))}
    </div>
  );
}

// function Works() {
//   return (
//     <section id="produk" style={{ paddingTop: 40 }}>
//       <div className="wrap">
//         <div className="sec-head">
//           <Reveal>
//             <h2>Produk SaaS buatan kami</h2>
//           </Reveal>
//           <Reveal delay={0.1}>
//             <a href="#kontak" className="link-arrow">
//               Bangun produk Anda bersama kami <Arrow />
//             </a>
//           </Reveal>
//         </div>
//         <div className="works">
//           {WORKS.map((w, i) => (
//             <Reveal key={w.title} delay={i * 0.1}>
//               <article className="work">
//                 <div className={`work-visual ${w.variant}`}>
//                   <span className={`status ${w.status}`}>
//                     <i />
//                     {w.statusLabel}
//                   </span>
//                   <WorkMock variant={w.variant} />
//                 </div>
//                 <div>
//                   <h3>
//                     <img className="work-logo" src={w.logo} alt={w.title} />
//                   </h3>
//                   <div className="work-meta">
//                     {w.tags.map((t) => (
//                       <span className="tag" key={t}>
//                         {t}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </article>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

function Services() {
  return (
    <section className="services" id="layanan">
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <h2>Layanan lengkap untuk mewujudkan visi produk Anda.</h2>
          </Reveal>
        </div>
        <div>
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="service">
                <span className="num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="go">
                  <Arrow />
                </span>
              </div>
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
        <div className="sec-head center">
          <Reveal>
            <h2>Cara kami bekerja</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>Proses yang transparan dari hari pertama sampai peluncuran.</p>
          </Reveal>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="step">
                <div className="step-icon">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// function Pricing() {
//   return (
//     <section id="harga" style={{ paddingTop: 20 }}>
//       <div className="wrap">
//         <div className="sec-head center">
//           <Reveal>
//             <h2>Pilih paket yang tepat untuk Anda.</h2>
//           </Reveal>
//         </div>
//         <div className="pricing">
//           {PLANS.map((p, i) => (
//             <Reveal key={p.name} delay={i * 0.1}>
//               <div className={`plan ${p.featured ? "featured" : ""}`}>
//                 <div>
//                   <h3>{p.name}</h3>
//                   <p className="tagline">{p.tagline}</p>
//                 </div>
//                 <div className="price">
//                   {p.price}
//                   {p.unit && <small>{p.unit}</small>}
//                 </div>
//                 <ul>
//                   {p.features.map((f) => (
//                     <li key={f}>
//                       <Check />
//                       {f}
//                     </li>
//                   ))}
//                 </ul>
//                 <a
//                   href="#kontak"
//                   className={`btn ${p.featured ? "btn-light" : "btn-ghost"}`}
//                 >
//                   Pilih paket
//                 </a>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//         <p className="price-note">
//           Harga bersifat contoh dan final setelah sesi discovery gratis.
//         </p>
//       </div>
//     </section>
//   );
// }

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" style={{ paddingTop: 20 }}>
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
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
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

function Cta() {
  return (
    <section className="cta" id="kontak">
      <div className="wrap">
        <Reveal>
          <div className="cta-box">
            <h2>Siap mengambil langkah pertama membangun produk hebat?</h2>
            <a href="mailto:hello@rerelabs.com" className="btn btn-light">
              Hubungi kami <Arrow />
            </a>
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
            <img src="/logo/rerelabs-badge-r-putih.svg" alt="rerelabs" />
            <p>
              Studio pembuat aplikasi SaaS. Dari ide sampai produk yang siap
              tumbuh.
            </p>
            <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Anda" aria-label="Email" />
              <button type="submit" className="btn btn-light btn-sm">
                Berlangganan
              </button>
            </form>
          </div>
          {FOOTER_COLS.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#top">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} rerelabs. All rights reserved.
          </span>
          <span>Syarat &amp; Ketentuan · Kebijakan Privasi</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- App ---------------- */

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Culture />
        {/* <Works /> */}
        <Services />
        <Process />
        {/* <Pricing /> */}
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
