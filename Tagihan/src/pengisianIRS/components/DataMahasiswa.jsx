
import React, { useContext } from 'react';
import { useNavigate, Link } from "react-router";
import { useAuth } from '@/commons/auth';
import { Button, Detail, VisualizationAttr, Modal, Spinner } from '@/commons/components';
import * as Layouts from "@/commons/layouts";

const DataMahasiswa = ({ data }) => {
    const { checkPermission } = useAuth();
    const navigate = useNavigate();
  
  
  return (
    <Layouts.DetailComponentLayout
      item={data}
      itemsAttrs={[
                {
                  id: "nPM",
                  condition: "",
                  label: "NPM",
                  featureName: "npm",
                }
        ,        {
                  id: "namaMahasiswa",
                  condition: "",
                  label: "Nama Mahasiswa",
                  featureName: "nama",
                }
        ,        {
                  id: "fakultas",
                  condition: "",
                  label: "Fakultas",
                  featureName: "fakultas",
                }
        ,        {
                  id: "programStudi",
                  condition: "",
                  label: "Program Studi",
                  featureName: "programStudi",
                }
        ,        {
                  id: "iPSSemesterLalu",
                  condition: "",
                  label: "IPS Semester Lalu",
                  featureName: "ips",
                }
        ,        {
                  id: "iPK",
                  condition: "",
                  label: "IPK",
                  featureName: "ipk",
                }
        ,        {
                  id: "sKSMaksimal",
                  condition: "",
                  label: "SKS Maksimal",
                  featureName: "batasSks",
                }
        ,        {
                  id: "tahunAjaran",
                  condition: "",
                  label: "Tahun Ajaran",
                  featureName: "periode",
                }
        ,        {
                  id: "statusUKT",
                  condition: "",
                  label: "Status UKT",
                  featureName: "statusUkt",
                }
        ,        {
                  id: "dosenPA",
                  condition: "",
                  label: "Dosen PA",
                  featureName: "dosenPa",
                }
        
      ]}
      itemsEvents={[
        
      ]}
      itemsModals={[
        
      ]}
    />
  );
};

export default DataMahasiswa;
