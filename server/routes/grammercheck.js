const express = require('express');
const grammercheckRoute = express.Router();
const model = require('../config/gemini');

grammercheckRoute.post('/', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: "Text is required" });
    }

    try {
        if (!model) {
            return res.json({
                correctedText: text,
                explanation: "Mock response: No API key provided."
            });
        }

        const prompt = `Check the grammar of the following text. Return the corrected text and a brief explanation of changes in JSON format with keys: correctedText, explanation. Text: "${text}"`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();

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
        console.error("Error in grammar check route:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

//Export
module.exports = grammercheckRoute;