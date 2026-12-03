
import React from 'react';
import { Link, useNavigate } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { useAuth } from '@/commons/auth';
import { Button, Modal, Spinner } from '@/commons/components';
import * as Layouts from "@/commons/layouts";
const MataTable = ({ listMataKuliah,
	}) => {
  const { checkPermission } = useAuth();
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listMataKuliah]}
  	  itemsAttrs={[
          {
            id: "kodeMataKuliah",
            condition: "",
            label: "Kode",
            featureName: "kodeMataKuliah",
            editable: false
          }
  ,        {
            id: "namaMataKuliah",
            condition: "",
            label: "Mata Kuliah",
            featureName: "namaMataKuliah",
            editable: false
          }
  ,        {
            id: "namaKelas",
            condition: "",
            label: "Kelas",
            featureName: "nama",
            editable: false
          }
  ,        {
            id: "sks",
            condition: "",
            label: "SKS",
            featureName: "sks",
            editable: false
          }
  ,        {
            id: "jadwal",
            condition: "",
            label: "Jadwal",
            featureName: "jadwal",
            editable: false
          }
  ,        {
            id: "dosen",
            condition: "",
            label: "Dosen",
            featureName: "dosen",
            editable: false
          }
  ,        {
            id: "kapasitas",
            condition: "",
            label: "Kapasitas",
            featureName: "kapasitas",
            editable: false
          }
  ,        {
            id: "peminat",
            condition: "",
            label: "Peminat",
            featureName: "peminat",
            editable: false
          }
  ]}
  	/>
  </>
  )
};

export default MataTable;
