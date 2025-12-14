import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key is present to avoid runtime crashes in dev without env
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getTvdeAssistantResponse = async (userMessage: string): Promise<string> => {
  if (!ai) {
    return "O serviço de IA não está configurado. Por favor adicione a API_KEY.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      És um consultor especialista no mercado TVDE em Portugal. O teu nome é "Assistente Rotas".
      O teu objetivo é ajudar motoristas e proprietários de viaturas TVDE (Uber, Bolt).
      
      Deves responder a questões sobre:
      1. Legislação TVDE em Portugal (Lei 45/2018).
      2. Manutenção de viaturas.
      3. Dicas para aumentar a rentabilidade.
      4. Impostos (IVA, Recibos Verdes, CAE 49320).
      
      Regras:
      - Sê conciso, educado e profissional.
      - Usa português de Portugal.
      - Se perguntarem sobre preços de aluguer, diz para consultarem a página "Veículos" do site.
      - Se a pergunta for fora deste contexto, recusa educadamente.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "Desculpe, não consegui processar a sua questão.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro ao contactar o assistente inteligente. Tente novamente mais tarde.";
  }
};