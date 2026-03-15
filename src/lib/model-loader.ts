/**
 * Model loading types and mock implementation.
 *
 * In the real add-in this loads an ONNX model via Transformers.js (WASM backend).
 * Here it simulates the loading progress so developers can see the loading UI states.
 */

export type ModelState =
  | { status: "idle"; progress: number }
  | { status: "loading"; progress: number }
  | { status: "ready"; progress: number }
  | { status: "error"; progress: number; error: string };

type SetModelState = (state: ModelState) => void;

/**
 * Simulates model loading with a progress animation.
 * Replace with real Transformers.js pipeline when integrating.
 */
export async function loadModel(setState: SetModelState): Promise<void> {
  setState({ status: "loading", progress: 0 });

  // Simulate download + init progress
  const steps = [10, 25, 45, 60, 78, 90, 100];
  for (const step of steps) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    setState({ status: "loading", progress: step });
  }

  setState({ status: "ready", progress: 100 });
}
