import { QUESTION_PROMPT } from '@/service/Constants';
import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request) {
	const { jobPosition, jobDescription, interviewDuration, interviewType } =
		await request.json();

	const prompt = QUESTION_PROMPT.replace('{{jobPosition}}', jobPosition)
		.replace('{{jobDescription}}', jobDescription)
		.replace('{{interviewDuration}}', interviewDuration)
		.replace('{{interviewType}}', interviewType);
	console.log('Prompt:', prompt);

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

		console.log(response.text);
		return NextResponse.json({ text: response.text });
	} catch (error) {
		console.error('Gemini API Error:', error);
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
