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

        // Forward the exact request to Groq securely
        const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify(req.body)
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
