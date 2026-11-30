import { Share2Icon } from "lucide-react";

function ResumeShareButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-600 rounded-lg ring-indigo-300 hover:ring transition-colors"
    >
      <Share2Icon className="size-4" /> Share
    </button>
  );
}

export default ResumeShareButton;
