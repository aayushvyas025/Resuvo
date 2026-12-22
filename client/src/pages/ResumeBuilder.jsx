import { Suspense, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { resumeSections } from "../constant/content";
import DashboardNavigation from "../components/helpers/DashboardNavigation";
import ProgressBar from "../components/ResumeBuilder/ProgressBar";
import SectionNavigation from "../components/ResumeBuilder/SectionNavigation";
import ResumeSections from "../components/ResumeBuilder/ResumeSections";
import ResumePreview from "../components/ResumeBuilder/ResumePreview";
import ResumeShareButton from "../components/helpers/ResumeShareButton";
import ResumePublicButton from "../components/helpers/ResumePublicButton";
import ResumeDownloadButton from "../components/helpers/ResumeDownloadButton";
import ResumeBuilderSkeleton from "../components/skeletons/ResumeBuilderSkeleton";
import useResumeAPI from "../apis/resumeService";
import toast from "react-hot-toast";

function ResumeBuilder() {
  const [resumeData, setResumeData] = useState({
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#3B82F6",
    public: false,
  });
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);
  const { token } = useSelector((state) => state.auth);
  const { getResumeById, updateResume } = useResumeAPI();
  const activeSection = resumeSections[activeSectionIdx];

  const { id } = useParams();

  async function handleLoadExistResume() {
    try {
      const { success, message, resume } = await getResumeById(token, id);
      if (!success) {
        toast.error(message);
      }
      setResumeData(resume);
      document.title = resume.title;
    } catch (error) {
      console.error(`Error while fetching resume: ${error.message}`);
    }
  }

  async function changeResumeVisibility() {
    try {
      const formData = new FormData();
      formData.append("id", id);
      formData.append(
        "resumeData",
        JSON.stringify({ public: !resumeData.public }),
      );
      const { success, message, updatedResume } = await updateResume(
        token,
        formData,
      );
      if (!success) {
        toast.error(message);
      }

      setResumeData({ ...resumeData, public: !resumeData.public });
      toast.success(
        !updatedResume.public ? "Resume is Private" : "Resume is Public",
      );
    } catch (error) {
      console.error(`Error while updating resume visibility: ${error.message}`);
    }
  }

  function handleShare() {
    const frontendUrl = window.location.href.split("/app/")[0];
    const resumeUrl = frontendUrl + "/preview/" + id;

    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My Resume" });
    } else {
      alert("Share not supported on this browser.");
    }
  }


  function downloadResume() {
    window.print();
  }

  useEffect(() => {
    handleLoadExistResume();
  }, []);

  return (
    <Suspense fallback={<ResumeBuilderSkeleton />}>
      <main>
        <DashboardNavigation />
        <div className="max-w-7xl mx-auto px-4 pb-8">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* left panel: Resume Builder Form */}
            <div className="relative lg:col-span-5 rounded-lg overflow-hidden">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1">
                <ProgressBar
                  width={`${(activeSectionIdx * 100) / (resumeSections.length - 1)}%`}
                />
                <SectionNavigation
                  sectionIndex={activeSectionIdx}
                  handleSectionNavigate={setActiveSectionIdx}
                  sections={resumeSections}
                  resumeData={resumeData}
                  handleChangeTemplate={(template) =>
                    setResumeData((prev) => ({ ...prev, template }))
                  }
                  handleChangeResumeColor={(color) =>
                    setResumeData((prev) => ({ ...prev, accent_color: color }))
                  }
                />
                <ResumeSections
                  section={activeSection}
                  data={resumeData}
                  handleChangeResumeData={setResumeData}
                  removeBackground={removeBackground}
                  handleRemoveBackground={setRemoveBackground}
                />
              </div>
            </div>
            {/* right panel: resume preview */}
            <div className="lg:col-span-7 max-lg:mt-6">
              <div className="relative w-full">
                <div className="absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2">
                  {resumeData.public && (
                    <ResumeShareButton onClick={handleShare} />
                  )}
                  <ResumePublicButton
                    isPublic={resumeData.public}
                    onClick={changeResumeVisibility}
                  />
                  <ResumeDownloadButton onClick={downloadResume} />
                </div>
              </div>
              <ResumePreview
                data={resumeData}
                template={resumeData.template}
                accentColor={resumeData.accent_color}
              />
            </div>
          </div>
        </div>
      </main>
    </Suspense>
  );
}

export default ResumeBuilder;
