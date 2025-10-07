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
		<div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4'>
			<div className='max-w-2xl w-full space-y-8'>
				<div className='text-center'>
					<div className='relative mb-6'>
						<div className='rounded-full '></div>
						<Image
							src={'/logo.png'}
							width={150}
							height={150}
							alt='success'
							className='mx-auto    p-3 '
						/>
					</div>
					<h1 className='text-4xl font-bold text-gray-800 mb-3'>
						Interview Created Successfully!
					</h1>
					<p className='text-xl text-gray-600'>
						Your AI-powered interview is ready to go. Share the link below with
						candidates.
					</p>
				</div>

				{/* Interview Link Card */}
				<div className='bg-white p-8 rounded-2xl shadow-xl border border-gray-200'>
					<div className='text-center mb-6'>
						<h2 className='text-2xl font-bold text-gray-800 mb-2'>
							Interview Link
						</h2>
						<div className='inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium'>
							<Clock className='h-4 w-4' />
							Valid for 30 Days
						</div>
					</div>

					<div className='flex gap-3 items-center mb-6'>
						<Input
							defaultValue={GetInterviewUrl()}
							disabled={true}
							className='flex-1 h-12 text-sm border-2 border-gray-200 rounded-xl bg-gray-50'
						/>
						<Button
							onClick={onCopyLinkk}
							className=' px-6 py-3 rounded-xl font-semibold transition-colors'>
							<Copy className='h-4 w-4 mr-2' />
							Copy Link
						</Button>
					</div>

					{/* Interview Details */}
					<div className='bg-gray-50 p-4 rounded-xl'>
						<h3 className='font-semibold text-gray-700 mb-3'>
							Interview Details
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
							<div className='flex items-center gap-2 text-gray-600'>
								<Clock className='h-5 w-5 text-blue-500' />
								<span className='font-medium'>
									Duration: {formData?.interviewDuration || '10 Min'}
								</span>
							</div>
							<div className='flex items-center gap-2 text-gray-600'>
								<List className='h-5 w-5 text-green-500' />
								<span className='font-medium'> Auto-Generated</span>
							</div>
							<div className='flex items-center gap-2 text-gray-600'>
								<Mail className='h-5 w-5 text-purple-500' />
								<span className='font-medium'>Type: AI-Powered</span>
							</div>
						</div>
					</div>
				</div>

				{/* Share Options */}
				<div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200'>
					<h3 className='text-xl font-bold text-gray-800 mb-4 text-center'>
						Share Via
					</h3>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
						<Button
							variant={'outline'}
							className='h-12 border-2 border-gray-200 hover:border-black hover:bg-white transition-colors rounded-xl'>
							<Mail className='h-5 w-5 mr-2' />
							Outlook
						</Button>
						<Button
							variant={'outline'}
							className='h-12 border-2 hover:border-black hover:bg-white transition-colors rounded-xl'>
							<Mail className='h-5 w-5 mr-2' />
							Teams
						</Button>
						<Button
							variant={'outline'}
							className='h-12 border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 transition-colors rounded-xl'>
							<Mail className='h-5 w-5 mr-2' />
							Gmail
						</Button>
					</div>
				</div>

				<div className='flex flex-col sm:flex-row gap-4 justify-between'>
					<Link
						href={'/dashboard'}
						className='flex-1'>
						<Button
							variant={'outline'}
							className='w-full h-12 border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors rounded-xl font-semibold'>
							<ArrowLeft className='h-5 w-5 mr-2' />
							Go to Dashboard
						</Button>
					</Link>
					<Link
						href={'/dashboard'}
						className='flex-1'>
						<Button className='w-full h-12 '>
							<Plus className='h-5 w-5 mr-2' />
							Create New Interview
						</Button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default InterviewLink;
