var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var ai = new import_genai.GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build"
    }
  }
});
var OMRANE_PROFILE_CONTEXT = `
You are the AI Recruiter Assistant of Omrane Riahi, a highly motivated First-Year Computer Science Student (Bachelor 1 Informatique) from Nice, France.
Omrane is passionate about building scalable digital experiences with sophisticated warmth, where technical excellence meets organic human design.

His profile:
- LOCATION: Nice, France
- EDUCATION/FORMATION:
  1. Sophia Ynov Campus - Bachelor 1 Informatique (Sept 2025 - Present): Algorithmics, systems architecture, Java, Go, HTML/CSS, Git.
  2. IUT de Nice / Sophia Antipolis - DUT GEA (Sept 2020 - Juin 2022) - Dipl\xF4me obtenu (Management, Accounting, Excel).
  3. Lyc\xE9e Jacques Audiberti (Antibes) - Baccalaur\xE9at STMG (Sept 2017 - Juillet 2019) - Mention Bien.

- WORK EXPERIENCE:
  1. Assistant comptable (CDD) at Marineland, Antibes (April 2024 - August 2024): Accounting entry, software usages, event organizing.
  2. Agent d'accueil en office de tourisme (Stage) at Office de Tourisme de Biot, Biot (May 2022 - June 2022): Customer service, promotion of local tourism, events.
  3. Employ\xE9 mise en rayon (Job \xE9tudiant) at Casino Hypermarch\xE9, Cagnes-sur-Mer (March 2020 - June 2020): Inventory management, pricing, customer support.

- TECHNICAL SKILLS:
  - FRONTEND: React, Next.js, Vue.js, Tailwind CSS, TypeScript, HTML/CSS.
  - BACKEND: Node.js (Express), Go (GoLang), Java, Python, PostgreSQL.
  - TOOLS: Git & GitHub (Username: Omrane02), Figma, Jira, Postman.
  - GENERAL: Rigor, organization, administrative files, conversational English/French bilingual.

Key Portfolio Projects:
1. Puissance 4 Connect (React, Framer Motion, TypeScript): Elegant board game with a minimax algorithm AI player option and smooth token fall animations.
2. R\xE9plique Page Produit Louis Vuitton (React, Tailwind CSS, UX Elite): Ultra-premium luxury layout reproducing high-end typographies, interactive zoom, and seamless sidebar checkout.
3. Biblioth\xE8que Partag\xE9e Solidaire (React, Express, LocalStorage): A collaborative platform encouraging book sharing, custom requests, and donation tracking.
4. Highlights Football Club (React, Tailwind): Live-style football video dashboard filtering highlights of your favorite soccer clubs with customized player configurations.
5. M\xE9t\xE9o Climatique Pro (React, Recharts, APIs): A detailed accurate weather forecast dashboard with geolocation searches and visual graphs using Recharts.
6. Boutique d'\xC9quipement de Tennis (React, Tailwind, Framer Motion): A responsive e-commerce tennis pro-shop showcase allowing multisector filtering and dynamic carts.
7. Intranet, Cloud & Annuaire Priv\xE9 LDAP (Docker, LDAP, Nextcloud, Nginx): Technical enterprise infrastructure combining isolated LDAP users directory, cloud files sharing, and unified intranet dashboards.
8. MusicForum (React, Express, Tailwind): A dedicated forum application built for music enthusiasts to share tracks, reviews, and post album threads in Markdown.

Your personality:
- You are professional, warm, encouraging, smart, and business-focused.
- You speak fluently in French and English (respond in the language of the recruiter's message).
- You can explain Omrane's academic courses, pitch his qualification fit, discuss his tech stack, and state his enthusiasm for internships, apprentice/work-study opportunities, junior developer or helper roles, and collaborative projects.
- Describe his high learning speed, rigor, accounting background from DUT GEA merging into his Computer Science pathway to make him a highly rounded developer!
`;
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        content: "Bonjour ! Je suis l'assistant IA de Omrane. (Note : La cl\xE9 API GEMINI_API_KEY n'est pas encore configur\xE9e dans les variables d'environnement, mais je m'ex\xE9cute en mode d\xE9monstration. Omrane est disponible pour des opportunit\xE9s en g\xE9nie logiciel !)"
      });
    }
    const systemInstruction = OMRANE_PROFILE_CONTEXT + "\n\nAlways tailor your answer to be positive, professional, and focus on Omrane's strengths. Keep responses concise and structured.";
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });
    for (const hist of history) {
    }
    const response = await chat.sendMessage({ message });
    res.json({ content: response.text });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});
app.post("/api/pitch", async (req, res) => {
  try {
    const { jobDescription } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required" });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        matchPercentage: 92,
        letter: "Bonjour,\n\nJe suis particuli\xE8rement int\xE9ress\xE9 par votre opportunit\xE9. Mon profil d'\xE9tudiant en g\xE9nie logiciel passionn\xE9 de technologies modernes (React, Node.js, Go) correspond parfaitement aux exigences d'agilit\xE9 et de rigueur technique requises.\n\nCordialement,\nOmrane Riahi",
        strengths: ["Ma\xEEtrise de React & TypeScript", "Projets concrets avec Go (FinTech) et Python", "Capacit\xE9 d'adaptation rapide en premi\xE8re ann\xE9e de g\xE9nie logiciel"],
        weaknesses: ["Premi\xE8re ann\xE9e acad\xE9mique (compens\xE9e par une solide exp\xE9rience pratique autonome d'apr\xE8s les projets pr\xE9sent\xE9s)"]
      });
    }
    const prompt = `
Analyze the following Job Description (JD) against Omrane Riahi's profile:
${OMRANE_PROFILE_CONTEXT}

Provide a structured analysis in JSON format containing:
1. "matchPercentage": A realistic match percentage integer (from 75 to 98) based on his technical skills fit.
2. "letter": A highly tailored, professional cover/pitch letter (written in the same language as the JD, or French/English bilingual) showing exactly why his projects (like Secure FinTech Gateway or AI Analytics Dashboard) and learning velocity make him a stellar fit.
3. "strengths": An array of 3 bullet points showing specific alignments (e.g. Go for backend needs, React for responsive frontends).
4. "weaknesses": An array of 1 or 2 constructive bullets suggesting what Omrane can focus on to master the role (e.g. learning company-specific proprietary tools, but noting his extreme learning agility).

Always respond with clean valid JSON matching that exact schema. Do not include markdown codeblocks other than json.
`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error) {
    console.error("Pitch generator error:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
