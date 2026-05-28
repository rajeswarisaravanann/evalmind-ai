/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Activity, Award, CheckCircle, Percent, AlertCircle, BookOpen, Star, RefreshCw, Zap } from "lucide-react";
import { AnalyticsSummary, Evaluation } from "../types";

interface AnalyticsViewProps {
  analytics: AnalyticsSummary;
  evaluationsCount: number;
}

export default function AnalyticsView({ analytics, evaluationsCount }: AnalyticsViewProps) {
  const [activeTab, setActiveTab] = useState<"grades" | "exams">("grades");

  // Format Helper for percentages
  const pctClassAvg = analytics.classAverage;
  const pctPassVal = analytics.passRate;
  const topperDetails = analytics.topper;

  // Let's draw spectacular custom SVGs for the Grade Distribution Data
  const donutRadius = 50;
  const donutCircumference = 2 * Math.PI * donutRadius;

  let currentOffset = 0;
  const distributionColors = ["bg-emerald-555", "bg-blue-600", "bg-indigo-600", "bg-amber-500", "bg-rose-500"];

  return (
    <div id="analytics-view" className="w-full space-y-8 select-none">
      {/* Header and status info */}
      <div className="text-left">
        <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 leading-tight">
          Class Performance & Insights
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Review class trends, AI confidence, weak conceptual pillars, and score metrics.
        </p>
      </div>

      {evaluationsCount === 0 ? (
        <div className="p-16 bg-white border border-slate-205 text-center rounded-3xl shadow-xs">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-blue-600 animate-pulse" />
          <h3 className="text-lg font-display font-bold text-slate-900">No Analytics Available Yet</h3>
          <p className="text-slate-505 text-sm mt-2 max-w-sm mx-auto font-sans">
            Run standard student exam evaluations first. Seed evaluations are preloaded in the Teacher Dashboard!
          </p>
        </div>
      ) : (
        <>
          {/* Main KPI metric cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* KPI 1 */}
            <div id="metric-class-avg" className="bg-white p-6 rounded-2xl border border-slate-200 text-left relative overflow-hidden group hover:border-blue-200 transition-colors shadow-3xs">
              <div className="absolute top-0 left-0 bg-emerald-500 w-1.5 h-full" />
              <div className="text-slate-450 text-[10px] font-mono uppercase tracking-widest font-extrabold">Class Average</div>
              <div className="text-4xl font-display font-black text-slate-900 mt-1.5">{pctClassAvg}%</div>
              <p className="text-xs text-slate-500 font-sans mt-2">Overall grading standard across all papers evaluated.</p>
              <div className="absolute right-4 bottom-4 text-emerald-550/10 group-hover:scale-110 transition-transform">
                <Percent className="w-10 h-10" />
              </div>
            </div>

            {/* KPI 2 */}
            <div id="metric-topper" className="bg-white p-6 rounded-2xl border border-slate-200 text-left relative overflow-hidden group hover:border-blue-200 transition-colors shadow-3xs">
              <div className="absolute top-0 left-0 bg-blue-600 w-1.5 h-full" />
              <div className="text-slate-455 text-[10px] font-mono uppercase tracking-widest font-extrabold">High Topper</div>
              <div className="text-2xl font-display font-black text-slate-900 mt-2 truncate">{topperDetails.name}</div>
              <div className="text-[11px] text-blue-600 font-mono font-bold mt-0.5">Top Score: {topperDetails.score}%</div>
              <p className="text-xs text-slate-505 font-sans mt-1.5">Achieved peak semantic agreement with Answer Key.</p>
              <div className="absolute right-4 bottom-4 text-blue-600/10 group-hover:scale-110 transition-transform">
                <Award className="w-10 h-10" />
              </div>
            </div>

            {/* KPI 3 */}
            <div id="metric-pass-rate" className="bg-white p-6 rounded-2xl border border-slate-200 text-left relative overflow-hidden group hover:border-blue-200 transition-colors shadow-3xs">
              <div className="absolute top-0 left-0 bg-indigo-600 w-1.5 h-full" />
              <div className="text-slate-450 text-[10px] font-mono uppercase tracking-widest font-extrabold">Pass Rate</div>
              <div className="text-4xl font-display font-black text-slate-900 mt-1.5">{pctPassVal}%</div>
              <p className="text-xs text-slate-500 font-sans mt-2">Percentage scoring &ge; 50% average across standard metrics.</p>
              <div className="absolute right-4 bottom-4 text-indigo-600/10 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-10 h-10" />
              </div>
            </div>

            {/* KPI 4 */}
            <div id="metric-confidence" className="bg-white p-6 rounded-2xl border border-slate-200 text-left relative overflow-hidden group hover:border-blue-200 transition-colors shadow-3xs">
              <div className="absolute top-0 left-0 bg-violet-605 w-1.5 h-full" />
              <div className="text-slate-450 text-[10px] font-mono uppercase tracking-widest font-extrabold">AI Consistency</div>
              <div className="text-4xl font-display font-black text-slate-900 mt-1.5">{analytics.aiConfidenceAverage}%</div>
              <p className="text-xs text-slate-505 font-sans mt-2">Confidence index average of visual OCR and semantic scans.</p>
              <div className="absolute right-4 bottom-4 text-violet-600/10 group-hover:scale-110 transition-transform">
                <Activity className="w-10 h-10" />
              </div>
            </div>
          </div>

          {/* Graphics & Distributions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Box 1: Customizable SVG bar/pie visualizers */}
            <div className="p-6 bg-white border border-slate-200 rounded-3xl text-left shadow-3xs">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h3 className="text-base font-display font-bold text-slate-900">Class Distributions</h3>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setActiveTab("grades")}
                    className={`px-3 py-1 text-xs font-bold rounded-lg font-sans transition-all cursor-pointer ${
                      activeTab === "grades" ? "bg-white text-blue-600 shadow-xs" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Grade Curve
                  </button>
                  <button
                    onClick={() => setActiveTab("exams")}
                    className={`px-3 py-1 text-xs font-bold rounded-lg font-sans transition-all cursor-pointer ${
                      activeTab === "exams" ? "bg-white text-blue-600 shadow-xs" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Exams Standings
                  </button>
                </div>
              </div>

              {activeTab === "grades" ? (
                /* Draw clean visual bars for Grades */
                <div className="space-y-5">
                  {analytics.gradeDistribution.length === 0 ? (
                    <p className="text-slate-400 text-xs py-10 font-sans">No grades cataloged yet.</p>
                  ) : (
                    analytics.gradeDistribution.map((dist, i) => {
                      const totalVal = analytics.gradeDistribution.reduce((acc, d) => acc + d.value, 0);
                      const ratio = totalVal > 0 ? (dist.value / totalVal) * 100 : 0;
                      return (
                        <div key={i} className="space-y-1.5 text-left">
                          <div className="flex justify-between text-xs font-sans">
                            <span className="font-bold text-slate-700">{dist.name}</span>
                            <span className="text-slate-500 font-medium">
                              {dist.value} {dist.value === 1 ? "student" : "students"} ({ratio.toFixed(0)}%)
                            </span>
                          </div>
                          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                            <div
                              className={`h-full rounded-full ${
                                i === 0 ? "bg-emerald-500" : i === 1 ? "bg-blue-600" : i === 2 ? "bg-indigo-600" : "bg-violet-600"
                              }`}
                              style={{ width: `${ratio}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                /* Draw clean comparisons across exams */
                <div className="space-y-5">
                  {analytics.examAverages.length === 0 ? (
                    <p className="text-slate-400 text-xs py-10">No exams registered.</p>
                  ) : (
                    analytics.examAverages.map((ex, i) => (
                      <div key={i} className="space-y-1.5 text-left">
                        <div className="flex justify-between text-xs font-sans">
                          <span className="font-bold text-slate-700">{ex.examName}</span>
                          <span className="text-blue-600 font-mono font-extrabold">{ex.average}% Avg</span>
                        </div>
                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-205">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                            style={{ width: `${ex.average}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Box 2: Weak Syllabus topics (Curriculum Gaps) */}
            <div className="p-6 bg-white border border-slate-200 rounded-3xl text-left shadow-3xs flex flex-col justify-between">
              <div>
                <h3 className="text-base font-display font-black text-slate-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-500 animate-pulse" />
                  Curriculum Gaps (Syllabus Remediation)
                </h3>
                <p className="text-slate-505 text-xs mt-1 mb-5">
                  Identify specific conceptual segments with lower scoring averages. Perfect for targeting remedial classes.
                </p>

                <div className="space-y-4">
                  {analytics.weakTopics.map((topic, i) => {
                    const isCritical = topic.status === "Critical";
                    const isWarning = topic.status === "Needs Attention";
                    const isExcellent = topic.status === "Excellent";

                    return (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-200 transition-colors flex justify-between items-center gap-4 text-left"
                      >
                        <div>
                          <p className="text-sm font-sans font-bold text-slate-800">{topic.topic}</p>
                          <p className="text-[10px] font-mono text-slate-500 mt-1">
                            Evaluated across: <span className="text-slate-655 font-bold font-sans">{topic.studentCount} students</span>
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <div className={`text-sm font-black ${isExcellent ? "text-emerald-600" : isWarning ? "text-amber-605" : isCritical ? "text-rose-600" : "text-blue-600"}`}>
                            {topic.averageScore}%
                          </div>
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[9px] font-mono uppercase font-black tracking-wider ${
                            isExcellent ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                            isWarning ? "bg-amber-50 text-amber-700 border border-amber-200" :
                            isCritical ? "bg-rose-50 text-rose-700 border border-rose-200" :
                            "bg-blue-50 text-blue-700"
                          }`}>
                            {topic.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Recommendation */}
              <div className="mt-6 p-4 bg-blue-50/50 border border-blue-150 rounded-xl flex items-start gap-3">
                <Zap className="w-5 h-5 text-blue-605 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-650 font-sans leading-relaxed text-left">
                  <span className="font-extrabold text-blue-605 uppercase font-mono block mb-1">AI Adaptive recommendation:</span>
                  Students show weak scores in <span className="text-slate-900 font-bold">Feature Engineering vs Extraction</span>. Recommend dedicating 25 minutes of the next session to manual CNN representation matrices visualization exercises.
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
