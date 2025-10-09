'use client';
import { useUser } from '@/app/Provider';
import { supabase } from '@/service/supabaseClient';
import React, { useEffect , useState} from 'react';
import { Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import InterviewCard from '../dashboard/_components/InterviewCard';
function ScheduledInterview() {
	const {user} = useUser();
	const [interviews, setInterviews] = useState([]);
	useEffect(() => {
		user && GetInterviewList();
	}, [user]);
	const GetInterviewList = async () => {
		const result = await supabase.from('Interview')
		.select('jobPosition, duration, type, interview_id, interview-feedback(userEmail)')
		.eq('userEmail', user?.email)
		.order('id', { ascending: false });
		setInterviews(result.data);
	};
	
	return <div className='mt-5'>
		<h2 className='text-2xl font-bold'>Interview List with Candidates Feedback</h2>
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
							viewDetails={true}
						/>
					))}
				</div>
			)}
		
	</div>;
}

export default ScheduledInterview;
