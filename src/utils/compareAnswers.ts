import stringSimilarity from "string-similarity";
import { analyzeMistakes } from "./analyzeMistakes";

export function compareAnswers(originalText: string, studentText: string) {
  const similarity = Math.round(stringSimilarity.compareTwoStrings(originalText, studentText) * 100);
  const analysis = analyzeMistakes(originalText, studentText);

  const baseScore = similarity * 0.25 + analysis.conceptCoverage * 0.45 + analysis.completenessScore * 0.2;
  const deduction = Math.min(30, analysis.missingConcepts.length * 3 + analysis.missingKeywords.length * 0.8);
  const adjustedScore = Math.max(0, Math.min(100, baseScore - deduction));

  const marks = Math.round((adjustedScore / 100) * 75);
  const confidence = Math.round((similarity * 0.35 + analysis.conceptCoverage * 0.45 + analysis.completenessScore * 0.2) / 100);

  const feedback =
    adjustedScore > 85
      ? "Excellent Answer"
      : adjustedScore > 65
      ? "Good Answer with some gaps"
      : adjustedScore > 45
      ? "Fair answer; needs revision"
      : "Needs improvement";

  return {
    similarity,
    marks,
    confidence,
    feedback,
    conceptCoverage: analysis.conceptCoverage,
    completenessScore: analysis.completenessScore,
    missingKeywords: analysis.missingKeywords,
    missingConcepts: analysis.missingConcepts,
    mistakes: analysis.mistakes,
    deductionReasons: analysis.deductionReasons,
  };
}
