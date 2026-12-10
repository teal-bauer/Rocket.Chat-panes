import { FocusScope } from '@react-aria/focus';
import { Box, NavBarItem } from '@rocket.chat/fuselage';
import { useUser } from '@rocket.chat/ui-contexts';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import tinykeys from 'tinykeys';

import SidebarToggleIcon from './SidebarToggleIcon';
import { toggleSidebar } from './sidebarLayout';
import NavBarItemCreateNew from '../navbar/NavBarPagesGroup/NavBarItemCreateNew';
import NavBarItemDirectoryPage from '../navbar/NavBarPagesGroup/NavBarItemDirectoryPage';
import NavBarItemHomePage from '../navbar/NavBarPagesGroup/NavBarItemHomePage';
import NavBarSearch from '../navbar/NavBarSearch';
import { UserMenu } from '../navbar/NavBarSettingsToolbar';
import PaneLayoutMenu from '../navbar/PaneLayoutMenu';

export const COLLAPSED_SIDEBAR_WIDTH = 48;

/** The collapsed sidebar: one column of icons for the pages, room search, layouts and the user menu. */
const CollapsedSidebar = () => {
	const { t } = useTranslation();
	const user = useUser();
	const [searching, setSearching] = useState(false);

	useEffect(
		() =>
			tinykeys(window, {
				'$mod+K': (event) => {
					event.preventDefault();
					setSearching(true);
				},
				'$mod+P': (event) => {
					event.preventDefault();
					setSearching(true);
				},
			}),
		[],
	);

	return (
		<Box
			is='nav'
			aria-label={t('Sidebar')}
			display='flex'
			flexDirection='column'
			alignItems='center'
			height='full'
			paddingBlock={8}
			style={{ gap: 4 }}
		>
			<NavBarItem
				icon={<SidebarToggleIcon collapsed />}
				title={`${t('Sidebar_show')} (Ctrl/Cmd+\\)`}
				aria-pressed={false}
				onClick={toggleSidebar}
			/>
			<NavBarItemHomePage title={t('Home')} />
			<NavBarItemDirectoryPage title={t('Directory')} />
			<NavBarItemCreateNew placement='right-start' />
			<Box position='relative'>
				<NavBarItem icon='magnifier' title={`${t('Search_rooms')} (Ctrl/Cmd+K)`} pressed={searching} onClick={() => setSearching(true)} />
				{searching && (
					// Not a PopoverSurface: its overflow would clip the results list, which hangs below the input.
					<Box
						position='absolute'
						zIndex={100}
						backgroundColor='light'
						elevation='2'
						borderRadius='medium'
						paddingBlock={8}
						style={{ top: -8, left: 'calc(100% + 10px)', width: 320 }}
					>
						<FocusScope contain>
							<NavBarSearch autoFocus onClose={() => setSearching(false)} />
						</FocusScope>
					</Box>
				)}
			</Box>
			<Box flexGrow={1} />
			<PaneLayoutMenu placement='right-end' />
			{user && <UserMenu user={user} placement='right-end' />}
		</Box>
	);
};

export default CollapsedSidebar;
