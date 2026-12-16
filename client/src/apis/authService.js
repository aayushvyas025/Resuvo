import { useDispatch } from "react-redux";
import API from "../config/apiConfig";
import {
  login,
  setError,
  setLoading,
  logout,
} from "../store/features/authSlice";

const useAuthAPI = () => {
  const dispatch = useDispatch();

  const userAuth = async (state, userInfo = {}) => {
    if (!["register", "login"].includes(state)) {
      throw new Error("Invalid authentication operation");
    }

    if (
      !userInfo ||
      typeof userInfo !== "object" ||
      Array.isArray(userInfo) ||
      Object.keys(userInfo).length === 0
    ) {
      throw new Error("User information is required");
    }

    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const { data } = await API.post(`/auth/${state}`, userInfo);

      if (!data.token) {
        localStorage.setItem("JWT_TOKEN", data.token);
      }

      const user = state === "register" ? data.newUser : data.user;

      if (!data.success || !data.token || !user) {
        throw new Error(data.message || "Invalid authentication response");
      }

      dispatch(
        login({
          token: data.token,
          user,
        }),
      );
      return {
        success: data.success,
        message: data.message,
        user: state === "register" ? data.newUser : data?.user,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      console.error(
        `Error, while ${state === "register" ? "registering" : "logging in"} user: ${error.message}`,
      );
      dispatch(setError(message));
      if (error.response?.status === 401) {
        localStorage.removeItem("JWT_TOKEN");
        dispatch(logout());
      }
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutUser = async () => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const { data } = await API.post(`/auth/logout`);
      localStorage.removeItem("JWT_TOKEN");
      dispatch(logout());
      return { success: data.success, message: data.message };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      console.error(`Error, while logging out user: ${error.message}`);
      dispatch(setError(message));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { userAuth, logoutUser };
};

export default useAuthAPI;
