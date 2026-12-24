import { Loader2, Sparkles } from "lucide-react";
import ResumeTextArea from "../helpers/ResumeTextArea";
import FormSectionHeader from "../helpers/FormSectionHeader";
import { useSelector } from "react-redux";
import useAIEnhancement from "../../apis/resumeEnhanceService";
import toast from "react-hot-toast";

function ProfessionalSummaryForm({ data, onChange, handleChangeResumeData }) {
  const { token } = useSelector((state) => state.auth);
  const { enhanceResumeProfSum, loading } = useAIEnhancement();
  const handlePrompt = async () => {
    try {
      const prompt = `enhance my professional summary ${data}`;
      const { success, message, enhanceProfessionalSummary } =
        await enhanceResumeProfSum(token, prompt);
      if (!success) {
        toast.error(message);
        return;
      }
      toast.success(message);
      handleChangeResumeData((prev) => ({
        ...prev,
        professional_summary: enhanceProfessionalSummary,
      }));
    } catch (error) {
      console.error(
        `Error while generating professional summary: ${error.message}`,
      );
    }
  };

  return (
    <div className="space-y-4">
      <FormSectionHeader
        title={"Professional Summary"}
        subtitle={"Add summary for your resume here"}
        icon={Sparkles}
        onClick={handlePrompt}
        btn={
          loading ? (
            <>
              <Loader2 className="h-3 w-3 animate-spin" /> Enhancing
            </>
          ) : (
            "AI Enhance"
          )
        }
        disabled={loading}
      />
      <ResumeTextArea
        value={data || ""}
        onChange={(e) => onChange(e.target.value)}
        instructions={
          "Tip: Keep it concise (3-4 sentences) and focus on your most relevant achievements and skills."
        }
      />
    </div>
  );
}

export default ProfessionalSummaryForm;
