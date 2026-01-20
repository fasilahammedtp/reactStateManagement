import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import BlogContext from "./BlogContext";   // ✅ default import

ReactDOM.createRoot(document.getElementById("root")).render(
  <BlogContext>
    <App />
  </BlogContext>
);
