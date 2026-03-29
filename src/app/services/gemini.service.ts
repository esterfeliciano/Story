import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

@Injectable({ providedIn: 'root' })
export class GeminiService {

private readonly API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent';
  async generateStory(history: Message[], newUserMessage: string): Promise<string> {
    const systemPrompt = "Você é a Fada Contadora do Ateliê Borboletei. Responda sempre em português, com doçura, usando emojis de borboleta e natureza. Suas histórias são para crianças e devem terminar com uma pergunta curta.";

    const body = {
      contents: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'model', parts: [{ text: 'Entendido! ✨🦋' }] },
        ...history,
        { role: 'user', parts: [{ text: newUserMessage }] }
      ]
    };

    try {
      const response = await fetch(`${this.API_URL}?key=${environment.geminiApiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || 'A fada se perdeu na floresta... tente de novo! ✨';
    } catch (error) {
      return 'Houve um erro na magia (conexão). Verifique sua internet!';
    }
  }
}