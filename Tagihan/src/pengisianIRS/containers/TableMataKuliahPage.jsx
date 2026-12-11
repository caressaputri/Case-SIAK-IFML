
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"
import { useNavigate } from "react-router";
import { useAuth } from '@/commons/auth';
import MataTable from "../components/MataTable";
import getListMataKuliah from '../services/getListMataKuliah'
import useAkun from '@/commons/hooks/useAkun'
import { rapikanStatus } from '@/commons/utils/tampilan'
import toast from 'react-hot-toast'

const TableMataKuliahPage = props => {
  const { checkPermission } = useAuth();
  const [isLoading, setIsLoading] = useState({
	tableMataKuliah: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Table Mata Kuliah Page")
  }, []);


const [listMataKuliah, setListMataKuliah] = useState()
const akun = useAkun()
const mahasiswa = akun?.peran === "MAHASISWA"
const dosen = akun?.peran === "DOSEN"
const daftarTerm = [...new Set((listMataKuliah || []).map((k) => k.term))].sort((a, b) => a - b)
const kurikulum = [...new Set((listMataKuliah || []).map((k) => k.kurikulum))].join(", ")
useEffect(() => {
	if (mahasiswa && akun.bolehIsiIrs === false) {
		toast.error(`Status UKT ${akun.periode}: ${rapikanStatus(akun.statusUkt)}. ${akun.alasanIrs}`, { id: "irs-terkunci" })
	}
}, [akun])




useEffect(() => {
		
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, tableMataKuliah: true}))
				const { data: listMataKuliah } = await getListMataKuliah()
				setListMataKuliah(listMataKuliah.data)
			} finally {
				setIsLoading(prev => ({...prev, tableMataKuliah: false}))
			}
		}
		fetchData()
  	}, [])

  return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<Layouts.ViewContainerButtonLayout>
			  	{mahasiswa && (akun.bolehIsiIrs === false ? (
			  	<Button id="_fbRdr0JUEfG-v_SjnFPC1a" className="p-2" variant="primary" disabled>
			  		  Isi IRS
			  		</Button>
			  	) : (
			  	<Link to={`/irs/tambah
			  	`}>
			  		<Button id="_fbRdr0JUEfG-v_SjnFPC1a" className="p-2" variant="primary">
			  		  Isi IRS
			  		</Button>
			  	</Link>
			  	))}
			  	{mahasiswa && (
			  	<Link to={`/irs/ringkasan
			  	`}>
			  		<Button id="_F3ffzLZsEfG-v_SjnFPC1a" className="p-2" variant="primary">
			  		  Ringkasan IRS
			  		</Button>
			  	</Link>
			  	)}
			  	{dosen && (
			  	<Link to={`/irs/persetujuan
			  	`}>
			  		<Button id="_kOKpendTEfG-v_SjnFPC1a" className="p-2" variant="primary">
			  		  Persetujuan IRS
			  		</Button>
			  	</Link>
			  	)}
			
			  </Layouts.ViewContainerButtonLayout>
			</>
		}
	>
{akun && (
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
))}

	</Layouts.ViewContainerLayout>
  )
}
export default TableMataKuliahPage

