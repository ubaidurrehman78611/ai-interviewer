'use client';
import { UserDetailContext } from '@/context/UserDetailContext';
import { supabase } from '@/service/supabaseClient';
import React, { useContext, useEffect, useState } from 'react';

function Provider({ children }) {
	const [user, setUser] = useState();
	useEffect(() => {
		CreateNewUser();
	}, []);
	const CreateNewUser = () => {
		console.log('[provider] Calling supabase.auth.getUser');
		supabase.auth.getUser().then(async ({ data: { user } }) => {
			console.log('[provider] Auth user fetched:', user);
			let { data: Users, error } = await supabase
				.from('Users')
				.select('*')
				.eq('email', user?.email);
			console.log(Users, error);
			if (Users?.length == 0) {
				const { data, error } = await supabase.from('Users').insert([
					{
						name: user?.user_metadata?.name,
						email: user?.email,
						picture: user?.user_metadata?.picture,
					},
				]);
				console.log('[provider] Insert result:', { data, error });
				setUser(data);
				return;
			}
			console.log('[provider] Existing user found, setting context');
			setUser(Users[0]);
		});
	};
	return (
		<UserDetailContext.Provider value={{ user, setUser }}>
			<div>{children}</div>
		</UserDetailContext.Provider>
	);
}

export default Provider;
export const useUser = () => {
	const context = useContext(UserDetailContext);
	return context;
};
