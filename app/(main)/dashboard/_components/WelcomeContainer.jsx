'use client';
import { useUser } from '@/app/Provider';
import Image from 'next/image';
import React from 'react';

function WelcomeContainer() {
	const { user } = useUser();
	return (
		<div className='bg-gray-200 p-3 rounded-xl flex items-center justify-between'>
			<div>
				<h2 className='text-lg font-bold'>Welcome back, {user?.name}</h2>
				<h2 className=' text-gray-500'>
					AI-Driven Interview, Hessel-Free Hiring
				</h2>
			</div>
			{user && (
				<Image
					src={'/logo.png'}
					alt='User Picture'
					width={50}
					height={50}
					className='rounded-full mt-4'
				/>
			)}
		</div>
	);
}

export default WelcomeContainer;
