import React, { useState } from "react";
import axios from "axios";

function Rank() {
  const [jd, setJd] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const rankCandidates = async () => {
    if (!jd.trim()) {
      setMessage("⚠️ Please enter a job description");
      return;
    }

    try {
      setLoading(true);
      setMessage("Analyzing resumes...");

      const res = await axios.post("http://127.0.0.1:8000/rank/", null, {
        params: { jd: jd }
      });

      setResults(res.data.ranked_candidates || []);
      setMessage("✅ Analysis complete");
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to fetch results");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content">
      <div className="card dashboard">
        <h2>AI Candidate Ranking 🤖</h2>

        <textarea
          placeholder="Enter Job Description (e.g. Python backend developer with API experience)"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />

        <button onClick={rankCandidates} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Candidates"}
        </button>

        {message && <p style={{ marginTop: "10px" }}>{message}</p>}

        <h3>Results</h3>

        {results.length === 0 && !loading && (
          <p>No results yet. Upload resumes and analyze.</p>
        )}

        {results.map((r, i) => (
          <div key={i} className="result-card">
            <strong>{r.filename}</strong>

            <p className="score">
              Score: {r.score}%
            </p>

            {/* Simple progress bar */}
            <div style={{
              background: "#eee",
              borderRadius: "8px",
              height: "8px",
              marginBottom: "8px"
            }}>
              <div style={{
                width: `${r.score}%`,
                height: "100%",
                borderRadius: "8px",
                background: "linear-gradient(90deg, #667eea, #764ba2)"
              }} />
            </div>

            <p>{r.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Rank;