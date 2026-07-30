"use client";

import { useState } from "react";
import {
  BarChart3,
  BrainCircuit,
  MessageSquareText,
  Sparkles,
  FileText,
} from "lucide-react";

import AtsTab from "../tabs/AtsTab";
import SkillsTab from "../tabs/SkillsTab";
import InterviewTab from "../tabs/InterviewTab";
import RecommendationTab from "../tabs/RecommendationTab";
import ReportTab from "../tabs/ReportTab";

interface Props {
  result: any;
}

export default function DashboardTabs({ result }: Props) {
  const [activeTab, setActiveTab] = useState("ats");

  const tabs = [
    {
      id: "ats",
      label: "ATS Analysis",
      icon: BarChart3,
    },
    {
      id: "skills",
      label: "Skills",
      icon: BrainCircuit,
    },
    {
      id: "interview",
      label: "Interview",
      icon: MessageSquareText,
    },
    {
      id: "recommendation",
      label: "AI Insights",
      icon: Sparkles,
    },
    {
      id: "report",
      label: "Report",
      icon: FileText,
    },
  ];

  return (
    <>
      {/* Tabs */}

      <div className="flex justify-center mt-8">

        <div className="inline-flex flex-wrap justify-center gap-3 bg-white border border-gray-200 rounded-2xl p-2 shadow-sm">

          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2
                  px-6 py-3
                  rounded-xl
                  text-sm
                  font-semibold
                  transition-all
                  duration-300

                  ${
                    active
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg scale-105"
                      : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                  }
                `}
              >
                <Icon className="w-5 h-5" />

                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}

      <div className="mt-8">

        {activeTab === "ats" && <AtsTab result={result} />}

        {activeTab === "skills" && <SkillsTab result={result} />}

        {activeTab === "interview" && (
          <InterviewTab result={result} />
        )}

        {activeTab === "recommendation" && (
          <RecommendationTab result={result} />
        )}

        {activeTab === "report" && (
          <ReportTab result={result} />
        )}

      </div>
    </>
  );
}