import { Briefcase, Sparkles, Trash2, Plus, Loader2 } from "lucide-react";
import FormSectionHeader from "../helpers/FormSectionHeader";
import ResumeFormTemplate from "../helpers/ResumeFormTemplate";
import useAIEnhancement from "../../apis/resumeEnhanceService";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useState } from "react";

function UserExperienceForm({ data, onChange }) {
  const { token } = useSelector((state) => state.auth);
  const { loading, enhanceResumeJobDes } = useAIEnhancement();

  function addExperience() {
    const newExperience = {
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      is_current: false,
    };

    onChange([...data, newExperience]);
  }

  function removeExperience(index) {
    const updatedData = data.filter((_, idx) => idx !== index);
    onChange(updatedData);
  }

  function updateExperience(index, field, value) {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  }

  const handlePrompt = async (idx) => {
    const experience = data[idx];

    if (!experience.description?.trim()) {
      toast.error("Please enter a job description first.");
      return;
    }

    if (!experience.position?.trim() || !experience.company?.trim()) {
      toast.error("Please provide company name and job title.");
      return;
    }

    const prompt = `
    Enhance the following job description for a professional resume.

    Company: ${experience.company}
    Job Title: ${experience.position}
    Original Job Description: ${experience.description}

    Instructions:
    - Improve grammar and clarity.
    - Use strong action verbs.
    - Highlight responsibilities and achievements.
    - Make it ATS-friendly.
    - Do not invent experience or achievements.
    - Return only the enhanced job description.
  `;

    try {
      const { success, message, enhanceJobDescription } =
        await enhanceResumeJobDes(token, prompt);

      if (!success || !enhanceJobDescription) {
        toast.error(message || "Failed to enhance job description.");
        return;
      }

      updateExperience(idx, "description", enhanceJobDescription);

      toast.success("Job description enhanced successfully!");
    } catch (error) {
      console.error("Error while generating job description:", error);
    }
  };

  return (
    <div className="space-y-6">
      <FormSectionHeader
        title=" Professional Experience"
        subtitle={"Add your job experience"}
        icon={Plus}
        btn={"Add Experience"}
        onClick={addExperience}
      />

      {data.length === 0 ? (
        <ResumeFormTemplate
          title={"No Work Experience Added Yet"}
          subtitle={'Click "Add Experience" to get started.'}
          icon={Briefcase}
        />
      ) : (
        <div className="space-y-4">
          {data.map((experience, idx) => (
            <div
              key={idx}
              className="p-4 border border-gray-200 rounded-lg space-y-3"
            >
              <div className="flex justify-between items-center">
                <h4>Experience #{idx + 1}</h4>
                <button
                  onClick={() => removeExperience(idx)}
                  className="text-red-500 hover:text-red-700 transition-colors hover:bg-slate-200 rounded-full p-2"
                >
                  <Trash2 className="size-5" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={experience.company || ""}
                  placeholder="Company Name"
                  className="px-3 py-2 text-sm rounded-lg"
                  onChange={(e) =>
                    updateExperience(idx, "company", e.target.value)
                  }
                />
                <input
                  type="text"
                  value={experience.position || ""}
                  placeholder="Job Title"
                  className="px-3 py-2 text-sm rounded-lg"
                  onChange={(e) =>
                    updateExperience(idx, "position", e.target.value)
                  }
                />

                <input
                  type="month"
                  value={experience.start_date || ""}
                  className="px-3 py-2 text-sm rounded-lg"
                  onChange={(e) =>
                    updateExperience(idx, "start_date", e.target.value)
                  }
                />
                <input
                  type="month"
                  value={experience.end_date || ""}
                  disabled={experience.is_current}
                  className="px-3 py-2 text-sm rounded-lg disabled:bg-gray-100"
                  onChange={(e) =>
                    updateExperience(idx, "end_date", e.target.value)
                  }
                />
                <label className="flex gap-1">
                  <input
                    type="checkbox"
                    checked={experience.is_current || false}
                    onChange={(e) =>
                      updateExperience(
                        idx,
                        "is_current",
                        e.target.checked ? true : false,
                      )
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mx-1 text-sm text-gray-700">
                    Currently working here
                  </span>
                </label>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">
                    Job Description
                  </label>
                  <button
                    onClick={() => handlePrompt(idx)}
                    className="inline-flex items-center gap-2 px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 transition-colors disabled:opacity-50"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    Enhance with AI
                  </button>
                </div>
                <textarea
                  value={experience.description || ""}
                  rows={4}
                  className="w-full text-sm px-3 py-2 rounded-lg resize-none"
                  placeholder="Describe your key responsibilities and achievements..."
                  onChange={(e) =>
                    updateExperience(idx, "description", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserExperienceForm;
