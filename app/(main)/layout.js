'use client';
import React, { useEffect, useState } from 'react';
import DashBoardProvider from './provider';
import { supabase } from '@/service/supabaseClient';
import { useRouter } from 'next/navigation';

function DashBoardLayout({ children }) {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const checkAuth = async () => {
			const { data: { session } } = await supabase.auth.getSession();
			if (!session) {
				router.push('/');
			} else {
				setIsLoading(false);
			}
		};
		checkAuth();

		// Listen for auth changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			if (!session) {
				router.push('/');
			} else {
				setIsLoading(false);
			}
		});

		return () => subscription.unsubscribe();
	}, [router]);

	if (isLoading) {
		return (
			<div className='flex items-center justify-center h-screen'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto'></div>
					<p className='mt-4 text-gray-600'>Loading...</p>
				</div>
			</div>
		);
	}

	return (
		<DashBoardProvider>
			<div className='p-10'>{children}</div>;
		</DashBoardProvider>
	);
}

export default DashBoardLayout;
