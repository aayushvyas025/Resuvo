import { Plus, SquareArrowUpIcon, Trash2 } from "lucide-react";
import FormSectionHeader from "../helpers/FormSectionHeader";
import ResumeFormTemplate from "../helpers/ResumeFormTemplate";
import ResumeTextArea from "../helpers/ResumeTextArea";

function ProjectSectionForm({ data, onChange }) {
  function addProject() {
    const newProject = {
      description: "",
      name: "",
      type: "",
    };

    onChange([...data, newProject]);
  }

  function updateProject(index, field, value) {
    const projectUpdated = [...data];
    projectUpdated[index] = { ...projectUpdated[index], [field]: value };
    onChange(projectUpdated);
  }

  function removeProject(index) {
    const updatedProjects = data.filter((_, idx) => idx !== index);
    onChange(updatedProjects);
  }

  return (
    <div className="space-y-6 mt-6">
      <FormSectionHeader
        title={"Projects"}
        subtitle={"Add your projects"}
        icon={Plus}
        btn={"Add Projects"}
        onClick={addProject}
      />

      {data.length === 0 ? (
        <ResumeFormTemplate
          title={"No Projects added yet"}
          subtitle={'Click "Add Project" to get started'}
          icon={SquareArrowUpIcon}
        />
      ) : (
        <div className="space-y-4">
          {data.map((project, idx) => (
            <div
              key={idx}
              className="p-4 border border-gray-200 rounded-lg space-y-3"
            >
              <div className="flex justify-between item-start">
                <h4>Project {idx + 1}</h4>
                <button
                  onClick={() => removeProject(idx)}
                  className="text-red-500 hover:text-red-700 transition-colors hover:bg-slate-200 rounded-full p-2"
                >
                  <Trash2 className="size-5" />
                </button>
              </div>
              <div className="grid gap-3">
                <input
                  type="text"
                  value={project.name || ""}
                  placeholder="Project Name"
                  className="px-3 py-2 text-sm rounded-lg"
                  onChange={(e) => updateProject(idx, "name", e.target.value)}
                />
                <input
                  type="text"
                  value={project.type || ""}
                  placeholder="Project Type"
                  className="px-3 py-2 text-sm rounded-lg"
                  onChange={(e) => updateProject(idx, "type", e.target.value)}
                />
              </div>
              <textarea
                rows={4}
                value={project.description || ""}
                onChange={(e) =>
                  updateProject(idx, "description", e.target.value)
                }
                className="w-full px-3 py-2 text-sm rounded-lg resize-none"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectSectionForm;
