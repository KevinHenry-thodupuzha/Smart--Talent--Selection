import React, { useState } from "react";

function Signup({ setPage }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSignup = () => {
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Account created!");
    setPage("login");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Account 🚀</h2>

        <input placeholder="Username" onChange={(e) => setUser(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />

        <button onClick={handleSignup}>Sign Up</button>
      </div>
    </div>
  );
}

export default Signup;