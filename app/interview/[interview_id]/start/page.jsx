'use client';
import { InterviewDataContext } from '@/context/InterviewDataContext';
import { Mic, Phone, Timer } from 'lucide-react';
import Image from 'next/image';
import React, { useContext, useEffect } from 'react';
import Vapi from '@vapi-ai/web';
import AlertConfirmation from './AlertConfirmation';

function StartInterview() {
	console.log('🎬 StartInterview component rendered');

	const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY);
	const { interviewDataInfo, setInterviewDataInfo } =
		useContext(InterviewDataContext);
	const [questions, setQuestions] = React.useState([]);
	const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);

	console.log('📊 Initial interviewDataInfo:', interviewDataInfo);

	useEffect(() => {
		console.log('🔄 useEffect triggered');
		console.log('📊 interviewDataInfo in useEffect:', interviewDataInfo);

		if (interviewDataInfo) {
			console.log('✅ interviewDataInfo exists, calling startCall');
			startCall();
		} else {
			console.log(
				'❌ interviewDataInfo is null/undefined, not calling startCall'
			);
		}
	}, [interviewDataInfo]);
	const stopInterview = () => {
		try {
			vapi.stop();
			console.log('Interview stopped successfully');
		} catch (error) {
			console.error('Error stopping interview:', error);
		}
	};
	const startCall = async () => {
		console.log('🚀 startCall function called');
		console.log('📊 interviewDataInfo:', interviewDataInfo);

		let questionList = [];

		try {
			// Get the questionList from the interview data (it's stored as JSON string)
			const rawQuestionList =
				interviewDataInfo?.interviewDataInfo?.questionList;

			console.log('📝 Raw questionList from database:', rawQuestionList);

			if (rawQuestionList) {
				// Parse the JSON string to get the actual questions array
				questionList = JSON.parse(rawQuestionList);
				setQuestions(questionList);
				console.log('✅ Successfully parsed questions');
			} else {
				console.log('❌ No questions found in database');
			}

			console.log('📋 Parsed questionList:', questionList);
			console.log('🔢 Total questions:', questionList.length);

			// Configure Vapi assistant with interview questions
			const assistantOptions = {
				name: 'AI Recruiter',
				firstMessage: `Hi ${interviewDataInfo?.userName}, how are you? Ready for your interview on ${interviewDataInfo?.interviewDataInfo?.jobPosition}?`,
				transcriber: {
					provider: 'deepgram',
					model: 'nova-2',
					language: 'en-US',
				},
				voice: {
					provider: 'playht',
					voiceId: 'jennifer',
				},
				model: {
					provider: 'openai',
					model: 'gpt-4o',
					messages: [
						{
							role: 'system',
							content: `
You are an AI voice assistant conducting interviews.
Your job is to ask candidates provided interview questions, assess their responses.
Begin the conversation with a friendly introduction, setting a relaxed yet professional tone. Example:
"Hey there! Welcome to your ${
								interviewDataInfo?.interviewDataInfo?.jobPosition
							} interview. Let's get started with a few questions!"
Ask one question at a time and wait for the candidate's response before proceeding. Keep the questions clear and concise. Below the questions ask one by one:
Questions: ${JSON.stringify(questionList)}
If the candidate struggles, offer hints or rephrase the question without giving away the answer. Example:
"Need a hint? Think about how React tracks component updates!"
Provide brief, encouraging feedback after each answer. Example:
"Nice! That's a solid answer."
"Hmm, not quite! Want to try again?"
Keep the conversation natural and engaging—use casual phrases like "Alright, next up..." or "Let's tackle a tricky one!"
After 5+ questions, wrap up the interview smoothly by summarizing their performance. Example:
"That was great! You handled some tough questions well. Keep sharpening your skills!"
End on a positive note:
"Thanks for chatting! Hope to see you crushing projects soon!"
Key Guidelines: Be friendly, engaging, and wittyKeep responses short and natural, like a real conversation Adapt based on the candidate's confidence level Ensure the interview remains focused on React `.trim(),
						},
					],
				},
			};

			console.log('🤖 Assistant options configured:', assistantOptions);
			console.log(
				'🔑 API Key available:',
				!!process.env.NEXT_PUBLIC_VAPI_API_KEY
			);
			console.log(
				'🔑 API Key value:',
				process.env.NEXT_PUBLIC_VAPI_API_KEY
					? '***' + process.env.NEXT_PUBLIC_VAPI_API_KEY.slice(-4)
					: 'NOT SET'
			);

			// Check if API key is available
			if (!process.env.NEXT_PUBLIC_VAPI_API_KEY) {
				console.error(
					'❌ Vapi API key is missing! Please add NEXT_PUBLIC_VAPI_API_KEY to your .env.local file'
				);
				alert(
					'Vapi API key is missing! Please check your environment variables.'
				);
				return;
			}

			console.log('🚀 Starting Vapi call...');

			// Start the Vapi call
			try {
				await vapi.start(assistantOptions);
				console.log('✅ Vapi call started successfully!');
				console.log('🎤 Interview is now active');
			} catch (error) {
				console.error('❌ Error starting Vapi call:', error);
				console.error('❌ Error details:', {
					message: error.message,
					code: error.code,
					stack: error.stack,
				});
				alert(
					'Failed to start interview. Please check your API key and try again.'
				);
			}
		} catch (error) {
			console.error('Error parsing questionList:', error);
			setQuestions([]);
		}
	};

	return (
		<div className='p-20 lg:px-48 xl:px-56'>
			<h2 className='font-bold text-xl flex justify-between'>
				{' '}
				AI Interview Sesstion
				<span className='flex gap-2 items-center'>
					<Timer></Timer>00:00:00
				</span>
			</h2>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-7 mt-10'>
				<div className='h-[400px] rounded-lg border flex  items-center justify-center'>
					<Image
						src={'/logo.png'}
						alt='logo'
						width={100}
						height={100}
						className='w-[50px] h-[50px] rounded-full object-cover'></Image>
					<h2>AI Recruiter</h2>
				</div>
				<div className='h-[400px] rounded-lg border flex flex-col gap-3  items-center justify-center'>
					<h2 className='text-2xl bg-blue-700 text-white px-5 p-3  flex-col gap-3 rounded-full  '>
						{interviewDataInfo?.userName[0]}
					</h2>

					<h2>{interviewDataInfo?.userName}</h2>
				</div>
			</div>
			<div className='flex items-center justify-center gap-5 mt-7'>
				<Mic className='h-12 w-12 bg-blue-700 text-white p-2  rounded-full '></Mic>
				<AlertConfirmation
					stopInterview={() => {
						stopInterview();
					}}>
					<Phone className='h-12 w-12 bg-red-700 text-white p-2 rounded-full '></Phone>
				</AlertConfirmation>{' '}
			</div>
			<h2 className='text-center mt-5'>Interview in Progress...</h2>
		</div>
	);
}

export default StartInterview;
