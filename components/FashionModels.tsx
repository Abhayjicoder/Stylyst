"use client";

import { useEffect, useState } from "react";

export default function FashionModels() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 -z-5 pointer-events-none overflow-hidden h-64">
      {/* Female Model - Walking from left */}
      <div
        className={`absolute bottom-0 transition-all duration-1000 ${
          isVisible ? "left-[10%]" : "-left-32"
        }`}
        style={{
          animation: "walkPose 4s ease-in-out infinite",
        }}
      >
        <div className="relative">
          {/* Female silhouette with SVG */}
          <svg
            width="120"
            height="200"
            viewBox="0 0 120 200"
            className="drop-shadow-2xl"
          >
            {/* Head */}
            <circle cx="60" cy="25" r="18" fill="url(#femaleGradient)" />
            
            {/* Body */}
            <ellipse cx="60" cy="70" rx="22" ry="35" fill="url(#femaleGradient)" />
            
            {/* Dress/Skirt */}
            <path
              d="M 38 70 Q 30 120 35 150 L 85 150 Q 90 120 82 70 Z"
              fill="url(#dressGradient)"
              className="animate-sway"
            />
            
            {/* Arms */}
            <path
              d="M 40 55 Q 25 70 30 90"
              stroke="url(#femaleGradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className="animate-arm-swing"
            />
            <path
              d="M 80 55 Q 95 70 90 90"
              stroke="url(#femaleGradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className="animate-arm-swing-reverse"
            />
            
            {/* Legs */}
            <path
              d="M 50 150 L 45 195"
              stroke="url(#femaleGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              className="animate-leg-walk"
            />
            <path
              d="M 70 150 L 75 195"
              stroke="url(#femaleGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              className="animate-leg-walk-reverse"
            />
            
            {/* Accessories - Handbag */}
            <ellipse cx="25" cy="85" rx="8" ry="10" fill="#ff69b4" opacity="0.8" />
            
            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="femaleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ff6b9d" />
                <stop offset="100%" stopColor="#c44569" />
              </linearGradient>
              <linearGradient id="dressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffa8d5" />
                <stop offset="100%" stopColor="#ff6b9d" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Fashion sparkles */}
          <div className="absolute -top-2 -right-2 text-2xl animate-ping">✨</div>
        </div>
      </div>

      {/* Male Model - Walking from right */}
      <div
        className={`absolute bottom-0 transition-all duration-1000 ${
          isVisible ? "right-[10%]" : "-right-32"
        }`}
        style={{
          animation: "walkPose 4s ease-in-out infinite",
          animationDelay: "2s",
        }}
      >
        <div className="relative">
          {/* Male silhouette with SVG */}
          <svg
            width="120"
            height="200"
            viewBox="0 0 120 200"
            className="drop-shadow-2xl"
          >
            {/* Head */}
            <circle cx="60" cy="25" r="18" fill="url(#maleGradient)" />
            
            {/* Body/Torso */}
            <rect x="42" y="45" width="36" height="50" rx="8" fill="url(#maleGradient)" />
            
            {/* Jacket/Blazer */}
            <path
              d="M 38 50 L 38 95 L 82 95 L 82 50 Z"
              fill="url(#jacketGradient)"
              opacity="0.9"
            />
            
            {/* Arms */}
            <path
              d="M 42 55 Q 25 70 28 90"
              stroke="url(#maleGradient)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              className="animate-arm-swing-reverse"
            />
            <path
              d="M 78 55 Q 95 70 92 90"
              stroke="url(#maleGradient)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              className="animate-arm-swing"
            />
            
            {/* Pants */}
            <rect x="45" y="95" width="14" height="100" fill="url(#pantsGradient)" />
            <rect x="61" y="95" width="14" height="100" fill="url(#pantsGradient)" />
            
            {/* Shoes */}
            <ellipse cx="52" cy="195" rx="10" ry="5" fill="#333" />
            <ellipse cx="68" cy="195" rx="10" ry="5" fill="#333" />
            
            {/* Tie */}
            <path
              d="M 60 45 L 58 70 L 60 85 L 62 70 Z"
              fill="#4a90e2"
              className="animate-sway"
            />
            
            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="maleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
              <linearGradient id="jacketGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4a5568" />
                <stop offset="100%" stopColor="#2d3748" />
              </linearGradient>
              <linearGradient id="pantsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2d3748" />
                <stop offset="100%" stopColor="#1a202c" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Fashion sparkles */}
          <div className="absolute -top-2 -left-2 text-2xl animate-ping" style={{ animationDelay: "0.5s" }}>✨</div>
        </div>
      </div>

      <style jsx>{`
        @keyframes walkPose {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          25% {
            transform: translateY(-10px) scale(1.02);
          }
          50% {
            transform: translateY(0px) scale(1);
          }
          75% {
            transform: translateY(-8px) scale(1.01);
          }
        }

        @keyframes sway {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(3deg);
          }
        }

        @keyframes arm-swing {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(-15deg);
          }
        }

        @keyframes arm-swing-reverse {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(15deg);
          }
        }

        @keyframes leg-walk {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(-5px);
          }
        }

        @keyframes leg-walk-reverse {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(5px);
          }
        }

        .animate-sway {
          animation: sway 2s ease-in-out infinite;
          transform-origin: top center;
        }

        .animate-arm-swing {
          animation: arm-swing 2s ease-in-out infinite;
          transform-origin: top;
        }

        .animate-arm-swing-reverse {
          animation: arm-swing-reverse 2s ease-in-out infinite;
          transform-origin: top;
        }

        .animate-leg-walk {
          animation: leg-walk 1s ease-in-out infinite;
        }

        .animate-leg-walk-reverse {
          animation: leg-walk-reverse 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
