/**
 * Classification types and mock implementation.
 *
 * In the real add-in this calls an ONNX model via Transformers.js.
 * Here it returns static demo data so developers can click through the UI
 * without pulling in ML dependencies.
 */

export interface ClassificationResult {
  sentence: string;
  label: "citation_needed" | "no_citation";
  score: number;
  reason?: string;
  reasonLabel?: string;
}

const MOCK_RESULTS: ClassificationResult[] = [
  {
    sentence:
      "Laut einer Studie des Fraunhofer-Instituts nutzen bereits 73% der KMU Cloud-basierte Lösungen.",
    label: "citation_needed",
    score: 0.96,
    reason: "citation_needed",
    reasonLabel: "Quellenangabe empfohlen",
  },
  {
    sentence:
      "Studien zeigen, dass Unternehmen mit einer klaren Digitalisierungsstrategie eine um 26% höhere Profitabilität aufweisen.",
    label: "citation_needed",
    score: 0.93,
    reason: "citation_needed",
    reasonLabel: "Quellenangabe empfohlen",
  },
  {
    sentence:
      "Nach Porter lassen sich Wettbewerbsvorteile durch Differenzierung oder Kostenführerschaft erzielen.",
    label: "citation_needed",
    score: 0.89,
    reason: "citation_needed",
    reasonLabel: "Quellenangabe empfohlen",
  },
  {
    sentence:
      "Im folgenden Kapitel wird zunächst der theoretische Rahmen dargestellt.",
    label: "no_citation",
    score: 0.97,
  },
  {
    sentence:
      "Die Interviews wurden zwischen Oktober und Dezember 2024 geführt und mittels qualitativer Inhaltsanalyse nach Mayring ausgewertet.",
    label: "no_citation",
    score: 0.82,
  },
  {
    sentence:
      "Für die empirische Untersuchung wurden zwölf Experteninterviews mit Geschäftsführern durchgeführt.",
    label: "no_citation",
    score: 0.91,
  },
];

/**
 * Returns mock classification results after a short delay to simulate inference.
 * Replace this with the real ONNX-based classifier when integrating.
 */
export async function classify(
  _sentences: string[]
): Promise<ClassificationResult[]> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return MOCK_RESULTS;
}
