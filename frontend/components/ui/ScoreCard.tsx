"use client";

import {
  Trophy,
  Target,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface ScoreCardProps {
  title: string;
  value: number | string;
  color: "green" | "blue" | "purple" | "red";
}

export default function ScoreCard({
  title,
  value,
  color,
}: ScoreCardProps) {

  const config = {
    green: {
      bg: "bg-green-50",
      border: "border-green-200",
      iconColor: "text-green-600",
      badge: "Excellent",
      Icon: Trophy,
    },

    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      iconColor: "text-blue-600",
      badge: "Strong Match",
      Icon: Target,
    },

    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      iconColor: "text-purple-600",
      badge: "Detected",
      Icon: CheckCircle2,
    },

    red: {
      bg: "bg-red-50",
      border: "border-red-200",
      iconColor: "text-red-600",
      badge: "Needs Attention",
      Icon: AlertTriangle,
    },
  };

  const current = config[color];
  const Icon = current.Icon;

  return (
    <div
      className={`
      ${current.bg}
      ${current.border}
      border
      rounded-2xl
      shadow-md
      hover:shadow-xl
      hover:-translate-y-1
      transition-all
      duration-300
      p-6
      `}
    >
      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3 text-gray-900">
            {value}
          </h2>

          <p className="mt-3 text-sm font-medium text-gray-600">
            {current.badge}
          </p>
        </div>

        <div
          className={`
          w-14
          h-14
          rounded-2xl
          bg-white
          flex
          items-center
          justify-center
          shadow-sm
          `}
        >
          <Icon
            className={`w-7 h-7 ${current.iconColor}`}
          />
        </div>

      </div>
    </div>
  );
}