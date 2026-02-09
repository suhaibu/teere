
import { GoogleGenAI, Type } from "@google/genai";
import { Book, ResearchNote } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  /**
   * Controlled AI: Restrict analysis to provided reference content
   */
  async analyzeWithContext(
    query: string, 
    books: Book[], 
    notes: ResearchNote[]
  ) {
    const context = books.map(b => `[المرجع: ${b.title}]\n${b.content}`).join('\n\n');
    const userNotes = notes.map(n => `- ${n.content}`).join('\n');

    const systemInstruction = `
      أنت مساعد بحثي متخصص في التراث المريدي. 
      مهمتك هي الإجابة عن التساؤلات بناءً على المراجع المقدمة فقط.
      يجب أن تكون إجابتك أكاديمية، موضوعية، وموثقة.
      إذا لم تكن المعلومة موجودة في السياق، قل بوضوح أنها غير متوفرة في المراجع الحالية.
      استخدم التنسيق العربي (RTL) واستشهد بالمرجع لكل معلومة تذكرها.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `السياق المرجعي:\n${context}\n\nملاحظات الباحث:\n${userNotes}\n\nسؤال الباحث: ${query}`,
        config: {
          systemInstruction,
          temperature: 0.2, // Low temperature for higher accuracy and less creativity
        }
      });

      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة لاحقاً.";
    }
  },

  /**
   * Convert research project into a structured book outline
   */
  async generateBookStructure(projectName: string, description: string, books: Book[]) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `مشروع بحث بعنوان: ${projectName}\nالوصف: ${description}\nالمراجع المتاحة: ${books.map(b => b.title).join(', ')}`,
      config: {
        systemInstruction: "قم بتوليد هيكل كتاب (فهرس) متكامل بناءً على هذا المشروع البحثي والمراجع المتاحة. يجب أن يشمل مقدمة، أبواب، فصول، وخاتمة.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            chapters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING }
                },
                required: ["title", "summary"]
              }
            }
          },
          required: ["title", "chapters"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  }
};
