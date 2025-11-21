import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";

export default function App() {
  const [events, setEvents] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(stored);
  }, []);

  // Save to localStorage
  const addEvent = (event) => {
    const updated = [...events, event];
    setEvents(updated);
    localStorage.setItem("events", JSON.stringify(updated));
  };

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home events={events} />} />
        <Route path="/create" element={<CreateEvent addEvent={addEvent} />} />
      </Routes>
    </BrowserRouter>
  );
}
