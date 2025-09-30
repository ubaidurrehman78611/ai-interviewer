'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Clock, Copy, List, Mail, Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

function InterviewLink({ interview_id, formData }) {
	const url = process.env.NEXT_PUBLIC_HOST_URL + interview_id;
	const GetInterviewUrl = () => {
		return url;
	};
	const onCopyLinkk = async () => {
		await navigator.clipboard.writeText(url);
		alert('Link Copied to Clipboard');
	};
	return (
		<div className='flex flex-col items-center justify-center mt-10'>
			<Image
				src={'/logo.png'}
				width={100}
				height={100}
				alt='success'
				className='mx-auto'
			/>
			<h2 className='font-bold text-lg mt-4'>Your AI Interview is Ready!</h2>
			<p className='mt-3'>
				Share this link with your candidates to start the interview
			</p>
			<div className='w-full p-7 mt-6 rounded-xl bg-white'>
				<div className='flex items-center justify-center '>
					<h2 className='font-bold'>Interview Link</h2>
					<h2 className='p-1 px-2 text-primary '>Valid for 30 Days</h2>
				</div>
				<div className='flex mt-3 gap-3 items-center'>
					<Input
						defaultValue={GetInterviewUrl()}
						disabled={true}></Input>

					<Button
						onClick={() => {
							onCopyLinkk();
						}}>
						<Copy></Copy>Copy Link
					</Button>
				</div>
				<hr className='my-5' />
				<div className='flex gap-5'>
					<h2 className='text-sm text-gray-500 flex items-center gap-2'>
						<Clock className='h-4 w-4' />
						{formData?.interviewDuration || '10 Min'}
					</h2>
					<h2 className='text-sm text-gray-500 flex items-center gap-2'>
						<List className='h-4 w-4' />
						30 Min
					</h2>
					<h2 className='text-sm text-gray-500 flex items-center gap-2'>
						<Clock className='h-4 w-4' />
						30 Min
					</h2>
				</div>
			</div>
			<div className='mt-5 rounded-lg w-full'>
				<h2 className='font-bold'>Share Via</h2>
				<div className='flex gap-5 mt-3'>
					<Button
						className=''
						variant={'outline'}>
						<Mail></Mail>Outlook
					</Button>
					<Button
						className=''
						variant={'outline'}>
						<Mail></Mail>Teams
					</Button>
					<Button
						className=''
						variant={'outline'}>
						<Mail></Mail>Whatsapp
					</Button>
				</div>
			</div>
			<div className='mt-10 w-full flex justify-between '>
				<Link href={'/dashboard'}>
					<Button variant={'outline '}>
						<ArrowLeft></ArrowLeft> Go to Dashboard
					</Button>
				</Link>
				<Link href={'/create-interview'}>
					<Button>
						{' '}
						<Plus></Plus>Create New Interview
					</Button>
				</Link>
			</div>
		</div>
	);
}

export default InterviewLink;
