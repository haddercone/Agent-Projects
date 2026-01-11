import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

export async function llm(prompt: string): Promise<string> {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string});

        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
        });

        return response.text as string;

    } catch {
        throw new Error("Error connection to google api")
    }
}