import React from "react";
import "./styles.css";

function Navbar({ setPage, setLoggedIn }) {
  return (
    <div className="navbar">
      <h3 className="logo">Smart Talent</h3>

      <div className="nav-links">
        <span onClick={() => setPage("dashboard")}>Home</span>
        <span onClick={() => setPage("upload")}>Upload</span>
        <span onClick={() => setPage("rank")}>Rank</span>
        <span className="logout" onClick={() => setLoggedIn(false)}>
         Logout
        </span>
      </div>
    </div>
  );
}

export default Navbar;