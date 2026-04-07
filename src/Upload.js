import React, { useState } from "react";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const uploadResume = async () => {
    if (!file) {
      setMessage("⚠️ Please select a file first");
      return;
    }

    // Optional: file type check
    if (file.type !== "application/pdf") {
      setMessage("❌ Only PDF files are allowed");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("Uploading...");

      await axios.post("http://127.0.0.1:8000/upload_resume/", formData);

      setMessage("✅ Resume uploaded successfully!");
      setFile(null);
    } catch (error) {
      console.error(error);
      setMessage("❌ Upload failed. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content">
      <div className="card">
        <h2>Upload Resume 📄</h2>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={uploadResume} disabled={loading}>
          {loading ? "Uploading..." : "Upload Candidate"}
        </button>

        {message && <p style={{ marginTop: "10px" }}>{message}</p>}
      </div>
    </div>
  );
}

export default Upload;