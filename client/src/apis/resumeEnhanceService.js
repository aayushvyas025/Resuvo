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

  return {...apiError, uploadEnhanceResume}
};

export default useAIEnhancement 