'use client';
import React from 'react';
import InterviewHeader from './_components/InterviewHeader';
import { InterviewDataContext } from '@/context/InterviewDataContext';

function InterviewLayout({ children }) {
	const [interviewDataInfo, setInterviewDataInfo] = React.useState();
	return (
		<InterviewDataContext.Provider
			value={{ interviewDataInfo, setInterviewDataInfo }}>
			<div className=' background-secondary '>
				<InterviewHeader></InterviewHeader>
				{children}
			</div>
		</InterviewDataContext.Provider>
	);
}

export default InterviewLayout;
