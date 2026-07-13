"use client";
import React from "react";

const AboutUs = () => {
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4 text-orange-600">✨ About Us</h2>
      <p className="text-gray-700 mb-6">
        The internet is full of long, complicated links that are hard to share
        and remember. Our URL shortener makes them simple, clean, and easy to
        use. We help individuals, creators, and businesses share links that look
        professional and are easy to manage.
      </p>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>🔗 <span className="font-semibold">Short & Simple</span> – Turn lengthy URLs into short, memorable links.</li>
        <li>🚀 <span className="font-semibold">Fast & Reliable</span> – Generate links instantly with seamless redirects.</li>
        <li>🛡️ <span className="font-semibold">Secure</span> – Duplicate checks and safe storage for your links.</li>
        <li>🎯 <span className="font-semibold">Custom Short Codes</span> – Personalize your links with your own text.</li>
        <li>📊 <span className="font-semibold">Trackable</span> – Monitor clicks and engagement with built‑in analytics.</li>
      </ul>
      <p className="text-gray-700 mt-6">
        Whether you’re sharing on social media, sending in emails, or just want
        a cleaner way to organize links, our tool helps you keep things neat and
        accessible.
      </p>
    </div>
  );
};

export default AboutUs;
