import { useDispatch } from "react-redux";
import API from "../config/apiConfig";
import {
  login,
  setError,
  setLoading,
  logout,
} from "../store/features/authSlice";
import { useState } from "react";

const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong while processing your request"
  );
};

const useUserAPI = () => {
  const [apiError, setApiError] = useState({
    loading: false,
    error: null,
  });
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
      const message = getErrorMessage(error);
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

  const getAllResumes = async (token) => {
    setApiError({ loading: true, error: null });

    try {
      const { data } = await API.get(`/users/resumes`, {
        headers:{
          Authorization:token
        }
      });
      if (!data.success || !Array.isArray(data.resumes)) {
        throw new Error(data.message|| "Unable to fetch resumes");
      }
      return {
        success: data.success,
        message: data.message,
        resumes: data.resumes,
      };
    } catch (error) {
      console.error(`Error, while fetching user resumes: ${error.message}`);
      setApiError((state) => ({ ...state, error: getErrorMessage(error) })); 
      throw error; 
    } finally {
      setApiError((state) => ({ ...state, loading: false }));
    }
  };

  return { getUserData, getAllResumes, ...apiError };
};

export default useUserAPI;
