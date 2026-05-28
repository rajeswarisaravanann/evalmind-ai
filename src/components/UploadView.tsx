/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Upload, FileText, AlertCircle, Loader2 } from "lucide-react";
import { extractFileText } from "../utils/extractText";
import { compareAnswers } from "../utils/compareAnswers";
import { saveEvaluationHistory } from "../utils/history";
import { Evaluation } from "../types";

interface UploadViewProps {
  onEvaluationCompleted: (evaluationResult: Evaluation) => void;
}

export default function UploadView({ onEvaluationCompleted }: UploadViewProps) {
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [subject, setSubject] = useState("Computer Science");
  const [examName, setExamName] = useState("AI & Neural Networks Midterm");

  const [keyFile, setKeyFile] = useState<File | null>(null);
  const [studentFile, setStudentFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleStartEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!studentName.trim()) {
      setErrorMsg("Student Name is required.");
      return;
    }
    if (!rollNumber.trim()) {
      setErrorMsg("Roll Number is required.");
      return;
    }
    if (!keyFile) {
      setErrorMsg("Please upload the answer key PDF or DOCX file.");
      return;
    }
    if (!studentFile) {
      setErrorMsg("Please upload the student answer PDF or DOCX file.");
      return;
    }

    try {
      setLoading(true);
      const originalText = await extractFileText(keyFile);
      const studentText = await extractFileText(studentFile);
      const result = compareAnswers(originalText, studentText);

      const evaluation: Evaluation = {
        id: `eval-${Date.now()}`,
        studentName: studentName.trim(),
        rollNumber: rollNumber.trim(),
        examName: examName.trim() || "Untitled Evaluation",
        subject: subject.trim() || "Unknown Subject",
        originalText,
        studentText,
        similarity: result.similarity,
        marks: result.marks,
        maxMarks: 75,
        confidence: result.confidence,
        conceptCoverage: result.conceptCoverage,
        completenessScore: result.completenessScore,
        missingKeywords: result.missingKeywords,
        missingConcepts: result.missingConcepts,
        mistakes: result.mistakes,
        deductionReasons: result.deductionReasons,
        feedback: result.feedback,
        createdAt: new Date().toISOString(),
      };

      saveEvaluationHistory(evaluation);
      onEvaluationCompleted(evaluation);
    } catch (err: any) {
      setErrorMsg(err.message || "Could not extract text from the uploaded files.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs relative overflow-hidden text-left">
      <div className="absolute top-0 left-0 bg-blue-600 w-full h-[3px]" />

      <div className="mb-8 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/50 text-xs font-mono font-semibold mb-3">
          <Upload className="w-3.5 h-3.5 text-blue-600" />
          <span>OFFLINE PDF/DOCX COMPARISON</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900">Evaluate Real Answer Sheets</h2>
        <p className="text-slate-500 text-sm mt-1">
          Upload the original answer key and student answer files. The app extracts text locally and computes similarity and marks.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl flex items-start gap-3 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {loading ? (
        <div className="py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-6 shadow-xs">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
          <h3 className="text-lg font-display font-bold text-slate-900">Extracting and comparing uploaded documents</h3>
          <p className="text-slate-500 text-sm mt-2">No cloud APIs, no backend — everything runs in your browser.</p>
        </div>
      ) : (
        <form onSubmit={handleStartEvaluation} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50/80 border border-slate-200 rounded-2xl">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Student Name</label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Priyanjali Sen"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Roll Number</label>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g. PHY-2026-088"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Exam Name</label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="e.g. AI & Neural Networks Midterm"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Subject Area</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Computer Science"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-850 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-sm"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Original Answer Key File</span>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-slate-50/25 rounded-2xl p-6 text-center cursor-pointer min-h-[180px] transition-colors">
                <Upload className="w-8 h-8 text-slate-400 mb-3" />
                {keyFile ? (
                  <div>
                    <p className="text-sm font-bold text-blue-600 flex items-center justify-center gap-1">
                      <FileText className="w-4 h-4" /> {keyFile.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{(keyFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-bold text-slate-700">Upload PDF or DOCX</p>
                    <p className="text-xs text-slate-500 mt-1">Extracts the genuine answer key text locally.</p>
                  </div>
                )}
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={(e) => setKeyFile(e.target.files ? e.target.files[0] : null)}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Student Answer File</span>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-slate-50/25 rounded-2xl p-6 text-center cursor-pointer min-h-[180px] transition-colors">
                <Upload className="w-8 h-8 text-slate-400 mb-3" />
                {studentFile ? (
                  <div>
                    <p className="text-sm font-bold text-blue-600 flex items-center justify-center gap-1">
                      <FileText className="w-4 h-4" /> {studentFile.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{(studentFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-bold text-slate-700">Upload PDF or DOCX</p>
                    <p className="text-xs text-slate-455 mt-1">Extracts the student's answer text locally.</p>
                  </div>
                )}
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={(e) => setStudentFile(e.target.files ? e.target.files[0] : null)}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs hover:shadow transition-all w-full sm:w-auto hover:scale-[1.01] cursor-pointer"
            >
              Analyze & Scrutinize
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
