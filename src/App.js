import React, { useState } from "react";
import "./styles.css";

import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Upload from "./Upload";
import Rank from "./Rank";
import Navbar from "./Navbar";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("login");

  // 🔐 Not logged in
  if (!loggedIn) {
    if (page === "signup") return <Signup setPage={setPage} />;
    return <Login setLoggedIn={setLoggedIn} setPage={setPage} />;
  }

  // ✅ Logged in → show navbar + pages
  return (
    <>
      <Navbar setPage={setPage} setLoggedIn={setLoggedIn} />

      <div className="page">
        {page === "dashboard" && <Dashboard setPage={setPage} />}
        {page === "upload" && <Upload />}
        {page === "rank" && <Rank />}
      </div>
    </>
  );
}

export default App;