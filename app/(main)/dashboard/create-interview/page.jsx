'use client';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import FormContainer from './_component/FormContainer';
import QuestionList from './_component/QuestionList';
import InterviewLink from './_component/InterviewLink';

function CreateInterview() {
	const router = useRouter();
	const [step, setStep] = useState(1);
	const [formData, setFormData] = useState({});
	const [interview_id, setInterviewId] = useState();
	const onCreateLink = async (interview_id) => {
		setInterviewId(interview_id);
		setStep(step + 1);
	};
	const onHandleInputChange = (field, value) => {
		setFormData((pre) => {
			const updatedData = { ...pre, [field]: value };
			console.log('FormData', updatedData);
			return updatedData;
		});
	};
	const onGoToNext = () => {
		if (
			formData?.jobPosition == '' ||
			formData?.jobDescription == '' ||
			!formData?.interviewType ||
			formData?.interviewType?.length == 0 ||
			!formData?.interviewDuration ||
			formData?.interviewDuration == ''
		) {
			alert('Please fill all the fields including interview duration');
			return;
		}
		setStep(step + 1);
	};
	return (
		<div className='mt-10 px-10 '>
			<div className='flex items-center gap-5'>
				<ArrowLeft
					onClick={() => router.back()}
					className='cursor-pointer'></ArrowLeft>
				<h2 className='font-bold text-2xl'>Create New Interview</h2>
			</div>
			<Progress
				value={step * 33.33}
				className='my-5  '></Progress>
			{step == 1 ? (
				<FormContainer
					onHandleInputChange={onHandleInputChange}
					GoToNext={() => onGoToNext()}></FormContainer>
			) : step == 2 ? (
				<QuestionList
					formData={formData}
					onCreateLink={(interview_id) => {
						onCreateLink(interview_id);
					}}></QuestionList>
			) : step == 3 ? (
				<InterviewLink
					interview_id={interview_id}
					formData={formData}></InterviewLink>
			) : null}
		</div>
	);
}

export default CreateInterview;
