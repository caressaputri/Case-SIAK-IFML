import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { Button, Form, SelectionField, InputField } from "@/commons/components";

import saveTagihan from "../services/saveTagihan";
import { TARIF_UKT, SUMBER_TARIF } from "../tarifUkt";

const WAJIB = { required: "Wajib diisi" };
const FAKULTAS = TARIF_UKT.map((f) => ({ id: f.fakultas, label: f.fakultas }));
const rupiah = (nominal) => `Rp ${nominal.toLocaleString("id-ID")}`;
const tarifProdi = (fakultas, prodi) =>
  TARIF_UKT.find((f) => f.fakultas === fakultas)?.prodi.find(([nama]) => nama === prodi)?.[1];

const tetapan = (mahasiswa) => {
  if (!mahasiswa) return null;
  const golongan = Number(mahasiswa.golonganUkt) || 0;
  const jumlah = tarifProdi(mahasiswa.fakultas, mahasiswa.programStudi)?.[golongan - 1];
  if (jumlah) return { dariProfil: true, golongan, jumlah };
  if (mahasiswa.ukt) return { dariProfil: false, ...mahasiswa.ukt };
  return null;
};

const FormAddTagihan = ({ pilihan }) => {
  const { control, handleSubmit, watch } = useForm();
  const navigate = useNavigate();

  const mahasiswa = pilihan.mahasiswa.find((m) => m.id === watch("mahasiswaimpl"));
  const semester = pilihan.semester.find((s) => s.id === watch("semesterimpl"));
  const sudahAda = mahasiswa && semester && pilihan.terisi.includes(`${mahasiswa.npm}|${semester.kode}`);
  const pesanSudahAda = sudahAda
    ? `${mahasiswa.nama} sudah memiliki tagihan pada semester ${semester.kode}. Hapus tagihan tersebut lewat halaman Detail Tagihan apabila ingin membuat tagihan baru.`
    : "";
  useEffect(() => {
    if (sudahAda) toast.error(pesanSudahAda, { id: "tagihan-ganda" });
  }, [sudahAda, pesanSudahAda]);
  const ditetapkan = tetapan(mahasiswa);
  const fakultas = watch("fakultas");
  const tarif = tarifProdi(fakultas, watch("programStudi"));
  const nominal = tarif?.[Number(watch("golonganUkt")) - 1];
  const daftarProdi = (TARIF_UKT.find((f) => f.fakultas === fakultas)?.prodi ?? []).map(([nama]) => ({
    id: nama,
    label: nama,
  }));
  const daftarGolongan = (tarif ?? []).map((jumlah, i) => ({
    id: String(i + 1),
    label: `UKT ${i + 1} - ${rupiah(jumlah)}`,
  }));

  const kirim = (data) => {
    if (sudahAda) {
      toast.error(pesanSudahAda, { id: "tagihan-ganda" });
      return;
    }
    const ukt = tetapan(pilihan.mahasiswa.find((m) => m.id === data.mahasiswaimpl));
    const golongan = ukt ? ukt.golongan : Number(data.golonganUkt);
    const jumlah = ukt ? ukt.jumlah : tarifProdi(data.fakultas, data.programStudi)?.[golongan - 1];
    if (!jumlah) {
      toast.error("Golongan UKT tidak tersedia untuk program studi tersebut");
      return;
    }
    saveTagihan({
      mahasiswaimpl: data.mahasiswaimpl,
      semesterimpl: data.semesterimpl,
      jumlahTagihan: String(jumlah),
      jatuhTempo: data.jatuhTempo,
      jumlahTerbayar: "0",
      statusPembayaran: "BELUM_LUNAS",
      golonganUkt: String(golongan),
      skemaPembayaran: "LUNAS",
    })
      .then(() => {
        toast.success("Tagihan berhasil ditambahkan");
        navigate("/tagihan");
      })
      .catch((error) => {
        toast.error(
          error.response?.data?.data?.message?.replace(/^Bad Request: /, "") ||
            "Terjadi kesalahan pada sistem. Harap coba lagi!",
        );
      });
  };

  const pilih = (name, label, options, placeholder) => (
    <Controller
      name={name}
      control={control}
      rules={WAJIB}
      render={({ field, fieldState }) => (
        <SelectionField
          label={label}
          options={options}
          optionKey="id"
          optionLabel="label"
          placeholder={placeholder}
          fieldState={fieldState}
          {...field}
          isRequired={true}
        />
      )}
    />
  );

  return (
    <Form title="Tambah Tagihan" onSubmit={handleSubmit(kirim)}>
      {pilih("mahasiswaimpl", "Mahasiswa", pilihan.mahasiswa, "Pilih mahasiswa")}
      {pilih("semesterimpl", "Semester", pilihan.semester, "Pilih semester")}
      {ditetapkan?.dariProfil && (
        <p className="text-sm">
          Fakultas: {mahasiswa.fakultas}
          <br />
          Program Studi: {mahasiswa.programStudi}
          <br />
          Golongan UKT: UKT {ditetapkan.golongan}
          <br />
          Jumlah tagihan: {rupiah(ditetapkan.jumlah)}
          <br />
          <span className="opacity-70">
            Diambil dari data mahasiswa. Tarif mengikuti {SUMBER_TARIF}.
          </span>
        </p>
      )}
      {ditetapkan && !ditetapkan.dariProfil && (
        <p className="text-sm">
          Golongan UKT mahasiswa ini sudah ditetapkan: UKT {ditetapkan.golongan}.
          <br />
          Jumlah tagihan: {rupiah(ditetapkan.jumlah)}
        </p>
      )}
      {mahasiswa && !ditetapkan && (
        <>
          {pilih("fakultas", "Fakultas", FAKULTAS, "Pilih fakultas")}
          {pilih("programStudi", "Program Studi", daftarProdi, "Pilih program studi")}
          {pilih("golonganUkt", "Golongan UKT", daftarGolongan, "Pilih golongan UKT")}
          <p className="text-sm">
            Jumlah tagihan: {nominal ? rupiah(nominal) : "pilih program studi dan golongan UKT"}
            <br />
            <span className="opacity-70">
              Data fakultas, program studi, dan golongan UKT mahasiswa ini belum tercatat. Tarif mengikuti {SUMBER_TARIF}.
            </span>
          </p>
        </>
      )}
      <Controller
        name="jatuhTempo"
        control={control}
        rules={WAJIB}
        render={({ field, fieldState }) => (
          <InputField
            label="Jatuh Tempo"
            type="date"
            fieldState={fieldState}
            {...field}
            isRequired={true}
          />
        )}
      />
      <div className="card-actions justify-end">
        <Button type="submit" variant="primary">
          Simpan
        </Button>
      </div>
    </Form>
  );
};

export default FormAddTagihan;
