import { EyeIcon, EyeOff } from "lucide-react";

function ResumePublicButton({ isPublic, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-600 rounded-lg ring-indigo-300 hover:ring transition-colors"
    >
      {isPublic ? (
        <EyeIcon className={"size-4"} />
      ) : (
        <EyeOff className="size-4" />
      )}
      {isPublic ? "Private" : "Public"}
    </button>
  );
}

export default ResumePublicButton;
