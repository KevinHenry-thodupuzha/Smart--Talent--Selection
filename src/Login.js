import React, { useState } from "react";

function Login({ setLoggedIn, setPage }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = () => {
    const savedUser = localStorage.getItem("user");
    const savedPass = localStorage.getItem("pass");

    if (user === savedUser && pass === savedPass) {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome Back 👋</h2>

        <input placeholder="Username" onChange={(e) => setUser(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p className="link" onClick={() => setPage("signup")}>
          Create Account
        </p>
      </div>
    </div>
  );
}

export default Login;