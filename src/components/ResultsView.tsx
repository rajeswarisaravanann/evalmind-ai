/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Download, User, FileText, Sparkles } from "lucide-react";
import { Evaluation } from "../types";

interface ResultsViewProps {
  evaluation: Evaluation;
  onBackToUpload: () => void;
}

export default function ResultsView({ evaluation, onBackToUpload }: ResultsViewProps) {
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div id="results-view" className="w-full space-y-8 select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
        <button
          onClick={onBackToUpload}
          className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-sans font-semibold text-sm rounded-xl cursor-pointer shadow-xs transition-colors"
        >
          &larr; Start New Evaluation
        </button>

        <button
          onClick={handlePrintPDF}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold rounded-xl text-sm flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Report
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 relative overflow-hidden text-left shadow-xs">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 -z-10" />

        <div className="flex flex-col lg:flex-row justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/50 text-xs font-mono font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>OFFLINE EVALUATION COMPLETE</span>
            </div>
            <h1 className="text-2xl sm:text-3.5xl font-display font-black text-slate-900 leading-tight">
              {evaluation.examName}
            </h1>
            <p className="text-slate-500 font-sans text-sm mt-1">{evaluation.subject} — Answer Evaluation Report</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 shadow-3xs">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-mono text-slate-450 font-bold tracking-wider">Candidate</p>
                  <p className="text-sm font-sans font-bold text-slate-800">{evaluation.studentName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 shadow-3xs">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-mono text-slate-450 font-bold tracking-wider">Roll Number</p>
                  <p className="text-sm font-sans font-bold text-slate-800">{evaluation.rollNumber}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 shadow-3xs font-mono text-xs font-bold">
                  Date
                </div>
                <div>
                  <p className="text-[10px] uppercase font-mono text-slate-450 font-bold tracking-wider">Evaluated At</p>
                  <p className="text-sm font-sans font-bold text-slate-800">
                    {new Date(evaluation.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 min-w-[280px] shadow-3xs">
            <div className="text-center">
              <div className="text-4xl font-display font-black text-blue-600">
                {evaluation.marks}
                <span className="text-sm text-slate-400 font-normal"> / {evaluation.maxMarks}</span>
              </div>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1.5 font-bold">FINAL SCORE</p>
              <div className="inline-block mt-3 px-3 py-1 rounded-md bg-white border border-slate-200 font-mono text-base font-bold text-blue-600 shadow-xs">
                {evaluation.feedback}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-slate-500 font-semibold">Confidence {evaluation.confidence}%</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] mt-10">
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-base font-display font-bold text-slate-900">Similarity & Coverage</h3>
                  <p className="text-slate-500 text-sm mt-1">Score is built from semantic similarity, concept coverage, and answer completeness.</p>
                </div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{evaluation.similarity}%</div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-slate-500 font-semibold mb-2">
                    <span>Concept Coverage</span>
                    <span>{evaluation.conceptCoverage}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${evaluation.conceptCoverage}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-500 font-semibold mb-2">
                    <span>Completeness</span>
                    <span>{evaluation.completenessScore}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-cyan-600 rounded-full" style={{ width: `${evaluation.completenessScore}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-500 font-semibold mb-2">
                    <span>Confidence</span>
                    <span>{evaluation.confidence}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${evaluation.confidence}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6">
              <h3 className="text-base font-display font-bold text-slate-900 mb-4">Reason for Deducted Marks</h3>
              <div className="space-y-3 text-sm text-slate-700">
                {evaluation.deductionReasons.length > 0 ? (
                  evaluation.deductionReasons.map((reason, index) => (
                    <div key={index} className="rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-rose-800">
                      {reason}
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-emerald-800">
                    No deductions. Full concept coverage achieved.
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-display font-bold text-slate-900 mb-4">Mistakes Found</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {evaluation.mistakes.map((item, index) => (
                  <li key={index} className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6">
              <h3 className="text-base font-display font-bold text-slate-900 mb-4">Missing Concepts</h3>
              {evaluation.missingConcepts.length ? (
                <div className="grid gap-2 text-sm text-slate-700">
                  {evaluation.missingConcepts.map((concept) => (
                    <span key={concept} className="inline-flex rounded-full bg-rose-50 text-rose-700 px-3 py-1">
                      {concept}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No major concepts were missing from the student answer.</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Extracted Original Answer Text</h4>
            <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap max-h-56 overflow-y-auto">{evaluation.originalText || "No original text extracted."}</div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Extracted Student Answer Text</h4>
            <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap max-h-56 overflow-y-auto">{evaluation.studentText || "No student text extracted."}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
