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
		const interview_id = uuidv4();

		// Validate data before saving
		if (!questions || questions.length === 0) {
			alert('No questions to save. Please generate questions first.');
			return;
		}

		if (!user?.user?.email) {
			alert('User not authenticated. Please log in again.');
			return;
		}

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
			console.log('Questions being saved:', questions);

			const { data, error } = await supabase
				.from('Interview')
				.insert([insertData])
				.select();

			if (error) {
				console.error('Database error:', error);
				alert('Error saving interview: ' + error.message);
				return; // Don't proceed to next step if save failed
			} else {
				console.log('Interview saved successfully:', data);
				alert('Interview saved successfully!');
				onCreateLink(interview_id);
			}
		} catch (err) {
			console.error('Error in add_Question_Database:', err);
			alert('Error saving interview: ' + err.message);
		} finally {
			setSaveLoading(false);
		}
	};

	const QuestionList = async () => {
		setLoading(true);
		try {
			console.log('Sending form data to API:', formData);
			const result = await axios.post('/api/ai-model', { ...formData });
			console.log('API Response:', result.data);

			if (!result.data || !result.data.text) {
				throw new Error('Invalid API response: No text field found');
			}

			const Content = result.data.text;
			console.log('Raw API response:', Content);
			let FINAL_JSON = Content.replace(/```json/g, '')
				.replace(/```/g, '')
				.replace(/`/g, '')
				.trim();

			// Handle the old format: interviewQuestions=[...]
			if (FINAL_JSON.includes('interviewQuestions=[')) {
				FINAL_JSON = FINAL_JSON.replace('interviewQuestions=', '');
			}

			console.log('Cleaned JSON:', FINAL_JSON);

			try {
				const parsedData = JSON.parse(FINAL_JSON);
				console.log('Parsed data:', parsedData);

				// Handle different response formats
				let questionsArray = [];

				if (Array.isArray(parsedData)) {
					// Direct array format: [{question: "...", type: "..."}, ...]
					questionsArray = parsedData;
				} else if (parsedData.interviewQuestions) {
					// Object with interviewQuestions property
					questionsArray = parsedData.interviewQuestions;
				} else if (parsedData.questions) {
					// Object with questions property
					questionsArray = parsedData.questions;
				} else {
					// Try to find any array property
					const arrayKeys = Object.keys(parsedData).filter((key) =>
						Array.isArray(parsedData[key])
					);
					if (arrayKeys.length > 0) {
						questionsArray = parsedData[arrayKeys[0]];
					}
				}

				console.log('Extracted questions array:', questionsArray);

				// Validate that we have valid question objects
				if (Array.isArray(questionsArray) && questionsArray.length > 0) {
					const validQuestions = questionsArray.filter(
						(q) => q && typeof q === 'object' && q.question && q.type
					);
					console.log('Valid questions:', validQuestions);
					setQuestions(validQuestions);
				} else {
					console.log('No valid questions found');
					setQuestions([]);
				}
			} catch (parseError) {
				console.error('JSON parsing error:', parseError);
				console.log(
					'Failed to parse JSON, trying to extract questions manually'
				);

				// Try to extract questions using regex as fallback
				try {
					console.log('Attempting regex extraction from:', FINAL_JSON);

					// More flexible regex patterns
					const questionMatches = FINAL_JSON.match(
						/"question":\s*"([^"]*(?:\\.[^"]*)*)"/g
					);
					const typeMatches = FINAL_JSON.match(/"type":\s*"([^"]+)"/g);

					console.log('Question matches:', questionMatches);
					console.log('Type matches:', typeMatches);

					if (
						questionMatches &&
						typeMatches &&
						questionMatches.length === typeMatches.length
					) {
						const extractedQuestions = questionMatches.map((qMatch, index) => {
							const question = qMatch.match(
								/"question":\s*"([^"]*(?:\\.[^"]*)*)"/
							)[1];
							const type = typeMatches[index].match(/"type":\s*"([^"]+)"/)[1];
							return {
								question: question.replace(/\\"/g, '"').replace(/\\n/g, '\n'),
								type,
							};
						});
						console.log('Extracted questions via regex:', extractedQuestions);
						setQuestions(extractedQuestions);
					} else {
						console.log('Regex extraction failed - no valid matches found');
						setQuestions([]);
					}
				} catch (regexError) {
					console.error('Regex extraction failed:', regexError);
					setQuestions([]);
				}
			}
			setLoading(false);
		} catch (e) {
			console.error('Error generating questions:', e);

			// Check if it's an API key issue
			if (e.response?.status === 500 || e.message?.includes('API')) {
				alert(
					'API configuration error. Please check your environment variables (GEMINI_API_KEY).'
				);
			} else {
				alert('Error generating questions: ' + e.message);
			}

			// Set empty questions array to show the "no questions" state
			setQuestions([]);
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
							Please wait while we generate the interview questions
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
