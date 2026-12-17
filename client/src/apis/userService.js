import { useDispatch } from "react-redux";
import API from "../config/apiConfig";
import {
  login,
  setError,
  setLoading,
  logout,
} from "../store/features/authSlice";

const useUserAPI = () => {
  const dispatch = useDispatch();

  const getUserData = async () => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const token = localStorage.getItem("JWT_TOKEN");

      if (!token) {
        dispatch(logout());
        return null;
      }
      const { data } = await API.get("/users/data", {
        headers: {
          Authorization: token,
        },
      });

      if (!data?.userId) {
        throw new Error("User data not found");
      }

      dispatch(login({ token, user: data.userId }));

      return { success: data.success, message: data.message, user: data.user };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      console.error(`Error, while get user data: ${error.message}`);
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

  const getAllResumes = async() => {
    try {
      
    } catch (error) {
       console.error(`Error, while fetching user resumes: ${error.message}`)
    }finally {

    }
  }

  return { getUserData };
};

export default useUserAPI;
