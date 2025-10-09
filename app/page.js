'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/service/supabaseClient';
import { 
	Sparkles, 
	Clock, 
	Users, 
	CheckCircle, 
	Zap, 
	Shield, 
	BarChart, 
	MessageSquare,
	ArrowRight,
	Brain,
	Video
} from 'lucide-react';

export default function Home() {
	const router = useRouter();
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	useEffect(() => {
		const checkAuth = async () => {
			const { data: { session } } = await supabase.auth.getSession();
			setIsLoggedIn(!!session);
		};
		checkAuth();

		// Listen for auth changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			setIsLoggedIn(!!session);
		});

		return () => subscription.unsubscribe();
	}, []);

	const handleDashboardClick = () => {
		if (isLoggedIn) {
			router.push('/dashboard');
		} else {
			router.push('/auth');
		}
	};

	return (
		<div className='min-h-screen bg-gradient-to-b from-white to-gray-50'>
			{/* Navigation */}
			<nav className='border-b bg-white/80 backdrop-blur-sm fixed w-full z-50'>
				<div className='container mx-auto px-4 py-4 flex justify-between items-center'>
					<div className='flex items-center gap-2'>
						<Image
							alt='AI Interviewer Logo'
							src='/logo.png'
							width={150}
							height={40}
							className='h-10 w-auto'
						/>
					</div>
					<div className='flex items-center gap-4'>
						{isLoggedIn ? (
							<Button onClick={handleDashboardClick}>Dashboard</Button>
						) : (
							<>
								<Link href='/auth'>
									<Button variant='ghost'>Login</Button>
								</Link>
								<Link href='/auth'>
									<Button>Dashboard</Button>
								</Link>
							</>
						)}
					</div>
				</div>
			</nav>

			{/* Hero Section */}
			<section className='pt-32 pb-20 px-4'>
				<div className='container mx-auto max-w-6xl'>
					<div className='grid md:grid-cols-2 gap-12 items-center'>
						<div className='space-y-6 animate-in fade-in slide-in-from-left duration-700'>
							<div className='inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium'>
								<Sparkles className='h-4 w-4' />
								AI-Powered Interview Platform
							</div>
							<h1 className='text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent'>
								Revolutionize Your Hiring Process
							</h1>
							<p className='text-xl text-gray-600 leading-relaxed'>
								Conduct intelligent, AI-powered interviews that save time, reduce bias, 
								and help you find the perfect candidates faster than ever before.
							</p>
							<div className='flex flex-col sm:flex-row gap-4 pt-4'>
								<Link href='/auth'>
									<Button size='lg' className='text-lg px-8 group'>
										Get Started <ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform' />
									</Button>
								</Link>
								
							</div>
							
						</div>
						<div className='relative animate-in fade-in slide-in-from-right duration-700'>
							<div className='relative aspect-square rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1'>
								<div className='w-full h-full bg-white rounded-2xl flex items-center justify-center'>
									<Image
										src='/img1.png'
										alt='Dashboard Preview'
										width={500}
										height={500}
										className='rounded-xl object-cover w-full h-full p-4'
									/>
								</div>
							</div>
							<div className='absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-2xl border animate-in fade-in zoom-in duration-1000 delay-300'>
								<div className='flex items-center gap-3'>
									<div className='bg-green-100 p-3 rounded-lg'>
										<Users className='h-6 w-6 text-green-600' />
									</div>
									<div>
										<div className='text-2xl font-bold'>2,500+</div>
										<div className='text-sm text-gray-600'>Interviews Completed</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className='py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600'>
				<div className='container mx-auto px-4'>
					<div className='grid md:grid-cols-4 gap-8 text-center text-white'>
						<div className='space-y-2'>
							<div className='text-4xl font-bold'>50K+</div>
							<div className='text-blue-100'>Interviews Conducted</div>
						</div>
						<div className='space-y-2'>
							<div className='text-4xl font-bold'>95%</div>
							<div className='text-blue-100'>Time Saved</div>
						</div>
						<div className='space-y-2'>
							<div className='text-4xl font-bold'>1,200+</div>
							<div className='text-blue-100'>Happy Companies</div>
						</div>
						<div className='space-y-2'>
							<div className='text-4xl font-bold'>4.9/5</div>
							<div className='text-blue-100'>User Rating</div>
						</div>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className='py-20 px-4'>
				<div className='container mx-auto max-w-6xl'>
					<div className='text-center mb-16 space-y-4'>
						<h2 className='text-4xl md:text-5xl font-bold'>
							Why Choose AI Interviewer?
						</h2>
						<p className='text-xl text-gray-600 max-w-2xl mx-auto'>
							Powerful features designed to streamline your hiring process and find the best talent
						</p>
					</div>
					<div className='grid md:grid-cols-3 gap-8'>
						<div className='group p-8 rounded-2xl border bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300'>
							<div className='bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
								<Brain className='h-7 w-7 text-blue-600' />
							</div>
							<h3 className='text-2xl font-bold mb-3'>AI-Powered Questions</h3>
							<p className='text-gray-600 leading-relaxed'>
								Generate intelligent, role-specific interview questions tailored to your job requirements using advanced AI.
							</p>
						</div>
						<div className='group p-8 rounded-2xl border bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300'>
							<div className='bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
								<Clock className='h-7 w-7 text-purple-600' />
							</div>
							<h3 className='text-2xl font-bold mb-3'>Save Time</h3>
							<p className='text-gray-600 leading-relaxed'>
								Automate interview scheduling, question generation, and candidate evaluation to focus on what matters most.
							</p>
						</div>
						<div className='group p-8 rounded-2xl border bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300'>
							<div className='bg-pink-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
								<BarChart className='h-7 w-7 text-pink-600' />
							</div>
							<h3 className='text-2xl font-bold mb-3'>Detailed Analytics</h3>
							<p className='text-gray-600 leading-relaxed'>
								Get comprehensive feedback and insights on candidate performance with AI-generated evaluation reports.
							</p>
						</div>
						<div className='group p-8 rounded-2xl border bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300'>
							<div className='bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
								<MessageSquare className='h-7 w-7 text-green-600' />
							</div>
							<h3 className='text-2xl font-bold mb-3'>Real-time Interviews</h3>
							<p className='text-gray-600 leading-relaxed'>
								Conduct live AI interviews with natural conversation flow and intelligent follow-up questions.
							</p>
						</div>
						<div className='group p-8 rounded-2xl border bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300'>
							<div className='bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
								<Shield className='h-7 w-7 text-orange-600' />
							</div>
							<h3 className='text-2xl font-bold mb-3'>Secure & Private</h3>
							<p className='text-gray-600 leading-relaxed'>
								Enterprise-grade security ensures your candidate data and interview recordings are always protected.
							</p>
						</div>
						<div className='group p-8 rounded-2xl border bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300'>
							<div className='bg-indigo-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
								<Zap className='h-7 w-7 text-indigo-600' />
							</div>
							<h3 className='text-2xl font-bold mb-3'>Quick Setup</h3>
							<p className='text-gray-600 leading-relaxed'>
								Start interviewing in minutes with our intuitive interface and pre-built interview templates.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* How It Works */}
			<section className='py-20 px-4 bg-gray-50'>
				<div className='container mx-auto max-w-6xl'>
					<div className='text-center mb-16 space-y-4'>
						<h2 className='text-4xl md:text-5xl font-bold'>
							How It Works
						</h2>
						<p className='text-xl text-gray-600 max-w-2xl mx-auto'>
							Get started in three simple steps
						</p>
					</div>
					<div className='grid md:grid-cols-3 gap-8'>
						<div className='relative'>
							<div className='text-center space-y-4'>
								<div className='w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto'>
									1
								</div>
								<h3 className='text-2xl font-bold'>Create Interview</h3>
								<p className='text-gray-600'>
									Set up your interview by providing job details and let AI generate tailored questions
								</p>
							</div>
							<div className='hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-600 to-purple-600'></div>
						</div>
						<div className='relative'>
							<div className='text-center space-y-4'>
								<div className='w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto'>
									2
								</div>
								<h3 className='text-2xl font-bold'>Schedule & Invite</h3>
								<p className='text-gray-600'>
									Share interview links with candidates and let them complete the interview at their convenience
								</p>
							</div>
							<div className='hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-600 to-pink-600'></div>
						</div>
						<div className='text-center space-y-4'>
							<div className='w-16 h-16 bg-pink-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto'>
								3
							</div>
							<h3 className='text-2xl font-bold'>Review Results</h3>
							<p className='text-gray-600'>
								Analyze AI-generated feedback and insights to make informed hiring decisions
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className='py-20 px-4'>
				<div className='container mx-auto max-w-4xl'>
					<div className='bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white relative overflow-hidden'>
						<div className='absolute inset-0 bg-black/10'></div>
						<div className='relative z-10 space-y-6'>
							<h2 className='text-4xl md:text-5xl font-bold'>
								Ready to Transform Your Hiring?
							</h2>
							<p className='text-xl text-blue-50 max-w-2xl mx-auto'>
								Join thousands of companies already using AI Interviewer to find top talent faster and more efficiently.
							</p>
							<div className='flex flex-col sm:flex-row gap-4 justify-center pt-4'>
								<Link href='/auth'>
									<Button size='lg' variant='secondary' className='text-lg px-8 group'>
										Get Started
										<ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform' />
									</Button>
								</Link>
							</div>
							<div className='flex items-center justify-center gap-6 pt-4 text-sm text-blue-50'>
								<div className='flex items-center gap-2'>
									<CheckCircle className='h-5 w-5' />
									Free 14-day trial
								</div>
								<div className='flex items-center gap-2'>
									<CheckCircle className='h-5 w-5' />
									No credit card needed
								</div>
								<div className='flex items-center gap-2'>
									<CheckCircle className='h-5 w-5' />
									Cancel anytime
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className='border-t py-12 px-4 bg-gray-50'>
				<div className='container mx-auto max-w-6xl'>
					<div className='grid md:grid-cols-4 gap-8 mb-8'>
						<div className='space-y-4'>
							<Image
								alt='AI Interviewer'
								src='/logo.png'
								width={150}
								height={40}
								className='h-10 w-auto'
							/>
							<p className='text-gray-600 text-sm'>
								The future of intelligent hiring is here.
							</p>
						</div>
						<div>
							<h4 className='font-bold mb-4'>Product</h4>
							<div className='space-y-2 text-sm text-gray-600'>
								<div>Features</div>
								<div>Pricing</div>
								<div>Demo</div>
								<div>FAQ</div>
							</div>
						</div>
						<div>
							<h4 className='font-bold mb-4'>Company</h4>
							<div className='space-y-2 text-sm text-gray-600'>
								<div>About Us</div>
								<div>Careers</div>
								<div>Blog</div>
								<div>Contact</div>
							</div>
						</div>
						<div>
							<h4 className='font-bold mb-4'>Legal</h4>
							<div className='space-y-2 text-sm text-gray-600'>
								<div>Privacy Policy</div>
								<div>Terms of Service</div>
								<div>Cookie Policy</div>
								<div>Security</div>
							</div>
						</div>
					</div>
					<div className='border-t pt-8 text-center text-sm text-gray-600'>
						© 2025 AI Interviewer. All rights reserved.
					</div>
				</div>
			</footer>
		</div>
	);
}
