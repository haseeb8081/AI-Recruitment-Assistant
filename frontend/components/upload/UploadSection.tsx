"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  FileText,
  Briefcase,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import api from "@/services/api";

interface UploadSectionProps {
  setResult: (result: any) => void;
}

export default function UploadSection({
  setResult,
}: UploadSectionProps) {
  const [resume, setResume] = useState<File | null>(null);
  const [jd, setJd] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // Resume Dropzone
  const {
    getRootProps: getResumeRootProps,
    getInputProps: getResumeInputProps,
  } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: false,
    onDrop: (files) => {
      if (files.length > 0) setResume(files[0]);
    },
  });

  // JD Dropzone
  const {
    getRootProps: getJdRootProps,
    getInputProps: getJdInputProps,
  } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: false,
    onDrop: (files) => {
      if (files.length > 0) setJd(files[0]);
    },
  });

  async function analyzeResume() {
    if (!resume || !jd) {
      alert("Please upload both Resume and Job Description.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("job_description", jd);

      const response = await api.post("/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("========== API RESPONSE ==========");
      console.log(response.data);
      console.log(response.data.score_breakdown);

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Analysis Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-5xl mx-auto px-5 -mt-6">

      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">

        {/* Header */}

        <div className="text-center mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Upload Documents
          </h2>

          <p className="text-gray-500 mt-1 text-sm">
            Upload your Resume and Job Description to start AI analysis.
          </p>

        </div>

        {/* Upload Cards */}

        <div className="grid md:grid-cols-2 gap-5">

          {/* Resume */}

          <div
            {...getResumeRootProps()}
            className="border-2 border-dashed border-blue-300 rounded-2xl
            p-5 cursor-pointer hover:border-blue-600 hover:bg-blue-50
            transition-all duration-300"
          >
            <input {...getResumeInputProps()} />

            <div className="flex flex-col items-center text-center">

              <div className="bg-blue-100 p-3 rounded-full mb-3">

                <FileText className="w-8 h-8 text-blue-600" />

              </div>

              <h3 className="font-semibold text-lg">
                Resume
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                PDF only
              </p>

              {!resume ? (
                <>

                  <UploadCloud className="w-8 h-8 mt-4 text-gray-400" />

                  <p className="text-sm text-gray-500 mt-2">
                    Click or Drag Resume
                  </p>

                </>
              ) : (
                <div className="mt-4 flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-2">

                  <CheckCircle2 className="w-4 h-4" />

                  <span className="text-sm font-medium truncate max-w-[180px]">
                    {resume.name}
                  </span>

                </div>
              )}

            </div>

          </div>

          {/* JD */}

          <div
            {...getJdRootProps()}
            className="border-2 border-dashed border-purple-300 rounded-2xl
            p-5 cursor-pointer hover:border-purple-600 hover:bg-purple-50
            transition-all duration-300"
          >
            <input {...getJdInputProps()} />

            <div className="flex flex-col items-center text-center">

              <div className="bg-purple-100 p-3 rounded-full mb-3">

                <Briefcase className="w-8 h-8 text-purple-600" />

              </div>

              <h3 className="font-semibold text-lg">
                Job Description
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                PDF only
              </p>

              {!jd ? (
                <>

                  <UploadCloud className="w-8 h-8 mt-4 text-gray-400" />

                  <p className="text-sm text-gray-500 mt-2">
                    Click or Drag JD
                  </p>

                </>
              ) : (
                <div className="mt-4 flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-2">

                  <CheckCircle2 className="w-4 h-4" />

                  <span className="text-sm font-medium truncate max-w-[180px]">
                    {jd.name}
                  </span>

                </div>
              )}

            </div>

          </div>

        </div>

        {/* Analyze Button */}

        <div className="flex justify-center mt-8">

          <button
            onClick={analyzeResume}
            disabled={loading}
            className="inline-flex items-center gap-3
            bg-gradient-to-r from-indigo-600 to-purple-600
            hover:from-indigo-700 hover:to-purple-700
            text-white
            font-semibold
            px-8
            py-3
            rounded-xl
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            disabled:opacity-60
            disabled:cursor-not-allowed"
          >
            <Sparkles className="w-5 h-5" />

            {loading
              ? "Analyzing Resume..."
              : "Analyze Resume"}

          </button>

        </div>

      </div>

    </section>
  );
}