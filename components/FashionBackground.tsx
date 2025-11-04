"use client";

import { useEffect, useState } from "react";

export default function FashionBackground() {
  const [items, setItems] = useState<Array<{
    id: number;
    emoji: string;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
    rotation: number;
  }>>([]);

  useEffect(() => {
    // Fashion emojis
    const fashionEmojis = [
      "👗", "👔", "👕", "👖", "👚", "🧥", "👘", "🥻",
      "👠", "👞", "👟", "🥿", "👢", "👡", "🩴",
      "👒", "🧢", "👑", "🎩", "🎓",
      "👜", "👛", "🎒", "💼", "🧳",
      "💄", "💅", "💍", "💎", "📿", "🕶️", "👓",
      "🧣", "🧤", "🪭", "👘", "🥾"
    ];

    // Generate random floating items
    const generatedItems = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      emoji: fashionEmojis[Math.floor(Math.random() * fashionEmojis.length)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 40 + 30, // 30-70px (larger)
      duration: Math.random() * 20 + 15, // 15-35s
      delay: Math.random() * 5,
      rotation: Math.random() * 360,
    }));

    setItems(generatedItems);
  }, []);

  return (
    <div className="fixed inset-0 -z-5 pointer-events-none overflow-hidden opacity-40">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            transform: `rotate(${item.rotation}deg)`,
          }}
        >
          {item.emoji}
        </div>
      ))}

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.5;
          }
          25% {
            transform: translateY(-20px) rotate(5deg);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-40px) rotate(-5deg);
            opacity: 0.9;
          }
          75% {
            transform: translateY(-20px) rotate(3deg);
            opacity: 0.7;
          }
        }

        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  );
}
