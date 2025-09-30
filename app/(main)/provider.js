import React from 'react';
import DashBoardLayout from './layout';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './_components/AppSidebar';
import WelcomeContainer from './dashboard/_components/WelcomeContainer';

function DashBoardProvider({ children }) {
	return (
		<SidebarProvider>
			<AppSidebar></AppSidebar>
			<div className='w-full'>
				<WelcomeContainer></WelcomeContainer>

				{children}
			</div>
		</SidebarProvider>
	);
}

export default DashBoardProvider;
