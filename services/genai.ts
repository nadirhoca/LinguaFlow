import { GoogleGenAI, Type } from "@google/genai";
import { ProficiencyLevel, ExerciseType, ExerciseData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateExercise(
  level: ProficiencyLevel,
  type: ExerciseType,
  topic: string = "General"
): Promise<ExerciseData> {
  
  const model = "gemini-2.5-flash";
  let prompt = "";

  if (type === ExerciseType.READING) {
    prompt = `Create a reading comprehension exercise for a ${level} English learner about "${topic}".
    Include a short story or article (approx 150-300 words depending on level) and 3 multiple choice questions.`;
  } else if (type === ExerciseType.VOCABULARY) {
    prompt = `Create a vocabulary quiz for a ${level} English learner about "${topic}".
    Include a context paragraph (approx 50 words) and 3 questions asking for definitions or synonyms of words used in context.`;
  } else {
    prompt = `Create a grammar exercise for a ${level} English learner focusing on common mistakes.
    Include a short explanation and 3 multiple choice questions.`;
  }

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.STRING },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                answer: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as ExerciseData;
  }
  
  throw new Error("Failed to generate exercise");
}
