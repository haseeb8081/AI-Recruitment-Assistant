"use client";

import { Clipboard, Check, Mic, Lightbulb } from "lucide-react";
import { useState } from "react";

interface Props {
  result: any;
}

export default function InterviewTab({ result }: Props) {
  const questions: string[] = result.interview_questions || [];

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  // Copy one question
  const copyQuestion = async (question: string, index: number) => {
    await navigator.clipboard.writeText(question);

    setCopiedIndex(index);

    setTimeout(() => {
      setCopiedIndex(null);
    }, 1500);
  };

  // Copy all questions
  const copyAllQuestions = async () => {
    const text = questions
      .map((q, i) => `Q${i + 1}. ${q}`)
      .join("\n\n");

    await navigator.clipboard.writeText(text);

    setCopiedAll(true);

    setTimeout(() => {
      setCopiedAll(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

        <div className="flex justify-between items-center">

          <div className="flex items-center gap-4">

            <div className="p-3 rounded-xl bg-purple-100">

              <Mic className="w-7 h-7 text-purple-600" />

            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                AI Interview Questions
              </h2>

              <p className="text-gray-500 mt-1">
                Personalized interview questions generated from the
                candidate's resume and the job description.
              </p>

            </div>

          </div>

          {questions.length > 0 && (
            <button
              onClick={copyAllQuestions}
              className="flex items-center gap-2 px-4 py-2 rounded-lg
              bg-indigo-600 hover:bg-indigo-700 text-white transition"
            >
              {copiedAll ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied
                </>
              ) : (
                <>
                  <Clipboard className="w-4 h-4" />
                  Copy All
                </>
              )}
            </button>
          )}

        </div>

      </div>

      {/* Questions */}

      {questions.length === 0 ? (

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-10 text-center">

          <Mic className="mx-auto text-gray-400 w-12 h-12 mb-4" />

          <h3 className="text-xl font-semibold text-gray-700">
            No Interview Questions Generated
          </h3>

          <p className="text-gray-500 mt-2">
            Analyze a resume to generate AI interview questions.
          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {questions.map((question, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition"
            >

              <div className="flex justify-between items-start">

                <div className="flex gap-4">

                  <div
                    className="w-12 h-12 rounded-full
                    bg-indigo-100 text-indigo-700
                    flex items-center justify-center
                    font-bold text-lg"
                  >
                    Q{index + 1}
                  </div>

                  <div>

                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      Interview Question
                    </h3>

                    <p className="text-gray-700 leading-7">
                      {question}
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => copyQuestion(question, index)}
                  className="flex items-center gap-2
                  px-4 py-2 rounded-lg
                  bg-gray-100 hover:bg-indigo-100
                  transition"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-4 h-4 text-green-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* Interview Tips */}

      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6">

        <div className="flex items-center gap-3 mb-4">

          <Lightbulb className="text-indigo-600" />

          <h3 className="text-xl font-bold text-indigo-700">
            Interview Preparation Tips
          </h3>

        </div>

        <ul className="space-y-3 text-gray-700">

          <li>
            ✔ Explain your projects using the STAR method
            (Situation, Task, Action, Result).
          </li>

          <li>
            ✔ Mention measurable achievements whenever possible.
          </li>

          <li>
            ✔ Be prepared to explain the technologies listed on your resume.
          </li>

          <li>
            ✔ Discuss design decisions, trade-offs and scalability.
          </li>

          <li>
            ✔ Practice answering confidently and clearly.
          </li>

        </ul>

      </div>

    </div>
  );
}