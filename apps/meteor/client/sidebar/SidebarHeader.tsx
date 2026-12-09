import { NavBar, NavBarGroup, NavBarItem } from '@rocket.chat/fuselage';
import { useRouter } from '@rocket.chat/ui-contexts';
import { useTranslation } from 'react-i18next';

import NavBarPagesSection from '../navbar/NavBarPagesSection';

/** The top bar on desktop: history and pages above the room list, so the panes can use the full height. */
const SidebarHeader = () => {
	const { t } = useTranslation();
	const { navigate } = useRouter();

	return (
		<NavBar aria-label='header' style={{ height: 'auto', minHeight: 44, flexWrap: 'wrap', paddingInline: 4 }}>
			<NavBarGroup aria-label={t('History_navigation')}>
				<NavBarItem title={t('Back_in_history')} onClick={() => navigate(-1)} icon='chevron-right' size='small' />
				<NavBarItem title={t('Forward_in_history')} onClick={() => navigate(1)} icon='chevron-left' size='small' />
			</NavBarGroup>
			<NavBarPagesSection />
		</NavBar>
	);
};

export default SidebarHeader;
