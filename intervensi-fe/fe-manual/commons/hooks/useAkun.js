import { useEffect, useState } from "react";
import axios from "axios";
import tokenManager from "@/commons/utils/token";
import environment from "@/commons/utils/environment";
import useAuth from "@/commons/auth";
import { useLocation } from "react-router";

const simpanan = { token: null, waktu: 0, janji: null };

const ambilAkun = (token) => {
  const sekarang = Date.now();
  if (simpanan.token !== token || sekarang - simpanan.waktu > 3000) {
    simpanan.token = token;
    simpanan.waktu = sekarang;
    simpanan.janji = axios
      .get(`${environment.rootApi}/call/pengisianrencanastudi/saya`, {
        params: { token },
        headers: { Authorization: token },
      })
      .then(({ data }) => data.data)
      .catch(() => null);
  }
  return simpanan.janji;
};

const useAkun = () => {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const [akun, setAkun] = useState(null);

  useEffect(() => {
    let aktif = true;
    const token = tokenManager().getToken();
    if (!isAuthenticated || !token) {
      setAkun(null);
      return undefined;
    }
    ambilAkun(token).then((data) => aktif && setAkun(data));
    return () => {
      aktif = false;
    };
  }, [isAuthenticated, pathname]);

  return akun;
};

export default useAkun;
