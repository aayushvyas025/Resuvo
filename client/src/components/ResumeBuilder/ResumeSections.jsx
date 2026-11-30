import EducationForm from "../Form/EducationForm";
import PersonalInfoForm from "../Form/PersonalInfoForm";
import ProfessionalSummaryForm from "../Form/ProfessionalSummaryForm";
import ProjectSectionForm from "../Form/ProjectSectionForm";
import SkillsSectionForm from "../Form/SkillsSectionForm";
import UserExperienceForm from "../Form/UserExperienceForm";

function ResumeSections({
  section,
  data,
  handleChangeResumeData,
  removeBackground,
  handleRemoveBackground,
}) {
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
      <button className="bg-gradient-to-br from-indigo-100 to-indigo-200 ring-indigo-300 text-indigo-600 ring hover:ring-indigo-400 transition-all rounded-md px-6 py-2 mt-6 text-sm">
        Save Changes
      </button>
    </div>
  );
}

export default ResumeSections;
