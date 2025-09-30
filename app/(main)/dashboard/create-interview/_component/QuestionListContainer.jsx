import React from 'react';

function QuestionListContainer({ questions }) {
	return (
		<div>
			<div className='p-5 border border-gray-300 rounded-lg bg-white mt-4'>
				<h3 className='text-lg font-semibold mb-4'>
					Generated Interview Questions:
				</h3>
				{questions.map((item, index) => (
					<div
						key={index}
						className='p-3 border bg-gray-200 rounded-xl mb-3'>
						<h4 className='font-medium'>{item.question}</h4>
						<h2 className='test-sm text-primary'> Type: {item?.type}</h2>
					</div>
				))}
			</div>
			
		</div>
	);
}

export default QuestionListContainer;
