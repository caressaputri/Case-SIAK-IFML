
import React, { useEffect, useState, useContext} from 'react'
import { Button, Spinner } from "@/commons/components"
import * as Layouts from '@/commons/layouts';
import { Link } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { HeaderContext } from "@/commons/components"

import DetailPersetujuan from '../components/DetailPersetujuan'
import DaftarKelasIRS from '../components/DaftarKelasIRS'
import { rapikan } from '@/commons/utils/tampilan'
import useAkun from '@/commons/hooks/useAkun'
import getDetailPersetujuan from '../services/getDetailPersetujuan'

const DetailPersetujuanPage = props => {
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState({
	detailPersetujuan: false,

  });
  const { setTitle } = useContext(HeaderContext);

  useEffect(() => {
    setTitle("Detail Persetujuan Page")
  }, []);


const [detailPersetujuan, setDetailPersetujuan] = useState()
const akun = useAkun()
const khususDosen = akun?.peran === "DOSEN"
useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(prev => ({...prev, detailPersetujuan: true}))
				const { data: detailPersetujuan } = await getDetailPersetujuan({ id })
				setDetailPersetujuan(detailPersetujuan.data)
			} finally {
				setIsLoading(prev => ({...prev, detailPersetujuan: false}))
			}
		}
		fetchData()
	}, [])

  return (
	<Layouts.ViewContainerLayout
		buttons={
			<>
			<></>
			</>
		}
	>
{khususDosen ? (
<Layouts.DetailContainerLayout
	title={"Detail Persetujuan"}
	singularName={"Persetujuan"}
	items={{...detailPersetujuan}}
	isLoading={isLoading.detailPersetujuan}
	isCorrelatedWithAnotherComponent={false}
>
	{detailPersetujuan && detailPersetujuan.bolehDiproses === false && (<div role="alert" className="alert alert-warning mb-2">{detailPersetujuan.keteranganStatus}. Tombol Setujui dan Tolak tidak aktif.</div>)}
	<DetailPersetujuan {...{ data : { ...rapikan(detailPersetujuan) }}} />
	<DaftarKelasIRS daftarKelas={detailPersetujuan?.daftarKelas} />
</Layouts.DetailContainerLayout>
) : akun ? (
<div role="alert" className="alert alert-warning">Halaman persetujuan IRS hanya untuk dosen pembimbing akademik.</div>
) : null}

	</Layouts.ViewContainerLayout>
  )
}
export default DetailPersetujuanPage

