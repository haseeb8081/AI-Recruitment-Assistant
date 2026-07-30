"use client";

interface ScoreCardProps {
  title: string;
  value: string | number;
  color?: "green" | "blue" | "purple" | "red";
}

export default function ScoreCard({
  title,
  value,
  color = "blue",
}: ScoreCardProps) {

  const colors = {
    green: "bg-green-100 text-green-700",
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">

      <p className="text-gray-500 text-sm font-medium">
        {title}
      </p>

      <div
        className={`mt-4 inline-flex items-center justify-center px-4 py-2 rounded-lg text-3xl font-bold ${colors[color]}`}
      >
        {value}
      </div>

    </div>
  );
}