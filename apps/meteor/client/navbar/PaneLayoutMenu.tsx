import { GenericMenu } from '@rocket.chat/ui-client';
import type { ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';

import { more, primary, useLayoutMenuItems } from './paneLayouts';
import { usePaneSummary } from '../views/room/panes/bus';

/** Every layout behind one button, for a narrow sidebar and the collapsed sidebar. */
const PaneLayoutMenu = ({ placement }: { placement: ComponentProps<typeof GenericMenu>['placement'] }) => {
	const { t } = useTranslation();
	const { views } = usePaneSummary();
	const menuItems = useLayoutMenuItems();

	if (views < 2) {
		return null;
	}

	return (
		<GenericMenu title={t('Panes_Arrange_open_rooms')} icon='squares' items={menuItems([...primary, ...more])} placement={placement} />
	);
};

export default PaneLayoutMenu;
