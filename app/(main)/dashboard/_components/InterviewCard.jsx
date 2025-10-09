import { Button } from '@/components/ui/button';
import { ArrowRight, Copy, Send } from 'lucide-react';
import moment from 'moment';
import React from 'react';
import Link from 'next/link';

function InterviewCard({ interview , viewDetails = false}) {
	const url = `${process.env.NEXT_PUBLIC_HOST_URL}${interview?.interview_id}`;

	const handleCopyLink = () => {
		navigator.clipboard.writeText(url);
		alert('Copied to clipboard');
	};
	const onSendInterview = () => {
		window.location.href =
			'mailto:ubaidurrehman78611@gmail.com?subject=Interview&body=Please check the interview link: ${url}';
	};
	return (
		<div className='bg-white border border-gray-200 rounded-lg p-5'>
			<div className='flex items-center justify-between gap-2'>
				<div className='h-[40px] w-[40px] rounded-full bg-gray-500'></div>
				<h2 className='text-sm'>
					{moment(interview?.created_at).format('DD/MM/YYYY')}
				</h2>
			</div>
			<h2 className='text-lg mt-3  font-bold'> {interview?.jobPosition} </h2>
			<h2 className='mt-2 flex justify-between'> {interview?.duration}
				<span className='text-green-700'>{interview['interview-feedback']?.length} Candidates</span> </h2>
			{!viewDetails ? <div className='mt-3 flex items-center  gap-3'>
				<Button
					onClick={handleCopyLink}
					variant={'outline'}>
					{' '}
					<Copy></Copy>Copy Link
				</Button>
				<Button onClick={onSendInterview}>
					{' '}
					<Send></Send>Send
				</Button>
			</div> :
			<Link href={`/schedule-interview/${interview?.interview_id}/detail`}>
			<Button className={'w-full mt-3'} variant={'outline'}>View Details<ArrowRight></ArrowRight></Button></Link>
			}
		</div>
	);
}

export default InterviewCard;
