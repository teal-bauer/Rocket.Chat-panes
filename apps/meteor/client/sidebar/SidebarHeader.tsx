import { Box, NavBar, NavBarGroup, NavBarItem } from '@rocket.chat/fuselage';
import { useRouter } from '@rocket.chat/ui-contexts';
import { useTranslation } from 'react-i18next';

import NavBarControlsSection from '../navbar/NavBarControls/NavBarControlsSection';
import NavBarPagesSection from '../navbar/NavBarPagesSection';
import PaneToolbar from '../navbar/PaneToolbar';

/** The top bar on desktop: it sits above the room list so the panes can use the full height. */
const SidebarHeader = () => {
	const { t } = useTranslation();
	const { navigate } = useRouter();

	return (
		<>
			<NavBar aria-label='header' style={{ height: 'auto', minHeight: 44, flexWrap: 'wrap', paddingInline: 4 }}>
				<NavBarGroup aria-label={t('History_navigation')}>
					<NavBarItem title={t('Back_in_history')} onClick={() => navigate(-1)} icon='chevron-right' size='small' />
					<NavBarItem title={t('Forward_in_history')} onClick={() => navigate(1)} icon='chevron-left' size='small' />
				</NavBarGroup>
				<NavBarPagesSection />
				<Box flexGrow={1} />
				<NavBarControlsSection />
			</NavBar>
			<Box display='flex' justifyContent='center' padding={4}>
				<PaneToolbar />
			</Box>
		</>
	);
};

export default SidebarHeader;
