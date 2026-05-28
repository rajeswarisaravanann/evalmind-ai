/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Evaluation {
  id: string;
  studentName: string;
  rollNumber: string;
  examName: string;
  subject: string;
  originalText: string;
  studentText: string;
  similarity: number;
  marks: number;
  maxMarks: number;
  confidence: number;
  conceptCoverage: number;
  completenessScore: number;
  missingKeywords: string[];
  missingConcepts: string[];
  mistakes: string[];
  deductionReasons: string[];
  feedback: string;
  createdAt: string;
}
