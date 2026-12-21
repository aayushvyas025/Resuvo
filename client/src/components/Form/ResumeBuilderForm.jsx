import { XIcon } from "lucide-react";
import ResumeUploadInput from "../helpers/ResumeUploadInput";

function ResumeBuilderForm({
  modalTitle,
  submitLabel,
  resumeTitle,
  onTitleChange,
  onSubmit,
  onClose,
  isUploadMode,
  onFileChange,
  resumeFile,
  disabled
}) {
  return (
    <form
    noValidate
      onSubmit={onSubmit}
      onClick={onClose}
      className="fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center"
    >
      <div
        className="relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6 "
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">{modalTitle}</h2>
        <input
          value={resumeTitle}
          type="text"
          placeholder="Enter Resume Title"
          className="w-full px-4 py-2 mb-4 focus:border-indigo-600 ring-indigo-600"
          onChange={onTitleChange}
          required
        />
        {isUploadMode && (
          <ResumeUploadInput name={resumeFile?.name} onChange={onFileChange} />
        )}
        <button className="text-center w-full text-white bg-indigo-400 p-2 rounded-md hover:bg-indigo-600" disabled={disabled}>
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 text-slate-400 transition-colors hover:text-slate-600"
        >
          <XIcon size={20} />
        </button>
      </div>
    </form>
  );
}

export default ResumeBuilderForm;
