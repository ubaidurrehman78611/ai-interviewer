import Image from 'next/image';
import React from 'react';

function InterviewHeader() {
	return (
		<div className='p-4 shadow-sm'>
			<Image
				alt='logo'
				width={150}
				height={40}
				src={'/logo.png'}
				className='ml-32'></Image>
		</div>
	);
}

export default InterviewHeader;
