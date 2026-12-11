
import React, { useContext } from 'react';
import { useNavigate, Link } from "react-router";
import { useAuth } from '@/commons/auth';
import { Button, Detail, VisualizationAttr, Modal, Spinner } from '@/commons/components';
import konfirmasiTagihan from '../services/konfirmasiTagihan'

import deleteTagihan from '../services/deleteTagihan'
import { notifyError } from '@/commons/utils/toaster'
import * as Layouts from "@/commons/layouts";

const DetailTagihan = ({ data }) => {
    const { checkPermission } = useAuth();
    const navigate = useNavigate();
    const [showModalKonfirmasiHapusTagihan, setShowModalKonfirmasiHapusTagihan] = React.useState(false); 
    const konfirmasiPembayaran = async () => {
      await konfirmasiTagihan({
        id: data.id,
      });
  	navigate('/tagihan');
    }
  
    const hapus = async () => {
      try {
        await deleteTagihan({
          id: data.id,
        });
      } catch (error) {
        setShowModalKonfirmasiHapusTagihan(false);
        notifyError(error);
        return;
      }
      navigate('/tagihan');
    };
  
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
                  id: "semester",
                  condition: "",
                  label: "Semester",
                  featureName: "kode",
                }
        ,        {
                  id: "jumlahTagihan",
                  condition: "isCurrency",
                  label: "Jumlah Tagihan",
                  featureName: "jumlahTagihan",
                }
        ,        {
                  id: "statusPembayaran",
                  condition: "",
                  label: "Status Pembayaran",
                  featureName: "statusPembayaran",
                }
        ,        {
                  id: "jumlahTerbayar",
                  condition: "isCurrency",
                  label: "Jumlah Terbayar",
                  featureName: "jumlahTerbayar",
                }
        ,        {
                  id: "jatuhTempo",
                  condition: "",
                  label: "Jatuh Tempo",
                  featureName: "jatuhTempo",
                }
        ,        {
                  id: "id",
                  condition: "",
                  label: "id",
                  featureName: "id",
                }
        
      ]}
      itemsEvents={[
          checkPermission("administrator") &&  (
          	<Button
          	  id="_GL1P5KF3EfGG8dLC5rTvHA"
          	  variant="secondary"
          	  onClick={() => konfirmasiPembayaran()}
          	>
          	  Konfirmasi Pembayaran
          	</Button>
          )
        ,
          checkPermission("administrator") &&  (
        	<Button
        	  id="__XWg6fH4TJ2sCCGM8WnOcw"
        	  variant="danger"
        	  onClick={() => setShowModalKonfirmasiHapusTagihan(true)}
        	>
        	  Hapus Tagihan
        	</Button>
        )
        
      ]}
      itemsModals={[
        <Modal
           isShow={showModalKonfirmasiHapusTagihan}
           title={"Konfirmasi Hapus Tagihan"}
           text={"Are you sure want to proceed?"}
        >
           <Link to=''><Button id="batal" variant="tertiary" onClick={() => setShowModalKonfirmasiHapusTagihan(false)}>Batal</Button></Link>
          <Button
            id="__mI5ZZ48SMaQFiOAJWXaYw"
            variant="danger"
            onClick={() => hapus()}
          >
            Hapus
          </Button>
        </Modal>
        
      ]}
    />
  );
};

export default DetailTagihan;
