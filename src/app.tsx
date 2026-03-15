import { useEffect, useState } from "preact/hooks";
import type { FunctionComponent } from "preact";
import { type ClassificationResult, classify } from "./lib/classifier";
import { loadModel, type ModelState } from "./lib/model-loader";
import { ResultsList } from "./components/results-list";
import { StatusBar } from "./components/status-bar";

export const App: FunctionComponent = () => {
  const [modelState, setModelState] = useState<ModelState>({
    status: "idle",
    progress: 0,
  });
  const [results, setResults] = useState<ClassificationResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    loadModel(setModelState);
  }, []);

  // Auto-load demo results once the mock model is "ready"
  useEffect(() => {
    if (modelState.status !== "ready") return;
    analyzeDemo();
  }, [modelState.status]);

  const analyzeDemo = async () => {
    setIsAnalyzing(true);
    try {
      const classified = await classify([]);
      setResults(classified);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div>
      <header style={styles.header}>
        <h1 style={styles.title}>Quellencheck</h1>
        <StatusBar state={modelState} isAnalyzing={isAnalyzing} />
      </header>

      {modelState.status === "loading" && (
        <div style={styles.loadingContainer}>
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${modelState.progress}%`,
              }}
            />
          </div>
          <p style={styles.loadingText}>
            Modell wird geladen ({modelState.progress}%)...
          </p>
        </div>
      )}

      {modelState.status === "error" && (
        <div style={styles.error}>
          <p>Fehler beim Laden des Modells.</p>
          <button
            style={styles.retryButton}
            onClick={() => loadModel(setModelState)}
          >
            Erneut versuchen
          </button>
        </div>
      )}

      {modelState.status === "ready" && (
        <ResultsList results={results} />
      )}
    </div>
  );
};

const styles = {
  header: {
    marginBottom: "16px",
    borderBottom: "1px solid #edebe9",
    paddingBottom: "12px",
  },
  title: {
    fontSize: "16px",
    fontWeight: "600" as const,
    color: "#323130",
    marginBottom: "8px",
  },
  loadingContainer: {
    padding: "24px 0",
  },
  progressBar: {
    height: "4px",
    backgroundColor: "#edebe9",
    borderRadius: "2px",
    overflow: "hidden" as const,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#0078d4",
    borderRadius: "2px",
    transition: "width 0.3s ease",
  },
  loadingText: {
    marginTop: "8px",
    fontSize: "12px",
    color: "#605e5c",
  },
  error: {
    padding: "16px",
    backgroundColor: "#fde7e9",
    borderRadius: "4px",
    color: "#a4262c",
  },
  retryButton: {
    marginTop: "8px",
    padding: "6px 16px",
    backgroundColor: "#0078d4",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
  },
} as const;
