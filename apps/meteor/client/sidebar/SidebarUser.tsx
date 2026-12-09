import { Box } from '@rocket.chat/fuselage';
import { useUser } from '@rocket.chat/ui-contexts';

import NavBarControlsSection from '../navbar/NavBarControls/NavBarControlsSection';
import { UserMenu } from '../navbar/NavBarSettingsToolbar';

/** The signed-in user and their menu at the bottom of the sidebar, with the workspace controls beside them. */
const SidebarUser = () => {
	const user = useUser();

	if (!user) {
		return null;
	}

	return (
		<Box display='flex' alignItems='center' flexShrink={0} paddingBlock={8} paddingInline={12} style={{ gap: 8 }}>
			<UserMenu user={user} placement='top-start' />
			<Box display='flex' flexDirection='column' minWidth={0} flexGrow={1}>
				<Box withTruncatedText fontScale='p2b'>
					{user.name || user.username}
				</Box>
				{user.name && user.username && (
					<Box withTruncatedText fontScale='c1' color='hint'>
						@{user.username}
					</Box>
				)}
			</Box>
			<NavBarControlsSection />
		</Box>
	);
};

export default SidebarUser;
