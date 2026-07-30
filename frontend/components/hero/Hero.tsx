"use client";

import { BrainCircuit } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white shadow-2xl">

      <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 flex flex-col items-center justify-center text-center">

        

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          AI Recruitment Assistant
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-3xl text-base md:text-xl text-indigo-100 leading-relaxed">
          Multi-Agent Resume Screening Platform powered by
          <span className="font-semibold text-white"> LangGraph</span>,
          <span className="font-semibold text-white"> LLMs</span> and
          <span className="font-semibold text-white"> AI Agents</span>.
        </p>

      </div>

    </section>
  );
}