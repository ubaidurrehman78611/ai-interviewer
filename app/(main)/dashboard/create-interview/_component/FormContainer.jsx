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
		<div className='p-5 rounded-2xl'>
			<div>
				<h2 className='text-sm font-medium'> Job Position</h2>
				<Input
					placeholder='Full Stack Developer'
					className='mt-2'
					value={jobPosition}
					onChange={(event) => {
						const value = event.target.value;
						setJobPosition(value);
						onHandleInputChange('jobPosition', value);
					}}
				/>
			</div>
			<div className='mt-5'>
				<h2 className='text-sm font-medium'> Job Description</h2>
				<Textarea
					placeholder='Enter detail job description'
					className='mt-2 h-[200px]'
					value={jobDescription}
					onChange={(event) => {
						const value = event.target.value;
						setJobDescription(value);
						onHandleInputChange('jobDescription', value);
					}}
				/>
			</div>
			<div className='mt-5'>
				<h2 className='text-sm font-medium'>Interview Duration</h2>
				<Select
					value={selectedDuration}
					onValueChange={(value) => {
						setSelectedDuration(value);
						onHandleInputChange('interviewDuration', value);
					}}>
					<SelectTrigger className='w-full mt-2   '>
						<SelectValue placeholder='Select Duration' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='5 Min'>5 Min</SelectItem>
						<SelectItem value='10 Min'>10 Min</SelectItem>
						<SelectItem value='15 Min'>15 Min</SelectItem>
					</SelectContent>
				</Select>
			</div>
			<div className='mt-5'>
				<h2 className='text-sm font-medium'> Interview Type</h2>
				<div className='flex flex-wrap gap-3 mt-2'>
					{InterviewTypes.map((type, index) => (
						<div
							key={index}
							className={`flex p-1 px-2 gap-2 items-center rounded-2xl border cursor-pointer transition-colors ${
								selectedType.includes(type.title)
									? 'text-white border-[var(--primary)]'
									: 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
							}`}
							style={{
								backgroundColor: selectedType.includes(type.title)
									? 'var(--primary)'
									: undefined,
							}}
							onClick={() => {
								AddInterviewType(type.title);
							}}>
							<type.icon className='h-4 w-4'></type.icon>
							<span>{type.title}</span>
						</div>
					))}
				</div>
			</div>
			<div
				className='mt-5 flex justify-end'
				onClick={() => {
					GoToNext();
				}}>
				<Button>
					Generate Questions <ArrowRight></ArrowRight>
				</Button>
			</div>
		</div>
	);
}

export default FormContainer;
