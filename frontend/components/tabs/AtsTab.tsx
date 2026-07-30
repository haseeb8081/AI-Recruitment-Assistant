"use client";

import { Progress } from "@/components/ui/progress";
import {
  Trophy,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Award,
} from "lucide-react";

interface Props {
  result: any;
}

export default function AtsTab({ result }: Props) {

  const score = result.ats_score;

  const verdict =
    score >= 85
      ? "Excellent Match"
      : score >= 70
      ? "Good Match"
      : "Needs Improvement";

  const verdictColor =
    score >= 85
      ? "bg-green-100 text-green-700"
      : score >= 70
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  const breakdown = [
    {
      title: "Skills",
      value: result.score_breakdown?.Skills ?? 0,
      max: 40,
      icon: Trophy,
      color: "bg-blue-500",
    },
    {
      title: "Experience",
      value: result.score_breakdown?.Experience ?? 0,
      max: 25,
      icon: Briefcase,
      color: "bg-green-500",
    },
    {
      title: "Education",
      value: result.score_breakdown?.Education ?? 0,
      max: 10,
      icon: GraduationCap,
      color: "bg-purple-500",
    },
    {
      title: "Projects",
      value: result.score_breakdown?.Projects ?? 0,
      max: 20,
      icon: FolderKanban,
      color: "bg-orange-500",
    },
    {
      title: "Certifications",
      value: result.score_breakdown?.Certifications ?? 0,
      max: 5,
      icon: Award,
      color: "bg-pink-500",
    },
  ];

  return (
    <div className="space-y-8">

      {/* ATS Score */}

      <div className="bg-white rounded-3xl shadow-md border p-10">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* Left */}

          <div className="text-center lg:text-left">

            <h2 className="text-2xl font-bold text-gray-800">
              ATS Score
            </h2>

            <p className="text-gray-500 mt-2">
              AI Resume Evaluation Score
            </p>

            <div className="mt-6">

              <span className="text-7xl font-black text-indigo-600">
                {score}
              </span>

              <span className="text-3xl text-gray-500">
                /100
              </span>

            </div>

            <span
              className={`inline-block mt-5 px-5 py-2 rounded-full font-semibold ${verdictColor}`}
            >
              {verdict}
            </span>

          </div>

          {/* Right */}

          <div className="w-full max-w-md">

            <Progress
              value={score}
              className="h-5"
            />

            <div className="flex justify-between mt-3 text-sm text-gray-500">

              <span>Poor</span>

              <span>Average</span>

              <span>Excellent</span>

            </div>

          </div>

        </div>

      </div>

      {/* Breakdown */}

      <div className="bg-white rounded-3xl shadow-md border p-8">

        <h3 className="text-2xl font-bold mb-8">
          Score Breakdown
        </h3>

        <div className="space-y-7">

          {breakdown.map((item) => {

            const Icon = item.icon;

            return (

              <div key={item.title}>

                <div className="flex justify-between items-center mb-2">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">

                      <Icon className="w-5 h-5 text-indigo-600" />

                    </div>

                    <span className="font-semibold text-gray-700">

                      {item.title}

                    </span>

                  </div>

                  <span className="font-bold">

                    {item.value} / {item.max}

                  </span>

                </div>

                <Progress

                  value={(item.value / item.max) * 100}

                  className="h-4"

                />

              </div>

            );

          })}

        </div>

      </div>

    </div>
  );
}