'use client';
import React, { useContext, useEffect } from 'react';
import InterviewHeader from './_components/InterviewHeader';
import Image from 'next/image';
import { Clock, Info, Loader2Icon, Video } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';
import { supabase } from '@/service/supabaseClient';
import { userAgent } from 'next/server';
import { InterviewDataContext } from '@/context/InterviewDataContext';
import { useRouter } from 'next/navigation';

function Interview() {
	const params = useParams();
	const [interviewData, setInterviewData] = React.useState(null);
	const [userName, setUserName] = React.useState();
	const [email, setEmail] = React.useState();
	const [loading, setLoading] = React.useState(false);
	const route = useRouter();
	const { interviewDataInfo, setInterviewDataInfo } =
		useContext(InterviewDataContext);

	const onJoinInterview = async () => {
		setLoading(true);
		let { data: Interview, error } = await supabase
			.from('Interview')
			.select('*')
			.eq('interview_id', interview_id);
		setInterviewDataInfo({
			userName: userName,
			email: email,
			interviewDataInfo: Interview?.[0] || null,
		});
		route.push('/interview/' + interview_id + '/start');
		setLoading(false);
	};
	const interview_id = params.interview_id; // Extract the actual ID from params object
	console.log('Interview ID:', interview_id);
	useEffect(() => {
		interview_id && interviewDetails();
	}, [interview_id]);

	const interviewDetails = async () => {
		setLoading(true);
		try {
			let { data: Interview, error } = await supabase
				.from('Interview')
				.select('jobPosition, jobDescription, duration, type')
				.eq('interview_id', interview_id);
			setInterviewData(Interview?.[0] || null);
			setLoading(false);
			if (error) {
				console.error('Database error:', error);
			} else {
				console.log('Data Fetched:', Interview);
			}
		} catch (err) {
			console.error('Error fetching interview details:', err);
		}
	};
	return (
		<div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4'>
			<div className='max-w-2xl w-full'>
				{/* Header Section */}
				<div className='text-center mb-8'>
					<div className='relative mb-6'>
						<Image
							src={'/img2.png'}
							width={300}
							height={300}
							alt='logo'
							className='mx-auto object-cover'
						/>
					</div>
					<h1 className='text-3xl font-bold text-gray-800 mb-2'>
						AI-Powered Interview Platform
					</h1>
					<p className='text-gray-600'>
						Get ready for your interview experience
					</p>
				</div>

				{/* Main Card */}
				<div className='bg-white p-8 rounded-2xl shadow-xl border border-gray-200'>
					{/* Job Position Info */}
					<div className='text-center mb-8'>
						<h2 className='text-2xl font-bold text-gray-800 mb-2'>
							{interviewData?.jobPosition}
						</h2>
						<div className='flex items-center justify-center gap-2 text-gray-600'>
							<Clock className='h-5 w-5' />
							<span className='font-medium'>{interviewData?.duration}</span>
						</div>
					</div>

					{/* Form Section */}
					<div className='space-y-6'>
						{/* Name Input */}
						<div>
							<label className='block text-sm font-semibold text-gray-700 mb-2'>
								Enter Your Name
							</label>
							<Input
								placeholder='e.g. Ali Ahmad'
								className='h-12 border-2 border-gray-200 focus:border-blue-500 transition-colors rounded-xl'
								onChange={(event) => {
									setUserName(event.target.value);
								}}
							/>
						</div>

						{/* Email Input */}
						<div>
							<label className='block text-sm font-semibold text-gray-700 mb-2'>
								Enter Your Email
							</label>
							<Input
								placeholder='e.g. ali@gmail.com'
								className='h-12 border-2 border-gray-200 focus:border-blue-500 transition-colors rounded-xl'
								onChange={(event) => {
									setEmail(event.target.value);
								}}
							/>
						</div>
					</div>

					{/* Info Section */}
					<div className='mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200'>
						<div className='flex gap-4'>
							<Info className='text-blue-600 h-6 w-6 mt-1 flex-shrink-0' />
							<div>
								<h3 className='font-bold text-gray-800 mb-3'>
									Before you begin
								</h3>
								<ul className='space-y-2'>
									<li className='text-sm text-blue-700 flex items-start gap-2'>
										<span className='text-blue-500 mt-1'>•</span>
										Ensure you have a stable internet connection
									</li>
									<li className='text-sm text-blue-700 flex items-start gap-2'>
										<span className='text-blue-500 mt-1'>•</span>
										Test your camera and microphone
									</li>
									<li className='text-sm text-blue-700 flex items-start gap-2'>
										<span className='text-blue-500 mt-1'>•</span>
										Find a quiet place for the interview
									</li>
								</ul>
							</div>
						</div>
					</div>

					{/* Start Button */}
					<Button
						disabled={loading || !userName}
						className='mt-8 w-full h-14 '
						onClick={onJoinInterview}>
						{loading ? (
							<Loader2Icon className='h-5 w-5 mr-2 animate-spin' />
						) : (
							<Video className='h-5 w-5 mr-2' />
						)}
						{loading ? 'Preparing Interview...' : 'Start Interview'}
					</Button>
				</div>

				{/* Footer */}
				<div className='text-center mt-8'>
					<p className='text-sm text-gray-500'>
						Powered by AI • Secure & Confidential
					</p>
				</div>
			</div>
		</div>
	);
}

export default Interview;
