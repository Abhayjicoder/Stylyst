import { hf } from "@/lib/openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    if (!process.env.HUGGINGFACE_API_KEY) {
      return NextResponse.json(
        { error: "Server misconfiguration: HUGGINGFACE_API_KEY is not set" },
        { status: 500 }
      );
    }

    const { mood, gender } = await req.json();

    const prompt = `
   You are a professional fashion stylist in 2025, with an eye for modern, respectful, and stylish outfits that reflect current trends and cultural awareness.

    Your task is to suggest a fashionable outfit for a ${gender} who is currently feeling "${mood}". Prioritize style, comfort, and self-expression — ensure the outfit is current, age-appropriate, and suitable for everyday wear or casual occasions.

    If the gender is unclear, default to "female".

    Now, suggest **3 curated outfit ideas** specifically for that ${gender} and mood. For each outfit:

    - List key clothing pieces (top, bottom, shoes, outerwear, accessories)
    - Include a short explanation of why each item was chosen (style, comfort, color psychology, etc.)
    - Use relevant emojis to make the list fun and expressive for both gender
    - Format each outfit clearly with a title and bullet points

    Keep the tone **warm, aesthetic, modern and concise** — make it feel like it’s coming from a friendly, stylish best friend who truly understands both fashion and emotions. 
  `;

    // Use Hugging Face SDK which handles the new API automatically
    try {
      const textResult = await hf.textGeneration({
        model: "gpt2",
        inputs: `Fashion stylist recommendation for ${gender} feeling ${mood}:\n\n`,
        parameters: {
          max_new_tokens: 400,
          temperature: 0.8,
          return_full_text: false,
        },
      });
      
      var outfit = textResult.generated_text || "";
    } catch (error) {
      console.log("Text generation failed, using fallback", error);
      var outfit = "";
    }
    
    // If generation fails or output is too short, use fallback template
    if (!outfit || outfit.length < 50) {
      outfit = `## Outfit 1: ${mood.charAt(0).toUpperCase() + mood.slice(1)} Vibes ✨\n- Top: Comfortable and stylish piece that matches your ${mood} mood\n- Bottom: Well-fitted pants or skirt\n- Shoes: Matching footwear for comfort\n- Accessories: Minimal jewelry\n\n## Outfit 2: Casual Chic 🌟\n- Top: Relaxed fit shirt\n- Bottom: Denim or casual pants\n- Shoes: Sneakers or flats\n- Accessories: Simple bag\n\n## Outfit 3: Elegant Style 💫\n- Top: Sophisticated blouse\n- Bottom: Tailored trousers\n- Shoes: Classic heels or loafers\n- Accessories: Statement piece`;
    }

    if (!outfit.trim()) {
      return NextResponse.json(
        { error: "Failed to generate outfit description" },
        { status: 502 }
      );
    }

    // Use Hugging Face SDK for image generation
    const imagePrompt = `Professional fashion photography, ${gender} outfit, trendy modern style, pastel colors, flat lay composition, high quality, 4k`;
    
    console.log("Attempting image generation with prompt:", imagePrompt);
    
    try {
      const imageBlob: any = await hf.textToImage({
        model: "black-forest-labs/FLUX.1-schnell",
        inputs: imagePrompt,
      });

      console.log("Image blob received, type:", typeof imageBlob);

      if (imageBlob && typeof imageBlob.arrayBuffer === 'function') {
        const arrayBuffer = await imageBlob.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Image = buffer.toString('base64');
        const imageUrl = `data:image/png;base64,${base64Image}`;
        console.log("Image generated successfully, size:", buffer.length);
        return NextResponse.json({ outfit, imageUrl });
      } else {
        console.log("Image blob is not a valid Blob, returning without image");
        return NextResponse.json({ outfit, imageUrl: "" });
      }
    } catch (imageError: any) {
      console.error("Image generation error:", imageError?.message || imageError);
      // If image generation fails, return outfit without image
      return NextResponse.json({ outfit, imageUrl: "" });
    }
  } catch (error) {
    console.log("Error, Failed API request", error);
    return NextResponse.json(
      { error: "Something went wrong in /api/recommend" },
      { status: 500 }
    );
  }
}
