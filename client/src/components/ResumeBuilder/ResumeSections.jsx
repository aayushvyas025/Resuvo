import { useParams } from "react-router-dom";
import EducationForm from "../Form/EducationForm";
import PersonalInfoForm from "../Form/PersonalInfoForm";
import ProfessionalSummaryForm from "../Form/ProfessionalSummaryForm";
import ProjectSectionForm from "../Form/ProjectSectionForm";
import SkillsSectionForm from "../Form/SkillsSectionForm";
import UserExperienceForm from "../Form/UserExperienceForm";
import { useSelector } from "react-redux";
import useResumeAPI from "../../apis/resumeService";
import toast from "react-hot-toast";

function ResumeSections({
  section,
  data,
  handleChangeResumeData,
  removeBackground,
  handleRemoveBackground,
}) {
  const { token } = useSelector((state) => state.auth);
  const { id } = useParams();
  const { updateResume } = useResumeAPI();

  const createFormData = (resumeId, resumeData) => {
    const updatedResumeData = structuredClone(resumeData);
    // remove image from updatedResume Data
    // if (typeof updatedResumeData.personal_info.image === "object") {
    //   delete updatedResumeData.personal_info.image;
    // }

    const image = updatedResumeData.personal_info.image;

    // Remove File object before JSON serialization
    if (image instanceof File) {
      delete updatedResumeData.personal_info.image;
    }

    const formData = new FormData();
    formData.append("id", resumeId);
    formData.append("resumeData", JSON.stringify(updatedResumeData));
    // removeBackground && formData.append("removeBackground", "yes");
    // typeof resumeData.personal_info.image === "object" &&
    //   formData.append("image", resumeData.personal_info.image);
    formData.append("removeBackground", String(removeBackground));

    // Upload only newly selected image
    if (image instanceof File) {
      formData.append("image", image);
    }

    return formData;
  };

  const handleSaveResumeData = async () => {
    try {
      const resumeData = createFormData(id, data);
      const { success, message, updatedResume } = await updateResume(
        token,
        resumeData,
      );
      if (!success) {
        toast.error(message);
      }
      handleChangeResumeData(updatedResume);
      toast.success("Changes saved Successfully");
    } catch (error) {
      console.error(`Error, while updating resume field: ${error.message}`);
    }
  };

  return (
    <div className="space-y-6">
      {section.id === "personal" && (
        <PersonalInfoForm
          data={data.personal_info}
          onChange={(data) =>
            handleChangeResumeData((prev) => ({ ...prev, personal_info: data }))
          }
          removeBackground={removeBackground}
          setRemoveBackground={handleRemoveBackground}
        />
      )}
      {section.id === "summary" && (
        <ProfessionalSummaryForm
          data={data.professional_summary}
          onChange={(data) =>
            handleChangeResumeData((prev) => ({
              ...prev,
              professional_summary: data,
            }))
          }
        />
      )}

      {section.id === "experience" && (
        <UserExperienceForm
          data={data.experience}
          onChange={(data) =>
            handleChangeResumeData((prev) => ({ ...prev, experience: data }))
          }
        />
      )}

      {section.id === "education" && (
        <EducationForm
          data={data.education}
          onChange={(data) =>
            handleChangeResumeData((prev) => ({ ...prev, education: data }))
          }
        />
      )}

      {section.id === "projects" && (
        <ProjectSectionForm
          data={data.project}
          onChange={(data) =>
            handleChangeResumeData((prev) => ({ ...prev, project: data }))
          }
        />
      )}
      {section.id === "skills" && (
        <SkillsSectionForm
          data={data.skills}
          onChange={(data) =>
            handleChangeResumeData((prev) => ({ ...prev, skills: data }))
          }
        />
      )}
      <button
        className="bg-gradient-to-br from-indigo-100 to-indigo-200 ring-indigo-300 text-indigo-600 ring hover:ring-indigo-400 transition-all rounded-md px-6 py-2 mt-6 text-sm"
        onClick={handleSaveResumeData}
      >
        Save Changes
      </button>
    </div>
  );
}

export default ResumeSections;
