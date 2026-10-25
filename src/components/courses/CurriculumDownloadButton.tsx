"use client";

import { useState } from "react";
import { Download, X, CheckCircle2, Loader2, FileText } from "lucide-react";

export interface CurriculumFile {
  file: string;
  filename: string;
  courseName: string;
}

export const COURSE_CURRICULUM_FILES: Record<string, CurriculumFile> = {
  "devops": {
    file: "/curriculum/Groots_DevOps_DevSecOps_AWS_90Days.docx",
    filename: "Groots_DevOps_DevSecOps_AWS_90Days.docx",
    courseName: "DevSecOps Mastery Track",
  },
  "data-analytics": {
    file: "/curriculum/Groots_Data_Analytics_60Days.docx",
    filename: "Groots_Data_Analytics_60Days.docx",
    courseName: "Data Analytics for Freshers",
  },
  "data-science": {
    file: "/curriculum/Groots_Data_Science.docx",
    filename: "Groots_Data_Science.docx",
    courseName: "Data Science & AI (DSP Track)",
  },
  "business-analyst": {
    file: "/curriculum/Groots_Business_Analyst.docx",
    filename: "Groots_Business_Analyst.docx",
    courseName: "Business Analyst Job-Ready Program",
  },
  "generative-ai-azure": {
    file: "/curriculum/Groots_Generative_AI.docx",
    filename: "Groots_Generative_AI.docx",
    courseName: "Generative AI & Azure AI Engineering",
  },
  "etl-testing": {
    file: "/curriculum/Groots_ETL_Testing_45Days.docx",
    filename: "Groots_ETL_Testing_45Days.docx",
    courseName: "ETL Testing & Data Warehouse QA",
  },
  "power-bi": {
    file: "/curriculum/Groots_SQL_PowerBI_100Days.docx",
    filename: "Groots_SQL_PowerBI_100Days.docx",
    courseName: "Power BI Developer Mastery Track",
  },
  "software-testing": {
    file: "/curriculum/Groots_Software_Testing.docx",
    filename: "Groots_Software_Testing.docx",
    courseName: "Software Testing: Manual, Playwright & API Automation",
  },
  "sql-in-30-days": {
    file: "/curriculum/Groots_SQL_30Days.docx",
    filename: "Groots_SQL_30Days.docx",
    courseName: "SQL in 30 Days: Zero to Database Mastery",
  },
};

const CODE_MAP: Record<string, string> = {
  "GR-DEV-2026": "devops",
  "GR-DA-2026": "data-analytics",
  "GR-DS-2026": "data-science",
  "GR-BA-37D": "business-analyst",
  "GR-GENAI-90": "generative-ai-azure",
  "GR-ETL-45": "etl-testing",
  "GR-PBI-80": "power-bi",
  "GR-QA-PW": "software-testing",
  "GR-SQL-30D": "sql-in-30-days",
};

export function resolveCurriculum(
  slug?: string,
  code?: string,
  name?: string
): CurriculumFile {
  const normSlug = (slug || "").toLowerCase().trim();
  if (normSlug && COURSE_CURRICULUM_FILES[normSlug]) {
    return COURSE_CURRICULUM_FILES[normSlug];
  }

  const normCode = (code || "").toUpperCase().trim();
  if (normCode && CODE_MAP[normCode]) {
    return COURSE_CURRICULUM_FILES[CODE_MAP[normCode]];
  }

  const text = `${slug || ""} ${code || ""} ${name || ""}`.toLowerCase();
  if (text.includes("devops") || text.includes("devsecops")) {
    return COURSE_CURRICULUM_FILES["devops"];
  }
  if (text.includes("power-bi") || text.includes("power bi") || text.includes("powerbi")) {
    return COURSE_CURRICULUM_FILES["power-bi"];
  }
  if (text.includes("sql") && (text.includes("30") || text.includes("mastery"))) {
    return COURSE_CURRICULUM_FILES["sql-in-30-days"];
  }
  if (text.includes("etl")) {
    return COURSE_CURRICULUM_FILES["etl-testing"];
  }
  if (text.includes("business") || text.includes("ba")) {
    if (text.includes("data analyst") || text.includes("analytics")) {
      return COURSE_CURRICULUM_FILES["data-analytics"];
    }
    return COURSE_CURRICULUM_FILES["business-analyst"];
  }
  if (text.includes("data analytics") || text.includes("analytics")) {
    return COURSE_CURRICULUM_FILES["data-analytics"];
  }
  if (text.includes("data science") || text.includes("science")) {
    return COURSE_CURRICULUM_FILES["data-science"];
  }
  if (text.includes("gen") || text.includes("azure") || text.includes("generative")) {
    return COURSE_CURRICULUM_FILES["generative-ai-azure"];
  }
  if (
    text.includes("software testing") ||
    text.includes("playwright") ||
    text.includes("automation") ||
    text.includes("qa")
  ) {
    return COURSE_CURRICULUM_FILES["software-testing"];
  }

  // Fallback to the complete zip bundle with all 9 programs
  return {
    file: "/curriculum/Groots_All_Curriculums.zip",
    filename: "Groots_All_Curriculums.zip",
    courseName: name || "Complete 9-Program Curriculum Bundle",
  };
}

type Props = {
  label?: string;
  className?: string;
  variant?: "primary" | "ghost";
  courseSlug?: string;
  courseCode?: string;
  courseName?: string;
};

export function CurriculumDownloadButton({
  label = "Download Detailed Curriculum",
  className = "",
  variant = "primary",
  courseSlug,
  courseCode,
  courseName,
}: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const curriculum = resolveCurriculum(courseSlug, courseCode, courseName);

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = curriculum.file;
    a.download = curriculum.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Light validation.
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[+\d][\d\s-]{7,}$/.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          course: curriculum.courseName || courseName || courseCode || "Curriculum Download",
          source: "curriculum-download",
          metadata: {
            downloadedCurriculum: curriculum.filename,
            courseSlug: courseSlug || undefined,
            courseCode: courseCode || undefined,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to process download request.");
      }
      setSuccess(true);
      triggerDownload();
      // Auto-close after 2.5s.
      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
        setName("");
        setPhone("");
        setEmail("");
      }, 2500);
    } catch (err: any) {
      setError(err.message || "Failed to process download. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === "primary"
            ? `inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 bg-gradient-to-r from-[#32D583] to-[#00B8E6] hover:from-[#0878E8] hover:to-[#32D583] text-white font-bold rounded-xl shadow-lg shadow-[#32D583]/25 hover:shadow-xl transition-all active:scale-[0.98] cursor-pointer ${className}`
            : `inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 border border-slate-300 text-[#071D3A] font-bold rounded-xl bg-white hover:bg-slate-50 hover:border-[#0878E8] transition-all active:scale-[0.98] cursor-pointer ${className}`
        }
      >
        <Download className="h-4 w-4" />
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Download curriculum form"
        >
          <div
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {!success ? (
              <div className="p-6 sm:p-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#0878E8] bg-[#0878E8]/10 mb-2">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Official Curriculum · Word / DOCX</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#071D3A] tracking-tight">
                  Download Curriculum
                </h3>
                <p className="text-sm font-bold text-[#0878E8] mt-1">
                  {curriculum.courseName}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6">
                  Enter your details and <span className="font-semibold text-slate-700">{curriculum.filename}</span> will download instantly.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/60 focus:bg-white focus:outline-hidden focus:border-[#0878E8] focus:ring-4 focus:ring-emerald-500/10 transition-all text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/60 focus:bg-white focus:outline-hidden focus:border-[#0878E8] focus:ring-4 focus:ring-emerald-500/10 transition-all text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/60 focus:bg-white focus:outline-hidden focus:border-[#0878E8] focus:ring-4 focus:ring-emerald-500/10 transition-all text-slate-900"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[48px] py-3.5 px-6 bg-gradient-to-r from-[#32D583] to-[#00B8E6] hover:from-[#0878E8] hover:to-[#32D583] text-white font-bold rounded-xl text-center text-sm sm:text-base transition-all shadow-lg shadow-[#32D583]/25 hover:shadow-xl cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Preparing {curriculum.filename}…
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        Download Curriculum (.docx)
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-slate-400 text-center">
                    We&apos;ll never spam you. Your details are used only to send you the curriculum and a follow-up call.
                  </p>
                </form>
              </div>
            ) : (
              <div className="p-10 sm:p-12 text-center">
                <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#071D3A] tracking-tight">
                  Download started!
                </h3>
                <p className="text-sm font-semibold text-[#0878E8] mt-1">
                  {curriculum.filename}
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Your curriculum document is downloading. We&apos;ll follow up shortly to answer any questions.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

