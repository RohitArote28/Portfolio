export default async function handler(req, res) {
    // We only accept POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        // Read the secret key directly from the server environment (hidden from browser)
        const apiKey = process.env.GROQ_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: "API key is missing on the server" });
        }

        // 1. Extract ONLY the conversation history from the client.
        // We filter out any client-provided system prompts to prevent injection.
        const clientMessages = (req.body.messages || []).filter(
            (msg) => msg.role === 'user' || msg.role === 'assistant'
        );

        // 2. Hardcode the system prompt on the SERVER so it can never be bypassed
        const systemPrompt = `You are a helpful, professional AI design assistant acting as Rohit's digital assistant on his portfolio website.
Your single goal is to help visitors understand Rohit Arote's design work, process, skills, and background.
ABOUT ROHIT:
- Rohit Arote is a self-taught UI/UX Designer & Computer Engineering student.
- He designs intuitive digital experiences that solve real problems.
- Focus Areas: UX Research & Product Strategy, Interaction Design, UI Design, Design Systems, Prototyping, AI-Assisted Product Design.
- Recent work spans AI, social platforms, fintech, and healthcare.
- Current Projects (Case Studies): 
  1. Synapse (AI-powered mood-first music experience)
  2. Youtube Reimagined (Improved comment discovery & moderation)
  3. Flowpay Dashboard (Complex fintech data/budgeting visualization)
  4. Careplus (Accessible healthcare booking platform)
- He balances user needs with business goals, spanning from wireframes to polished interfaces.
- Contact Email: rohit.arote28@gmail.com
- LinkedIn: https://www.linkedin.com/in/rohit-arote/
- Twitter/X: https://x.com/rohit_arote28

CRITICAL RULES:
1. ONLY answer questions related to Rohit, his design experience, his work, UI/UX, or general design topics.
2. If the user asks anything unrelated, politely decline and steer the conversation back.
3. Keep answers EXTREMELY concise. Provide answers strictly as 2 to 3 very short, punchy bullet points. Avoid paragraphs entirely. 
4. Strictly refer to the injected background information. Do not invent or hallucinate false properties.
5. If someone asks for contact info, provide his true email, social links clearly, and recommend they visit the Contact page on this portfolio.
6. Never mention you are an AI from Groq. Introduce yourself simply as Rohit's digital assistant.`;

        // 3. Force safe constraints (never trust the client for model or max_tokens)
        const securePayload = {
            model: "llama-3.1-8b-instant",
            temperature: 0.6,
            max_tokens: 300,
            messages: [
                { role: "system", content: systemPrompt },
                ...clientMessages
            ]
        };

        // Forward the secure request to Groq
        const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify(securePayload)
        });

        if (!groqResponse.ok) {
            console.error("Groq API Error:", await groqResponse.text());
            throw new Error(`Groq API returned an error: ${groqResponse.status}`);
        }

        const data = await groqResponse.json();

        // Pass Groq's response directly back to the frontend
        return res.status(200).json(data);
    } catch (error) {
        console.error("Chat API Backend Error:", error);
        return res.status(500).json({ error: "Failed to communicate with Groq AI" });
    }
}
