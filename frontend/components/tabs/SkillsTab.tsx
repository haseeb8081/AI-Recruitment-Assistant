"use client";

import {
  CheckCircle2,
  XCircle,
  Brain,
  TrendingUp,
} from "lucide-react";

interface Props {
  result: any;
}

export default function SkillsTab({ result }: Props) {

  const matched = result.matched_skills || [];
  const missing = result.missing_skills || [];
  const percentage = result.match_percentage || 0;

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

        <div className="flex items-center gap-3">

          <div className="p-3 rounded-xl bg-indigo-100">
            <Brain className="w-6 h-6 text-indigo-600"/>
          </div>

          <div>

            <h2 className="text-2xl font-bold text-gray-800">
              Skills Analysis
            </h2>

            <p className="text-gray-500 mt-1">
              Semantic comparison between the candidate resume and the job description.
            </p>

          </div>

        </div>

      </div>

      {/* Match Percentage */}

      <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

        <div className="flex justify-between mb-3">

          <span className="font-semibold text-gray-700">
            Overall Skill Match
          </span>

          <span className="font-bold text-indigo-600">
            {percentage}%
          </span>

        </div>

        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">

          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-700"
            style={{ width: `${percentage}%` }}
          />

        </div>

      </div>

      {/* Summary */}

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6">

          <div className="flex items-center gap-3">

            <CheckCircle2 className="text-green-600"/>

            <h3 className="font-bold text-lg text-green-700">
              Matched Skills
            </h3>

          </div>

          <p className="text-4xl font-bold mt-4 text-green-700">
            {matched.length}
          </p>

        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">

          <div className="flex items-center gap-3">

            <XCircle className="text-red-600"/>

            <h3 className="font-bold text-lg text-red-700">
              Missing Skills
            </h3>

          </div>

          <p className="text-4xl font-bold mt-4 text-red-700">
            {missing.length}
          </p>

        </div>

      </div>

      {/* Skills */}

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Matched */}

        <div className="bg-white rounded-2xl shadow-md border border-green-200 p-6">

          <h3 className="text-xl font-bold text-green-700 mb-5">
            ✅ Matched Skills
          </h3>

          <div className="flex flex-wrap gap-3">

            {matched.map((skill:string,index:number)=>(

              <span
                key={index}
                className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium border border-green-200"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

        {/* Missing */}

        <div className="bg-white rounded-2xl shadow-md border border-red-200 p-6">

          <h3 className="text-xl font-bold text-red-700 mb-5">
            ❌ Missing Skills
          </h3>

          <div className="flex flex-wrap gap-3">

            {missing.length===0?

              <p className="text-green-600 font-medium">
                No missing skills 🎉
              </p>

              :

              missing.map((skill:string,index:number)=>(

                <span
                  key={index}
                  className="px-4 py-2 rounded-full bg-red-100 text-red-700 font-medium border border-red-200"
                >
                  {skill}
                </span>

              ))

            }

          </div>

        </div>

      </div>

      {/* AI Insights */}

      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6">

        <div className="flex items-center gap-3 mb-4">

          <TrendingUp className="text-indigo-600"/>

          <h3 className="font-bold text-xl text-indigo-700">
            AI Skill Insights
          </h3>

        </div>

        <ul className="space-y-3 text-gray-700">

          <li>
            • Candidate satisfies <strong>{percentage}%</strong> of the required technical skills.
          </li>

          <li>
            • <strong>{matched.length}</strong> required skills were successfully identified.
          </li>

          <li>
            • <strong>{missing.length}</strong> required skills are currently missing.
          </li>

          <li>
            • Based on semantic matching, the candidate demonstrates strong alignment with the job requirements.
          </li>

        </ul>

      </div>

    </div>
  );

}