// Import React hooks
// useState allows us to keep state (like a variable that triggers a re-render when it changes)
// useEffect allows us to run code when the component mounts or updates
import { useEffect, useState } from "react";

function App() {
  // 1️⃣ Create a state variable called `status`
  // Initial value is "Loading..." while we wait for backend response
  const [status, setStatus] = useState("Loading...");

  // 2️⃣ useEffect runs once when the component mounts (empty dependency array [])
  useEffect(() => {
    // 3️⃣ Fetch data from the backend API
    // `import.meta.env.VITE_API_URL` reads the API URL from .env file
    fetch(`${import.meta.env.VITE_API_URL}/api/health`)
      .then((res) => {
        // 4️⃣ Check if the response is okay
        if (!res.ok) throw new Error("Network response not ok");
        return res.json(); // Parse JSON from backend
      })
      .then((data) => {
        // 5️⃣ Update the `status` state with data from backend
        setStatus(data.status); // This triggers React to re-render the component
      })
      .catch((err) => {
        // 6️⃣ Handle errors (backend down, network issues)
        console.error("Error fetching backend:", err);
        setStatus("Backend not reachable");
      });
  }, []); // empty dependency array → runs only once

  // 7️⃣ JSX: what is rendered on the screen
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        {/* App Title */}
        <h1 className="text-2xl font-bold mb-2">React + Docker</h1>

        {/* Backend status label */}
        <p className="text-gray-600">Backend Status:</p>

        {/* Backend status value */}
        {/* Conditional styling: green if OK, red if not */}
        <p
          className={`font-semibold ${
            status.includes("OK") ? "text-green-600" : "text-red-600"
          }`}
        >
          {status}
        </p>
      </div>
    </div>
  );
}

// 8️⃣ Export the component so it can be used in main.jsx
export default App;
