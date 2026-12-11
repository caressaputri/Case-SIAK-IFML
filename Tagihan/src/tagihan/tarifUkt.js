const RIBU = 1000;
const DASAR_A = [500, 1000, 2000, 4000, 6000, 7500, 10000, 12500];
const DASAR_B = [500, 1000, 2000, 3000, 4000, 5000, 7500];

const a = (...atas) => [...DASAR_A, ...atas].map((n) => n * RIBU);
const b = (...atas) => [...DASAR_B, ...atas].map((n) => n * RIBU);

export const SUMBER_TARIF = "Keputusan Rektor UI Nomor 1117/SK/R/UI/2024";

export const TARIF_UKT = [
  { fakultas: "Fakultas Kedokteran", prodi: [["Pendidikan Dokter", a(15000, 17500, 20000)]] },
  { fakultas: "Fakultas Kedokteran Gigi", prodi: [["Kedokteran Gigi", a(15000, 17500, 20000)]] },
  { fakultas: "Fakultas Ilmu Keperawatan", prodi: [["Ilmu Keperawatan", a(15000, 17500, 20000)]] },
  { fakultas: "Fakultas Farmasi", prodi: [["Farmasi", a(15000, 17500, 20000)]] },
  {
    fakultas: "Fakultas Kesehatan Masyarakat",
    prodi: [
      ["Gizi", a(15000, 17500, 19800)],
      ["Kesehatan Lingkungan", a(15000, 17500, 19800)],
      ["Kesehatan Masyarakat", a(15000, 17500, 20000)],
      ["Keselamatan dan Kesehatan Kerja", a(15000, 17500, 20000)],
    ],
  },
  {
    fakultas: "Fakultas Matematika dan Ilmu Pengetahuan Alam",
    prodi: [
      ["Biologi", a(15000, 17500, 18300)],
      ["Fisika", a(15000, 17500, 18300)],
      ["Geofisika", a(15000, 16900)],
      ["Geografi", a(14600)],
      ["Geologi", a(15000, 16900)],
      ["Ilmu Aktuaria", a(12800)],
      ["Kimia", a(15000, 17500, 18300)],
      ["Matematika", a(13300)],
      ["Statistika", a(12800)],
    ],
  },
  {
    fakultas: "Fakultas Teknik",
    prodi: [
      ["Arsitektur", a(15000, 17500, 19100)],
      ["Arsitektur Interior", a(15000, 17500, 19100)],
      ["Teknik Biomedik", a(15000, 17500, 19200)],
      ["Teknik Bioproses", a(15000, 17500, 20000)],
      ["Teknik Elektro", a(15000, 17500, 19900)],
      ["Teknik Industri", a(15000, 17500, 19900)],
      ["Teknik Kimia", a(15000, 17500, 19900)],
      ["Teknik Komputer", a(15000, 17500, 19900)],
      ["Teknik Lingkungan", a(15000, 17500, 19900)],
      ["Teknik Mesin", a(15000, 17500, 20000)],
      ["Teknik Metalurgi dan Material", a(15000, 17500, 20000)],
      ["Teknik Perkapalan", a(15000, 17500, 19900)],
      ["Teknik Sipil", a(15000, 17500, 19900)],
    ],
  },
  {
    fakultas: "Fakultas Ilmu Komputer",
    prodi: [
      ["Ilmu Komputer", a(14600)],
      ["Sistem Informasi", a(14000)],
    ],
  },
  { fakultas: "Fakultas Hukum", prodi: [["Ilmu Hukum", b(10000, 12500, 14000)]] },
  {
    fakultas: "Fakultas Ekonomi dan Bisnis",
    prodi: [
      ["Akuntansi", b(10000, 12500, 14600)],
      ["Bisnis Islam", b(10000, 12500, 14600)],
      ["Ilmu Ekonomi", b(10000, 12500, 14600)],
      ["Ilmu Ekonomi Islam", b(10000, 12500, 14600)],
      ["Manajemen", b(10000, 12500, 14600)],
    ],
  },
  {
    fakultas: "Fakultas Ilmu Pengetahuan Budaya",
    prodi: [
      ["Arkeologi", b(9000)],
      ["Bahasa dan Kebudayaan Korea", b(8300)],
      ["Ilmu Filsafat", b(7800)],
      ["Ilmu Perpustakaan", b(8600)],
      ["Ilmu Sejarah", b(7800)],
      ["Sastra Arab", b(8300)],
      ["Sastra Belanda", b(8300)],
      ["Sastra Cina", b(8300)],
      ["Sastra Daerah untuk Sastra Jawa", b(8300)],
      ["Sastra Indonesia", b(8300)],
      ["Sastra Inggris", b(8300)],
      ["Sastra Jepang", b(8300)],
      ["Sastra Jerman", b(8300)],
      ["Sastra Perancis", b(8300)],
      ["Sastra Rusia", b(8300)],
    ],
  },
  { fakultas: "Fakultas Psikologi", prodi: [["Psikologi", b(10000, 12500, 14000)]] },
  {
    fakultas: "Fakultas Ilmu Sosial dan Ilmu Politik",
    prodi: [
      ["Antropologi Sosial", b(7800)],
      ["Ilmu Hubungan Internasional", b(10000, 12500, 14000)],
      ["Ilmu Komunikasi", b(10000, 12500, 14000)],
      ["Ilmu Politik", b()],
      ["Kesejahteraan Sosial", b(10000, 12500, 14000)],
      ["Kriminologi", b(8600)],
      ["Sosiologi", b()],
    ],
  },
  {
    fakultas: "Fakultas Ilmu Administrasi",
    prodi: [
      ["Ilmu Administrasi Fiskal", b(8600)],
      ["Ilmu Administrasi Negara", b(8600)],
      ["Ilmu Administrasi Niaga", b(8600)],
    ],
  },
  {
    fakultas: "Program Pendidikan Vokasi",
    prodi: [
      ["Sarjana Terapan Fisioterapi", a(15000)],
      ["Sarjana Terapan Terapi Okupasi", a(15000)],
      ["Sarjana Terapan Bisnis Kreatif", a(13000)],
      ["Sarjana Terapan Manajemen Bisnis Pariwisata", a(13000)],
      ["Sarjana Terapan Manajemen Rekod dan Arsip", a(13000)],
      ["Sarjana Terapan Produksi Media", a(15000)],
      ["Administrasi Asuransi dan Aktuaria", a(14000)],
      ["Akuntansi", a(13000)],
      ["Administrasi Keuangan dan Perbankan", a(13000)],
      ["Administrasi Perkantoran", a(13000)],
      ["Administrasi Perpajakan", a(13000)],
      ["Hubungan Masyarakat", a(13000)],
      ["Periklanan Kreatif", a(13000)],
      ["Penyiaran Multimedia", a(13000)],
      ["Administrasi Rumah Sakit", a(14000)],
    ],
  },
];
