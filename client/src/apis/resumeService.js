import API from "../config/apiConfig";
import { useState } from "react";

const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong while processing your request"
  );
};

const useResumeAPI = () => {
  const [apiError, setApiError] = useState({
    loading: false,
    error: null,
  });

  const getResumeById = async () => {
    setApiError({ loading: true, error: null });
    try {
    } catch (error) {
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  const createResume = async (token, title) => {
    if (typeof title !== "string" || !title.trim()) {
      throw new Error("Resume title required");
    }
    setApiError({ loading: true, error: null });

    try {
      const { data } = await API.post(
        "/resume/create",
        { title },
        {
          headers: {
            Authorization: token,
          },
        },
      ); 

      console.log("Complete API response:", data);
console.log("Success:", data.success);
console.log("New Resume:", data.newResume);

      if (!data.success || !data.newResume) {
        throw new Error(data.message || "New Resume not created");
      }

      return {
        success: data.success,
        message: data.message,
        newResume: data.newResume,
      };
    } catch (error) {
      console.error(`Error while creating resume: ${error.message}`);
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  const deleteResume = async () => {
    setApiError({ loading: true, error: null });
    try {
    } catch (error) {
      const message = "";
      setApiError((state) => ({ ...state, error:getErrorMessage(error) }));
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  const getPublicResumeById = async () => {
    setApiError({ loading: true, error: null });
    try {
    } catch (error) {
      const message = "";
      setApiError((state) => ({ ...state, error:getErrorMessage(error)}));
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  const updateResume = async () => {
    setApiError({ loading: true, error: null });
    try {
    } catch (error) {
      const message = "";
      setApiError((state) => ({ ...state, error:getErrorMessage(error)}));
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  return {
    createResume,
    deleteResume,
    getResumeById,
    updateResume,
    getPublicResumeById,
    apiError,
  };
};

export default useResumeAPI;
