import { useState } from "react";
import FormSectionHeader from "../helpers/FormSectionHeader";
import { Plus, WandSparkles, X } from "lucide-react";
import ResumeFormTemplate from "../helpers/ResumeFormTemplate";

function SkillsSectionForm({ data, onChange }) {
  const [newSkill, setNewSkill] = useState("");
  function addNewSkill() {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  }

  function removeSkill(index) {
    const updatedSkill = data.filter((_, idx) => idx !== index);
    console.log(updatedSkill);
    onChange(updatedSkill);
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addNewSkill();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
          Skills
        </h3>
        <p className="text-sm text-gray-900">
          Add your technical and soft skills
        </p>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter a skill (e.g., JavaScript, Project Management)"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyPress}
          className="flex-1 px-3 py-2 text-sm"
        />
        <button
          onClick={addNewSkill}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="size-4" />
          Add{" "}
        </button>
      </div>
      {data.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {data.map((skill, idx) => (
            <span
              key={idx}
              className="flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm"
            >
              {" "}
              {skill}{" "}
              <button onClick={() => removeSkill(idx)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <ResumeFormTemplate
          title={"No skills Added Yet"}
          subtitle={"Add your technical and soft skills above."}
          icon={WandSparkles}
        />
      )}
      <div className="bg-indigo-50 p-3 rounded-lg">
        <p className="text-sm text-indigo-800"> 
            <strong>Tip: </strong>
          Add 8-12 relevant skills. Include both technical skills (programming
          languages, tools) and soft skills (leadership, communication).
        </p>
      </div>
    </div>
  );
}

export default SkillsSectionForm;
