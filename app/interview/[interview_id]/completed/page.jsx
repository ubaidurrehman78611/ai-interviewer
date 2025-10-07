import React from 'react';
import { CheckCircle, Send, Clock } from 'lucide-react';

function InterviewComplete() {
	return (
		<div className='min-h-screen bg-gray-50 flex items-center justify-center p-4'>
			<div className='max-w-2xl w-full space-y-8'>
				{/* Interview Completion Confirmation */}
				<div className='bg-white rounded-2xl shadow-lg p-8 text-center'>
					{/* Green Checkmark Icon */}
					<div className='flex justify-center mb-6'>
						<CheckCircle className='w-20 h-20 text-green-500' />
					</div>

					{/* Heading */}
					<h1 className='text-3xl font-bold text-gray-900 mb-4'>
						Interview Complete!
					</h1>

					{/* Subtitle */}
					<p className='text-lg text-gray-600 mb-8'>
						Thank you for participating in the AI-driven interview with
						Alcruiter
					</p>
				</div>

				{/* What's Next Section */}
				<div className='bg-white rounded-2xl shadow-lg p-8 text-center'>
					{/* Paper Airplane Icon */}
					<div className='flex justify-center mb-4'>
						<Send className='w-8 h-8 text-blue-500' />
					</div>

					{/* Heading */}
					<h2 className='text-2xl font-bold text-gray-900 mb-4'>
						What's Next?
					</h2>

					{/* Description */}
					<p className='text-gray-600 mb-6'>
						The recruiter will review your interview responses and will contact
						you soon regarding the next steps.
					</p>

					{/* Response Time */}
					<div className='flex items-center justify-center gap-2 text-sm text-gray-500'>
						<Clock className='w-4 h-4' />
						<span>Response within 2-3 business days</span>
					</div>
				</div>
			</div>
		</div>
	);
}

export default InterviewComplete;
