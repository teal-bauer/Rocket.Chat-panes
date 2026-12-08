import { Box, Text } from '@rocket.chat/fuselage';
import type { ReactNode } from 'react';

export type AuditModalUserProps = {
	/** The user's avatar. */
	avatar: ReactNode;
	children: ReactNode;
};

/**
 * The user an audit entry is about, as the value of a modal field: their avatar followed by their name.
 */
const AuditModalUser = ({ avatar, children }: AuditModalUserProps) => (
	<Box display='flex' alignItems='center' gap='x8'>
		{avatar}
		<Text fontScale='p2m' truncate>
			{children}
		</Text>
	</Box>
);

export default AuditModalUser;
