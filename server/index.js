import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import { GoogleGenAI } from "@google/genai";

const model = process.env.MODEL;
const key = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
    apiKey: key,
});

const app = express();
const upload = multer();

const port = 3000;

app.use(express.json());

app.post("/generate-text", async (req, res) => {
    try {
        const { prompt } = req.body;

        const response = await ai.interactions.create({
            model: model,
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
            model: model,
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

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
