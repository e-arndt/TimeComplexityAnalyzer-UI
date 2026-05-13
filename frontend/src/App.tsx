import { useState } from "react";
import "./App.css";

type AlgorithmKey = "bubble-sort" | "merge-sort" | "linear-search" | "constant-time";
type DatasetSize = "small" | "medium" | "large";
type DatasetType = "random" | "reverse";

const algorithmLabels: Record<AlgorithmKey, string> = {
  "bubble-sort": "Bubble Sort",
  "merge-sort": "Merge Sort",
  "linear-search": "Linear Search",
  "constant-time": "Constant Time",
};

const complexityLabels: Record<AlgorithmKey, string> = {
  "bubble-sort": "O(n²)",
  "merge-sort": "O(n log n)",
  "linear-search": "O(n)",
  "constant-time": "O(1)",
};

const datasetSizeLabels: Record<DatasetSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
};

const datasetTypeLabels: Record<DatasetType, string> = {
  random: "Random",
  reverse: "Reverse Ordered",
};

function App() {
  const [algorithm, setAlgorithm] = useState<AlgorithmKey>("bubble-sort");
  const [datasetSize, setDatasetSize] = useState<DatasetSize>("medium");
  const [datasetType, setDatasetType] = useState<DatasetType>("random");
  const [status, setStatus] = useState("Idle");
  const [runtime, setRuntime] = useState<string>("--");

  function handleRunBenchmark() {
    setStatus("Running");

    // Temporary fake runtime until the frontend is connected to the benchmark engine.
    const simulatedRuntime = Math.floor(Math.random() * 5000 + 10);

    setTimeout(() => {
      setRuntime(simulatedRuntime.toString());
      setStatus("Complete");
    }, 700);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Algorithm Performance Dashboard</p>
          <h1>Time Complexity Analyzer</h1>
          <p className="subtitle">
            A web UI for running benchmarks, comparing algorithms, and visualizing computational load.
          </p>
        </div>
      </header>

      <main className="dashboard">
        <section className="card controls-card">
          <h2>Benchmark Controls</h2>
          <p className="card-description">
            Select a benchmark configuration and run an algorithm test.
          </p>

          <div className="form-grid">
            <label>
              Algorithm
              <select
                value={algorithm}
                onChange={(event) => setAlgorithm(event.target.value as AlgorithmKey)}
              >
                <option value="bubble-sort">Bubble Sort — O(n²)</option>
                <option value="merge-sort">Merge Sort — O(n log n)</option>
                <option value="linear-search">Linear Search — O(n)</option>
                <option value="constant-time">Constant Time — O(1)</option>
              </select>
            </label>

            <label>
              Dataset Size
              <select
                value={datasetSize}
                onChange={(event) => setDatasetSize(event.target.value as DatasetSize)}
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </label>

            <label>
              Dataset Type
              <select
                value={datasetType}
                onChange={(event) => setDatasetType(event.target.value as DatasetType)}
              >
                <option value="random">Random</option>
                <option value="reverse">Reverse Ordered</option>
              </select>
            </label>
          </div>

          <button type="button" onClick={handleRunBenchmark}>
            Run Benchmark
          </button>
        </section>

        <section className="card active-card">
          <div className="section-heading">
            <div>
              <h2>Active Benchmark</h2>
              <p className="card-description">Live benchmark status and relative activity.</p>
            </div>
            <span className="status-pill">{status}</span>
          </div>

          <div className="meter-placeholder">
            <span>Telemetry Meter Placeholder</span>
          </div>

          <div className="result-grid">
            <div>
              <span className="metric-label">Runtime</span>
              <strong>{runtime} ms</strong>
            </div>
            <div>
              <span className="metric-label">Complexity</span>
              <strong>{complexityLabels[algorithm]}</strong>
            </div>
            <div>
              <span className="metric-label">Dataset</span>
              <strong>
                {datasetSizeLabels[datasetSize]} / {datasetTypeLabels[datasetType]}
              </strong>
            </div>
          </div>
        </section>

        <section className="card scoreboard-card">
          <h2>Top 5 Benchmarks</h2>
          <p className="card-description">
            Placeholder for saved benchmark rankings and future bar-style comparisons.
          </p>

          <ol className="score-list">
            <li>
              <span>Bubble Sort / Reverse / Large</span>
              <strong>5421 ms</strong>
            </li>
            <li>
              <span>Merge Sort / Random / Large</span>
              <strong>42 ms</strong>
            </li>
            <li>
              <span>Linear Search / Random / Medium</span>
              <strong>8 ms</strong>
            </li>
          </ol>
        </section>

        <section className="card chart-card">
          <h2>Future Charts</h2>
          <p className="card-description">
            This area will eventually hold runtime graphs, scaling curves, and algorithm comparisons.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;