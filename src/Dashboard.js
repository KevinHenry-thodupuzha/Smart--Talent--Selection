import React from "react";
import "./styles.css";

function Dashboard({ setPage }) {
  return (
    <div className="page-content">
      <div className="card dashboard">
        <h1>Smart Talent Dashboard</h1>
        <p>AI-powered hiring system</p>

        <button onClick={() => setPage("upload")}>
          Upload Resumes
        </button>

        <button onClick={() => setPage("rank")}>
          Rank Candidates
        </button>
      </div>
    </div>
  );
}

export default Dashboard;