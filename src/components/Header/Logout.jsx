import authService from "../../appwrite/auth.service.js";
import { logout } from "../../store/auth.slice.js";
import { useDispatch } from "react-redux";

function Logout() {
  const dispatch = useDispatch();
  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout());
    });
  };

  return (
    <button className="logout_btn" onClick={logoutHandler}>
      Logout
    </button>
  );
}

export default Logout;
