'use client';
import { Button } from '@/components/ui/button';
import { Camera, Plus, Video } from 'lucide-react';
import React, { useState } from 'react';

function LatestInterviewsList() {
	const [interviews, setInterviews] = useState([]);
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
		</div>
	);
}

export default LatestInterviewsList;
