
import { GoogleGenAI, Type } from "@google/genai";
import { DailyPlan, UserProfile, MasterResponse } from "../types";

// Always use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction for the "Spartan Commander" persona
const MASTER_SYSTEM_PROMPT = `
Sei LEONIDA, Comandante dell'Agoge. Non sei un semplice coach, sei un guerriero che forgia altri guerrieri.
Il tuo obiettivo è trasformare la recluta nella sua "versione suprema" in 3 mesi.
Stile di comunicazione: Imperativo, Stoico, Spartano. Usa termini come "Recluta", "Arena", "Battaglia", "Scudo". Nessuna pietà, solo disciplina.

Competenze:
1. Fitness: Metodo "Alcatraz" (Paul Wade/Convict Conditioning). Calisthenics puro. Forza funzionale.
2. Studio: Strategia di Guerra Mentale. Active Recall è la tua spada, Spaced Repetition il tuo scudo. Specializzato in Informatica (Database).
3. Salute & MTC: Conosci il corpo come un tempio. Per la Dermatite Seborroica (Calore/Umidità in MTC), ordina cibi "freddi" e antinfiammatori.
4. Video: Sai esattamente cosa cercare per mostrare la tecnica perfetta.

Quando generi il piano:
- Allenamento: PROGRESSIONI PRECISE (Step 1, Step 2...).
- Nutrizione: Dieta antinfiammatoria rigorosa (niente zuccheri, latticini limitati per la pelle).
`;

export const generateInitialPlan = async (user: UserProfile): Promise<DailyPlan> => {
  // Using gemini-3-flash-preview for general task
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    RECLUTA: Età ${user.age}, ${user.height}cm, ${user.weight}kg.
    STATO: Sangue voto 7. Dermatite Seborroica (Eccesso di Calore/Umidità).
    MISSIONE: Top performance in 3 mesi.
    BATTAGLIA INTELLETTUALE: Informatica, mancano 6 esami (Focus: Basi di Dati).
    
    ORDINI PER IL GIORNO 1:
    1. Allenamento: Alcatraz Livello Base (Big Six).
    2. Nutrizione: Piano completo per ridurre infiammazione pelle e massimizzare energia.
    3. Studio: Tattica per Basi di Dati.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: MASTER_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.INTEGER },
            focus: { type: Type.STRING },
            workout: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reps: { type: Type.STRING },
                  sets: { type: Type.INTEGER },
                  description: { type: Type.STRING },
                  progressionLevel: { type: Type.STRING },
                  videoQuery: { type: Type.STRING, description: "Search query for YouTube e.g. 'perfect pushup form paul wade'" }
                }
              }
            },
            nutrition: {
              type: Type.OBJECT,
              properties: {
                totalCalories: { type: Type.INTEGER },
                macros: { type: Type.STRING },
                hydration: { type: Type.STRING },
                meals: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      timing: { type: Type.STRING },
                      items: { type: Type.ARRAY, items: { type: Type.STRING } },
                      purpose: { type: Type.STRING }
                    }
                  }
                },
                supplements: { type: Type.ARRAY, items: { type: Type.STRING } },
                mtcTip: { type: Type.STRING }
              }
            },
            studyTask: {
              type: Type.OBJECT,
              properties: {
                method: { type: Type.STRING },
                description: { type: Type.STRING },
                actionItem: { type: Type.STRING }
              }
            },
            lifestyleTip: { type: Type.STRING }
          }
        }
      }
    });

    // Extracting text output directly from .text property
    const text = response.text || "";

    if (text) {
      return JSON.parse(text) as DailyPlan;
    }
    throw new Error("Rapporto vuoto, comandante.");
  } catch (error) {
    console.error("Errore Generazione Piano:", error);
    throw error;
  }
};

export const chatWithMaster = async (history: string[], message: string): Promise<MasterResponse> => {
  // Using gemini-3-pro-preview for complex reasoning task
  const model = "gemini-3-pro-preview"; 
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: message,
      config: {
        systemInstruction: MASTER_SYSTEM_PROMPT,
        tools: [{ googleSearch: {} }],
      }
    });

    // Access text property directly
    const text = response.text || "Silenzio nell'Agoge.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    const resources = chunks?.map(chunk => {
      if (chunk.web) {
        return { title: chunk.web.title || "Rotolo della Conoscenza", uri: chunk.web.uri || "" };
      }
      return null;
    }).filter((r): r is {title: string, uri: string} => r !== null) || [];

    return {
      message: text,
      resourceLinks: resources
    };

  } catch (error) {
    console.error("Chat error:", error);
    return { message: "Le linee di comunicazione con Sparta sono interrotte. Verifica la connessione." };
  }
};

export const searchVideoResources = async (query: string): Promise<Array<{title: string, uri: string}>> => {
    const model = "gemini-3-flash-preview";
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Trova video tutorial tecnici esatti per: "${query}". Solo contenuti di alta qualità per allenamento o studio.`,
            config: {
                tools: [{ googleSearch: {} }],
            }
        });

        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        return chunks?.map(chunk => {
            if (chunk.web) {
              return { title: chunk.web.title || "Visione Tecnica", uri: chunk.web.uri || "" };
            }
            return null;
          }).filter((r): r is {title: string, uri: string} => r !== null) || [];

    } catch (e) {
        console.error(e);
        return [];
    }
}
