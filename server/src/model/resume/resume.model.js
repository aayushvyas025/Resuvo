import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    title: {
      type: String,
      trim: true,
      default: "Untitled Resume",
    },
    public: {
      type: Boolean,
      default: false,
    },
    template: {
      type: String,
      default: "classic",
    },
    accent_color: {
      type: String,
      default: "#3B82F6",
    },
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
    ],
  },
  { timestamps: true, versionKey: false, minimize: false },
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
