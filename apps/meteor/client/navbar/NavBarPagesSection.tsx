import { NavBarGroup, NavBarItem, NavBarSection } from '@rocket.chat/fuselage';
import { useLayout } from '@rocket.chat/ui-contexts';
import { useTranslation } from 'react-i18next';

import NavBarPagesGroup from './NavBarPagesGroup';
import type { PagesDensity } from './NavBarPagesGroup/NavBarPagesGroup';
import SidebarToggler from '../components/SidebarToggler';
import SidebarToggleIcon from '../sidebar/SidebarToggleIcon';
import { toggleSidebar, useSidebarLayout } from '../sidebar/sidebarLayout';

const NavBarPagesSection = ({ density = 'full' }: { density?: PagesDensity }) => {
	const { sidebar } = useLayout();
	const { collapsed } = useSidebarLayout();
	const { t } = useTranslation();

	return (
		<NavBarSection>
			{sidebar.shouldToggle ? (
				<NavBarGroup>
					<SidebarToggler />
				</NavBarGroup>
			) : (
				<NavBarGroup>
					<NavBarItem
						icon={<SidebarToggleIcon collapsed={collapsed} />}
						size='small'
						title={`${t(collapsed ? 'Sidebar_show' : 'Sidebar_hide')} (Ctrl/Cmd+\\)`}
						aria-pressed={!collapsed}
						onClick={toggleSidebar}
					/>
				</NavBarGroup>
			)}
			<NavBarPagesGroup density={density} />
		</NavBarSection>
	);
};

export default NavBarPagesSection;
