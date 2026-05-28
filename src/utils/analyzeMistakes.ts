import nlp from "compromise";

export interface AnalysisResult {
  importantConcepts: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  missingConcepts: string[];
  conceptCoverage: number;
  completenessScore: number;
  mistakes: string[];
  deductionReasons: string[];
  irrelevantContent: boolean;
  extraContentSummary: string | null;
}

const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const escapeRegex = (text: string) =>
  text.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");

const buildMatchPattern = (phrase: string) => new RegExp(`\\b${escapeRegex(phrase)}\\b`, "i");

export function extractImportantConcepts(text: string) {
  const doc = nlp(text || "");
  const topics = doc.topics().out("array");
  const nouns = doc.nouns().out("array");
  const nounGroups = doc.groups().out("array");
  const candidates = [...topics, ...nounGroups, ...nouns].map((item) => normalizeText(item));
  const unique = Array.from(new Set(candidates.filter(Boolean)));
  return unique.slice(0, 60);
}

export function analyzeMistakes(
  originalText: string,
  studentText: string
): AnalysisResult {
  const originalKeywords = nlp(originalText || "").nouns().json();
  const studentKeywords = nlp(studentText || "").nouns().json();

  const originalWords = originalKeywords.map((item: any) =>
    item.text.toLowerCase()
  );
  const studentWords = studentKeywords.map((item: any) =>
    item.text.toLowerCase()
  );

  const missingConcepts = originalWords.filter(
    (word: string) => !studentWords.includes(word)
  );

  const matchedKeywords = originalWords.filter((word: string) =>
    studentWords.includes(word)
  );

  const conceptCoverage = Math.round(
    (matchedKeywords.length / Math.max(1, originalWords.length)) * 100
  );

  const completenessScore = Math.round(
    Math.min(1, studentWords.length / Math.max(1, originalWords.length)) * 100
  );

  const irrelevantContent =
    conceptCoverage < 50 && studentWords.length > originalWords.length * 1.5;

  const mistakes: string[] = [];
  const deductionReasons: string[] = [];

  if (missingConcepts.length > 0) {
    mistakes.push(
      `Missing key concepts: ${missingConcepts.slice(0, 4).join(", ")}`
    );
    deductionReasons.push(
      `${missingConcepts.length} important concept${missingConcepts.length === 1 ? "" : "s"} were not covered.`
    );
  }

  if (conceptCoverage < 40) {
    mistakes.push("Answer lacks core concepts from the expected answer.");
    deductionReasons.push("Low concept coverage reduced the score.");
  }

  if (completenessScore < 75) {
    mistakes.push("Explanation appears incomplete compared to the expected answer.");
    deductionReasons.push("Incomplete explanation reduced marks.");
  }

  if (irrelevantContent) {
    mistakes.push(
      "Contains material that is not aligned with the expected answer."
    );
    deductionReasons.push("Irrelevant content reduced the confidence.");
  }

  if (!mistakes.length) {
    mistakes.push("Answer covers the main concepts and expected keywords.");
  }

  return {
    importantConcepts: originalWords,
    matchedKeywords,
    missingKeywords: missingConcepts,
    missingConcepts: missingConcepts.slice(0, 8),
    conceptCoverage,
    completenessScore,
    mistakes,
    deductionReasons,
    irrelevantContent,
    extraContentSummary: irrelevantContent
      ? "Some student text appears unrelated to the original answer."
      : null,
  };
}
