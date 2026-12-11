import axios from "axios";
import tokenManager from "@/commons/utils/token";
import environment from "@/commons/utils/environment";

const ambil = (jalur) => {
  const { getToken } = tokenManager();
  const token = getToken();

  return axios
    .get(`${environment.rootApi}/call/${jalur}/list`, {
      params: { token },
      headers: {
        Authorization: token,
      },
    })
    .then(({ data }) => data.data ?? []);
};

const getPilihanTagihan = async () => {
  const [mahasiswa, semester, tagihan] = await Promise.all([
    ambil("mahasiswa"),
    ambil("semester"),
    ambil("tagihan"),
  ]);
  const ditetapkan = {};
  const terisi = [];
  for (const t of tagihan) {
    terisi.push(`${t.npm}|${t.kode}`);
    if (t.npm && Number(t.golonganUkt) > 0 && !ditetapkan[t.npm]) {
      ditetapkan[t.npm] = { golongan: Number(t.golonganUkt), jumlah: Number(t.jumlahTagihan) };
    }
  }
  return {
    mahasiswa: mahasiswa.map((m) => ({
      id: m.id,
      npm: m.npm,
      nama: m.nama,
      fakultas: m.fakultas,
      programStudi: m.programStudi,
      golonganUkt: m.golonganUkt,
      label: `${m.npm} - ${m.nama}`,
      ukt: ditetapkan[m.npm] ?? null,
    })),
    semester: semester.map((s) => ({ id: s.id, kode: s.kode, label: `${s.kode} (${s.deskripsi})` })),
    terisi,
  };
};

export default getPilihanTagihan;
