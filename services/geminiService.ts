
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { AnalysisResult, PestelSection } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const performMacroAnalysis = async (segment: string): Promise<AnalysisResult> => {
  const prompt = `
    Você é um Especialista Sênior em Macroambiente de Negócios. 
    Analise o macroambiente para o seguinte segmento: "${segment}".
    
    Use a metodologia PESTEL (Político, Econômico, Social, Tecnológico, Ambiental/Ecológico e Legal).
    Busque os dados mais recentes de 2024 e 2025 usando o Google Search.
    
    Estruture sua resposta estritamente no seguinte formato JSON:
    {
      "segment": "${segment}",
      "summary": "Um resumo executivo de 2 frases sobre os principais impactos encontrados.",
      "sections": [
        {
          "title": "Político",
          "category": "Political",
          "content": "Análise detalhada do cenário político e políticas governamentais...",
          "impactScore": 7,
          "keyTrends": ["Tendência 1", "Tendência 2"]
        },
        ... (repetir para as outras categorias: Econômico, Social, Tecnológico, Ambiental e Legal)
      ]
    }
  `;

  // Use flash for fast search grounding
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          segment: { type: Type.STRING },
          summary: { type: Type.STRING },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                category: { type: Type.STRING },
                content: { type: Type.STRING },
                impactScore: { type: Type.NUMBER },
                keyTrends: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["title", "category", "content", "impactScore", "keyTrends"]
            }
          }
        },
        required: ["segment", "summary", "sections"]
      }
    },
  });

  const text = response.text || '{}';
  const data = JSON.parse(text);

  // Extract grounding URLs
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.map(chunk => chunk.web)
    .filter(web => web && web.uri && web.title) || [];

  return {
    ...data,
    sources
  };
};

export const createChat = () => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'Você é um consultor estratégico especialista em macroambiente. Ajude o usuário a aprofundar a análise gerada anteriormente sobre o seu negócio, respondendo dúvidas específicas sobre tendências PESTEL e impactos estratégicos.',
    },
  });
};
