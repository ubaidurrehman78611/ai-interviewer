'use client';
import React, { useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { supabase } from '@/service/supabaseClient';
import { useRouter } from 'next/navigation';

function Login() {
	const router = useRouter();

	useEffect(() => {
		// Check if user is already logged in
		const checkUser = async () => {
			const { data: { session } } = await supabase.auth.getSession();
			if (session) {
				router.push('/dashboard');
			}
		};
		checkUser();
	}, [router]);

	const signInWithGoogle = async () => {
		const { error } = await supabase.auth.signInWithOAuth({
			provider: 'google',
			options: {
				redirectTo: `${window.location.origin}/dashboard`,
			},
		});
		if (error) {
			console.error('Error', error.message);
		}
	};
	return (
		<div className='flex flex-col items-center justify-center h-screen'>
			<div className='flex flex-col items-center border rounded-2xl p-8'>
				<Image
					alt='logo'
					src={'/logo.png'}
					width={400}
					height={100}
					className='w-[180px]'></Image>
				<div className='flex items-center flex-col'>
					<h2 className='text-2xl font-bold text-center mt-5'>
						Welcome to AI-interviewer
					</h2>
					<p className='text-gray-500 text-center'>
						Sign in with Google Authentication
					</p>
					<Button
						onClick={signInWithGoogle}
						className='mt-7 w-full'>
						Login with Google
					</Button>
				</div>
			</div>
		</div>
	);
}

export default Login;
