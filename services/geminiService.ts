
import { GoogleGenAI } from "@google/genai";
import { Phase, PhaseData } from '../types';
import { PHASE_DATA } from '../constants';

const getApiKey = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
  }
  return apiKey;
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

function formatPhaseDataForPrompt(phaseData: PhaseData): string {
  const details = phaseData.details;
  let formattedString = `Description: ${phaseData.description}\n`;
  
  const formatSection = (title: string, items: string[]) => `${title}: ${items.join(', ')}\n`;

  formattedString += formatSection("Challenges", details.challenges.items);
  formattedString += formatSection("Focus Areas", details.focusAreas.items);
  formattedString += formatSection("Key Actions", details.keyActions.items);
  formattedString += formatSection("Goals", details.goals.items);

  return formattedString;
}

export const getStrategicAdvice = async (phase: Phase, query: string, chatHistory: string): Promise<string> => {
  const phaseData = PHASE_DATA[phase];
  if (!phaseData) {
    return "I'm sorry, I couldn't find information for that growth phase.";
  }

  const systemInstruction = `You are an expert marketing strategist from the Bytecode Sustainable Marketing Agency, specializing in the CEI (Connect-Empower-Impact) framework for purpose-led brands. Your advice must be actionable, strategic, and strictly aligned with the principles of the user's current growth phase. Do not suggest actions from other phases. Keep your responses concise, focused, and formatted with markdown for readability (e.g., using lists and bold text). The user's current phase is ${phase}.`;

  const phaseContext = formatPhaseDataForPrompt(phaseData);
  
  const prompt = `
    Framework Context for Phase "${phase}":
    ${phaseContext}
    ---
    Previous Conversation:
    ${chatHistory}
    ---
    User's New Question:
    "${query}"
    
    Please provide a strategic recommendation based on this question, within the context of the "${phase}" phase ONLY.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    if (response && response.text) {
      return response.text;
    } else {
      return "I'm sorry, I couldn't generate a response. Please try again.";
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "An error occurred while getting advice. Please check your API key and network connection.";
  }
};
