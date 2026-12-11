import React, { useEffect, useState } from "react";
import { Spinner } from "@/commons/components";
import { useAuth } from "@/commons/auth";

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
      <div role="alert" className="alert alert-warning">
        Halaman tambah tagihan hanya untuk admin.
      </div>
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
