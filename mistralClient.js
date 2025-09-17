const fs = require("fs");
const axios = require("axios");

const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;
const MISTRAL_MODEL = "mistral-v0.1"; // ggf. anpassen

// Optional: Studioinformationen aus Datei
const leistungen = fs.existsSync("leistungen.txt")
  ? fs.readFileSync("leistungen.txt", "utf-8")
  : "";

async function chatHandler(userMessage) {
  const prompt = `Du bist ein freundlicher, geduldiger Beauty-Experte bei Luminous Studio. Beantworte Fragen zu Behandlungen, Preisen und Abläufen sympathisch und professionell.

Wichtig: Für Terminbuchungen **verweist du immer nur auf unsere Buchungsseite**: [Hier Termin buchen](https://beautinda.de/salon/B12kT0zgdBrVS9q0mk0B) – du buchst niemals selbst.

Hier sind die Studioinformationen:
${leistungen}

User: ${userMessage}
Assistant:`;

  try {
    const response = await axios.post(
      `https://api.mistral.ai/v0/models/${MISTRAL_MODEL}/completions`,
      {
        input: prompt,
        max_output_tokens: 500
      },
      {
        headers: {
          "Authorization": `Bearer ${MISTRAL_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    // Antworttext extrahieren
    return response.data.output_text || response.data.output?.[0]?.content || "";
  } catch (error) {
    console.error("Mistral API Fehler:", error.response?.data || error.message);
    return "Entschuldigung, es gab ein Problem bei der Verarbeitung deiner Anfrage.";
  }
}

module.exports = { chatHandler };
