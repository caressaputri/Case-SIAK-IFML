import React, { forwardRef, useEffect, useState } from "react";

const bacaSlot = (kelas) =>
  (kelas.slotJadwal || "")
    .split(";")
    .filter(Boolean)
    .map((s) => {
      const [hari, mulai, selesai] = s.split("|");
      return { hari, mulai, selesai };
    });

const jadwalBentrok = (a, b) =>
  bacaSlot(a).some((x) =>
    bacaSlot(b).some(
      (y) => x.hari === y.hari && x.mulai < y.selesai && y.mulai < x.selesai
    )
  );

const PilihKelasField = forwardRef((props, ref) => {
  const { label, options = [], onChange, isRequired, fieldState } = props;
  const [dipilih, setDipilih] = useState(() =>
    options.filter((k) => k.dipilih).map((k) => k.id)
  );

  useEffect(() => {
    onChange(dipilih.join(","));
  }, [dipilih]);

  const terpilih = options.filter((k) => dipilih.includes(k.id));
  const totalSks = terpilih.reduce((n, k) => n + Number(k.sks || 0), 0);
  const daftarTerm = [...new Set(options.map((k) => k.term))].sort(
    (a, b) => a - b
  );

  const alasanTidakBisa = (kelas) => {
    if (dipilih.includes(kelas.id)) return null;
    if (Number(kelas.peminat) >= Number(kelas.kapasitas)) return "Kelas penuh";
    const sama = terpilih.find(
      (k) => k.kodeMataKuliah === kelas.kodeMataKuliah
    );
    if (sama) return `Sudah memilih ${sama.nama}`;
    const lawan = terpilih.find((k) => jadwalBentrok(k, kelas));
    return lawan ? `Bentrok dengan ${lawan.nama}` : null;
  };

  const ubah = (kelas) =>
    setDipilih((lama) =>
      lama.includes(kelas.id)
        ? lama.filter((id) => id !== kelas.id)
        : [...lama, kelas.id]
    );

  return (
    <div className="form-control break-inside-avoid w-full" ref={ref}>
      {label && (
        <label className="label font-bold uppercase">
          <span>
            {label}
            {isRequired && <font className="ml-1" color="red">*</font>}
          </span>
        </label>
      )}
      {daftarTerm.map((term) => (
        <div key={term} className="mb-4 overflow-x-auto">
          <div className="font-semibold mb-1">Semester {term}</div>
          <table className="table table-xs w-full">
            <thead>
              <tr>
                <th>Pilih</th>
                <th>Mata Kuliah</th>
                <th>SKS</th>
                <th>Jadwal dan Dosen</th>
                <th>Kapasitas</th>
                <th>Peminat</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {options
                .filter((k) => k.term === term)
                .map((kelas) => {
                  const alasan = alasanTidakBisa(kelas);
                  return (
                    <tr key={kelas.id} className={alasan ? "opacity-60" : ""}>
                      <td>
                        <input
                          type="checkbox"
                          className="checkbox checkbox-primary checkbox-sm"
                          aria-label={`Pilih ${kelas.nama}`}
                          checked={dipilih.includes(kelas.id)}
                          disabled={Boolean(alasan)}
                          onChange={() => ubah(kelas)}
                        />
                      </td>
                      <td>
                        <div className="font-semibold">{kelas.namaMataKuliah}</div>
                        <div>{kelas.kodeMataKuliah} | Kelas {kelas.nama}</div>
                      </td>
                      <td>{kelas.sks}</td>
                      <td>
                        <div>{kelas.jadwal}</div>
                        <div>{kelas.dosen}</div>
                      </td>
                      <td>{kelas.kapasitas}</td>
                      <td>{kelas.peminat}</td>
                      <td>{alasan || (dipilih.includes(kelas.id) ? "Dipilih" : "")}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      ))}
      <div className="font-semibold">Total SKS dipilih: {totalSks}</div>
      {fieldState?.error && (
        <span className="text-error text-sm">{fieldState.error.message}</span>
      )}
    </div>
  );
});

PilihKelasField.displayName = "PilihKelasField";

export default PilihKelasField;
