'use client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import React, { useState } from 'react';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { InterviewTypes } from '@/service/Constants';
import { ArrowRight, Type } from 'lucide-react';
import { Button } from '@/components/ui/button';

function FormContainer({ onHandleInputChange, GoToNext }) {
	const [selectedType, setSelectedType] = useState([]);
	const [selectedDuration, setSelectedDuration] = useState('');
	const [jobPosition, setJobPosition] = useState('');
	const [jobDescription, setJobDescription] = useState('');

	const AddInterviewType = (type) => {
		const isExist = selectedType.includes(type);
		let newSelectedType;
		if (!isExist) {
			newSelectedType = [...selectedType, type];
		} else {
			newSelectedType = selectedType.filter((t) => t !== type);
		}
		setSelectedType(newSelectedType);
		onHandleInputChange('interviewType', newSelectedType);
	};
	return (
		<div className='bg-gradient-to-br mt-10 bg-gray-50 p-8 rounded-3xl w-[800px] mx-auto shadow-xl border border-gray-300'>
			{/* Header */}
			<div className='text-center mb-8'>
				<h1 className='text-3xl font-bold text-gray-800 mb-2'>
					Create New Interview
				</h1>
				<p className='text-gray-600'>
					Fill in the details to generate AI-powered interview questions
				</p>
			</div>

			{/* Job Position */}
			<div className='mb-6'>
				<label className='text-base font-semibold text-gray-700 mb-3  flex items-center gap-2'>
					<Type className='h-5 w-5 text-gray-600' />
					Job Position
				</label>
				<Input
					placeholder='e.g., Full Stack Developer, Data Scientist, Product Manager'
					className='mt-2 h-12 text-base border-2 border-gray-300 focus:border-gray-500 transition-colors rounded-xl bg-white'
					value={jobPosition}
					onChange={(event) => {
						const value = event.target.value;
						setJobPosition(value);
						onHandleInputChange('jobPosition', value);
					}}
				/>
			</div>

			{/* Job Description */}
			<div className='mb-6'>
				<label className='text-base font-semibold text-gray-700 mb-3 block'>
					Job Description
				</label>
				<Textarea
					placeholder='Describe the role, responsibilities, required skills, and experience level...'
					className='mt-2 h-[200px] text-base border-2 border-gray-300 focus:border-gray-500 transition-colors rounded-xl resize-none bg-white'
					value={jobDescription}
					onChange={(event) => {
						const value = event.target.value;
						setJobDescription(value);
						onHandleInputChange('jobDescription', value);
					}}
				/>
			</div>

			{/* Interview Duration */}
			<div className='mb-6'>
				<label className='text-base font-semibold text-gray-700 mb-3 block'>
					Interview Duration
				</label>
				<Select
					value={selectedDuration}
					onValueChange={(value) => {
						setSelectedDuration(value);
						onHandleInputChange('interviewDuration', value);
					}}>
					<SelectTrigger className='w-full mt-2 h-12 text-base border-2 border-gray-300 focus:border-gray-500 transition-colors rounded-xl bg-white'>
						<SelectValue placeholder='Select interview duration' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='5 Min'>5 Minutes - Quick Assessment</SelectItem>
						<SelectItem value='10 Min'>
							10 Minutes - Standard Interview
						</SelectItem>
						<SelectItem value='15 Min'>
							15 Minutes - Comprehensive Review
						</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{/* Interview Type */}
			<div className='mb-8'>
				<label className='text-base font-semibold text-gray-700 mb-3 block'>
					Interview Type
				</label>
				<div className='flex flex-wrap gap-3 mt-2'>
					{InterviewTypes.map((type, index) => (
						<div
							key={index}
							className={`flex p-3 px-4 gap-2 items-center rounded-xl border-2 cursor-pointer transition-all duration-200 hover:scale-105 ${
								selectedType.includes(type.title)
									? 'text-white border-gray-500 bg-gray-600 shadow-lg'
									: 'border-gray-300 hover:border-gray-400 hover:bg-gray-100 text-gray-700'
							}`}
							onClick={() => {
								AddInterviewType(type.title);
							}}>
							<type.icon className='h-5 w-5'></type.icon>
							<span className='font-medium'>{type.title}</span>
						</div>
					))}
				</div>
			</div>

			{/* Generate Button */}
			<div className='flex justify-end'>
				<Button
					className='  '
					onClick={() => {
						GoToNext();
					}}>
					Generate Questions
					<ArrowRight className='ml-2 h-5 w-5'></ArrowRight>
				</Button>
			</div>
		</div>
	);
}

export default FormContainer;
