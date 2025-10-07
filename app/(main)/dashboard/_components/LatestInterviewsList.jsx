'use client';
import { Button } from '@/components/ui/button';
import { Camera, Plus, Video } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { supabase } from '@/service/supabaseClient';
import { useUser } from '@/app/Provider';
import InterviewCard from './InterviewCard';
function LatestInterviewsList() {
	const [interviews, setInterviews] = useState([]);
	const { user } = useUser();
	useEffect(() => {
		user && getInterviews();
	}, [user]);
	const getInterviews = async () => {
		let { data: Interview, error } = await supabase
			.from('Interview')
			.select('*')
			.eq('userEmail', user?.email)
			.order('created_at', { ascending: false })
			.limit(6);

		console.log(Interview);
		setInterviews(Interview);
	};

	return (
		<div className='my-5'>
			<h2 className='font-bold text-2xl'>Previously Created Interview</h2>

			{interviews?.length === 0 && (
				<div className='p-5 flex flex-col gap-3 items-center mt-5'>
					<Video className='h-10 w-10' />
					<h2 className='text-gray-500'>No interviews created yet.</h2>
					<Button>
						{' '}
						<Plus></Plus>Create Interview
					</Button>
				</div>
			)}
			{interviews?.length > 0 && (
				<div className='grid grid-cols-2 mt-5 xl:grid-cols-3  gap-5'>
					{interviews.map((interview, index) => (
						<InterviewCard
							key={index}
							interview={interview}
						/>
					))}
				</div>
			)}
		</div>
	);
}

export default LatestInterviewsList;
