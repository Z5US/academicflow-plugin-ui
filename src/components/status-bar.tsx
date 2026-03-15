import type { FunctionComponent } from "preact";
import type { ModelState } from "../lib/model-loader";

interface StatusBarProps {
  state: ModelState;
  isAnalyzing: boolean;
}

export const StatusBar: FunctionComponent<StatusBarProps> = ({
  state,
  isAnalyzing,
}) => {
  let text: string;
  let color: string;

  switch (state.status) {
    case "idle":
      text = "Wird initialisiert...";
      color = "#605e5c";
      break;
    case "loading":
      text = "Modell wird geladen...";
      color = "#0078d4";
      break;
    case "ready":
      text = isAnalyzing ? "Analysiert..." : "Bereit";
      color = isAnalyzing ? "#0078d4" : "#107c10";
      break;
    case "error":
      text = "Fehler";
      color = "#a4262c";
      break;
  }

  return (
    <div style={styles.container}>
      <span style={{ ...styles.dot, backgroundColor: color }} />
      <span style={{ ...styles.text, color }}>{text}</span>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  dot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    display: "inline-block",
  },
  text: {
    fontSize: "12px",
  },
} as const;
