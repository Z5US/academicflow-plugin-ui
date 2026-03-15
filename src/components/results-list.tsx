import type { FunctionComponent } from "preact";
import type { ClassificationResult } from "../lib/classifier";

interface ResultsListProps {
  results: ClassificationResult[];
}

export const ResultsList: FunctionComponent<ResultsListProps> = ({
  results,
}) => {
  const flagged = results.filter((r) => r.label === "citation_needed");
  const ok = results.filter((r) => r.label === "no_citation");

  if (results.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>
          Wählen Sie Text aus oder beginnen Sie zu schreiben, um Sätze zu
          prüfen.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div style={styles.summary}>
        <span style={styles.summaryFlagged}>{flagged.length} zu belegen</span>
        <span style={styles.summaryOk}>{ok.length} OK</span>
      </div>

      {flagged.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Quellenangabe empfohlen</h2>
          {flagged.map((r, i) => (
            <SentenceCard key={i} result={r} />
          ))}
        </div>
      )}

      {ok.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Kein Beleg nötig</h2>
          {ok.map((r, i) => (
            <SentenceCard key={i} result={r} />
          ))}
        </div>
      )}
    </div>
  );
};

interface SentenceCardProps {
  result: ClassificationResult;
}

const SentenceCard: FunctionComponent<SentenceCardProps> = ({ result }) => {
  const isFlagged = result.label === "citation_needed";
  const confidence = Math.round(result.score * 100);

  return (
    <div
      style={{
        ...styles.card,
        borderLeftColor: isFlagged ? "#f7a827" : "#6bb700",
      }}
      title={
        isFlagged && result.reasonLabel
          ? `${result.reasonLabel} (${confidence}%)`
          : `Kein Beleg nötig (${confidence}%)`
      }
    >
      <p style={styles.sentence}>{result.sentence}</p>
      <div style={styles.meta}>
        <span
          style={{
            ...styles.badge,
            backgroundColor: isFlagged ? "#fff4ce" : "#dff6dd",
            color: isFlagged ? "#835b00" : "#107c10",
          }}
        >
          {isFlagged ? result.reasonLabel : "OK"}
        </span>
        <span style={styles.confidence}>{confidence}%</span>
      </div>
    </div>
  );
};

const styles = {
  empty: {
    padding: "32px 16px",
    textAlign: "center" as const,
  },
  emptyText: {
    color: "#a19f9d",
    fontSize: "13px",
  },
  summary: {
    display: "flex",
    gap: "12px",
    marginBottom: "16px",
    fontSize: "13px",
    fontWeight: "600" as const,
  },
  summaryFlagged: {
    color: "#835b00",
  },
  summaryOk: {
    color: "#107c10",
  },
  section: {
    marginBottom: "20px",
  },
  sectionTitle: {
    fontSize: "12px",
    fontWeight: "600" as const,
    color: "#605e5c",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    marginBottom: "8px",
  },
  card: {
    padding: "10px 12px",
    marginBottom: "6px",
    backgroundColor: "#fff",
    borderRadius: "4px",
    borderLeft: "3px solid",
    boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
  },
  sentence: {
    fontSize: "13px",
    lineHeight: "1.5",
    color: "#323130",
    marginBottom: "6px",
  },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    fontSize: "11px",
    padding: "2px 8px",
    borderRadius: "10px",
    fontWeight: "500" as const,
  },
  confidence: {
    fontSize: "11px",
    color: "#a19f9d",
  },
} as const;
