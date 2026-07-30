"use client";

import {
  Brain,
  CheckCircle2,
  AlertTriangle,
  FileText,
  FolderGit2,
  GraduationCap,
  BookOpen,
  UserCheck,
} from "lucide-react";

interface Props {
  result: any;
}

export default function RecommendationTab({ result }: Props) {
  const recommendation: string = result.recommendation || "";

  function extractSection(title: string, nextTitles: string[]) {
    const start = recommendation.indexOf(title);

    if (start === -1) return "";

    let end = recommendation.length;

    nextTitles.forEach((next) => {
      const idx = recommendation.indexOf(next, start + title.length);
      if (idx !== -1 && idx < end) end = idx;
    });

    return recommendation
      .substring(start + title.length, end)
      .trim();
  }

  const overall = extractSection("Overall Evaluation", [
    "Strengths",
  ]);

  const strengths = extractSection("Strengths", [
    "Weaknesses",
  ]);

  const weaknesses = extractSection("Weaknesses", [
    "Resume Improvements",
  ]);

  const resume = extractSection("Resume Improvements", [
    "Project Suggestions",
  ]);

  const projects = extractSection("Project Suggestions", [
    "Recommended Certifications",
  ]);

  const certifications = extractSection(
    "Recommended Certifications",
    ["Learning Roadmap"]
  );

  const roadmap = extractSection("Learning Roadmap", [
    "Hiring Recommendation",
  ]);

  const hiring = extractSection("Hiring Recommendation", []);

  const cards = [
    {
      title: "Overall Evaluation",
      icon: Brain,
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600",
      text: overall,
    },
    {
      title: "Strengths",
      icon: CheckCircle2,
      color: "bg-green-50 border-green-200",
      iconColor: "text-green-600",
      text: strengths,
    },
    {
      title: "Areas for Improvement",
      icon: AlertTriangle,
      color: "bg-red-50 border-red-200",
      iconColor: "text-red-600",
      text: weaknesses,
    },
    {
      title: "Resume Improvements",
      icon: FileText,
      color: "bg-yellow-50 border-yellow-200",
      iconColor: "text-yellow-600",
      text: resume,
    },
    {
      title: "Project Suggestions",
      icon: FolderGit2,
      color: "bg-purple-50 border-purple-200",
      iconColor: "text-purple-600",
      text: projects,
    },
    {
      title: "Recommended Certifications",
      icon: GraduationCap,
      color: "bg-cyan-50 border-cyan-200",
      iconColor: "text-cyan-600",
      text: certifications,
    },
    {
      title: "Learning Roadmap",
      icon: BookOpen,
      color: "bg-indigo-50 border-indigo-200",
      iconColor: "text-indigo-600",
      text: roadmap,
    },
    {
      title: "Hiring Recommendation",
      icon: UserCheck,
      color: "bg-emerald-50 border-emerald-200",
      iconColor: "text-emerald-600",
      text: hiring,
    },
  ];

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

        <div className="flex items-center gap-4">

          <div className="p-3 rounded-xl bg-indigo-100">

            <Brain className="w-7 h-7 text-indigo-600" />

          </div>

          <div>

            <h2 className="text-2xl font-bold text-gray-800">
              AI Hiring Recommendation
            </h2>

            <p className="text-gray-500 mt-1">
              AI-generated candidate evaluation and hiring insights.
            </p>

          </div>

        </div>

      </div>

      {/* Recommendation Cards */}

      <div className="grid gap-6">

        {cards.map((card, index) => {

          const Icon = card.icon;

          if (!card.text) return null;

          return (

            <div
              key={index}
              className={`rounded-2xl border p-6 shadow-sm ${card.color}`}
            >

              <div className="flex items-center gap-3 mb-4">

                <Icon className={`w-6 h-6 ${card.iconColor}`} />

                <h3 className="text-xl font-bold text-gray-800">
                  {card.title}
                </h3>

              </div>

              <div className="text-gray-700 leading-8 whitespace-pre-line">

                {card.text}

              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}