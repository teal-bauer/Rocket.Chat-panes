import { Sidebar as FuselageSidebar } from '@rocket.chat/fuselage';
import { useLayout, useUserPreference } from '@rocket.chat/ui-contexts';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import SidebarRoomList from './RoomList';
import SidebarHeader from './SidebarHeader';
import SidebarSearch from './SidebarSearch';
import SidebarUser from './SidebarUser';
import SidebarFooter from './footer';
import PaneToolbar from '../navbar/PaneToolbar';
import BannerSection from './sections/BannerSection';
import NowPlayingSection from './sections/NowPlayingSection';

const Sidebar = () => {
	const { t } = useTranslation();
	const sidebarViewMode = useUserPreference('sidebarViewMode');
	const sidebarHideAvatar = !useUserPreference('sidebarDisplayAvatar');
	// On small screens search and the user menu stay in the top bar.
	const { isMobile, sidebar } = useLayout();

	return (
		<FuselageSidebar
			aria-label={t('Sidebar')}
			className={[
				'rcx-sidebar--main',
				'sidebar-region-item',
				`rcx-sidebar--${sidebarViewMode}`,
				sidebarHideAvatar && 'rcx-sidebar--hide-avatar',
			]
				.filter(Boolean)
				.join(' ')}
		>
			{!isMobile && !sidebar.shouldToggle && <SidebarHeader />}
			<BannerSection />
			{!isMobile && <SidebarSearch />}
			<SidebarRoomList />
			<NowPlayingSection />
			{!isMobile && <PaneToolbar />}
			{!isMobile && <SidebarUser />}
			{(isMobile || sidebar.shouldToggle) && <SidebarFooter />}
		</FuselageSidebar>
	);
};

export default memo(Sidebar);
