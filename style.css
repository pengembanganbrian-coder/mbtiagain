import React, { useMemo, useRef, useState } from "react";
import { Download, RotateCcw, User, FileText, CheckCircle2 } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const questions = [
  ["I", "Lebih memilih berkomunikasi dengan menulis.", "E", "Lebih memilih berkomunikasi dengan berbicara."],
  ["I", "Menemukan dan mengembangkan ide dengan merenungkan.", "E", "Menemukan dan mengembangkan ide dengan mendiskusikan."],
  ["I", "Berorientasi pada dunia internal (memori, pemikiran, ide).", "E", "Berorientasi pada dunia eksternal (kegiatan, orang, aktivitas)."],
  ["I", "Fokus pada beberapa ketertarikan/hobi tertentu namun mendalam.", "E", "Fokus pada banyak ketertarikan/hobi secara meluas dan general."],
  ["I", "Tertutup dan mandiri.", "E", "Sosial dan ekspresif."],
  ["I", "Pertemuan dengan orang lain dan aktivitas sosial adalah melelahkan.", "E", "Bertemu orang dan aktivitas sosial membuat bersemangat."],
  ["I", "Beraktivitas sendirian di rumah adalah menyenangkan.", "E", "Beraktivitas sendirian di rumah adalah membosankan."],
  ["I", "Berinisiatif bila situasi memaksa atau berhubungan dengan kepentingan sendiri.", "E", "Berinisiatif tinggi hampir dalam berbagai hal meski tidak berhubungan dengan dirinya."],
  ["I", "Lebih memilih tempat yang tenang dan pribadi untuk berkonsentrasi.", "E", "Lebih memilih tempat yang ramai dan banyak interaksi/aktivitas."],
  ["I", "Berpikir secara matang sebelum bertindak.", "E", "Memiliki keberanian bertindak tanpa harus terlalu lama berpikir."],
  ["I", "Menyimpan semangat dalam hati.", "E", "Mengekspresikan semangat."],
  ["I", "Mencari kesempatan untuk berkomunikasi secara perorangan.", "E", "Memilih berkomunikasi pada sekelompok orang."],
  ["I", "Komunikasi tidak langsung lebih disukai (telepon, surat, email).", "E", "Komunikasi yang dilakukan secara langsung lebih disukai (bertatap muka)."],
  ["I", "Membangun ide dengan matang baru membicarakannya.", "E", "Membangun idenya justru pada saat berbicara."],
  ["I", "Berhati-hati, penuh pertimbangan, kaku.", "E", "Spontan, easy going, fleksibel."],

  ["S", "Bergerak dari detail kepada gambaran besar sebagai kesimpulan akhir.", "N", "Bergerak dari gambaran umum (big picture) baru kemudian menuju detail."],
  ["S", "Berbicara mengenai masalah yang dihadapi hari ini dan langkah-langkah praktis mengatasinya.", "N", "Berbicara mengenai visi masa depan dan konsep-konsep mengenai visi tersebut."],
  ["S", "Menggunakan pengalaman sebagai pedoman.", "N", "Menggunakan imajinasi dan perenungan sebagai pedoman."],
  ["S", "SOP sangat membantu.", "N", "SOP sangat membosankan."],
  ["S", "Prosedural dan tradisional.", "N", "Bebas dan dinamis."],
  ["S", "Memilih fakta lebih penting daripada ide inspiratif.", "N", "Memilih ide inspiratif lebih penting daripada fakta."],
  ["S", "Kontinuitas dan stabilitas lebih diutamakan.", "N", "Perubahan dan variasi lebih diutamakan."],
  ["S", "Bertindak step by step dengan timeframe yang jelas.", "N", "Bertindak dengan semangat tanpa menggunakan timeframe."],
  ["S", "Dalam menarik kesimpulan lama dan hati-hati.", "N", "Dalam menarik kesimpulan cepat sesuai naluri."],
  ["S", "Mengklarifikasi ide dan teori sebelum dipraktekkan.", "N", "Memahami ide dan teori saat mempraktekkannya secara langsung."],
  ["S", "Berfokus pada masa kini (apa yang bisa diperbaiki sekarang).", "N", "Berfokus pada masa depan (apa yang mungkin bisa dicapai di masa mendatang)."],
  ["S", "Secara konsisten mengamati dan mengingat detail.", "N", "Mengamati dan mengingat detail hanya bila berhubungan dengan pola."],
  ["S", "Praktis.", "N", "Konseptual."],
  ["S", "Menggunakan keterampilan yang sudah dikuasai.", "N", "Menyukai tantangan untuk menguasai keterampilan baru."],
  ["S", "Memilih cara yang sudah ada dan sudah terbukti.", "N", "Memilih cara yang unik dan belum dipraktekkan orang lain."],

  ["T", "Obyektif.", "F", "Subyektif."],
  ["T", "Diyakinkan dengan penjelasan yang masuk akal.", "F", "Diyakinkan dengan penjelasan yang menyentuh perasaan."],
  ["T", "Berorientasi tugas-tugas dan job description.", "F", "Berorientasi pada manusia dan hubungan."],
  ["T", "Mengambil keputusan berdasarkan logika dan aturan main.", "F", "Mengambil keputusan berdasarkan perasaan pribadi dan kondisi orang lain."],
  ["T", "Mengemukakan tujuan dan sasaran lebih dahulu.", "F", "Mengemukakan kesepakatan lebih dahulu."],
  ["T", "Menghargai seseorang karena skill dan faktor teknis.", "F", "Menghargai seseorang karena sifat dan perilakunya."],
  ["T", "Melibatkan perasaan itu tidak profesional.", "F", "Terlalu kaku pada peraturan dan pekerjaan itu kejam."],
  ["T", "Yang penting tujuan tercapai.", "F", "Yang penting situasi harmonis terjaga."],
  ["T", "Mempertanyakan.", "F", "Mengakomodasi."],
  ["T", "Bersemangat saat mengkritik dan menemukan kesalahan.", "F", "Bersemangat saat menolong orang keluar dari kesalahan dan meluruskan."],
  ["T", "Standar harus ditegakkan di atas segalanya (itu menunjukkan kehormatan dan harga diri).", "F", "Perasaan manusia lebih penting dari sekedar standar (yang adalah benda mati)."],
  ["T", "Menuntut perlakuan yang adil dan sama pada semua orang.", "F", "Menuntut perlakuan khusus sesuai karakteristik masing-masing orang."],
  ["T", "Mementingkan sebab akibat.", "F", "Mementingkan nilai-nilai personal."],
  ["T", "Sering dianggap keras kepala.", "F", "Sering dianggap terlalu memihak."],
  ["T", "Menganalisa.", "F", "Berempati."],

  ["J", "Terencana, dan memiliki deadline jelas.", "P", "Spontan, fleksibel, tidak diikat waktu."],
  ["J", "Tidak menyukai hal-hal yang bersifat mendadak dan diluar perencanaan.", "P", "Perubahan mendadak tidak menjadi masalah."],
  ["J", "Aturan, jadwal dan target akan sangat membantu dan memperjelas tindakan.", "P", "Aturan, jadwal dan target sangat mengikat dan membebani."],
  ["J", "Berorientasi pada hasil.", "P", "Berorientasi pada proses."],
  ["J", "Fokus pada target dan mengabaikan hal-hal baru.", "P", "Memperhatikan hal-hal baru dan siap menyesuaikan diri dan merubah target."],
  ["J", "Merasa tenang bila semuanya sudah diputuskan.", "P", "Merasa nyaman bila situasi tetap terbuka terhadap pilihan-pilihan lain."],
  ["J", "Ketidakpastian membuat bingung dan meresahkan.", "P", "Ketidakpastian itu menegangkan, seru, dan membuat lebih fun."],
  ["J", "Situasi last minute sangat menyiksa, membuat stress, dan merupakan kesalahan.", "P", "Situasi last minute membuat bersemangat dan memunculkan potensi."],
  ["J", "Perubahan adalah musuh.", "P", "Perubahan adalah semangat hidup."],
  ["J", "Bertindak sesuai dengan apa yang sudah direncanakan.", "P", "Bertindak sesuai situasi dan kondisi yang terjadi saat itu."],
  ["J", "Hidup harus sudah diatur dari awal.", "P", "Hidup harusnya mengalir sesuai kondisi."],
  ["J", "Daftar dan checklist adalah panduan penting.", "P", "Daftar dan checklist adalah tugas dan beban."],
  ["J", "Kepuasan adalah ketika mampu menjalankan semua sesuai yang sudah direncanakan.", "P", "Kepuasan adalah ketika mampu beradaptasi dengan momentum yang terjadi."],
  ["J", "Mengatur orang lain dengan tata tertib agar tujuan tercapai.", "P", "Membiarkan orang lain bertindak bebas asalkan tujuan tercapai."],
  ["J", "Berpegang teguh pada pendirian.", "P", "Pendirian masih bisa berubah tergantung situasi nantinya."]
];

const descriptions = {
  ISTJ: {
    title: "The Inspector",
    desc: "Cenderung terstruktur, teliti, bertanggung jawab, realistis, dan konsisten dalam menjalankan aturan maupun prosedur kerja.",
    strength: "Kuat dalam keteraturan, ketelitian, konsistensi, dan penyelesaian tugas berbasis standar.",
    watch: "Perlu menjaga fleksibilitas ketika menghadapi perubahan mendadak atau pendekatan kerja yang belum familiar."
  },
  ISFJ: {
    title: "The Protector",
    desc: "Cenderung suportif, detail, bertanggung jawab, menjaga harmoni, dan memperhatikan kebutuhan orang lain.",
    strength: "Kuat dalam pelayanan, kepedulian, loyalitas, dan menjaga stabilitas lingkungan kerja.",
    watch: "Perlu menjaga batas pribadi dan berani menyampaikan kebutuhan secara terbuka."
  },
  INFJ: {
    title: "The Advocate",
    desc: "Cenderung reflektif, visioner, empatik, dan berorientasi pada makna serta pengembangan manusia.",
    strength: "Kuat dalam memahami pola, membaca kebutuhan orang, dan mendorong perubahan bernilai.",
    watch: "Perlu menjaga agar idealisme tetap realistis dan tidak terlalu menyerap beban emosional."
  },
  INTJ: {
    title: "The Architect",
    desc: "Cenderung strategis, mandiri, analitis, konseptual, dan berorientasi pada perbaikan sistem.",
    strength: "Kuat dalam perencanaan jangka panjang, analisis, inovasi, dan pemecahan masalah kompleks.",
    watch: "Perlu memperhatikan komunikasi interpersonal agar gagasan mudah diterima orang lain."
  },
  ISTP: {
    title: "The Craftsperson",
    desc: "Cenderung praktis, tenang, observatif, fleksibel, dan cepat memahami cara kerja sesuatu.",
    strength: "Kuat dalam problem solving langsung, efisiensi, dan adaptasi teknis.",
    watch: "Perlu meningkatkan komunikasi rencana dan alasan keputusan agar tidak tampak terlalu tertutup."
  },
  ISFP: {
    title: "The Composer",
    desc: "Cenderung tenang, sensitif, fleksibel, menghargai kebebasan, dan menjaga kenyamanan relasi.",
    strength: "Kuat dalam empati, adaptasi, kerja praktis, dan menjaga suasana kerja yang nyaman.",
    watch: "Perlu lebih tegas menyampaikan pendapat dan menyusun prioritas kerja."
  },
  INFP: {
    title: "The Mediator",
    desc: "Cenderung idealistis, reflektif, empatik, kreatif, dan berpegang kuat pada nilai pribadi.",
    strength: "Kuat dalam memahami makna, membangun relasi yang autentik, dan menghasilkan ide humanis.",
    watch: "Perlu menyeimbangkan idealisme dengan target, struktur, dan batas waktu."
  },
  INTP: {
    title: "The Thinker",
    desc: "Cenderung logis, analitis, konseptual, kritis, dan senang mengeksplorasi gagasan.",
    strength: "Kuat dalam analisis mendalam, pemetaan konsep, dan menemukan pola atau alternatif solusi.",
    watch: "Perlu memastikan gagasan diterjemahkan menjadi langkah praktis yang selesai."
  },
  ESTP: {
    title: "The Persuader",
    desc: "Cenderung aktif, praktis, spontan, percaya diri, dan cepat mengambil peluang.",
    strength: "Kuat dalam aksi cepat, negosiasi situasional, keberanian mengambil keputusan, dan adaptasi lapangan.",
    watch: "Perlu menjaga konsistensi, dokumentasi, dan pertimbangan jangka panjang."
  },
  ESFP: {
    title: "The Performer",
    desc: "Cenderung ekspresif, ramah, fleksibel, energik, dan menikmati interaksi langsung.",
    strength: "Kuat dalam membangun suasana, komunikasi interpersonal, dan respons cepat terhadap kebutuhan orang.",
    watch: "Perlu menjaga fokus pada target dan penyelesaian administrasi/detail."
  },
  ENFP: {
    title: "The Campaigner",
    desc: "Cenderung antusias, kreatif, komunikatif, penuh ide, dan mudah melihat berbagai kemungkinan.",
    strength: "Kuat dalam inovasi, membangun jejaring, memotivasi orang, dan melihat peluang perubahan.",
    watch: "Perlu mengelola prioritas agar energi tidak tersebar terlalu luas."
  },
  ENTP: {
    title: "The Debater",
    desc: "Cenderung inovatif, kritis, cepat berpikir, menyukai tantangan, dan senang menguji gagasan.",
    strength: "Kuat dalam brainstorming, argumentasi, inovasi, dan menemukan perspektif baru.",
    watch: "Perlu menjaga sensitivitas komunikasi dan menyelesaikan ide sampai tahap implementasi."
  },
  ESTJ: {
    title: "The Director",
    desc: "Cenderung tegas, sistematis, praktis, berorientasi hasil, dan nyaman dengan struktur.",
    strength: "Kuat dalam pengorganisasian, pengambilan keputusan, monitoring, dan menjaga standar kerja.",
    watch: "Perlu memberi ruang pada pendekatan yang lebih fleksibel dan mempertimbangkan aspek emosional."
  },
  ESFJ: {
    title: "The Caregiver",
    desc: "Cenderung ramah, kooperatif, bertanggung jawab, peduli, dan menjaga harmoni kelompok.",
    strength: "Kuat dalam koordinasi, pelayanan, membangun kerja sama, dan menjaga keterlibatan orang.",
    watch: "Perlu menjaga objektivitas dan tidak terlalu terbebani oleh penilaian orang lain."
  },
  ENFJ: {
    title: "The Protagonist",
    desc: "Cenderung inspiratif, empatik, komunikatif, terarah, dan mampu menggerakkan orang.",
    strength: "Kuat dalam kepemimpinan sosial, fasilitasi, pengembangan orang, dan komunikasi visi.",
    watch: "Perlu menjaga batas tanggung jawab agar tidak mengambil terlalu banyak beban orang lain."
  },
  ENTJ: {
    title: "The Commander",
    desc: "Cenderung strategis, tegas, visioner, kompetitif, dan berorientasi pada pencapaian.",
    strength: "Kuat dalam kepemimpinan, perencanaan strategis, pengambilan keputusan, dan transformasi sistem.",
    watch: "Perlu menjaga empati komunikasi dan memberi ruang pada dinamika relasi."
  }
};

function getDimension(index) {
  if (index < 15) return "I/E";
  if (index < 30) return "S/N";
  if (index < 45) return "T/F";
  return "J/P";
}

function Bar({ left, right, score }) {
  const total = (score[left] || 0) + (score[right] || 0);
  const leftPct = total ? Math.round(((score[left] || 0) / total) * 100) : 50;
  return (
    <div className="bar-wrap">
      <div className="bar-label">
        <span>{left}: {score[left] || 0}</span>
        <span>{right}: {score[right] || 0}</span>
      </div>
      <div className="bar">
        <div className="bar-fill" style={{ width: `${leftPct}%` }} />
      </div>
    </div>
  );
}

export default function App() {
  const [profile, setProfile] = useState({ nama: "", nip: "", jabatan: "", unit: "", email: "" });
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  const progress = useMemo(() => Math.round((Object.keys(answers).length / questions.length) * 100), [answers]);

  const handleAnswer = (index, type) => {
    setAnswers(prev => ({ ...prev, [index]: type }));
  };

  const calculate = () => {
    if (!profile.nama.trim()) {
      alert("Mohon isi nama terlebih dahulu.");
      return;
    }
    if (Object.keys(answers).length < questions.length) {
      alert(`Masih ada ${questions.length - Object.keys(answers).length} pertanyaan yang belum dijawab.`);
      return;
    }

    const score = { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    Object.values(answers).forEach(v => score[v]++);

    const type =
      (score.I >= score.E ? "I" : "E") +
      (score.S >= score.N ? "S" : "N") +
      (score.T >= score.F ? "T" : "F") +
      (score.J >= score.P ? "J" : "P");

    setResult({ type, score, date: new Date().toLocaleDateString("id-ID") });
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
  };

  const reset = () => {
    if (confirm("Isi ulang seluruh tes?")) {
      setProfile({ nama: "", nip: "", jabatan: "", unit: "", email: "" });
      setAnswers({});
      setResult(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const downloadPDF = async () => {
    const el = resultRef.current;
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const width = 210;
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save(`Hasil-MBTI-${profile.nama || "Peserta"}.pdf`);
  };

  return (
    <main className="page">
      <section className="hero">
        <div>
          <div className="badge">Pemetaan Psikologi Pegawai</div>
          <h1>Tes Preferensi Kepribadian MBTI</h1>
          <p>Pilih satu pernyataan yang paling menggambarkan diri Anda pada setiap pasangan pernyataan.</p>
        </div>
        <div className="progress-card">
          <span>Progress</span>
          <strong>{progress}%</strong>
          <div className="small-progress"><div style={{ width: `${progress}%` }} /></div>
        </div>
      </section>

      {result && (
        <section className="result-card" ref={resultRef}>
          <div className="result-header">
            <div>
              <p className="eyebrow">Hasil Tes</p>
              <h2>{result.type} — {descriptions[result.type]?.title}</h2>
            </div>
            <CheckCircle2 size={38} />
          </div>

          <div className="identity-grid">
            <div><b>Nama</b><span>{profile.nama || "-"}</span></div>
            <div><b>NIP</b><span>{profile.nip || "-"}</span></div>
            <div><b>Jabatan</b><span>{profile.jabatan || "-"}</span></div>
            <div><b>Unit</b><span>{profile.unit || "-"}</span></div>
            <div><b>Email</b><span>{profile.email || "-"}</span></div>
            <div><b>Tanggal</b><span>{result.date}</span></div>
          </div>

          <div className="summary-box">
            <h3>Gambaran Umum</h3>
            <p>{descriptions[result.type]?.desc}</p>
            <h3>Kekuatan Utama</h3>
            <p>{descriptions[result.type]?.strength}</p>
            <h3>Catatan Pengembangan</h3>
            <p>{descriptions[result.type]?.watch}</p>
          </div>

          <div className="bars">
            <Bar left="I" right="E" score={result.score} />
            <Bar left="S" right="N" score={result.score} />
            <Bar left="T" right="F" score={result.score} />
            <Bar left="J" right="P" score={result.score} />
          </div>

          <p className="disclaimer">Catatan: hasil ini merupakan pemetaan preferensi kepribadian sederhana dan bukan alat diagnosis klinis.</p>
        </section>
      )}

      <div className="action-row">
        {result && <button className="btn primary" onClick={downloadPDF}><Download size={18} /> Download PDF</button>}
        <button className="btn secondary" onClick={reset}><RotateCcw size={18} /> Isi Ulang</button>
      </div>

      {!result && (
        <>
          <section className="panel">
            <div className="section-title"><User size={20} /> Data Peserta</div>
            <div className="form-grid">
              <input placeholder="Nama*" value={profile.nama} onChange={e => setProfile({ ...profile, nama: e.target.value })} />
              <input placeholder="NIP" value={profile.nip} onChange={e => setProfile({ ...profile, nip: e.target.value })} />
              <input placeholder="Jabatan" value={profile.jabatan} onChange={e => setProfile({ ...profile, jabatan: e.target.value })} />
              <input placeholder="Unit/Satuan Kerja" value={profile.unit} onChange={e => setProfile({ ...profile, unit: e.target.value })} />
              <input placeholder="Email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
            </div>
          </section>

          <section className="panel">
            <div className="section-title"><FileText size={20} /> Daftar Pernyataan</div>
            <div className="questions">
              {questions.map((q, i) => (
                <div className="question" key={i}>
                  <div className="q-top">
                    <span>Pertanyaan {i + 1}</span>
                    <em>{getDimension(i)}</em>
                  </div>
                  <div className="options">
                    <label className={answers[i] === q[0] ? "selected" : ""}>
                      <input type="radio" name={`q-${i}`} checked={answers[i] === q[0]} onChange={() => handleAnswer(i, q[0])} />
                      <span>{q[1]}</span>
                    </label>
                    <label className={answers[i] === q[2] ? "selected" : ""}>
                      <input type="radio" name={`q-${i}`} checked={answers[i] === q[2]} onChange={() => handleAnswer(i, q[2])} />
                      <span>{q[3]}</span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
            <button className="submit" onClick={calculate}>Lihat Hasil</button>
          </section>
        </>
      )}
    </main>
  );
}
