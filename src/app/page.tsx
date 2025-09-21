"use client";
import React, { useState } from "react";

const Page: React.FC = () => {
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");

  const handleExplain = () => {
    if (!code.trim()) {
      setExplanation("⚠️ Please enter some code to explain.");
    } else {
      // Dummy explanation (yahan aap AI API integrate kar sakte ho)
      setExplanation(
        "🔍 This is a simple explanation of your code. It declares variables and performs basic operations."
      );
    }
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-r from-blue-50 to-purple-50 flex flex-col items-center justify-center p-6">
      {/* Floating Icons */}
      <div className="fixed top-1/2 left-4 flex flex-col gap-4 -translate-y-1/2">
        <a href="#" className="bg-blue-600 p-3 rounded-full text-white shadow-lg hover:bg-blue-700 transition">
          F
        </a>
        <a href="#" className="bg-sky-400 p-3 rounded-full text-white shadow-lg hover:bg-sky-500 transition">
          T
        </a>
        <a href="#" className="bg-pink-500 p-3 rounded-full text-white shadow-lg hover:bg-pink-600 transition">
          I
        </a>
      </div>

      {/* Hero Section */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4 text-center">
        🤖 AI Code Explainer
      </h1>
      <p className="text-lg text-gray-600 mb-8 text-center max-w-2xl">
        Paste your code below and get a simple explanation powered by AI.
      </p>

      {/* Code Input */}
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Paste your code here..."
        className="w-full max-w-2xl h-40 p-4 border border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-blue-400 outline-none mb-6"
      />

      {/* Button */}
      <button
        onClick={handleExplain}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
      >
        Explain Code
      </button>

      {/* Output Section */}
      {explanation && (
        <div className="mt-8 w-full max-w-2xl bg-white p-6 rounded-xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-700 mb-3">Explanation:</h2>
          <p className="text-gray-600 whitespace-pre-wrap">{explanation}</p>
        </div>
      )}
    </main>
  );
};

export default Page;
