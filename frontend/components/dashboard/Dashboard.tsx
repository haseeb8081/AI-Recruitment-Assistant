"use client";

import ScoreCard from "../ui/ScoreCard";
import DashboardTabs from "./DashboardTabs";

interface DashboardProps {
  result: any;
}

export default function Dashboard({ result }: DashboardProps) {
  return (
    <div className="max-w-7xl mx-auto mt-10 space-y-8">

      {/* Dashboard Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800">
          AI Recruitment Dashboard
        </h2>

        <p className="text-gray-500 mt-2">
          Resume analysis completed successfully.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

        <ScoreCard
          title="ATS Score"
          value={result.ats_score}
          color="green"
        />

        <ScoreCard
          title="Match %"
          value={result.match_percentage}
          color="blue"
        />

        <ScoreCard
          title="Matched Skills"
          value={result.matched_skills?.length || 0}
          color="purple"
        />

        <ScoreCard
          title="Missing Skills"
          value={result.missing_skills?.length || 0}
          color="red"
        />

      </div>

      {/* Tabs */}
      <DashboardTabs result={result} />

    </div>
  );
}