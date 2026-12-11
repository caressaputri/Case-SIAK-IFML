import React, { useEffect, useState } from "react";
import { Spinner } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import TolakAkses from "@/commons/components/TolakAkses";

import getPilihanTagihan from "../services/getPilihanTagihan";
import FormAddTagihan from "../components/FormAddTagihan";

const AddTagihanPage = () => {
  const { checkPermission } = useAuth();
  const [pilihan, setPilihan] = useState();

  useEffect(() => {
    getPilihanTagihan().then(setPilihan);
  }, []);

  if (!checkPermission("administrator")) {
    return (
      <TolakAkses pesan="Halaman tambah tagihan hanya untuk admin." />
    );
  }

  return pilihan ? (
    <FormAddTagihan pilihan={pilihan} />
  ) : (
    <div className="py-8 text-center">
      <Spinner />
    </div>
  );
};

export default AddTagihanPage;
