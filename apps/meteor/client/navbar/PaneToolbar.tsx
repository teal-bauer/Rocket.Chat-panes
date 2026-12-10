import { Box, Button, ButtonGroup, IconButton } from '@rocket.chat/fuselage';
import { useResizeObserver } from '@rocket.chat/fuselage-hooks';
import { GenericMenu } from '@rocket.chat/ui-client';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import PaneLayoutMenu from './PaneLayoutMenu';
import { more, primary, useLayoutMenuItems } from './paneLayouts';
import { paneCommands, usePaneSummary } from '../views/room/panes/bus';
import type { WorkspaceAction } from '../views/room/panes/state';

const frame = <rect x='1.5' y='1.5' width='13' height='13' rx='1.5' />;

const icons = {
	columns: (
		<>
			{frame}
			<path d='M5.8 1.5v13M10.2 1.5v13' />
		</>
	),
	rows: (
		<>
			{frame}
			<path d='M1.5 5.8h13M1.5 10.2h13' />
		</>
	),
	grid: (
		<>
			{frame}
			<path d='M8 1.5v13M1.5 8h13' />
		</>
	),
	tabs: <path d='M1.5 14.5v-9a1 1 0 0 1 1-1h3.5l1 2h6.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z' />,
} satisfies Record<string, ReactNode>;

const glyph = (children: ReactNode) => (
	<svg width='16' height='16' viewBox='0 0 16 16' fill='none' stroke='currentColor' strokeWidth='1.3' strokeLinejoin='round' aria-hidden>
		{children}
	</svg>
);

// Below this width the buttons do not fit beside each other, so everything goes behind one menu.
const COMPACT = 200;

/** Ways to arrange the open rooms; there is nothing to arrange with fewer than two. */
const PaneToolbar = () => {
	const { t } = useTranslation();
	const { views } = usePaneSummary();
	const menuItems = useLayoutMenuItems();
	const { ref, contentBoxSize } = useResizeObserver<HTMLDivElement>();
	const compact = (contentBoxSize.inlineSize ?? Infinity) < COMPACT;

	if (views < 2) {
		return null;
	}

	const run = (action: WorkspaceAction) => paneCommands.emit('action', action);

	return (
		<Box ref={ref} display='flex' justifyContent='center' paddingBlock={4} paddingInline={8}>
			{compact ? (
				<PaneLayoutMenu placement='top-start' />
			) : (
				<ButtonGroup small role='toolbar' aria-label={t('Panes_Arrange_open_rooms')}>
					{primary.map(({ id, icon, title, action }) => (
						<Button key={id} small secondary square title={t(title)} aria-label={t(title)} onClick={() => run(action)}>
							{glyph(icons[icon])}
						</Button>
					))}
					<GenericMenu
						title={t('Panes_More_layouts')}
						items={menuItems(more)}
						placement='top-end'
						button={<IconButton small secondary icon='kebab' />}
					/>
				</ButtonGroup>
			)}
		</Box>
	);
};

export default PaneToolbar;
