'use client';
import React, { useContext, useEffect, useState, useRef } from 'react';
import { InterviewDataContext } from '@/context/InterviewDataContext';
import { Loader2Icon, Mic, Phone, Timer } from 'lucide-react';
import Image from 'next/image';
import Vapi from '@vapi-ai/web';
import AlertConfirmation from './AlertConfirmation';
import { supabase } from '@/service/supabaseClient';
import { useParams, useRouter } from 'next/navigation';

function StartInterview() {
	const vapiRef = useRef(null);
	const hasStartedCall = useRef(false);
	const silenceTimerRef = useRef(null);
	const { interviewDataInfo } = useContext(InterviewDataContext);
	const [isCallActive, setIsCallActive] = useState(false);
	const [activeUser, setActiveUser] = useState(false);
	const [conversation, setConversation] = useState([]);
	const [loading, setLoading] = useState(false);
	const [micPermission, setMicPermission] = useState(false);
	const [micError, setMicError] = useState(null);
	const { interview_id } = useParams();
	const router = useRouter();

	// Step 1: Request microphone access
	const requestMicAccess = async () => {
		try {
			console.log('Requesting microphone access...');
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			console.log('Microphone access granted');
			setMicPermission(true);
			setMicError(null);

			// Stop the test stream immediately
			stream.getTracks().forEach((track) => track.stop());
			return true;
		} catch (error) {
			console.error('Microphone access denied:', error);
			setMicError(
				'Microphone access is required for the interview. Please enable it.'
			);
			setMicPermission(false);
			return false;
		}
	};

	// Step 2 & 3: Initialize Vapi after mic access, then auto-start call
	useEffect(() => {
		const initializeInterview = async () => {
			if (!vapiRef.current && interviewDataInfo && !hasStartedCall.current) {
				// Request mic access first
				const micGranted = await requestMicAccess();

				if (!micGranted) {
					console.error('Cannot start interview without microphone access');
					return;
				}

				console.log('Initializing Vapi...');
				vapiRef.current = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY);

				// Set up event listeners
				vapiRef.current.on('call-start', () => {
					console.log('Call started successfully');
					setIsCallActive(true);

					// Silence protection: prevent auto-end for first 30 seconds
					silenceTimerRef.current = setTimeout(() => {
						console.log('Silence protection period ended (30s)');
					}, 30000);
				});

				vapiRef.current.on('speech-start', () => {
					console.log('AI is speaking');
					setActiveUser(false);
				});

				vapiRef.current.on('speech-end', () => {
					console.log('User can speak now');
					setActiveUser(true);
				});

				vapiRef.current.on('call-end', async () => {
					console.log('Call ended - generating feedback');
					setIsCallActive(false);
					setLoading(true);

					// Clear silence timer
					if (silenceTimerRef.current) {
						clearTimeout(silenceTimerRef.current);
					}

					await GenerateFeedback();
				});

				vapiRef.current.on('message', (message) => {
					console.log('Message received:', message);

					// Append messages instead of replacing
					if (message?.conversation) {
						setConversation((prev) => {
							console.log('Adding to conversation:', message.conversation);
							return message.conversation;
						});
					} else if (message?.role && message?.content) {
						// Handle individual message format
						setConversation((prev) => {
							const newConversation = [...prev, message];
							console.log('Updated conversation:', newConversation);
							return newConversation;
						});
					}
				});

				vapiRef.current.on('error', (error) => {
					console.error('Vapi error:', error);
				});

				// Step 4: Wait 1 second after initialization, then auto-start call
				setTimeout(() => {
					if (!hasStartedCall.current) {
						console.log(
							'Auto-starting call after mic access and 1 second delay...'
						);
						hasStartedCall.current = true;
						startCall();
					}
				}, 1000);
			}
		};

		initializeInterview();

		// Cleanup on unmount
		return () => {
			if (vapiRef.current) {
				vapiRef.current.stop();
			}
			if (silenceTimerRef.current) {
				clearTimeout(silenceTimerRef.current);
			}
		};
	}, [interviewDataInfo]);

	// Step 8: Generate feedback after call ends
	const GenerateFeedback = async () => {
		try {
			console.log('Generating feedback for conversation...');

			if (!conversation || conversation.length === 0) {
				console.warn('No conversation data available, skipping feedback');
				router.replace(`/interview/${interview_id}/completed`);
				return;
			}

			const response = await fetch('/api/ai-feedback', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ conversation: JSON.stringify(conversation) }),
			});

			const result = await response.json();
			console.log('AI Feedback Response:', result);

			if (result.text) {
				// Clean the response (remove markdown fences)
				let cleanedFeedback = result.text
					.replace(/```json/g, '')
					.replace(/```/g, '')
					.trim();

				const feedbackData = JSON.parse(cleanedFeedback);
				console.log('Parsed feedback data:', feedbackData);

				// Step 9: Save feedback to Supabase
				const { data, error } = await supabase
					.from('interview-feedback')
					.insert([
						{
							userName: interviewDataInfo?.userName,
							userEmail: interviewDataInfo?.email,
							interview_id: interview_id,
							feedback: JSON.stringify(feedbackData),
							recommended:
								feedbackData?.feedback?.recommendation === 'Recommended',
						},
					])
					.select();

				if (error) {
					console.error('Database error:', error);
					throw error;
				}

				console.log('Feedback saved successfully:', data);
			}

			// Step 10: Redirect to completed page
			router.replace(`/interview/${interview_id}/completed`);
		} catch (error) {
			console.error('Error generating feedback:', error);
			// Still redirect even if feedback fails
			router.replace(`/interview/${interview_id}/completed`);
		}
	};
	// Step 5: Start the call with Vapi (with silence handling)
	const startCall = () => {
		if (!interviewDataInfo?.interviewDataInfo?.questionList) {
			console.error('No interview data available');
			return;
		}

		console.log('Starting call with interview data:', interviewDataInfo);

		const questions = JSON.parse(
			interviewDataInfo.interviewDataInfo.questionList
		);
		const questionsList = questions.map((q) => q.question).join(', ');

		const assistantOptions = {
			name: 'AI Recruiter',
			firstMessage: `Hi ${interviewDataInfo?.userName}, how are you? Ready for your interview on ${interviewDataInfo.interviewDataInfo.jobPosition}?`,

			// Transcriber starts early and handles silence better
			transcriber: {
				provider: 'deepgram',
				model: 'nova-2',
				language: 'en-US',
			},

			voice: {
				provider: 'playht',
				voiceId: 'jennifer',
			},

			// Silence timeout configuration
			silenceTimeoutSeconds: 30, // Wait 30 seconds before considering silence
			responseDelaySeconds: 1, // Give user 1 second to start speaking

			model: {
				provider: 'openai',
				model: 'gpt-4o',
				messages: [
					{
						role: 'system',
						content: `
You are an AI voice assistant conducting interviews.
Your job is to ask candidates provided interview questions, assess their responses.

IMPORTANT: Wait patiently for the candidate's response. Give them time to think (at least 5-10 seconds of silence is normal).

Begin the conversation with a friendly introduction, setting a relaxed yet professional tone. Example:
"Hey there! Welcome to your ${interviewDataInfo.interviewDataInfo.jobPosition} interview. Let's get started with a few questions!"

Ask one question at a time and wait for the candidate's response before proceeding. Keep the questions clear and concise. Below the questions ask one by one:
Questions: ${questionsList}

If the candidate struggles, offer hints or rephrase the question without giving away the answer. Example:
"Need a hint? Think about how React tracks component updates!"

Provide brief, encouraging feedback after each answer. Example:
"Nice! That's a solid answer."
"Hmm, not quite! Want to try again?"

Keep the conversation natural and engaging—use casual phrases like "Alright, next up..." or "Let's tackle a tricky one!"

After completing all questions, wrap up the interview smoothly by summarizing their performance. Example:
"That was great! You handled some tough questions well. Keep sharpening your skills!"

End on a positive note:
"Thanks for chatting! Hope to see you crushing projects soon!"

Key Guidelines:
✅ Be friendly, engaging, and witty
✅ Keep responses short and natural, like a real conversation
✅ Wait patiently for responses - silence is normal
✅ Adapt based on the candidate's confidence level
✅ Ensure the interview remains focused on ${interviewDataInfo.interviewDataInfo.jobDescription}
✅ DO NOT rush or end the call due to brief pauses
						`.trim(),
					},
				],
			},
		};

		console.log('Starting Vapi call with silence protection...');
		if (vapiRef.current) {
			vapiRef.current.start(assistantOptions);
		}
	};

	// Step 7: Stop interview manually (triggers call-end event)
	const stopInterview = () => {
		console.log('User stopped interview manually');
		if (vapiRef.current && isCallActive) {
			vapiRef.current.stop();
			// call-end event will trigger GenerateFeedback automatically
		}
	};
	return (
		<div className='p-20 '>
			{micError && (
				<div className='mb-5 p-4 bg-red-100 border border-red-300 rounded-lg text-red-800'>
					<p className='font-semibold'>⚠️ Microphone Access Required</p>
					<p className='text-sm mt-1'>{micError}</p>
					<button
						onClick={requestMicAccess}
						className='mt-3 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors'>
						Grant Microphone Access
					</button>
				</div>
			)}

			<h2 className='font-bold text-xl flex justify-between'>
				AI Interview Session
				<span className='flex gap-2 items-center'>
					<Timer></Timer>
					00:00:00
				</span>
			</h2>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-7 mt-5'>
				<div className='p-40 rounded-lg border flex flex-col gap-3 items-center justify-center relative'>
					{!activeUser && (
						<span className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-blue-500 opacity-75 animate-ping rounded-full'></span>
					)}
					<Image
						src={'/img4.png'}
						width={100}
						height={100}
						alt='logo'
						className='w-[100px] h-[100px] rounded-full bg-gray-50 object-cover relative z-10'></Image>
					<h2>AI Recruiter</h2>
				</div>
				<div className='p-40 flex-col gap-3 rounded-lg border flex items-center justify-center'>
					<div className='relative'>
						{activeUser && (
							<span className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-blue-500 opacity-75 animate-ping rounded-full'></span>
						)}

						<h2 className='text-2xl p-3 bg-blue-500 text-white rounded-full px-5 relative z-10'>
							{interviewDataInfo?.userName[0]}
						</h2>
					</div>

					<h2>{interviewDataInfo?.userName}</h2>
				</div>
			</div>
			<div className='flex gap-3 items-center justify-center mt-5'>
				<Mic
					className={`h-12 w-12 p-3 ${
						activeUser ? 'bg-green-500 animate-pulse' : 'bg-blue-500'
					} cursor-pointer text-white rounded-full`}></Mic>
				{isCallActive ? (
					<Phone
						className='h-12 w-12 p-3 bg-red-500 text-white cursor-pointer rounded-full hover:bg-red-600 transition-colors'
						onClick={stopInterview}></Phone>
				) : loading ? (
					<div className='flex flex-col items-center gap-2'>
						<Loader2Icon className='animate-spin h-12 w-12 text-blue-500' />
						<p className='text-sm text-gray-600'>Generating feedback...</p>
					</div>
				) : (
					<div className='flex flex-col items-center gap-2'>
						<Loader2Icon className='animate-spin h-12 w-12 text-gray-400' />
						<p className='text-sm text-gray-600'>Initializing...</p>
					</div>
				)}
			</div>
			<div className='text-center mt-5'>
				<h2 className='text-lg font-medium'>
					{loading
						? 'Processing interview feedback...'
						: isCallActive
						? 'Interview in Progress - Click red phone to end'
						: micError
						? 'Waiting for microphone permission...'
						: micPermission
						? 'Preparing interview session...'
						: 'Requesting microphone access...'}
				</h2>
				{isCallActive && (
					<p className='text-sm text-gray-600 mt-2'>
						🎤 Microphone is active - Speak clearly when it's your turn
					</p>
				)}
			</div>
		</div>
	);
}

export default StartInterview;
