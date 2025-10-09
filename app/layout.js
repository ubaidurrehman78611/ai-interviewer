import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Provider from './Provider';
import DashBoardProvider from './(main)/provider';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata = {
	title: 'AI Interviewer - Revolutionize Your Hiring Process',
	description: 'Conduct intelligent, AI-powered interviews that save time, reduce bias, and help you find the perfect candidates faster than ever before.',
};

export default function RootLayout({ children }) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<Provider>{children}</Provider>
			</body>
		</html>
	);
}
