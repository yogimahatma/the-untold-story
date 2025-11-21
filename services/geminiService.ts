import { GoogleGenAI } from "@google/genai";
import { CaseFormData } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is missing in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCaseFile = async (data: CaseFormData): Promise<string> => {
  const ai = getClient();

  const prompt = `
    Role: You are a specialized horror writer and documentarian for "The Archive of Collapse".
    Task: Write a disturbing, documentary-style narrative (approx. 4000 words) about a collapsed bloodline.
    
    Language: ${data.language}
    
    Inputs:
    1. Location: ${data.location}
    2. Starting Era: ${data.startingEra}
    3. Catalyst for Isolation: ${data.catalyst}

    The Narrative MUST follow this strict structure and tone:

    TONE: 
    - Use a "YouTube documentary horror" narration style.
    - Use "We" or "You" (second-person plural) perspective occasionally.
    - Dark, clinical, yet evocative.
    - Explicitly state near the beginning: "This is not folklore. This is not legend. This happened."
    - EXTREMELY DETAILED: To reach the word count, you must describe specific incidents, diary entries, specific deformities, and daily rituals in great detail. Do not rush the timeline.

    THEMES (Must include all):
    1. Remote, isolated setting (hard to reach).
    2. A family/clan isolated for centuries.
    3. Obsession with a "pure bloodline" (closed lineage, extreme inbreeding, described biologically/sociologically, NOT erotically).
    4. Progressive physical/biological abnormalities (deformities, frail bodies, strange physiology, grim but not gratuitously gory).
    5. Government/Institutional cover-up (erasing records, moving survivors).
    6. Multigenerational tragedy (suffering over 100-300 years).
    7. Children as the main victims of ancestral decisions.
    8. Unresolved mystery/ambiguity at the end.

    STRUCTURE:
    1. Opening: Hook the reader. Describe the location/remnants. State "This is not folklore."
    2. Origins: How the clan formed in the ${data.startingEra} based on the Catalyst: "${data.catalyst}".
    3. The Descent (EXPAND HEAVILY): Describe the generations passing. The rise of the closed bloodline. Early defects. Quote specific (fictional) letters or journals.
    4. The Horror (EXPAND HEAVILY): Increasingly severe abnormalities. Social decline. Fear of the outside. Specific anecdotes of failed attempts to leave.
    5. The Discovery: Arrival of outsiders (doctors, officials) too late. Detailed description of what they found.
    6. The Cover-up: The files are sealed. The site is scrubbed.
    7. Ending: Ambiguous suggestion that the bloodline persists.

    Output strictly the story text. Do not output markdown title headers like "**Opening**". Use standard paragraph spacing.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.8, // High creativity for horror
        // 2.5 Flash supports thinking config for better reasoning on long stories,
        // but standard generation is safer if thinking budget is not explicitly managed/available for all tiers yet.
        // We rely on the strong structural prompt.
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text generated from the model.");
    }
    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};