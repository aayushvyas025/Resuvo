import { GraduationCap, Trash2 } from "lucide-react";
import FormSectionHeader from "../helpers/FormSectionHeader";
import ResumeFormTemplate from "../helpers/ResumeFormTemplate";

function EducationForm({ data, onChange }) {
  function addEducation() {
    const newEducationData = {
      institution: "",
      degree: "",
      field: "",
      graduation_date: "",
      gpa: "",
    };

    onChange([...data, newEducationData]);
  }

  function updateEducation(index, field, value) {
    const updateEduData = [...data];
    updateEduData[index] = { ...updateEduData[index], [field]: value };
    onChange(updateEduData);
  }

  function removeEducation(index) {
    const updatedEducation = data.map((_, idx) => idx !== index);
    onChange(updatedEducation);
  }

  console.log(data);

  return (
    <div className="space-y-6">
      <FormSectionHeader
        title={"Education"}
        subtitle={"Add your education details"}
        icon={GraduationCap}
        btn={"Add Education"}
        onClick={addEducation}
      />
      {data.length === 0 ? (
        <ResumeFormTemplate
          title={"No Education added yet"}
          subtitle={'Click "Add Education" to get started'}
          icon={GraduationCap}
        />
      ) : (
        <div className="space-y-4">
          {data.map((education, idx) => {
            return (
              <div
                key={idx}
                className="p-4 border border-gray-200 rounded-lg space-y-3"
              >
                <div className="flex justify-between items-start">
                  <h4>Education #{idx + 1}</h4>
                  <button
                    onClick={() => removeEducation(idx)}
                    className="text-red-500 hover:text-red-700 transition-colors hover:bg-slate-200 rounded-full p-2"
                  >
                    <Trash2 className="size-5" />
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={education.institution || ""}
                    placeholder="Institution Name"
                    className="px-3 py-2 text-sm"
                    onChange={(e) =>
                      updateEducation(idx, "institution", e.target.value)
                    }
                  />
                  <input
                    type="text"
                    value={education.degree || ""}
                    placeholder="Degree (e.g., Bachelor's, Master's"
                    className="px-3 py-2 text-sm"
                    onChange={(e) =>
                      updateEducation(idx, "degree", e.target.value)
                    }
                  />
                  <input
                    type="text"
                    value={education.field || ""}
                    placeholder="Field of Study"
                    className="px-3 py-2 text-sm"
                    onChange={(e) =>
                      updateEducation(idx, "field", e.target.value)
                    }
                  />
                  <input
                    type="month"
                    value={education.graduation_date || ""}
                    className="px-3 py-2 text-sm"
                    onChange={(e) =>
                      updateExperience(idx, "graduation_date", e.target.value)
                    }
                  />
                    <input
                    type="text"
                    value={education.gpa || ""}
                    placeholder="GPA (Optional)"
                    className="px-3 py-2 text-sm"
                    onChange={(e) =>
                      updateEducation(idx, "gpa", e.target.value)
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default EducationForm;
