import { useDispatch } from "react-redux";
import API from "../config/apiConfig";
import { login, setError, setLoading } from "../store/features/authSlice";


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

  return { userAuth };
};

export default useAuthAPI;
