import { mockFengShuiAnalysis } from '../data/fengshuiRules';

export async function analyzeImage(base64Image, roomType, apiKey) {
  // If no API key is provided, use the mock implementation
  if (!apiKey || apiKey.trim() === '') {
    console.log("No API key provided, using mock analysis...");
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    return mockFengShuiAnalysis(roomType);
  }

  try {
    // Call Gemini API Vision
    // This is the implementation for the real API call
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
    
    // Extract base64 data without prefix
    const base64Data = base64Image.split(',')[1];
    
    const prompt = `Du bist ein erfahrener Feng Shui Meister. Analysiere dieses Foto eines ${roomType}.
      
Analysiere den Raum nach:
1. Qi-Fluss (Blockaden, Stagnation, Sha Qi durch scharfe Kanten)
2. Möbelpositionierung (Befehlsposition, Rücken zur Wand etc.)
3. 5 Elemente Balance (Holz, Feuer, Erde, Metall, Wasser)
4. Licht & Farben
5. Unordnung & Hindernisse

Antworte EXAKT im folgenden JSON-Format ohne Markdown-Codeblöcke drumherum:
{
  "score": [Zahl 0-100],
  "raumtyp": "${roomType}",
  "probleme": [{"bereich": "Was", "beschreibung": "Warum es schlecht ist", "schwere": "hoch/mittel/niedrig", "x": [Zahl 0-100 für X-Position auf Bild], "y": [Zahl 0-100 für Y-Position auf Bild]}],
  "empfehlungen": [{"titel": "Aktion", "aktion": "Beschreibung", "element": "Holz/Feuer/Erde/Metall/Wasser", "prioritaet": [Zahl 1-5]}],
  "positives": [{"bereich": "Was", "beschreibung": "Gute Sache", "x": [Zahl 0-100], "y": [Zahl 0-100]}],
  "baguaZonen": {"karriere": "Bewertung", "partnerschaft": "Bewertung"}
}`;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: "image/jpeg",
                  data: base64Data
                }
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    let textResponse = data.candidates[0].content.parts[0].text;
    
    // Clean up potential markdown formatting
    textResponse = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(textResponse);
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Fehler bei der KI-Analyse. Bitte überprüfe deinen API Key.");
  }
}
