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
	const conversationRef = useRef([]); 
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
	/*useEffect(() => {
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
							conversationRef.current = message.conversation; // Update ref
							return message.conversation;
						});
					} else if (message?.role && message?.content) {
						// Handle individual message format
						setConversation((prev) => {
							const newConversation = [...prev, message];
							console.log('Updated conversation:', newConversation);
							conversationRef.current = newConversation; // Update ref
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
			
			// Use ref to get the latest conversation data
			const currentConversation = conversationRef.current;
			console.log('Current conversation from ref:', currentConversation);

			if (!currentConversation || currentConversation.length === 0) {
				console.warn('No conversation data available, skipping feedback');
				router.replace(`/interview/${interview_id}/completed`);
				return;
			}

			const response = await fetch('/api/ai-feedback', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ conversation: JSON.stringify(currentConversation) }),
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
	};*/
	return (
		<div className='min-h-screen   p-8 md:p-12'>
			<div className='max-w-7xl mx-auto'>
				{/* Microphone Error Banner */}
				{micError && (
					<div className='mb-6 p-6 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl shadow-lg animate-in fade-in slide-in-from-top duration-500'>
						<div className='flex items-start gap-4'>
							<div className='bg-red-100 p-3 rounded-full'>
								<Mic className='h-6 w-6 text-red-600' />
							</div>
							<div className='flex-1'>
								<p className='font-bold text-lg text-red-900'>⚠️ Microphone Access Required</p>
								<p className='text-sm mt-1 text-red-700'>{micError}</p>
								<button
									onClick={requestMicAccess}
									className='mt-4 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl font-medium'>
									Grant Microphone Access
								</button>
							</div>
						</div>
					</div>
				)}

				{/* Header with Timer */}
				<div className='bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-gray-200'>
					<div className='flex flex-col md:flex-row justify-between items-center gap-4'>
						<div>
							<h2 className='font-bold text-3xl '>
								AI Interview Session
							</h2>
							<p className='text-gray-600 mt-1'>Powered by Advanced AI Technology</p>
						</div>
						<div className='flex gap-3 items-center bg-black  text-white px-6 py-3 rounded-xl shadow-lg'>
							<Timer className='h-5 w-5' />
							<span className='font-mono text-xl font-bold'>00:00:00</span>
						</div>
					</div>
				</div>

				{/* Video Panels */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-8'>
					{/* AI Recruiter Panel */}
					<div className='group relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl shadow-2xl overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all duration-300'>
						<div className='absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
						<div className='relative p-20 flex flex-col gap-4 items-center justify-center min-h-[400px]'>
							{!activeUser && (
								<>
									<span className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-400 opacity-20 animate-ping rounded-full'></span>
									<span className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-blue-500 opacity-30 animate-ping rounded-full animation-delay-150'></span>
								</>
							)}
							<div className='relative'>
								<div className='absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-xl opacity-50'></div>
								<Image
									src={'/img4.png'}
									width={120}
									height={120}
									alt='AI Recruiter'
									className='w-[120px] h-[120px] rounded-full border-4 border-white shadow-2xl object-cover relative z-10'
								/>
							</div>
							<div className='text-center'>
								<h3 className='text-xl font-bold text-gray-800'>AI Recruiter</h3>
								<div className='flex items-center gap-2 mt-2'>
									{!activeUser && isCallActive && (
										<span className='flex items-center gap-2 text-blue-600 text-sm font-medium'>
											<span className='w-2 h-2 bg-blue-500 rounded-full animate-pulse'></span>
											Speaking...
										</span>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* User Panel */}
					<div className='group relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl shadow-2xl overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all duration-300'>
						<div className='absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
						<div className='relative p-20 flex flex-col gap-4 items-center justify-center min-h-[400px]'>
							<div className='relative'>
								{activeUser && (
									<>
										<span className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-green-400 opacity-20 animate-ping rounded-full'></span>
										<span className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-green-500 opacity-30 animate-ping rounded-full animation-delay-150'></span>
									</>
								)}
								<div className='absolute inset-0 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full blur-xl opacity-50'></div>
								<div className='relative z-10 text-4xl p-8 px-9.5 bg-blue-500 text-white rounded-full shadow-2xl border-4 border-white font-bold'>
									{interviewDataInfo?.userName?.[0] || 'A'}
								</div>
							</div>
							<div className='text-center'>
								<h3 className='text-xl font-bold text-gray-800'>{interviewDataInfo?.userName}</h3>
								<div className='flex items-center gap-2 mt-2'>
									{activeUser && isCallActive && (
										<span className='flex items-center gap-2 text-green-600 text-sm font-medium'>
											<span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>
											Your Turn
										</span>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Control Panel */}
				<div className='bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-200'>
					<div className='flex gap-6 items-center justify-center'>
						{/* Microphone Button */}
						<div className='flex flex-col items-center gap-3'>
							<div className='relative'>
								{activeUser && (
									<span className='absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75'></span>
								)}
								<Mic
									className={`h-16 w-16 p-4 ${
										activeUser 
											? 'bg-gradient-to-br from-green-500 to-green-600 animate-pulse shadow-green-500/50' 
											: 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/50'
									} cursor-pointer text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 relative z-10`}
								/>
							</div>
							<span className='text-xs font-medium text-gray-600'>
								{activeUser ? 'You\'re Speaking' : 'Listening'}
							</span>
						</div>

						{/* Call Control */}
						{isCallActive ? (
							<div className='flex flex-col items-center gap-3'>
								<div className='relative'>
									<span className='absolute inset-0 bg-red-400 rounded-full animate-ping opacity-75'></span>
									<Phone
										className='h-16 w-16 p-4 bg-gradient-to-br from-red-500 to-red-600 text-white cursor-pointer rounded-full shadow-2xl shadow-red-500/50 hover:scale-110 hover:rotate-12 transition-all duration-300 relative z-10'
										onClick={stopInterview}
									/>
								</div>
								<span className='text-xs font-medium text-red-600'>End Interview</span>
							</div>
						) : loading ? (
							<div className='flex flex-col items-center gap-3'>
								<Loader2Icon className='animate-spin h-16 w-16 text-blue-500' />
								<p className='text-sm text-gray-600 font-medium'>Generating feedback...</p>
							</div>
						) : (
							<div className='flex flex-col items-center gap-3'>
								<Loader2Icon className='animate-spin h-16 w-16 text-gray-400' />
								<p className='text-sm text-gray-600 font-medium'>Initializing...</p>
							</div>
						)}
					</div>

					{/* Status Message */}
					<div className='text-center mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100'>
						<h3 className='text-lg font-bold text-gray-800 mb-2'>
							{loading
								? '🔄 Processing interview feedback...'
								: isCallActive
								? '🎙️ Interview in Progress'
								: micError
								? '⏳ Waiting for microphone permission...'
								: micPermission
								? '✅ Preparing interview session...'
								: '🎤 Requesting microphone access...'}
						</h3>
						{isCallActive && (
							<p className='text-sm text-gray-600 mt-2 flex items-center justify-center gap-2'>
								<span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>
								Microphone is active - Speak clearly when it's your turn
							</p>
						)}
						{isCallActive && (
							<p className='text-xs text-gray-500 mt-3'>
								Click the red phone button to end the interview at any time
							</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}

export default StartInterview;
