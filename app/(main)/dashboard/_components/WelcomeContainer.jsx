'use client';
import { useUser } from '@/app/Provider';
import Image from 'next/image';
import React from 'react';

function WelcomeContainer() {
	const { user } = useUser();
	return (
		<div className='bg-gradient-to-r mt-10 mx-5 from-gray-600 to-gray-700 p-6 rounded-2xl shadow-lg flex items-center justify-between relative overflow-hidden'>
			<div className='relative z-10'>
				<h2 className='text-2xl font-bold text-white mb-2'>
					Welcome back, {user?.name}
				</h2>
				<p className='text-gray-200 text-lg'>
					AI-Driven Interview, Hassle-Free Hiring
				</p>
				<div className='flex items-center gap-2 mt-3'>
					<div className='w-2 h-2 bg-green-400 rounded-full animate-pulse'></div>
					<span className='text-green-100 text-sm font-medium'>
						System Active
					</span>
				</div>
			</div>

			{user && (
				<div className='relative z-10'>
					<div className='relative w-24 h-24'>
						<div className='flex items-center justify-center mt-5 rounded-full'></div>
						<Image
							src={user?.picture}
							alt='User Picture'
							width={50}
							height={50}
							className='w-[80px] h-[80px] rounded-full border-4 border-white shadow-lg bg-white object-cover'
						/>
					</div>
				</div>
			)}
		</div>
	);
}

export default WelcomeContainer;
