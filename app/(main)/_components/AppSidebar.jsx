'use client';
import { Button } from '@/components/ui/button';
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '@/components/ui/sidebar';
import { SideBarOptions } from '@/service/Constants';
import { Plus, LogOut } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/service/supabaseClient';

export function AppSidebar() {
	const path = usePathname();
	const router = useRouter();
	const handleCreateNewInterview = () => {
		router.push('/dashboard/create-interview');
	};

	const handleLogout = async () => {
		try {
			const { error } = await supabase.auth.signOut();
			if (error) {
				console.error('Error logging out:', error.message);
			} else {
				router.push('/');
			}
		} catch (error) {
			console.error('Logout error:', error);
		}
	};

	return (
		<Sidebar>
			<SidebarHeader className='flex items-center mt-5'>
				<Image
					alt='logo'
					src={'/logo.png'}
					width={100}
					height={100}
					className='w-[150px] '></Image>
				<Button
					onClick={handleCreateNewInterview}
					className='w-full mt-5'>
					<Plus></Plus>Create New Interview
				</Button>
			</SidebarHeader>
			<SidebarContent>
				<SidebarGroup>
					<SidebarContent>
						<SidebarMenu>
							{SideBarOptions.map((option, index) => {
								const IconComponent = option.icon;
								return (
									<SidebarMenuItem
										key={index}
										className='p-1'>
										<SidebarMenuButton
											asChild
											className={`p-5 ${
												path == option.path && 'bg-gray-200'
											} `}>
											<Link href={option.path}>
												<IconComponent className='h-4 w-4' />
												<span className={`text-[16px] ${path == option.path}`}>
													{option.name}
												</span>
											</Link>
										</SidebarMenuButton>
										
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarContent>
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter className='p-4'>
				<Button
					onClick={handleLogout}
					variant='outline'
					className='w-full flex items-center justify-center gap-2'>
					<LogOut className='h-4 w-4' />
					Logout
				</Button>
			</SidebarFooter>
		</Sidebar>
	);
}
