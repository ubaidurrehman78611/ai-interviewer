import React from 'react';
import DashBoardProvider from './provider';

function DashBoardLayout({ children }) {
	return (
		<DashBoardProvider>
			<div className='p-10'>{children}</div>;
		</DashBoardProvider>
	);
}

export default DashBoardLayout;
