import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import DesignCanvas from "./components/DesignCanvas";
import { DesignProvider } from "./context/DesignContext";

function App() {
  return (
    <DesignProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/design" element={<DesignCanvas />} />
        </Routes>
      </Router>
    </DesignProvider>
  );
}


export default App;
