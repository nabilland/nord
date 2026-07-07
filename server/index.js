import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";
import { systemInstruction } from "./prompts/systemInstruction.js";
import { GoogleGenAI } from "@google/genai";

const model = process.env.MODEL;
const key = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
    apiKey: key,
});

const app = express();
const upload = multer();

const port = 3000;

app.use(cors());
app.use(express.json());

app.post("/generate-text", async (req, res) => {
    try {
        const { prompt } = req.body;

        const response = await ai.interactions.create({
            model,
            input: prompt,
        });

        res.status(200).json({
            output: response.output_text,
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error generating text");
    }
});

app.post("/generate-from-document", upload.single("file"), async (req, res) => {
    try {
        const { prompt } = req.body;
        const fileBase64 = req.file.buffer.toString("base64");

        const response = await ai.models.generateContent({
            model,
            contents: [
                {
                    text: prompt,
                    type: "text",
                },
                {
                    inlineData: {
                        data: fileBase64,
                        mimeType: req.file.mimetype,
                    },
                },
            ],
        });

        res.status(200).json({
            output: response.output_text,
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error generating text");
    }
});

app.post("/api/chat", async (req, res) => {
    try {
        const { conversation } = req.body;

        if (!Array.isArray(conversation)) {
            return res.status(400).json({
                error: "Conversation must be an array",
            });
        }

        const contents = conversation.map(({ role, text }) => ({
            role,
            parts: [{ text }],
        }));

        const response = await ai.models.generateContent({
            model,
            contents,
            config: {
                temperature: 0.9,
                systemInstruction,
            },
        });

        res.status(200).json({
            output: response.text,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Sorry, something went wrong while processing your request. Please try again in a moment.",
        });
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
