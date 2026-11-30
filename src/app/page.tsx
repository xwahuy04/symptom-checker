import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./landing.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-fraunces",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Symptom Checker AI — Cek Gejala Lebih Tenang",
  description:
    "Ceritakan gejala Anda. AI membantu memahami tingkat urgensinya dan menyarankan langkah berikutnya. Bukan pengganti dokter.",
};

export default function LandingPage() {
  return (
    <div className={`landing ${fraunces.variable} ${jakarta.variable}`}>
      {/* NAV */}
      <header className="nav">
        <div className="wrap">
          <a href="#" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h4l2-6 4 12 2-6h6" />
              </svg>
            </span>
            Symptom Checker AI
          </a>
          <nav className="nav-links" aria-label="Navigasi utama">
            <a href="#cara-kerja">Cara kerja</a>
            <a href="#tingkat-urgensi">Tingkat urgensi</a>
            <a href="#fitur">Fitur</a>
            <a href="#privasi">Privasi</a>
          </nav>
          <div className="nav-cta">
            <Link href="/login" className="btn btn-ghost">
              Masuk
            </Link>
            <Link href="/user/gejala" className="btn btn-primary">
              Cek gejala
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="blob a" aria-hidden="true" />
          <div className="blob b" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">
                <span className="dot" /> Dibuat untuk pengguna di Indonesia
              </span>
              <h1>
                Bingung dengan gejala? <em>Cek dengan tenang.</em>
              </h1>
              <p className="lead">
                Ceritakan apa yang Anda rasakan dalam bahasa sehari-hari. AI kami
                membantu memahami tingkat urgensinya dan menyarankan langkah
                berikutnya, supaya Anda tahu kapan cukup istirahat dan kapan perlu
                ke dokter.
              </p>
              <div className="hero-actions">
                <Link href="/user/gejala" className="btn btn-primary">
                  Mulai cek gejala
                </Link>
                <a href="#cara-kerja" className="btn btn-ghost">
                  Lihat cara kerjanya
                </a>
              </div>
              <p className="hero-note">
                Gratis untuk dicoba. Hasilnya bersifat panduan, bukan diagnosis medis.
              </p>
            </div>

            <div
              className="mock"
              role="img"
              aria-label="Contoh percakapan dengan Symptom Checker AI"
            >
              <div className="mock-head">
                <strong>Symptom Checker AI</strong>
                <span>Contoh percakapan</span>
              </div>
              <div className="bubble user">
                Sejak semalam kepala saya pusing dan badan agak demam, sekitar 37,8°C.
              </div>
              <div className="bubble ai">
                Terima kasih sudah bercerita. Apakah ada sesak napas, nyeri dada,
                atau kaku di leher?
              </div>
              <div className="bubble user">
                Tidak ada sesak. Hanya lemas dan tenggorokan terasa sakit.
              </div>
              <div className="triage">
                <span className="triage-label">Urgensi: Rendah</span>
                <strong>Kemungkinan infeksi ringan. Pantau 24–48 jam.</strong>
                <p>
                  Perbanyak istirahat dan cairan. Segera ke fasilitas kesehatan bila
                  demam lebih dari 3 hari atau gejala memburuk.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CARA KERJA */}
        <section id="cara-kerja">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Cara kerja</span>
              <h2>Tiga langkah, tanpa istilah yang rumit.</h2>
              <p>
                Anda cukup menjelaskan keluhan. Sisanya kami tanyakan satu per satu,
                seperti percakapan biasa.
              </p>
            </div>
            <div className="steps">
              <div className="step">
                <div className="step-num">01</div>
                <h3>Ceritakan gejala</h3>
                <p>
                  Tulis keluhan Anda dengan kata-kata sendiri, termasuk sejak kapan
                  dan seberapa parah.
                </p>
              </div>
              <div className="step">
                <div className="step-num">02</div>
                <h3>Jawab pertanyaan lanjutan</h3>
                <p>
                  AI mengajukan beberapa pertanyaan singkat untuk memperjelas gambaran
                  kondisi Anda.
                </p>
              </div>
              <div className="step">
                <div className="step-num">03</div>
                <h3>Dapatkan panduan</h3>
                <p>
                  Anda menerima tingkat urgensi dan saran langkah berikutnya, termasuk
                  kapan harus ke dokter atau IGD.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TINGKAT URGENSI */}
        <section id="tingkat-urgensi" className="triage-section">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Triase</span>
              <h2>Anda tahu seberapa mendesak keadaannya.</h2>
              <p>
                Setiap hasil dikelompokkan ke dalam empat tingkat urgensi, supaya Anda
                bisa memutuskan dengan lebih mudah.
              </p>
            </div>
            <div className="levels">
              <div className="level l1">
                <div className="bar" />
                <h3>Rendah</h3>
                <p>Bisa dipantau di rumah. Sertakan saran perawatan mandiri yang aman.</p>
              </div>
              <div className="level l2">
                <div className="bar" />
                <h3>Sedang</h3>
                <p>Sebaiknya bertemu dokter dalam beberapa hari ke depan.</p>
              </div>
              <div className="level l3">
                <div className="bar" />
                <h3>Tinggi</h3>
                <p>Perlu pemeriksaan tatap muka segera di fasilitas kesehatan.</p>
              </div>
              <div className="level l4">
                <div className="bar" />
                <h3>Darurat</h3>
                <p>Hubungi 119 atau datang ke IGD terdekat sekarang juga.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FITUR */}
        <section id="fitur">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Fitur</span>
              <h2>Dirancang untuk kebutuhan sehari-hari.</h2>
              <p>
                Mulai dari cek cepat tanpa akun, hingga riwayat keluhan yang tersimpan
                rapi saat Anda masuk.
              </p>
            </div>
            <div className="features">
              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div>
                  <h3>Percakapan dalam Bahasa Indonesia</h3>
                  <p>Jelaskan keluhan dengan bahasa sehari-hari. Tidak perlu istilah medis.</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
                <div>
                  <h3>Riwayat konsultasi</h3>
                  <p>
                    Simpan catatan keluhan Anda dan tinjau kembali kapan saja setelah
                    masuk ke akun.
                  </p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <div>
                  <h3>Ringkasan untuk dokter</h3>
                  <p>
                    Bawa ringkasan gejala yang rapi ke dokter, sehingga waktu konsultasi
                    lebih efektif.
                  </p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <div>
                  <h3>Akun aman dan terlindungi</h3>
                  <p>Masuk dengan akun Anda. Data hanya bisa diakses oleh Anda sendiri.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRIVASI */}
        <section id="privasi">
          <div className="wrap trust">
            <div>
              <div className="section-head" style={{ marginBottom: "30px" }}>
                <span className="kicker">Privasi</span>
                <h2>Data kesehatan Anda layak dijaga.</h2>
                <p>Kami memperlakukan keluhan Anda sebagai informasi pribadi yang sensitif.</p>
              </div>
              <ul className="trust-list">
                <li>
                  <span className="check" aria-hidden="true">✓</span> Hanya data yang
                  diperlukan untuk memberikan panduan yang dikumpulkan.
                </li>
                <li>
                  <span className="check" aria-hidden="true">✓</span> Riwayat hanya
                  tersimpan jika Anda masuk ke akun.
                </li>
                <li>
                  <span className="check" aria-hidden="true">✓</span> Anda dapat meminta
                  data Anda dihapus kapan saja.
                </li>
                <li>
                  <span className="check" aria-hidden="true">✓</span> Layanan dirancang
                  dengan memperhatikan ketentuan perlindungan data pribadi di Indonesia.
                </li>
              </ul>
            </div>
            <div className="trust-card">
              <h3>Panduan, bukan diagnosis.</h3>
              <p>
                Symptom Checker AI membantu Anda memahami keluhan dan mengambil keputusan
                awal. Ia tidak menggantikan pemeriksaan, diagnosis, atau pengobatan oleh
                tenaga medis profesional.
              </p>
              <p>
                Jika Anda merasa kondisinya serius atau memburuk, jangan menunggu hasil
                aplikasi. Segera hubungi dokter atau IGD terdekat.
              </p>
              <span className="law">UU PDP No. 27/2022</span>
            </div>
          </div>
        </section>
      </main>

      {/* DISCLAIMER */}
      <div className="disclaimer" role="note">
        <div className="wrap">
          <div className="disclaimer-icon" aria-hidden="true">
            !
          </div>
          <p>
            <strong>Dalam keadaan darurat</strong>, seperti nyeri dada hebat, sesak napas
            berat, pingsan, atau kejang, jangan gunakan aplikasi ini. Hubungi{" "}
            <strong>119</strong> atau datang ke IGD terdekat.
          </p>
        </div>
      </div>

      {/* FINAL CTA */}
      <section className="final">
        <div className="wrap">
          <h2>Mulai dari satu cerita sederhana.</h2>
          <p>Tidak perlu tahu nama penyakitnya. Cukup ceritakan apa yang Anda rasakan.</p>
          <Link
            href="/user/gejala"
            className="btn btn-primary"
            style={{ padding: "16px 30px", fontSize: "16px" }}
          >
            Cek gejala sekarang
          </Link>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© 2026 Symptom Checker AI. Semua hak dilindungi.</span>
          <span>Bukan pengganti nasihat medis profesional.</span>
        </div>
      </footer>
    </div>
  );
}
