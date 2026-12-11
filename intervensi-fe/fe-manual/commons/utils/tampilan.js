const KUNCI_STATUS = ["status", "statusPembayaran", "statusUkt"];

export const rapikanStatus = (nilai) =>
  typeof nilai === "string" && /^[A-Z]+(_[A-Z]+)*$/.test(nilai)
    ? nilai
        .toLowerCase()
        .split("_")
        .map((kata) => kata.charAt(0).toUpperCase() + kata.slice(1))
        .join(" ")
    : nilai;

export const rapikanSemester = (kode) => {
  const cocok = /^(\d{4})-(\d+)$/.exec(String(kode ?? ""));
  return cocok ? `${cocok[1]}/${Number(cocok[1]) + 1} - ${cocok[2]}` : kode;
};

export const rapikan = (data, tagihan = false) => {
  if (!data) return data;
  const hasil = { ...data };
  KUNCI_STATUS.forEach((kunci) => {
    if (kunci in hasil) hasil[kunci] = rapikanStatus(hasil[kunci]);
  });
  if (tagihan && "kode" in hasil) hasil.kode = rapikanSemester(hasil.kode);
  return hasil;
};

export const rapikanDaftar = (daftar, tagihan = false) =>
  Array.isArray(daftar) ? daftar.map((d) => rapikan(d, tagihan)) : daftar;
