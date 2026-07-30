"use client";

import { useState } from "react";

import Hero from "@/components/hero/Hero";
import UploadSection from "@/components/upload/UploadSection";
import Dashboard from "@/components/dashboard/Dashboard";

export default function Home() {

  const [result, setResult] = useState(null);

  return (

    <main className="bg-slate-100 min-h-screen">

      <div className="max-w-7xl mx-auto p-10 space-y-10">

        <Hero />

        <UploadSection setResult={setResult} />

        {result && (
          <Dashboard result={result} />
        )}

      </div>

    </main>

  );

}