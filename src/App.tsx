/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain } from "lucide-react";
import WelcomeView from "./components/WelcomeView";
import UploadView from "./components/UploadView";
import ResultsView from "./components/ResultsView";
import HistoryView from "./components/HistoryView";
import { Evaluation } from "./types";

type ViewType = "welcome" | "upload" | "results" | "history";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>("welcome");
  const [selectedEvaluation, setSelectedEvaluation] = useState<Evaluation | null>(null);

  const handleEvaluationConcluded = (newResult: Evaluation) => {
    setSelectedEvaluation(newResult);
    setCurrentView("results");
  };

  const containerVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.25, ease: "easeIn" } },
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-500/30 selection:text-slate-900">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 no-print">
        <div className="absolute top-[-10%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-blue-100/30 blur-[130px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-100/20 blur-[120px]" />
      </div>

      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 px-4 sm:px-6 py-4 no-print select-none shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div onClick={() => setCurrentView("welcome")} className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-sm transition-transform group-hover:scale-105">
              <Brain className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <span className="text-xl font-display font-extrabold tracking-tight bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent group-hover:to-blue-600 transition-colors">
                EvalMind AI
              </span>
              <p className="text-[10px] text-slate-400 tracking-wider font-mono">OFFLINE ANSWER EVALUATION</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCurrentView("welcome")}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl font-sans cursor-pointer transition-all ${
                currentView === "welcome"
                  ? "bg-blue-50 border border-blue-200/50 text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              Start
            </button>
            <button
              onClick={() => setCurrentView("upload")}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl font-sans cursor-pointer transition-all ${
                currentView === "upload"
                  ? "bg-blue-50 border border-blue-200/50 text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              Evaluate
            </button>
            <button
              onClick={() => setCurrentView("history")}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl font-sans cursor-pointer transition-all ${
                currentView === "history"
                  ? "bg-blue-50 border border-blue-200/50 text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              History
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <AnimatePresence mode="wait">
          <motion.div key={currentView} variants={containerVariants} initial="initial" animate="animate" exit="exit" className="h-full">
            {currentView === "welcome" && (
              <WelcomeView
                onStart={() => setCurrentView("upload")}
              />
            )}
            {currentView === "upload" && (
              <UploadView onEvaluationCompleted={handleEvaluationConcluded} />
            )}
            {currentView === "results" && selectedEvaluation && (
              <ResultsView evaluation={selectedEvaluation} onBackToUpload={() => setCurrentView("upload")} />
            )}
            {currentView === "history" && <HistoryView />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
