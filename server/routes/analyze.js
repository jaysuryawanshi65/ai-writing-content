const express = require('express');
const analyzeRoute = express.Router();
const model = require('../config/gemini');

analyzeRoute.post('/', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: "Text is required" });
    }

    try {
        if (!model) {
            // Mock response if no API key
            return res.json({
                sentiment: "Positive (Mock)",
                tone: "Professional (Mock)",
                readability: "Easy (Mock)",
                suggestions: "This is a mock response because GEMINI_API_KEY is missing."
            });
        }

        const prompt = `Analyze the following text for sentiment, tone, and readability. Provide a JSON response with keys: sentiment, tone, readability, suggestions. Text: "${text}"`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();
        
        // Attempt to parse JSON from the response
        try {
            const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const jsonData = JSON.parse(jsonMatch[0]);
                return res.json(jsonData);
            } else {
                return res.json({ raw: textResponse });
            }
        } catch (e) {
            return res.json({ raw: textResponse });
        }

    } catch (error) {
        console.error("Error in analyze route:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = analyzeRoute;