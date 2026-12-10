import { useTranslation } from 'react-i18next';

import { paneCommands, usePaneSummary } from '../views/room/panes/bus';
import type { WorkspaceAction } from '../views/room/panes/state';

/** The ways to arrange the open rooms, for the sidebar's layout buttons and menus. */
export type LayoutItem = { id: string; title: string; action: WorkspaceAction; needsPanes?: boolean };

export const primary: (LayoutItem & { icon: 'columns' | 'rows' | 'grid' | 'tabs' })[] = [
	{ id: 'columns', icon: 'columns', title: 'Panes_Arrange_columns', action: { type: 'arrange', mode: 'columns' } },
	{ id: 'rows', icon: 'rows', title: 'Panes_Arrange_rows', action: { type: 'arrange', mode: 'rows' } },
	{ id: 'grid', icon: 'grid', title: 'Panes_Arrange_grid', action: { type: 'arrange', mode: 'grid' } },
	{ id: 'tabs', icon: 'tabs', title: 'Panes_Arrange_tabs', action: { type: 'arrange', mode: 'tabs' } },
];

export const more: LayoutItem[] = [
	{ id: 'main', title: 'Panes_Arrange_main', action: { type: 'arrange', mode: 'main' } },
	{ id: 'spread', title: 'Panes_Arrange_spread', action: { type: 'arrange', mode: 'spread' } },
	{ id: 'equalize', title: 'Panes_Equalize', action: { type: 'equalize' }, needsPanes: true },
	{ id: 'equalize-widths', title: 'Panes_Equalize_widths', action: { type: 'equalize', axis: 'row' }, needsPanes: true },
	{ id: 'equalize-heights', title: 'Panes_Equalize_heights', action: { type: 'equalize', axis: 'column' }, needsPanes: true },
];

export const useLayoutMenuItems = () => {
	const { t } = useTranslation();
	const { panes } = usePaneSummary();
	return (items: LayoutItem[]) =>
		items.map(({ id, title, action, needsPanes }) => ({
			id,
			content: t(title),
			disabled: needsPanes && panes < 2,
			onClick: () => paneCommands.emit('action', action),
		}));
};
