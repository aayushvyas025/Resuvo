import { useDispatch } from "react-redux";
import API from "../config/apiConfig";
import { login, setError, setLoading } from "../store/features/authSlice";

const useAuthAPI = () => {
  const dispatch = useDispatch();

  const userSignup = async (userInfo = {}) => {
    if (!userInfo || Object.keys(userInfo).length === 0) {
      throw new Error("User information required for registration");
    }
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const { data } = await API.post("/auth/register", userInfo);
      localStorage.setItem("JWT_TOKEN", data.token);
      dispatch(login({ token: data.token, user: data.newUser }));
      return {
        success: data.success,
        message: data.message,
        newUser: data.newUser,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      console.error(`Error, while signup user: ${error.message}`);
      dispatch(setError(message));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const userLogin = async () => {
    try {
    } catch (error) {
    } finally {
    }
  };

  const userLogout = async () => {
    try {
    } catch (error) {
    } finally {
    }
  };

  return { userSignup, userLogout, userLogin };
};
