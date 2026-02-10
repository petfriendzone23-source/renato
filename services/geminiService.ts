
import { GoogleGenAI, Type } from "@google/genai";
import { WorkoutFormData, WorkoutPlan, ExperienceLevel } from "../types";

export const generateWorkoutPlan = async (formData: WorkoutFormData): Promise<WorkoutPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Como um personal trainer especialista, crie um plano de treino detalhado:
    - Objetivo: ${formData.goal}
    - Nível de Experiência: ${formData.level}
    - Frequência: ${formData.daysPerWeek} dias por semana
    - Equipamentos Disponíveis: ${formData.availableEquipment.join(', ')}
    - Áreas de Foco solicitadas: ${formData.focusAreas.join(', ')}
    - Observações Adicionais: ${formData.notes || 'Nenhuma'}

    Regras:
    1. Organize o treino de forma lógica (ex: Push/Pull/Legs ou Full Body conforme a frequência).
    2. Explique brevemente o porquê dessa estrutura no sumário.
    3. Use nomes de exercícios comuns em academias brasileiras.
    4. Responda estritamente em Português do Brasil no formato JSON.
  `;

  return callGemini(ai, prompt);
};

export const generateIsolatedWorkout = async (muscleGroup: string, level: ExperienceLevel): Promise<WorkoutPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Como um personal trainer especialista, crie um treino ISOLADO de alto rendimento para um ÚNICO DIA:
    - Grupo Muscular Foco: ${muscleGroup}
    - Nível do Aluno: ${level}
    - Objetivo: Treino focado e intenso para a região selecionada hoje.

    Regras:
    1. Crie uma sequência de 5 a 8 exercícios focados apenas neste grupo.
    2. Responda estritamente em Português do Brasil no formato JSON.
    3. No campo 'weeklySchedule', retorne apenas 1 item (o treino de hoje).
  `;

  return callGemini(ai, prompt);
};

async function callGemini(ai: any, prompt: string): Promise<WorkoutPlan> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            routineName: { type: Type.STRING },
            summary: { type: Type.STRING },
            weeklySchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayName: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  exercises: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        sets: { type: Type.STRING },
                        reps: { type: Type.STRING },
                        rest: { type: Type.STRING },
                        notes: { type: Type.STRING }
                      },
                      required: ["name", "sets", "reps"]
                    }
                  }
                },
                required: ["dayName", "exercises"]
              }
            },
            proTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["routineName", "summary", "weeklySchedule"]
        }
      }
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("Sem resposta da IA");
    
    return JSON.parse(jsonStr) as WorkoutPlan;
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    throw error;
  }
}
