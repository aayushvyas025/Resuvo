import { useState } from "react";
import API from "../config/apiConfig";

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

  const getResumeById = async (token, resumeId) => {
    setApiError({ loading: true, error: null });
    try {
      const { data } = await API.get(`/resume/${resumeId}`, {
        headers: {
          Authorization: token,
        },
      });

      if (!data.resume) {
        throw new Error(data.message || "Failed to get resume");
      }

      return {
        success: data.success,
        message: data.message,
        resume: data.resume,
      };
    } catch (error) {
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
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

  const deleteResume = async (token, resumeId) => {
    setApiError({ loading: true, error: null });
    try {
      const { data } = await API.delete(`/resume/delete/${resumeId}`, {
        headers: {
          Authorization: token,
        },
      });

      if (!data.success) {
        throw new Error(data.message || "Failed to delete resume");
      }

      return { success: data.success, message: data.message };
    } catch (error) {
      console.error(`Error, while deleting resume: ${error.message}`);
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  const getPublicResumeById = async (token, resumeId) => {
    setApiError({ loading: true, error: null });
    try {
      const { data } = await API.get(`/resume/public/${resumeId}`, {
        headers: {
          Authorization: token,
        },
      });
      if (!data.success || !data.resume) {
        throw new Error(data.message || "Failed to get resume");
      }

      return {
        success: data.success,
        message: data.message,
        resume: data.resume,
      };
    } catch (error) {
      console.error(`Error, while get public resume flag: ${error.message}`);
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
    } finally {
      setApiError((state) => ({
        ...state,
        loading: false,
      }));
    }
  };

  const updateResume = async (token, resumeData = {}) => {
    setApiError({ loading: true, error: null });
    try {
      const { data } = await API.put(`/resume/update`, resumeData, {
        headers: {
          Authorization: token,
        },
      });
      if (!data.updatedResume) {
        throw new Error(data.message || "Failed to update resume");
      }

      return {
        success: data.success,
        message: data.message,
        updatedResume: data.updatedResume,
      };
    } catch (error) {
      console.error(`Error, while updating resume: ${error.message}`);
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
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
    ...apiError,
  };
};

export default useResumeAPI;
