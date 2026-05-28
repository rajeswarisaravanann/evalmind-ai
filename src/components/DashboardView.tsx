/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, BookOpen, Clock, FileText, Check, AlertCircle, ChevronRight, User, Search, Save, Calendar, Trash2 } from "lucide-react";
import { AnswerKey, Evaluation } from "../types";

interface DashboardViewProps {
  answerKeys: AnswerKey[];
  evaluations: Evaluation[];
  onSelectEvaluation: (id: string) => void;
  onNewEvaluation: () => void;
  onAddAnswerKey: (newKey: { examName: string; subject: string; questions: any[] }) => Promise<void>;
}

export default function DashboardView({
  answerKeys,
  evaluations,
  onSelectEvaluation,
  onNewEvaluation,
  onAddAnswerKey,
}: DashboardViewProps) {
  const [showKeyCreator, setShowKeyCreator] = useState(false);
  const [examName, setExamName] = useState("");
  const [subject, setSubject] = useState("Computer Science");
  const [questions, setQuestions] = useState<Array<{ number: number; question: string; idealAnswer: string; maxMarks: number }>>([
    { number: 1, question: "", idealAnswer: "", maxMarks: 5 },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");

  const handleAddQuestionRow = () => {
    setQuestions((prev) => [
      ...prev,
      { number: prev.length + 1, question: "", idealAnswer: "", maxMarks: 5 },
    ]);
  };

  const handleRemoveQuestionRow = (idx: number) => {
    if (questions.length === 1) return;
    const filtered = questions.filter((_, i) => i !== idx);
    // Re-index question numbers
    const updated = filtered.map((q, i) => ({ ...q, number: i + 1 }));
    setQuestions(updated);
  };

  const handleQuestionFieldChange = (idx: number, field: string, value: any) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: value };
      return copy;
    });
  };

  const handleSaveKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examName.trim()) return alert("Exam Name is required.");
    const invalid = questions.some((q) => !q.question.trim() || !q.idealAnswer.trim());
    if (invalid) {
      return alert("Please fill out all question prompt and ideal answer fields.");
    }

    try {
      await onAddAnswerKey({ examName, subject, questions });
      // Reset form
      setExamName("");
      setSubject("Computer Science");
      setQuestions([{ number: 1, question: "", idealAnswer: "", maxMarks: 5 }]);
      setShowKeyCreator(false);
      alert("Answer key created successfully! You can now select it on the evaluation screen.");
    } catch (err) {
      alert("Failed to save the answer key.");
    }
  };

  // Filters
  const subjects = ["All", ...Array.from(new Set(answerKeys.map((k) => k.subject)))];

  const filteredEvaluations = evaluations.filter((ev) => {
    const matchesSearch =
      ev.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.examName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = subjectFilter === "All" || ev.subject === subjectFilter;

    return matchesSearch && matchesSubject;
  });

  return (
    <div id="teacher-dashboard" className="w-full space-y-8 select-none text-left">
      {/* Top action block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 leading-tight">
            Teacher Dashboard
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Build and reuse classroom standard Answer Keys & oversee student grade progress records.
          </p>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={() => setShowKeyCreator(!showKeyCreator)}
            className="px-5 py-2.5 bg-white hover:bg-slate-50 text-blue-700 border border-slate-200 font-sans font-semibold rounded-xl text-sm flex items-center gap-2 cursor-pointer shadow-xs transition-all"
          >
            <Plus className="w-4 h-4 text-blue-600 shrink-0" />
            Create Answer Key
          </button>
          <button
            onClick={onNewEvaluation}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold rounded-xl text-sm flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
          >
            New Evaluation
          </button>
        </div>
      </div>

      {/* Answer Key Creator Panel */}
      {showKeyCreator && (
        <div className="bg-white border border-slate-250 p-6 sm:p-8 rounded-3xl mt-4 relative overflow-hidden text-left shadow-sm">
          <div className="absolute top-0 right-0 bg-blue-50/30 w-96 h-96 rounded-full blur-3xl -z-10" />

          <h3 className="text-lg font-display font-extrabold text-slate-900 mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            Standard Answer Key Template Builder
          </h3>

          <form onSubmit={handleSaveKey} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Exam / Assessment Label
                </label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  placeholder="e.g. Unit Test 2: Algorithms"
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Subject Area
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Computer Science"
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
                  required
                />
              </div>
            </div>

            {/* In-Line Questions Table */}
            <div className="space-y-4">
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Question Guidelines
              </span>

              {questions.map((q, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4 relative"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono font-bold text-blue-600">Question #{q.number}</span>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestionRow(idx)}
                        className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-9">
                      <label className="block text-[10px] text-slate-450 uppercase tracking-wider font-sans mb-1 font-bold">
                        Question Statement Description
                      </label>
                      <input
                        type="text"
                        value={q.question}
                        onChange={(e) => handleQuestionFieldChange(idx, "question", e.target.value)}
                        placeholder="State the prompt exactly e.g. Draw and define Newton's equation..."
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 font-sans text-xs focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-[10px] text-slate-450 uppercase tracking-wider font-sans mb-1 font-bold">
                        Maximum Score Weight
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={q.maxMarks}
                        onChange={(e) => handleQuestionFieldChange(idx, "maxMarks", Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 font-sans text-xs focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-450 uppercase tracking-wider font-sans mb-1 font-bold">
                      Ideal Reference Solution (Used for Semantic Similarity check)
                    </label>
                    <textarea
                      rows={2}
                      value={q.idealAnswer || ""}
                      onChange={(e) => handleQuestionFieldChange(idx, "idealAnswer", e.target.value)}
                      placeholder="State the detailed complete answer concepts, laws, equations that must be validated..."
                      className="w-full p-3 bg-white border border-slate-200 rounded-lg text-slate-800 font-sans text-xs focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddQuestionRow}
                className="w-full py-2.5 bg-white hover:bg-slate-50 border border-dashed border-slate-300 text-slate-600 hover:text-blue-600 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Question
              </button>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowKeyCreator(false)}
                className="px-5 py-2 text-xs font-bold font-sans bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl cursor-pointer"
              >
                Close Template
              </button>
              <button
                type="submit"
                className="px-6 py-2 text-xs font-bold font-sans bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                Save Answer Key
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Answer Key Inventory & History layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Existing Answer Keys */}
        <div className="p-6 bg-white border border-slate-200 rounded-3xl min-h-[400px] shadow-3xs">
          <h3 className="text-base font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            Reusable Key Repositories
          </h3>

          <div className="space-y-4">
            {answerKeys.length === 0 ? (
              <p className="text-slate-405 text-xs py-10 font-sans">No keys built yet. Use the key creator!</p>
            ) : (
              answerKeys.map((key) => (
                <div
                  key={key.id}
                  className="p-4 bg-slate-50/50 rounded-2xl border border-slate-200 hover:border-blue-200 hover:bg-white transition-all text-left group"
                >
                  <p className="text-[10px] uppercase font-mono font-bold text-blue-600 tracking-wider">
                    {key.subject}
                  </p>
                  <p className="text-sm font-sans font-bold text-slate-800 mt-1 group-hover:text-blue-750 transition-colors">{key.examName}</p>
                  <div className="flex justify-between items-center mt-3 text-[10px] font-mono text-slate-400 border-t border-slate-200 pt-2.5">
                    <span className="text-slate-500 font-semibold">Total Prompts: {key.questions.length}</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(key.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Log of Student Evaluations */}
        <div className="lg:col-span-2 p-6 bg-white border border-slate-200 rounded-3xl shadow-3xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h3 className="text-base font-display font-extrabold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600 animate-pulse" />
              History of Cognitive Evaluations
            </h3>

            {/* Filter Panel */}
            <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter name, roll, or exam..."
                  className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 w-full sm:w-[180px] shadow-3xs"
                />
              </div>

              {/* Subject filter */}
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-750 focus:outline-none cursor-pointer shadow-3xs"
              >
                {subjects.map((sub, i) => (
                  <option key={i} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
            {filteredEvaluations.length === 0 ? (
              <div className="py-16 text-center text-slate-400">
                <AlertCircle className="w-8 h-8 mx-auto mb-2.5 text-slate-300" />
                <p className="text-sm font-sans">No student grade records match filters.</p>
              </div>
            ) : (
              filteredEvaluations.map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => onSelectEvaluation(ev.id)}
                  className="p-5 bg-slate-50/50 hover:bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer transition-all text-left shadow-3xs hover:shadow-xs group"
                >
                  <div className="flex items-center gap-3.5">
                    <div id="icon-student" className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-sans font-bold text-slate-900">{ev.studentName}</p>
                        <span className="text-[10px] font-mono text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full font-semibold">
                          {ev.rollNumber}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-sans mt-1">
                        {ev.examName} &bull; <span className="font-mono text-[11px] text-blue-605 font-bold">{ev.subject}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right hand score block */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                    <div className="text-left sm:text-right">
                      <div className="text-lg font-sans font-extrabold text-slate-900">
                        {ev.totalScore}<span className="text-[11px] text-slate-400 font-normal"> / {ev.maxScore}</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400">Arrived Grade <span className="text-blue-600 font-bold">{ev.grade}</span></div>
                    </div>

                    <div className="flex items-center gap-3">
                      {ev.reviewed ? (
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-750 border border-emerald-200/60 text-[10px] font-mono font-bold rounded-lg uppercase">
                          Reviewed
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200/60 text-[10px] font-mono font-bold rounded-lg uppercase">
                          AI Check
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
