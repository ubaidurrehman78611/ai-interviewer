import React from 'react';

function QuestionListContainer({ questions }) {
	// Group questions by type for better organization
	const groupedQuestions = questions.reduce((acc, question, index) => {
		const type = question.type || 'General';
		if (!acc[type]) {
			acc[type] = [];
		}
		acc[type].push({ ...question, originalIndex: index });
		return acc;
	}, {});

	const getTypeColor = (type) => {
		const colors = {
			Technical: 'bg-blue-100 border-blue-300 text-blue-800',
			'Problem Solving': 'bg-green-100 border-green-300 text-green-800',
			Experience: 'bg-purple-100 border-purple-300 text-purple-800',
			Behavioral: 'bg-orange-100 border-orange-300 text-orange-800',
			General: 'bg-gray-100 border-gray-300 text-gray-800',
		};
		return colors[type] || colors['General'];
	};

	return (
		<div>
			<div className='p-5 border border-gray-300 rounded-lg bg-white mt-4'>
				<div className='flex justify-between items-center mb-4'>
					<h3 className='text-lg font-semibold'>
						Generated Interview Questions ({questions.length})
					</h3>
					<div className='text-sm text-gray-500'>
						{Object.keys(groupedQuestions).length} categories
					</div>
				</div>

				{Object.entries(groupedQuestions).map(([type, typeQuestions]) => (
					<div
						key={type}
						className='mb-6'>
						<h4 className='text-md font-medium mb-3 text-gray-700 border-b pb-1'>
							{type} Questions ({typeQuestions.length})
						</h4>
						{typeQuestions.map((item, index) => (
							<div
								key={item.originalIndex}
								className={`p-4 border rounded-lg mb-3 ${getTypeColor(type)}`}>
								<div className='flex items-start justify-between'>
									<div className='flex-1'>
										<p className='font-medium text-gray-900 mb-2'>
											{item.originalIndex + 1}. {item.question}
										</p>
									</div>
									<span
										className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(
											type
										)} ml-3 flex-shrink-0`}>
										{item.type}
									</span>
								</div>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
}

export default QuestionListContainer;
