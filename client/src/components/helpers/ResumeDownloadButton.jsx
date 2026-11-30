import { Download } from "lucide-react";

function ResumeDownloadButton({onClick}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-600 rounded-lg ring-indigo-300 hover:ring transition-colors"
    >
      <Download className="size-4" /> Download
    </button>
  );
}

export default ResumeDownloadButton;
