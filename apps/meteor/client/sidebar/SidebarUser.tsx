import { Box, NavBarItem } from '@rocket.chat/fuselage';
import { useResizeObserver } from '@rocket.chat/fuselage-hooks';
import { useCurrentRoutePath, useRouter, useUser } from '@rocket.chat/ui-contexts';
import { useTranslation } from 'react-i18next';

import NavBarControlsSection from '../navbar/NavBarControls/NavBarControlsSection';
import { UserMenu } from '../navbar/NavBarSettingsToolbar';

/** The signed-in user and their menu at the bottom of the sidebar, with the workspace controls beside them. */
const SidebarUser = () => {
	const user = useUser();
	const { t } = useTranslation();
	const router = useRouter();
	const path = useCurrentRoutePath();
	const { ref, borderBoxSize } = useResizeObserver<HTMLDivElement>();
	// A narrow sidebar has no room for the name beside the controls; the avatar menu still shows it.
	const narrow = (borderBoxSize.inlineSize ?? Infinity) < 250;

	if (!user) {
		return null;
	}

	return (
		<Box
			ref={ref}
			display='flex'
			alignItems='center'
			flexShrink={0}
			paddingBlock={8}
			paddingInline={narrow ? 8 : 12}
			style={{ gap: narrow ? 4 : 8 }}
		>
			<UserMenu user={user} placement='top-start' />
			<Box display='flex' flexDirection='column' minWidth={0} flexGrow={1} style={{ visibility: narrow ? 'hidden' : undefined }}>
				<Box withTruncatedText fontScale='p2b'>
					{user.name || user.username}
				</Box>
				{user.name && user.username && (
					<Box withTruncatedText fontScale='c1' color='hint'>
						@{user.username}
					</Box>
				)}
			</Box>
			<NavBarItem
				icon='customize'
				title={t('Preferences')}
				pressed={!!path?.startsWith('/account')}
				onClick={() => router.navigate('/account/preferences')}
			/>
			<NavBarControlsSection />
		</Box>
	);
};

export default SidebarUser;
