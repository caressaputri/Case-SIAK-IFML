import { useEffect } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const TolakAkses = ({ pesan }) => {
  const navigate = useNavigate();
  useEffect(() => {
    toast.error(pesan, { id: "tolak-akses" });
    navigate("/", { replace: true });
  }, [pesan, navigate]);
  return null;
};

export default TolakAkses;
