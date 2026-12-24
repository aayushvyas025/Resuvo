import { Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { dummyResumeData } from "../constant/content";
import ResumeLoader from "../components/helpers/ResumeLoader";
import ResumePreview from "../components/ResumeBuilder/ResumePreview";
import { ArrowLeftIcon } from "lucide-react";
import PreviewSkeleton from "../components/skeletons/PreviewSkeleton";
import useResumeAPI from "../apis/resumeService";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

function Preview() {
  const [resume, setResume] = useState(null);
  const { id } = useParams();
  const { token } = useSelector((state) => state.auth);
  const { getPublicResumeById, loading } = useResumeAPI();

  async function renderResume() {
    try {
      const { success, message, resume } = await getPublicResumeById(token, id);
      if (!success) {
        toast.error(message);
      }
      setResume(resume);
    } catch (error) {
      console.error(`Error while fetching public resume: ${error.message}`);
    }
  }

  useEffect(() => {
    renderResume();
  }, []);

  return (
    <Suspense fallback={<PreviewSkeleton />}>
      {resume ? (
        <div className="bg-slate-100">
          <div className="max-w-3xl mx-auto py-10">
            <ResumePreview
              data={resume}
              template={resume.template}
              accentColor={resume.accent_color}
              classes="py-4 bg-white"
            />
          </div>
        </div>
      ) : (
        <div>
          {loading ? (
            <ResumeLoader />
          ) : (
            <div className="flex flex-col items-center justify-center h-screen">
              <p className="text-center text-6xl text-indigo-400 font-medium">
                Resume not found
              </p>
              <Link
                to="/"
                className="mt-6 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl p-3 m-1 ring-offset-1 ring-1 ring-indigo-400 flex items-center transition-colors"
              >
                <ArrowLeftIcon className="mr-2 size-4" /> go to home page
              </Link>
            </div>
          )}
        </div>
      )}
    </Suspense>
  );
}

export default Preview;
