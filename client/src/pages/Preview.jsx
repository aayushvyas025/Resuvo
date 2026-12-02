import { Suspense, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { dummyResumeData } from "../constant/content";
import ResumeLoader from "../components/helpers/ResumeLoader";

function Preview() {
  const [resume, setResume] = useState(null);
  const { id } = useParams();

  async function renderResume() {
    setResume(dummyResumeData.find((resume) => resume._id === id || null));
  }

  useEffect(() => {
    renderResume();
  }, []);



  return <Suspense>Preview

       <ResumeLoader />
  </Suspense>;
}

export default Preview;
