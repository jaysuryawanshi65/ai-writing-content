const express = require('express');
const spellCheckRoute = express.Router();
const model = require('../config/gemini');

spellCheckRoute.post('/', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: "Text is required" });
    }

    try {
        if (!model) {
            return res.json({
                correctedText: text,
                corrections: ["Mock correction"]
            });
        }

        const prompt = `Check the spelling of the following text. Return the corrected text and a list of corrected words in JSON format with keys: correctedText, corrections (array of strings). Text: "${text}"`;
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
        console.error("Error in spell check route:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

//Export
module.exports = spellCheckRoute;