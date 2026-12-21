import { PlusIcon, UploadCloudIcon } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import DashboardGreeting from "../components/Dashboard/DashboardGreeting";
import DashboardActionBtn from "../components/Dashboard/DashboardActionBtn";
import HorizontalRule from "../components/helpers/HorizontalRule";
import { resumesThemeColor } from "../constant/content";
import UsersResumeChip from "../components/helpers/UsersResumeChip";
import { useNavigate } from "react-router-dom";
import ResumeBuilderForm from "../components/Form/ResumeBuilderForm";
import DeleteResumeModal from "../components/helpers/DeleteResumeModal";
import DashboardSkeleton from "../components/skeletons/DashboardSkeleton";
import { useSelector } from "react-redux";
import useResumeAPI from "../apis/resumeService";
import toast from "react-hot-toast";
import useAIEnhancement from "../apis/resumeEnhanceService";
import useUserAPI from "../apis/userService";

function Dashboard() {
  const [allResumes, setAllResumes] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [resumeTitle, setResumeTitle] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [selectResumeId, setSelectResumeId] = useState(null);
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const { createResume, deleteResume, updateResume } = useResumeAPI();
  const { uploadEnhanceResume, loading: enhanceLoading } = useAIEnhancement();
  const { getAllResumes } = useUserAPI();
  const handleFetchResumes = async () => {
    try {
      const { success, message, resumes } = await getAllResumes(token);
      if (!success) {
        toast.error(message);
      }
      setAllResumes(resumes);
    } catch (error) {
      console.error(`Error, while fetching resumes: ${error.message}`);
    }
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setResumeTitle("");
    setResumeFile(null);
    setSelectResumeId(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      // show validation error
      toast.error("PDF File required");
      return;
    }

    setResumeFile(file);
  };

  async function handleCreateResume(e) {
    e.preventDefault();
    if (!resumeTitle) {
      toast.error("Resume Title required");
      return;
    }
    try {
      const { success, newResume, message } = await createResume(
        token,
        resumeTitle,
      );

      if (!success) {
        toast.error(message);
        return;
      }

      setAllResumes([...allResumes, newResume]);
      handleCloseModal();
      navigate(`/app/builder/${newResume._id}`);
    } catch (error) {
      console.error(`Error while creating resume: ${error.message}`);
    }
  }

  async function handleUploadResume(e) {
    e.preventDefault();
    if (!resumeFile) {
      toast.error("Resume required to upload");
      return;
    }
    if (!resumeTitle) {
      toast.error("Resume Title required");
      return;
    }

    try {
      const { success, message, enhanceResumeId } = await uploadEnhanceResume(
        token,
        resumeTitle,
        resumeFile,
      );

      if (!success) {
        toast.error(message);
        return;
      }
      handleCloseModal();
      navigate(`/app/builder/${enhanceResumeId}`);
    } catch (error) {
      console.error(`Error while uploading new resume: ${error.message}`);
    }
  }

  async function handleEditResume(e) {
    e.preventDefault();
    try {
      const { success, message, updatedResume } = await updateResume(token, {
        id: selectResumeId,
        resumeData: JSON.stringify({
          title: resumeTitle,
        }),
      });

      if (!success) {
        toast.error(message);
      }
      setAllResumes(
        allResumes.map((resume) =>
          resume._id === selectResumeId ? { ...resume, resumeTitle } : resume,
        ),
      );

      handleCloseModal();
      navigate(`/app/builder/${updatedResume._id}`);
    } catch (error) {
      console.error(`Error, while updating resume: ${error.message}`);
    }
  }

  async function handleDeleteResume(resumeId) {
    try {
      const { success, message } = await deleteResume(token, resumeId);

      if (!success) {
        toast.error(message);
      }
      toast.success(message);
      setAllResumes((prev) => prev.filter((resume) => resume._id !== resumeId));
      handleCloseModal();
    } catch (error) {
      console.error(`Error, while deleting resume: ${error.message}`);
    }
  }

  useEffect(() => {
    handleFetchResumes();
  }, []);

  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <main>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <DashboardGreeting username={"Aayush Vyas"} />
          <div className="flex gap-4">
            <DashboardActionBtn
              icon={PlusIcon}
              text={"Create Resume"}
              onClick={() => setActiveModal("create")}
            />
            <DashboardActionBtn
              icon={UploadCloudIcon}
              text={"Upload Resume"}
              onClick={() => setActiveModal("upload")}
            />
          </div>
          <HorizontalRule style={"border-slate-300 my-6 sm:w-[305px]"} />
          <div className="grid grid-cols-2 sm:flex flex-wrap gap-4">
            {allResumes.map((resume, idx) => {
              const baseColor =
                resumesThemeColor[idx % resumesThemeColor.length];
              return (
                <UsersResumeChip
                  key={resume._id}
                  baseColor={baseColor}
                  title={resume.title}
                  updatedAt={resume.updatedAt}
                  href={`builder/${resume._id}`}
                  handleEdit={() => {
                    setActiveModal("edit");
                    setSelectResumeId(resume._id);
                    setResumeTitle(resume.title);
                  }}
                  handleDelete={() => {
                    setActiveModal("delete");
                    setSelectResumeId(resume._id);
                  }}
                />
              );
            })}
          </div>
        </div>
        {activeModal && (
          <ResumeBuilderForm
            modalTitle={
              activeModal === "create"
                ? "Create A Resume"
                : activeModal === "upload"
                  ? "Upload A Resume"
                  : "Edit A Resume"
            }
            submitLabel={
              activeModal === "create"
                ? "Create"
                : activeModal === "upload"
                  ? enhanceLoading
                    ? "Uploading..."
                    : "Upload"
                  : "Edit"
            }
            resumeTitle={resumeTitle}
            onTitleChange={(e) => setResumeTitle(e.target.value)}
            onSubmit={
              activeModal === "create"
                ? handleCreateResume
                : activeModal === "upload"
                  ? handleUploadResume
                  : handleEditResume
            }
            onClose={handleCloseModal}
            isUploadMode={activeModal === "upload"}
            resumeFile={resumeFile}
            onFileChange={handleFileChange}
            disabled={enhanceLoading}
          />
        )}
        {activeModal === "delete" && (
          <DeleteResumeModal
            closeModal={() => setActiveModal(null)}
            handleDeleteResume={() => handleDeleteResume(selectResumeId)}
          />
        )}
      </main>
    </Suspense>
  );
}

export default Dashboard;
