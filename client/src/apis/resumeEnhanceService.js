import { useState } from "react";
import pdfToText from "react-pdftotext";
import API from "../config/apiConfig";

const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong while processing your request"
  );
};

const useAIEnhancement = () => {
  const [apiError, setApiError] = useState({
    loading: false,
    error: null,
  });

  const uploadEnhanceResume = async (token, title, resume) => {
    if (!resume) {
      throw new Error("Resume required to upload");
    }
    setApiError({ loading: true, error: null });
    try {
      const resumeText = await pdfToText(resume);
      const { data } = await API.post(
        "/enhance/resume/upload",
        {
          title,
          resumeText,
        },
        {
          headers: {
            Authorization: token,
          },
        },
      );
      return {
        success: data.success,
        message: data.message,
        enhanceResumeId: data.resumeId,
      };
    } catch (error) {
      console.error(`Error, while uploading resume: ${error.message}`);
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
    }
  };

  const enhanceResumeProfSum = async (token, content) => {
    if (!content) {
      throw new Error("Professional summary required");
    }
    setApiError({ loading: true, error: null });
    try {
      const { data } = await API.post(
        "enhance/resume/professional-summary",
        { userContent: content },
        {
          headers: {
            Authorization: token,
          },
        },
      );
      return {
        success: data.success,
        message: data.message,
        enhanceProfessionalSummary: data.enhanceProfessionalSummary,
      };
    } catch (error) {
      console.error(
        `Error while enhance professional summary with AI: ${error.message}`,
      );
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
    } finally {
      setApiError((state) => ({ ...state, loading: false }));
    }
  };

  const enhanceResumeJobDes = async (token, content) => {
    if (!content) {
      throw new Error("Job Description required");
    }

    setApiError({ loading: true, error: null });

    try {
      const { data } = await API.post(
        `/enhance/resume/job-description`,
        { userContent: content },
        {
          headers: {
            Authorization: token,
          },
        },
      );

      return {
        success: data.success,
        message: data.message,
        enhanceJobDescription: data.enhanceJobDescription,
      };
    } catch (error) {
      console.error(
        `Error while enhance professional summary with AI: ${error.message}`,
      );
      setApiError((state) => ({ ...state, error: getErrorMessage(error) }));
      throw error;
    } finally {
      setApiError((state) => ({ ...state, loading: false }));
    }
  };

  return {
    ...apiError,
    uploadEnhanceResume,
    enhanceResumeProfSum,
    enhanceResumeJobDes,
  };
};

export default useAIEnhancement;
