import { NavBarGroup, NavBarItem, NavBarSection } from '@rocket.chat/fuselage';
import { useLayout } from '@rocket.chat/ui-contexts';

import NavBarPagesGroup from './NavBarPagesGroup';
import SidebarToggler from '../components/SidebarToggler';
import { toggleSidebar, useSidebarLayout } from '../sidebar/sidebarLayout';

const NavBarPagesSection = () => {
	const { sidebar } = useLayout();
	const { collapsed } = useSidebarLayout();

	return (
		<NavBarSection>
			{sidebar.shouldToggle ? (
				<NavBarGroup>
					<SidebarToggler />
				</NavBarGroup>
			) : (
				<NavBarGroup>
					<NavBarItem
						icon='sidebar'
						size='small'
						title={`${collapsed ? 'Show' : 'Hide'} the sidebar (Ctrl/Cmd+\\)`}
						aria-pressed={!collapsed}
						onClick={toggleSidebar}
					/>
				</NavBarGroup>
			)}
			<NavBarPagesGroup />
		</NavBarSection>
	);
};

export default NavBarPagesSection;
