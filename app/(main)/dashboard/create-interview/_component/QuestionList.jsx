'use client';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import { Loader2, Loader2Icon } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import QuestionListContainer from './QuestionListContainer';
import { supabase } from '@/service/supabaseClient';
import { useUser } from '@/app/Provider';
import { v4 as uuidv4 } from 'uuid';
function QuestionList({ formData, onCreateLink }) {
	const user = useUser();
	const [loading, setLoading] = React.useState(true);
	const [questions, setQuestions] = React.useState([]);
	const [saveloading, setSaveLoading] = useState(false);
	useEffect(() => {
		if (formData) {
			QuestionList();
		}
	}, [formData]);

	const add_Question_Database = async () => {
		const interview_id = uuidv4(); // Move outside try block
		try {
			setSaveLoading(true);
			const insertData = {
				jobPosition: formData.jobPosition,
				jobDescription: formData.jobDescription,
				duration: formData.interviewDuration,
				type: Array.isArray(formData.interviewType)
					? formData.interviewType.join(', ')
					: formData.interviewType,
				userEmail: user?.user?.email,
				interview_id: interview_id,
				questionList: JSON.stringify(questions),
				created_at: new Date().toISOString(),
			};

			console.log('Saving interview data:', insertData);

			const { data, error } = await supabase
				.from('Interview')
				.insert([insertData])
				.select();

			if (error) {
				console.error('Database error:', error);
				alert('Error saving interview: ' + error.message);
			} else {
				console.log('Interview saved successfully:', data);
				alert('Interview saved successfully!');
			}
		} catch (err) {
			console.error('Error in add_Question_Database:', err);
			alert('Error saving interview: ' + err.message);
		} finally {
			setSaveLoading(false);
			onCreateLink(interview_id);
		}
	};

	const QuestionList = async () => {
		setLoading(true);
		try {
			const result = await axios.post('/api/ai-model', { ...formData });
			console.log(result.data.text);
			const Content = result.data.text;
			console.log('Raw API response:', Content);
			let FINAL_JSON = Content.replace(/```json/g, '')
				.replace(/```/g, '')
				.replace(/`/g, '')
				.trim();

			console.log('Cleaned JSON:', FINAL_JSON);

			try {
				const parsedData = JSON.parse(FINAL_JSON);
				console.log('Parsed data:', parsedData);
				setQuestions(
					parsedData?.interviewQuestions || parsedData?.questions || []
				);
			} catch (parseError) {
				console.error('JSON parsing error:', parseError);
				console.log(
					'Failed to parse JSON, trying to extract questions manually'
				);
				setQuestions([]);
			}
			setLoading(false);
		} catch (e) {
			console.error('Error generating questions:', e);
			alert('Error generating questions');
			setLoading(false);
		}
	};
	return (
		<div>
			{loading && (
				<div className='p-5 bg-blue-100 rounded-xl border  border-gray-100 gap-5 flex items-center'>
					<Loader2Icon className='animate-spin'></Loader2Icon>
					<div>
						<h2 className='font-medium'>Generating Interview Questions </h2>
						<p className='text-primary'>
							Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius
						</p>
					</div>
				</div>
			)}
			{!loading && questions?.length > 0 && (
				<div>
					<QuestionListContainer questions={questions}></QuestionListContainer>
					<div className='flex justify-end mt-5'>
						<Button
							disabled={saveloading || loading || questions.length === 0}
							onClick={() => {
								add_Question_Database();
							}}>
							{saveloading && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
							{saveloading ? 'Saving...' : 'Create Interview Link'}
						</Button>
					</div>
				</div>
			)}
			{!loading && questions?.length === 0 && (
				<div className='mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg'>
					<p>No questions generated. Please try again.</p>
				</div>
			)}
		</div>
	);
}

export default QuestionList;
