/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Brain, ArrowRight, FileText, Award, Activity, Sparkles } from "lucide-react";

interface WelcomeViewProps {
  onStart: () => void;
}

export default function WelcomeView({ onStart }: WelcomeViewProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div id="welcome-container" className="w-full">
      <div className="relative overflow-hidden py-16 lg:py-24 bg-white border border-slate-200 rounded-3xl p-8 lg:p-12 mb-12 shadow-xs">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/40 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-50/30 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/50 text-blue-700 font-mono text-[11px] font-semibold text-center"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-blue-600" />
            <span>OFFLINE EVALUATION WITH REAL UPLOADED DOCUMENTS</span>
          </motion.div>

          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6.5xl font-display font-extrabold tracking-tight text-slate-900 mb-6 leading-tight"
          >
            Real Exam Comparison, Zero Cloud or API Dependency
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
          >
            Upload the original answer key and student answer files in PDF or DOCX format. The browser extracts text locally and generates similarity, marks, and feedback immediately.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="btn-start-eval"
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold font-sans rounded-xl shadow-xs hover:shadow active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Offline Evaluation
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>

      <div className="mb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
            What this tool delivers
          </h2>
          <p className="text-slate-500 mt-2 text-sm font-sans">
            Real PDF/DOCX text extraction, semantic comparison, and marks allocation — all without any external AI services or backend APIs.
          </p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants} className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-slate-300 transition-all shadow-xs group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-5 group-hover:bg-blue-100 transition-all">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900 mb-2">Local PDF Text Extraction</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Extracts real text from uploaded documents using pdfjs-dist and mammoth right in the browser.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-slate-300 transition-all shadow-xs group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-5 group-hover:bg-blue-100 transition-all">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900 mb-2">Semantic Answer Comparison</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Uses string-similarity to compare the answer key and student response, creating a real similarity percentage.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-slate-300 transition-all shadow-xs group">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-100 transition-all">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900 mb-2">Marks out of 75</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Converts the similarity score into an offline mark allocation out of 75, with human-readable feedback.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-slate-300 transition-all shadow-xs group">
            <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 mb-5 group-hover:bg-violet-100 transition-all">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold text-slate-900 mb-2">Offline Entirely</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              No server, no cloud endpoints, and no AI platform dependency — everything works in the browser.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
