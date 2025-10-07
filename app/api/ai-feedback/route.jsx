import { FEEDBACK_PROMPT } from '@/service/Constants';
import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request) {
	const { conversation } = await request.json();

	// Check if API key is configured
	if (!process.env.GEMINI_API_KEY) {
		console.error('GEMINI_API_KEY is not configured');
		return NextResponse.json(
			{
				error:
					'API key not configured. Please set GEMINI_API_KEY in your environment variables.',
			},
			{ status: 500 }
		);
	}

	// Replace conversation placeholder in prompt
	const prompt = FEEDBACK_PROMPT.replace('{(conversation)}', conversation);
	console.log('Feedback Prompt:', prompt);

	try {
		const ai = new GoogleGenAI({
			apiKey: process.env.GEMINI_API_KEY,
		});

		const response = await ai.models.generateContent({
			model: 'gemini-2.5-flash',
			contents: [
				{
					parts: [
						{
							text: prompt,
						},
					],
				},
			],
		});

		console.log('Gemini feedback response:', response.text);
		return NextResponse.json({ text: response.text });
	} catch (error) {
		console.error('Gemini API Error:', error);
		return NextResponse.json(
			{
				error: `Gemini API Error: ${error.message}`,
			},
			{ status: 500 }
		);
	}
}
