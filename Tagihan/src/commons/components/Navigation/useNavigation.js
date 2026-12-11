import useAuth from "@/commons/auth";
import menus, { settingsMenu } from "@/menus";
import { useLocation, useNavigate } from "react-router";

export default function useNavigation() {
  const { checkPermission, isAuthenticated, logout } = useAuth();
  const { pathname } = useLocation();
  const isNotAuthPage = !["/register", "/login", "/forgot-password"].includes(
    pathname,
  );
  const menuAdmin = [
    { id: "admin-tambah-tagihan", route: "/tagihan/tambah", label: "Tambah Tagihan", permission: "administrator", subMenus: [] },
    { id: "admin-tambah-user", route: "/settings/user/tambah", label: "Tambah User", permission: "administrator", subMenus: [] },
    { id: "admin-konfirmasi", route: "/tagihan", label: "Konfirmasi Pembayaran", permission: "administrator", subMenus: [] },
  ];
  const navbarMenus = checkPermission("administrator") ? menuAdmin : menus;
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return {
    isAuthenticated,
    isNotAuthPage,
    navbarMenus,
    handleLogout,
  };
}
