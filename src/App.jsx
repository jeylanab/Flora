import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";

function App() {
  return (
    <Router>
      <Routes>
        {/* This must match the path exactly */}
        <Route path="/" element={<Home />} />
        {/* Add placeholders for other paths so they don't stay white */}
        <Route path="/menu" element={<Home />} /> 
        <Route path="/fav" element={<Home />} />
        <Route path="/lang" element={<Home />} />
      </Routes>
    </Router>
  );
  
}

export default App;