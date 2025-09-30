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
		<div className='px-10  mt-16'>
			<div className='flex flex-col p-7 items-center justify-center border rounded-xl  bg-white mb-10'>
				<Image
					src={'/logo.png'}
					className='w-[140px]'
					width={200}
					height={200}
					alt='logo'></Image>
				<h2 className=''>AI-Pawered Interview Platform</h2>
				<Image
					src={'/logo.png'}
					className='w-[140px]'
					width={200}
					height={200}
					alt='logo'></Image>
				<h2 className='font-bold text-xl'>{interviewData?.jobPosition}</h2>
				<h2 className='flex gap-2 items-center mt-3 text-gray-500 '>
					{' '}
					<Clock className='h-4 w-4'></Clock> {interviewData?.duration}{' '}
				</h2>
				<div className='w-full mt-7'>
					<h2>Enter Your Name</h2>
					<Input
						placeholder='e.g. Ali Ahmad'
						onChange={(event) => {
							setUserName(event.target.value);
						}}></Input>
				</div>
				<div className='flex gap-3 mt-5 p-4 bg-blue-50 rounded-lg border border-blue-200'>
					<Info className='text-blue-600 '></Info>
					<div className=''>
						{' '}
						<h2 className='font-bold'>Before yo begin</h2>{' '}
						<ul>
							<li className='text-sm text-blue-500'>
								Ensure yo have a stable internet connection
							</li>
							<li className='text-sm text-blue-500'>
								Test your camera and microphone
							</li>
							<li className='text-sm text-blue-500'>
								Find a quite place for interview
							</li>
						</ul>
					</div>
				</div>
				<Button
					disabled={loading || !userName}
					className='mt-5 w-full font-bold'
					onClick={() => {
						onJoinInterview();
					}}>
					<Video></Video>
					{loading && <Loader2Icon></Loader2Icon>}Start Interview
				</Button>
			</div>
		</div>
	);
}

export default Interview;
