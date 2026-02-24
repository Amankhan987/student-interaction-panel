import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // 1️⃣ Login Status
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 2️⃣ Click Counter
  const [count, setCount] = useState(0);

  // 3️⃣ Theme Switcher
  const [darkTheme, setDarkTheme] = useState(false);

  // 5️⃣ Feedback Input
  const [feedback, setFeedback] = useState("");

  // 4️⃣ Component Load Message
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return (
    <div className={darkTheme ? "dark" : "light"}>
      <h1>Student Interaction Panel</h1>

      {/* Login Section */}
      <h2>{isLoggedIn ? "User Logged In" : "User Logged Out"}</h2>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <hr />

      {/* Click Counter */}
      <h2>Total Clicks: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>

      <hr />

      {/* Theme Switcher */}
      <button onClick={() => setDarkTheme(!darkTheme)}>
        Switch to {darkTheme ? "Light" : "Dark"} Theme
      </button>

      <hr />

      {/* Feedback Section */}
      <h2>Give Your Feedback:</h2>
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback..."
      />
      <p>Your Feedback: {feedback}</p>

    </div>
  );
}

export default App;