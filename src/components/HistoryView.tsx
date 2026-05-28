import React, { useEffect, useMemo, useState } from "react";
import { Search, History, Trash2 } from "lucide-react";
import { Evaluation } from "../types";
import { deleteEvaluationHistoryEntry, loadEvaluationHistory } from "../utils/history";

export default function HistoryView() {
  const [history, setHistory] = useState<Evaluation[]>([]);
  const [searchName, setSearchName] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");

  useEffect(() => {
    setHistory(loadEvaluationHistory());
  }, []);

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(history.map((item) => item.subject).filter(Boolean)));
    return ["All", ...unique];
  }, [history]);

  const filteredHistory = useMemo(
    () =>
      history.filter((item) => {
        const matchesName = item.studentName.toLowerCase().includes(searchName.toLowerCase());
        const matchesSubject = subjectFilter === "All" || item.subject === subjectFilter;
        return matchesName && matchesSubject;
      }),
    [history, searchName, subjectFilter]
  );

  const handleDelete = (id: string) => {
    const next = deleteEvaluationHistoryEntry(id);
    setHistory(next);
  };

  return (
    <div id="history-view" className="max-w-6xl mx-auto space-y-8 select-none">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70 text-xs font-semibold tracking-wider uppercase">
            <History className="w-3.5 h-3.5" />
            Evaluation History
          </div>
          <h1 className="mt-4 text-3xl font-display font-black text-slate-900">Student Performance History</h1>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl">
            All evaluations are saved locally in your browser. Use search and filters to review student results and remove entries as needed.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_200px] items-end">
        <label className="w-full">
          <span className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2">Search by student name</span>
          <div className="relative rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Search student name..."
              className="w-full pl-10 pr-4 bg-transparent text-sm text-slate-800 outline-none"
            />
          </div>
        </label>

        <label className="w-full">
          <span className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2">Filter by subject</span>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none"
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        {filteredHistory.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <p className="text-lg font-semibold text-slate-900">No student history found</p>
            <p className="mt-2 text-sm">Complete an evaluation and it will be stored locally here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px] tracking-wider">
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Subject</th>
                  <th className="px-4 py-3">Exam</th>
                  <th className="px-4 py-3">Marks</th>
                  <th className="px-4 py-3">Similarity</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((entry) => (
                  <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors">
                    <td className="px-4 py-4 font-semibold text-slate-900">{entry.studentName}</td>
                    <td className="px-4 py-4">{entry.subject}</td>
                    <td className="px-4 py-4">{entry.examName}</td>
                    <td className="px-4 py-4 font-bold text-slate-900">{entry.marks} / {entry.maxMarks}</td>
                    <td className="px-4 py-4">{entry.similarity}%</td>
                    <td className="px-4 py-4">{new Date(entry.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors text-xs font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
