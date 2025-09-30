import Image from 'next/image';
import React from 'react';

function InterviewHeader() {
	return (
		<div className='p-4 shadow-sm'>
			<Image
				alt='logo'
				width={400}
				height={100}
				src={'/logo.png'}
				className=''></Image>
		</div>
	);
}

export default InterviewHeader;
