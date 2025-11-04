"use client";

import { useEffect, useState } from "react";

export default function AnimatedLogo() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      {/* Icon Part */}
      <div className="relative">
        {/* Outer rotating ring */}
        <div
          className={`absolute inset-0 w-12 h-12 rounded-full border-2 border-gradient transition-all duration-1000 ${
            isVisible ? "rotate-0 opacity-100" : "rotate-180 opacity-0"
          }`}
          style={{
            borderImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderImageSlice: 1,
            animation: "spin 8s linear infinite",
          }}
        />
        
        {/* Inner pulsing circle */}
        <div
          className={`w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-600 flex items-center justify-center shadow-lg transition-all duration-700 ${
            isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
          } group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-purple-500/50`}
          style={{
            animation: "pulse 3s ease-in-out infinite",
          }}
        >
          {/* S Letter */}
          <span className="text-white font-bold text-2xl tracking-tighter">
            S
          </span>
        </div>

        {/* Sparkle effects */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-pink-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping" style={{ animationDelay: "0.2s" }} />
      </div>

      {/* Text Part */}
      <div className="flex flex-col">
        <div className="flex items-center">
          {["S", "T", "Y", "L", "Y", "S", "T"].map((letter, index) => (
            <span
              key={index}
              className={`text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent transition-all duration-500 hover:scale-110 inline-block ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: "-0.05em",
              }}
            >
              {letter}
            </span>
          ))}
        </div>
        <span
          className={`text-xs tracking-widest text-gray-500 uppercase transition-all duration-700 ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
          }`}
          style={{ transitionDelay: "700ms" }}
        >
          AI Mood Stylist
        </span>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  );
}
