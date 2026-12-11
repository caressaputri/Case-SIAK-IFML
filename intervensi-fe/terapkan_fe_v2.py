"""Intervensi manual front-end yang MASIH diperlukan setelah model IFML diperbarui (versi 2, 11 Des 2026).

Pakai: python terapkan_fe.py <folder src hasil generate>
fe-manual/ harus berada di sebelah skrip ini.

Sudah dipindah ke model IFML (blok lama dihapus dari skrip ini):
  FE-6  Action "Ubah Kelas Mahasiswa"            -> call/kelasmahasiswa/ubah
  FE-7  VisualizationAttribute + Domain Model     -> atribut detail, kolom tabel, Data Mahasiswa
  FE-3  anotasi Required dibuang                  -> penolakan backend tampil sebagai toast bawaan
  FE-8  ActivationExpression                      -> Setujui/Tolak, Edit IRS/Hapus hanya tampil saat boleh
  FE-12 Viewpoint "administrator"                 -> Konfirmasi Pembayaran khusus admin
  FE-13 Action + IFMLWindow isModal + Danger      -> Hapus Tagihan dengan modal konfirmasi
  FE-2/FE-9 kotak peringatan oranye dihapus       -> Ringkasan Bentrok / Peringatan SKS jadi atribut biasa
  FE-10/FE-14 kotak oranye 'khusus dosen/admin' -> toast lalu kembali ke beranda
  FE-1  tabel pilih kelas manual dibuang          -> SelectionField multi hasil generator
  FE-9  RingkasanIRS/DaftarKelasIRS dibuang       -> Details hasil generator saja

Tambahan 11 Des malam: FE-5b toast alasan IRS terkunci di halaman /irs (Produk A, UKT semester aktif belum lunas).
"""
import os
import re
import shutil
import sys

src = sys.argv[1]
asal = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fe-manual')


def baca(rel):
    p = os.path.join(src, *rel.split('/'))
    return p, open(p, encoding='utf-8', newline='').read().replace('\r\n', '\n')


def tulis(p, s):
    crlf = '\r\n' in open(p, encoding='utf-8', newline='').read()
    s = s.replace('\r\n', '\n')
    open(p, 'w', encoding='utf-8', newline='').write(s.replace('\n', '\r\n') if crlf else s)


def ubah(rel, old, new, tanda=None):
    p, s = baca(rel)
    if (tanda or new) in s:
        return
    assert s.count(old) == 1, (rel, old[:60], s.count(old))
    tulis(p, s.replace(old, new))


def hapus_re(rel, pola):
    p, s = baca(rel)
    baru, n = re.subn(pola, '', s, flags=re.S)
    if n:
        tulis(p, baru)


def salin(daftar):
    for rel in daftar:
        tujuan = os.path.join(src, *rel.split('/'))
        os.makedirs(os.path.dirname(tujuan), exist_ok=True)
        shutil.copy(os.path.join(asal, *rel.split('/')), tujuan)


# FE-4 (useAkun), FE-11 (tampilan)
salin(['commons/hooks/useAkun.js', 'commons/utils/tampilan.js', 'commons/components/TolakAkses.jsx'])

# FE-4: nama akun di navbar (Navbar ada di src/commons, tidak ada elemen IFML untuk navbar)
NAV = 'commons/components/Navigation/Navbar.jsx'
ubah(NAV, 'import useAuth from "@/commons/auth";', 'import useAuth from "@/commons/auth";\nimport useAkun from "@/commons/hooks/useAkun";')
ubah(NAV, '    useNavigation();\n', '    useNavigation();\n  const akun = useAkun();\n', 'const akun = useAkun();')
ubah(NAV, '      {isAuthenticated && (\n        <button',
     '      {isAuthenticated && akun?.nama && (\n        <span className="hidden lg:inline-flex items-center ml-auto mr-2 text-sm font-semibold">\n'
     '          {akun.nama} ({akun.npm || akun.nip || akun.peran})\n        </span>\n      )}\n      {isAuthenticated && (\n        <button',
     'akun?.nama')

# FE-5 (sisa): tombol per peran (belum ada role/permission mahasiswa-dosen di seed), header Tahun Ajaran/Kurikulum,
# tabel per semester (GroupBy butuh endpoint berkelompok). Kotak oranye "Menunggu pembayaran" DIBUANG; alasannya
# tampil sebagai toast, dan tombol Isi IRS tidak aktif selama UKT semester aktif belum lunas (Produk A).
HAL = 'pengisianIRS/containers/TableMataKuliahPage.jsx'
ubah(HAL, "import getListMataKuliah from '../services/getListMataKuliah'",
     "import getListMataKuliah from '../services/getListMataKuliah'\nimport useAkun from '@/commons/hooks/useAkun'\nimport { rapikanStatus } from '@/commons/utils/tampilan'")
ubah(HAL, 'const [listMataKuliah, setListMataKuliah] = useState()',
     'const [listMataKuliah, setListMataKuliah] = useState()\n'
     'const akun = useAkun()\n'
     'const mahasiswa = akun?.peran === "MAHASISWA"\n'
     'const dosen = akun?.peran === "DOSEN"\n'
     'const daftarTerm = [...new Set((listMataKuliah || []).map((k) => k.term))].sort((a, b) => a - b)\n'
     'const kurikulum = [...new Set((listMataKuliah || []).map((k) => k.kurikulum))].join(", ")',
     'const akun = useAkun()')
p, s = baca(HAL)
if 'daftarTerm.map((term)' not in s:
    def tombol(jalur):
        m = re.search(r'<Link to=\{`/irs/%s\s*`\}>.*?</Link>' % jalur, s, flags=re.S)
        assert m, jalur
        return m
    m = tombol('tambah')
    tombol_isi = re.search(r'<Button.*?</Button>', m.group(0), flags=re.S).group(0)
    tombol_mati = tombol_isi.replace('variant="primary">', 'variant="primary" disabled>', 1)
    assert tombol_mati != tombol_isi
    s = s.replace(m.group(0), '{mahasiswa && (akun.bolehIsiIrs === false ? (\n\t\t\t  \t' + tombol_mati
                  + '\n\t\t\t  \t) : (\n\t\t\t  \t' + m.group(0) + '\n\t\t\t  \t))}')
    m = tombol('ringkasan')
    s = s.replace(m.group(0), '{mahasiswa && (\n\t\t\t  \t' + m.group(0) + '\n\t\t\t  \t)}')
    m = tombol('persetujuan')
    s = s.replace(m.group(0), '{dosen && (\n\t\t\t  \t' + m.group(0) + '\n\t\t\t  \t)}')
    m = re.search(r'<Layouts\.ListContainerTableLayout.*?</Layouts\.ListContainerTableLayout>', s, flags=re.S)
    assert m
    s = s.replace(m.group(0), '''{akun && (
	<div className="mb-4">
		<div className="font-semibold">Tahun Ajaran {akun.periode}{mahasiswa && kurikulum ? ` | Kurikulum ${kurikulum}` : ""}</div>
		{mahasiswa && <div className="text-sm">Status UKT: {rapikanStatus(akun.statusUkt)}</div>}
	</div>
)}
{daftarTerm.length === 0 ? (
<Layouts.ListContainerTableLayout
	title={"Table Mata Kuliah"}
	singularName={"Mata"}
	items={[listMataKuliah]}
	isLoading={isLoading.tableMataKuliah}
>
	<MataTable
		listMataKuliah={listMataKuliah}
	/>
</Layouts.ListContainerTableLayout>
) : daftarTerm.map((term) => (
<Layouts.ListContainerTableLayout
	key={term}
	title={`Mata Kuliah Semester ${term}`}
	singularName={"Mata"}
	items={[listMataKuliah.filter((k) => k.term === term)]}
	isLoading={isLoading.tableMataKuliah}
>
	<MataTable
		listMataKuliah={listMataKuliah.filter((k) => k.term === term)}
	/>
</Layouts.ListContainerTableLayout>
))}''')
    tulis(p, s)

# FE-5b (bug 11 Des, Mahasiswa 6): di Produk A call/kelasmahasiswa/pilihan sengaja mengembalikan daftar kosong (200)
# selama UKT semester AKTIF belum lunas, jadi tidak ada penolakan backend yang bisa jadi toast. Mahasiswa hanya
# melihat tabel kosong, sementara menu Tagihan menampilkan tagihan semester lalu yang Lunas. Alasan dari
# call/pengisianrencanastudi/saya (bolehIsiIrs/alasanIrs) ditampilkan sebagai toast, bukan kotak oranye.
# Produk B tidak terpengaruh: bolehIsiIrs selalu true.
ubah(HAL, "import { rapikanStatus } from '@/commons/utils/tampilan'",
     "import { rapikanStatus } from '@/commons/utils/tampilan'\nimport toast from 'react-hot-toast'")
ubah(HAL, 'const kurikulum = [...new Set((listMataKuliah || []).map((k) => k.kurikulum))].join(", ")',
     'const kurikulum = [...new Set((listMataKuliah || []).map((k) => k.kurikulum))].join(", ")\n'
     'useEffect(() => {\n'
     '\tif (mahasiswa && akun.bolehIsiIrs === false) {\n'
     '\t\ttoast.error(`Status UKT ${akun.periode}: ${rapikanStatus(akun.statusUkt)}. ${akun.alasanIrs}`, { id: "irs-terkunci" })\n'
     '\t}\n'
     '}, [akun])',
     'id: "irs-terkunci"')

# Isi IRS memakai MultiSelectionField hasil generator apa adanya (tabel pilih kelas manual FE-1 dibuang).
# Detail IRS / Detail Persetujuan memakai Details hasil generator apa adanya; hanya FE-11 rapikan (teks status).
# Daftar kelas yang dipilih tidak ditampilkan: tidak ada endpoint yang mengembalikan kelas per IRS sebagai array.
DET = 'pengisianIRS/containers/DetailIRSPage.jsx'
ubah(DET, "import DetailIRS from '../components/DetailIRS'",
     "import DetailIRS from '../components/DetailIRS'\nimport { rapikan } from '@/commons/utils/tampilan'")
ubah(DET, '<DetailIRS {...{ data : { ...detailIRS }}} />', '<DetailIRS {...{ data : { ...rapikan(detailIRS) }}} />')

PER = 'pengisianIRS/containers/DetailPersetujuanPage.jsx'
ubah(PER, "import DetailPersetujuan from '../components/DetailPersetujuan'",
     "import DetailPersetujuan from '../components/DetailPersetujuan'\nimport { rapikan } from '@/commons/utils/tampilan'\nimport useAkun from '@/commons/hooks/useAkun'")
ubah(PER, '<DetailPersetujuan {...{ data : { ...detailPersetujuan }}} />',
     '<DetailPersetujuan {...{ data : { ...rapikan(detailPersetujuan) }}} />')

# FE-11: status tanpa garis bawah, kode semester "2026/2027 - 1" (tidak ada transformasi tampilan di IFML)
IMPOR_RAPI = "\nimport { rapikan, rapikanDaftar } from '@/commons/utils/tampilan'"
ubah('pengisianIRS/containers/TableRingkasanPage.jsx', "import getListRingkasan from '../services/getListRingkasan'",
     "import getListRingkasan from '../services/getListRingkasan'" + IMPOR_RAPI)
ubah('pengisianIRS/containers/TableRingkasanPage.jsx', 'listRingkasan={listRingkasan}', 'listRingkasan={rapikanDaftar(listRingkasan)}')
ubah('pengisianIRS/containers/PersetujuanIRSPage.jsx', "import getListPersetujuan from '../services/getListPersetujuan'",
     "import getListPersetujuan from '../services/getListPersetujuan'" + IMPOR_RAPI + "\nimport useAkun from '@/commons/hooks/useAkun'")
ubah('pengisianIRS/containers/PersetujuanIRSPage.jsx', 'listPersetujuan={listPersetujuan}', 'listPersetujuan={rapikanDaftar(listPersetujuan)}')
ubah('pengisianIRS/containers/IsiIRSPage.jsx', "import DataMahasiswa from '../components/DataMahasiswa'",
     "import DataMahasiswa from '../components/DataMahasiswa'\nimport { rapikan } from '@/commons/utils/tampilan'")
ubah('pengisianIRS/containers/IsiIRSPage.jsx', '<DataMahasiswa {...{ data : { ...dataMahasiswa }}} />',
     '<DataMahasiswa {...{ data : { ...rapikan(dataMahasiswa) }}} />')
ubah('tagihan/containers/TableTagihanPage.jsx', 'import TagihanTable from "../components/TagihanTable";',
     'import TagihanTable from "../components/TagihanTable";' + IMPOR_RAPI)
ubah('tagihan/containers/TableTagihanPage.jsx', 'listTagihan={listTagihan}', 'listTagihan={rapikanDaftar(listTagihan, true)}')
ubah('tagihan/containers/DetailTagihanPage.jsx', "import DetailTagihan from '../components/DetailTagihan'",
     "import DetailTagihan from '../components/DetailTagihan'" + IMPOR_RAPI)
ubah('tagihan/containers/DetailTagihanPage.jsx', '<DetailTagihan {...{ data : { ...detailTagihan }}} />',
     '<DetailTagihan {...{ data : { ...rapikan(detailTagihan, true) }}} />')

# FE-10: halaman persetujuan khusus dosen (Viewpoint butuh role/permission dosen di seed, belum ada)
KHUSUS_DOSEN = '<TolakAkses pesan="Halaman persetujuan IRS hanya untuk dosen pembimbing akademik." />'


def khusus_dosen(rel, state, pola):
    p, s = baca(rel)
    if 'khususDosen' in s:
        return
    assert s.count(state) == 1, (rel, state)
    s = s.replace("import useAkun from '@/commons/hooks/useAkun'", "import useAkun from '@/commons/hooks/useAkun'\nimport TolakAkses from '@/commons/components/TolakAkses'", 1)
    s = s.replace(state, state + '\nconst akun = useAkun()\nconst khususDosen = akun?.peran === "DOSEN"')
    m = re.search(pola, s, flags=re.S)
    assert m, rel
    s = s.replace(m.group(0), '{khususDosen ? (\n' + m.group(0) + '\n) : akun ? (\n' + KHUSUS_DOSEN + '\n) : null}')
    tulis(p, s)


khusus_dosen('pengisianIRS/containers/PersetujuanIRSPage.jsx', 'const [listPersetujuan, setListPersetujuan] = useState()',
             r'<Layouts\.ListContainerTableLayout.*?</Layouts\.ListContainerTableLayout>')
khusus_dosen('pengisianIRS/containers/DetailPersetujuanPage.jsx', 'const [detailPersetujuan, setDetailPersetujuan] = useState()',
             r'<Layouts\.DetailContainerLayout.*?</Layouts\.DetailContainerLayout>')

# FE-17: fallback tema (bug template di src/commons)
ubah('commons/appearance/useAppearance.js', 'return INTERFACE_KITS[kitName];',
     'return INTERFACE_KITS[kitName] ?? INTERFACE_KITS["donor"];')

# Celah G1 (FE-13 sisa): tombol di modal hasil generate tidak punya catch, sehingga penolakan backend
# (tagihan yang sudah dibayar) tidak tampil. Tambalan minimal: tutup modal dan tampilkan toast bawaan.
DT = 'tagihan/components/DetailTagihan.jsx'
ubah(DT, "import deleteTagihan from '../services/deleteTagihan'",
     "import deleteTagihan from '../services/deleteTagihan'\nimport { notifyError } from '@/commons/utils/toaster'")
ubah(DT, "      await deleteTagihan({\n        id: data.id,\n      });\n      navigate('/tagihan');",
     "      try {\n        await deleteTagihan({\n          id: data.id,\n        });\n      } catch (error) {\n"
     "        setShowModalKonfirmasiHapusTagihan(false);\n        notifyError(error);\n        return;\n      }\n      navigate('/tagihan');",
     'notifyError(error);')

# FE-14: halaman Tambah Tagihan (butuh endpoint opsi dropdown + perhitungan tarif di backend)
salin(['tagihan/tarifUkt.js', 'tagihan/services/saveTagihan.js', 'tagihan/services/getPilihanTagihan.js',
       'tagihan/components/FormAddTagihan.jsx', 'tagihan/containers/AddTagihanPage.jsx'])
RUTE = 'tagihan/routes.jsx'
ubah(RUTE, "import DetailTagihanPage from './containers/DetailTagihanPage'",
     "import DetailTagihanPage from './containers/DetailTagihanPage'\nimport AddTagihanPage from './containers/AddTagihanPage'")
ubah(RUTE, '{ \n    path: "/tagihan/:id",',
     '{ \n    path: "/tagihan/tambah",\n    element: <AddTagihanPage />,\n  }\t\n,\n{ \n    path: "/tagihan/:id",', 'path: "/tagihan/tambah"')

# FE-15: navbar admin tiga item (admin selalu lolos checkPermission; menu Pengaturan ada di src/commons)
NAVI = 'commons/components/Navigation/useNavigation.js'
ubah(NAVI, '  const navbarMenus = [\n    ...menus,\n    ...(checkPermission("administrator") ? settingsMenu : []),\n  ];',
     '  const menuAdmin = [\n'
     '    { id: "admin-tambah-tagihan", route: "/tagihan/tambah", label: "Tambah Tagihan", permission: "administrator", subMenus: [] },\n'
     '    { id: "admin-tambah-user", route: "/settings/user/tambah", label: "Tambah User", permission: "administrator", subMenus: [] },\n'
     '    { id: "admin-konfirmasi", route: "/tagihan", label: "Konfirmasi Pembayaran", permission: "administrator", subMenus: [] },\n'
     '  ];\n'
     '  const navbarMenus = checkPermission("administrator") ? menuAdmin : menus;', 'const menuAdmin = [')

# FE-16: modul user bawaan pustaka auth (bukan hasil IFML)
DU = 'user/components/DetailUser.jsx'
ubah(DU, '  const navigate = useNavigate();\n  const [showModalKonfirmasiHapusUser',
     '  const navigate = useNavigate();\n'
     '  const targetAdmin =\n'
     '    String(user?.userRolesName ?? "").includes("Administrator") ||\n'
     '    String(user?.allowedPermissions ?? "").includes("administrator");\n'
     '  const [showModalKonfirmasiHapusUser', 'const targetAdmin =')
ubah(DU, '{checkPermission("administrator") && (\n          <Button variant="secondary" onClick={ubah}>',
     '{checkPermission("administrator") && !targetAdmin && (\n          <Button variant="secondary" onClick={ubah}>')
hapus_re(DU, r'\n        \{checkPermission\("administrator"\) && \(\n          <Button variant="secondary" onClick=\{pilihRole\}>.*?\n        \)\}')
hapus_re(DU, r'\n        \{checkPermission\("administrator"\) && \(\n          <Button\n            variant="tertiary"\n            onClick=\{\(\) => setShowModalKonfirmasiHapusUser\(true\)\}.*?\n        \)\}')

FU = 'user/components/FormTambahkanUser.jsx'
hapus_re(FU, r'\n      <Controller\n        name="allowedPermissions".*?\n      />')
hapus_re(FU, r'\n      <Controller\n        name="@/roleIds".*?\n      />')
ubah(FU, '    saveUser({\n      ...cleanData,\n    })', '    saveUser({\n      ...cleanData,\n      allowedPermissions: "",\n      roleIds: "",\n    })')

# FE-18: "Rp" ganda di sel tabel mata uang (bug template di src/commons)
ubah('commons/components/Table/TableCell.jsx',
     '''    const format = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    })
      .format(amount < 0 ? -amount : amount)
      .replace("IDR", "");''',
     '''    // Tanda "Rp" sudah ditampilkan terpisah, jadi angka diformat tanpa simbol mata uang.
    const format = new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(amount < 0 ? -amount : amount);''')

print('IM front-end v2 diterapkan')
