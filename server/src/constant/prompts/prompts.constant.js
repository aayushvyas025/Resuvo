export const resumeEnhancePrompts = Object.freeze({
  professionalSummary: `You are an expert in resume writing. Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentences also highlighting key skills, experience, and career objectives. Make it compelling and ATS Friendly. and only return text no options or anything else.`,
  jobDescription: `You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only 1-2 sentences also highlighting key responsibilities and achievements. Use a action verb and quantifiable results where possible. Make it ATS Friendly. and only return text no options or anything else.`,
  resumeUpload: `You are an expert AI Agent to extract data from resume`,
  userResumePrompt: (
    resumeData,
  ) => `extract data from this resume: ${resumeData}. Provide data in the following JSON format with no additional text before or after: 
   {
    professional_summary: {
      type: String,
      default: "",
      trim: true,
    },
    skills: [{ type: String }],
    personal_info: {
      full_name: {
        type: String,
        default: "",
        trim: true,
      },
      email: {
        type: String,
        default: "",
        trim: true,
      },
      phone: {
        type: String,
        default: "",
        trim: true,
      },
      location: {
        type: String,
        default: "",
        trim: true,
      },
      linkedin: { type: String, default: "", trim: true },
      website: { type: String, default: "", trim: true },
      profession: { type: String, default: "", trim: true },
      image: {
        type: String,
        default: "",
        trim: true,
      },
    },
    experience: [
      {
        company: {
          type: String,
          default: "",
          trim: true,
        },
        position: { type: String, default: "", trim: true },
        start_date: { type: String, default: "", trim: true },
        end_date: { type: String, default: "", trim: true },
        description: { type: String, default: "", trim: true },
        is_current: { type: Boolean, default: false },
      },
    ],
    education: [
      {
        institution: { type: String, default: "", trim: true },
        degree: { type: String, default: "", trim: true },
        field: { type: String, default: "", trim: true },
        graduation_date: { type: String, default: "", trim: true },
        gpa: { type: String, default: "", trim: true },
      },
    ],
    project: [
      {
        name: { type: String, default: "", trim: true },
        type: { type: String, default: "", trim: true },
        description: { type: String, default: "", trim: true },
      },
    ]
    }
  `,
});
