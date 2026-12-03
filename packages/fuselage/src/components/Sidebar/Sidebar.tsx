import type { RefAttributes, HTMLAttributes } from 'react';

import { Box } from '../Box';

export type SidebarProps = HTMLAttributes<HTMLElement> &
	RefAttributes<HTMLElement> & {
		collapsed?: boolean;
	};

export function Sidebar({ collapsed, className, ...props }: SidebarProps) {
	return (
		<Box
			{...props}
			is='nav'
			display='flex'
			flexDirection='column'
			flexShrink={1}
			position='relative'
			height='100%'
			color='default'
			backgroundColor='surface-sidebar'
			rcx-sidebar
			className={['rcx-box--animated', collapsed && 'rcx-sidebar--collapsed', className]}
		/>
	);
}
