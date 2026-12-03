import React from "react";

const DaftarKelasIRS = ({ daftarKelas }) => {
  const daftar = daftarKelas || [];
  return (
    <div className="mt-4 overflow-x-auto">
      <div className="font-bold uppercase mb-1">Kelas yang Diambil</div>
      {daftar.length === 0 ? (
        <div className="text-sm">IRS ini belum berisi kelas.</div>
      ) : (
        <table className="table table-sm w-full">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Mata Kuliah</th>
              <th>Kelas</th>
              <th>SKS</th>
              <th>Semester</th>
              <th>Jadwal</th>
              <th>Dosen</th>
            </tr>
          </thead>
          <tbody>
            {daftar.map((kelas) => (
              <tr key={kelas.id}>
                <td>{kelas.kodeMataKuliah}</td>
                <td>{kelas.namaMataKuliah}</td>
                <td>{kelas.nama}</td>
                <td>{kelas.sks}</td>
                <td>{kelas.term}</td>
                <td>{kelas.jadwal}</td>
                <td>{kelas.dosen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DaftarKelasIRS;
