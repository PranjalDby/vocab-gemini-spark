import { toast } from "sonner";
import { Word, WritingAssessment } from "../utils/types";

const DEFAULT_API_KEY = ""; // User will need to provide this

export class GeminiService {
  private apiKey: string;

  constructor(apiKey: string = DEFAULT_API_KEY) {
    this.apiKey = apiKey;
  }

  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
    localStorage.setItem("gemini_api_key", apiKey);
  }

  getApiKey(): string {
    return this.apiKey || localStorage.getItem("gemini_api_key") || "";
  }

  hasApiKey(): boolean {
    return !!this.getApiKey();
  }

  async generateWord(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): Promise<Word | null> {
    if (!this.hasApiKey()) {
      toast.error("Please set your Google Gemini API key first");
      return null;
    }

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Generate a ${difficulty} vocabulary word with its definition, an example sentence, and 3 synonyms. Format the response as a JSON object with the following structure: 
              {
                "word": "vocabulary word",
                "definition": "definition of the word",
                "example": "example sentence using the word",
                "synonyms": ["synonym1", "synonym2", "synonym3"],
                "difficulty": "${difficulty}"
              }
              Only respond with the JSON object, nothing else.`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error("Gemini API error:", data);
        throw new Error(data.error?.message || "Failed to generate word");
      }

      const responseText = data.candidates[0].content.parts[0].text;
      
      // Extract JSON from the response
      const jsonMatch = responseText.match(/(\{[\s\S]*\})/);
      if (!jsonMatch) {
        throw new Error("Could not parse response");
      }
      
      const jsonResponse = JSON.parse(jsonMatch[0]);
      return jsonResponse as Word;
    } catch (error) {
      console.error("Error generating word:", error);
      toast.error("Failed to generate word. Please try again.");
      return null;
    }
  }

  async assessWriting(text: string): Promise<WritingAssessment | null> {
    if (!this.hasApiKey()) {
      toast.error("Please set your Google Gemini API key first");
      return null;
    }

    const trimmedText = text.trim();
    if (!trimmedText) {
      toast.error("Please enter some text to assess");
      return null;
    }

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Evaluate the following text for grammar, vocabulary usage, clarity, and style. Provide a score out of 100, feedback, strengths, areas to improve, and specific suggestions.
              Format the response as a JSON object with the following structure:
              {
                "score": (number between 0-100),
                "feedback": "overall feedback about the writing",
                "strengths": ["strength1", "strength2", "strength3"],
                "areasToImprove": ["area1", "area2", "area3"],
                "suggestions": ["suggestion1", "suggestion2", "suggestion3"]
              }
              
              Text to evaluate: "${trimmedText}"
              
              Only respond with the JSON object, nothing else.`
            }]
          }],
          generationConfig: {
            temperature: 0.2,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error("Gemini API error:", data);
        throw new Error(data.error?.message || "Failed to assess writing");
      }

      const responseText = data.candidates[0].content.parts[0].text;
      
      // Extract JSON from the response
      const jsonMatch = responseText.match(/(\{[\s\S]*\})/);
      if (!jsonMatch) {
        throw new Error("Could not parse response");
      }
      
      const jsonResponse = JSON.parse(jsonMatch[0]);
      return jsonResponse as WritingAssessment;
    } catch (error) {
      console.error("Error assessing writing:", error);
      toast.error("Failed to assess writing. Please try again.");
      return null;
    }
  }
}

export const geminiService = new GeminiService();
