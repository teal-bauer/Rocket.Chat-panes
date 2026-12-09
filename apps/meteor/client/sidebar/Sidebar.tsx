import { Sidebar as FuselageSidebar } from '@rocket.chat/fuselage';
import { useFeaturePreview } from '@rocket.chat/ui-client';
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
	// The sidebar rail preview brings its own history, pages and user menu.
	const rail = useFeaturePreview('sidebarRail') && !sidebar.shouldToggle;
	const desktop = !isMobile && !sidebar.shouldToggle;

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
			{desktop && !rail && <SidebarHeader />}
			<BannerSection />
			{!isMobile && <SidebarSearch />}
			<SidebarRoomList />
			<NowPlayingSection />
			{!isMobile && <PaneToolbar />}
			{!isMobile && !rail && <SidebarUser />}
			{(isMobile || sidebar.shouldToggle) && <SidebarFooter />}
		</FuselageSidebar>
	);
};

export default memo(Sidebar);
