"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { toast } from "sonner";
import SkeletonCard from "./SkeletonCard";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import Image from "next/image";
import { Label } from "./ui/label";
import { Download } from "lucide-react";
import { notFound } from "next/navigation";

// Add helper to read from localStorage on init
const getFromLocalStorage = (key: string) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key) || "";
  }
  return "";
};

const MoodInput = () => {
  const [mood, setMood] = useState("");
  const [outfit, setOutfit] = useState("");
  const [image, setImage] = useState("");
  const [loadingStep, setLoadingStep] = useState("");
  const [gender, setGender] = useState("female");
  const [isPending, startTransition] = useTransition();
  const [isClient, setIsClient] = useState(false);

  console.log(gender);
  
  // Set client flag after hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!mood.trim()) {
      toast.error("Please enter your current mood");
      return;
    }

    startTransition(async () => {
      try {
        setLoadingStep("👗 AI Generating Outfit...");

        const res = await fetch("/api/recommend", {
          method: "POST",
          body: JSON.stringify({ mood, gender }),
          headers: { "Content-Type": "application/json" },
        });

        const contentType = res.headers.get("content-type") || "";

        if (!res.ok) {
          let message = "Failed to fetch outfit";
          if (contentType.includes("application/json")) {
            const errorData = await res.json().catch(() => null);
            message = errorData?.error || message;
          } else {
            const text = await res.text().catch(() => "");
            if (text) message = text;
          }
          throw new Error(message);
        }

        if (!contentType.includes("application/json")) {
          throw new Error("Invalid response from server");
        }

        setLoadingStep("🧠 Thinking about your mood...");
        await new Promise((r) => setTimeout(r, 1000));

        const data = await res.json();
        console.log(data);

        setLoadingStep("💄 Styling your look...");
        await new Promise((r) => setTimeout(r, 1000));

        setOutfit(data.outfit);
        setImage(data.imageUrl);

        setLoadingStep("⭐ Perfecting your look...");
        await new Promise((r) => setTimeout(r, 1000));

        setLoadingStep("");
      } catch (error: any) {
        console.log("Failed to get outfit on user mood.", error);
        setLoadingStep("");
        toast.error(`Something went wrong: ${error?.message || "Unknown error"}`);
      }
    });
  };

  return (
    <div>
      {/* Modern Gender Selection */}
      <div className="flex items-center justify-center gap-4 pt-6 pb-4">
        <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
          Select Style
        </h2>
        <div className="flex gap-3 bg-gray-100 p-2 rounded-full shadow-inner">
          <button
            type="button"
            onClick={() => setGender("male")}
            className={`relative px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
              gender === "male"
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105"
                : "bg-transparent text-gray-600 hover:bg-white hover:shadow-md"
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="text-lg">👔</span>
              Male
            </span>
            {gender === "male" && (
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 opacity-50 blur-md animate-pulse" />
            )}
          </button>
          
          <button
            type="button"
            onClick={() => setGender("female")}
            className={`relative px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
              gender === "female"
                ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg scale-105"
                : "bg-transparent text-gray-600 hover:bg-white hover:shadow-md"
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="text-lg">👗</span>
              Female
            </span>
            {gender === "female" && (
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 opacity-50 blur-md animate-pulse" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col text-center items-center justify-center md:pt-5 pt-14 px-4 sm:px-6 lg:px-8 w-full min-h-[60vh]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
            👗 AI Mood Stylist
          </h2>
          <p className="text-lg text-gray-600 mt-3 font-medium italic">
            &quot;Tell me how you feel, and I'll dress you&quot;
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-full max-w-4xl items-center justify-center gap-4 mt-6"
          aria-label="Mood input form"
        >
          <div className="relative w-full max-w-2xl group">
            {/* Animated gradient border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-2xl opacity-30 group-hover:opacity-60 blur transition duration-500 group-focus-within:opacity-100 animate-gradient-xy"></div>
            
            {/* Textarea */}
            <Textarea
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="✨ How are you feeling today? (e.g., happy, confident, relaxed...)"
              className="relative w-full min-h-[120px] px-6 py-4 bg-white/90 backdrop-blur-sm border-2 border-transparent rounded-2xl text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none text-lg shadow-lg hover:shadow-xl"
            />
            
            {/* Floating emoji indicator */}
            {mood && (
              <div className="absolute top-3 right-3 text-2xl animate-bounce">
                💭
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl justify-center">
          <Button
            type="submit"
            className="bg-green-300 hover:bg-green-400 text-white cursor-pointer transition w-full sm:w-auto flex-1"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                  ></path>
                </svg>
                {loadingStep || "⏳ Generating..."}
              </span>
            ) : (
              <p>
                <span className="text-blue-400 hover:text-blue-500 transition">
                  Get{" "}
                </span>
                Outfit
              </p>
            )}
          </Button>
          <Button
            type="button"
            className="cursor-pointer bg-red-300 hover:bg-red-400 transition w-full sm:w-auto flex-1"
            onClick={() => {
              setMood("");
              setOutfit("");
              setImage("");
            }}
          >
            Clear
          </Button>
          </div>
        </form>

        {isPending ? (
          <SkeletonCard />
        ) : outfit ? (
          <Card className="flex items-center justify-center max-w-3xl mt-4 bg-gray-200 prose w-full px-1 sm:px-4">
            <CardContent>
              <p className="">{outfit}</p>

              {image && (
                <div className="relative w-full mt-4 group">
                  <img
                    src={image}
                    alt={
                      outfit
                        ? `AI generated outfit for mood: ${mood}`
                        : "AI outfit"
                    }
                    className="w-full rounded-lg"
                    aria-label="AI generated outfit image"
                  />
                  <a
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    href={image}
                    className="absolute top-2 right-2 md:opacity-0 md:group-hover:opacity-100  transition-opacity bg-white/80 hover:bg-white text-black p-2 md:p-4 text-sm rounded-full shadow"
                  >
                    <Download className="size-5" />
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        ) : null}
      </div>

      {/* New Features */}
    </div>
  );
};

export default MoodInput;
