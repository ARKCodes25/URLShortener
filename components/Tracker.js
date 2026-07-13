"use client";
import { useState, useEffect } from "react";

export default function Tracker() {
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/tracker");
      const data = await res.json();
      setClicks(data.totalClicks);
    }
    fetchData();
  }, []);

  return (
    <div className="bg-amber-500 p-4 mt-6 rounded-lg shadow-md text-center">
      <p className="text-xl font-bold text-amber-950">Tracker</p>
      <p className="text-amber-900 font-semibold">Total Clicks: {clicks}</p>
    </div>
  );
}
