import { Box, Button, ButtonGroup } from '@rocket.chat/fuselage';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { paneCommands, usePaneSummary } from '../views/room/panes/bus';
import type { Arrangement } from '../views/room/panes/layout';

const frame = <rect x='1.5' y='1.5' width='13' height='13' rx='1.5' />;

const icons: Record<Arrangement | 'equalize', ReactNode> = {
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
	tabs: (
		<>
			<path d='M1.5 14.5v-9a1 1 0 0 1 1-1h3.5l1 2h6.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z' />
		</>
	),
	equalize: (
		<>
			{frame}
			<path d='M5 4.5v7M8 4.5v7M11 4.5v7' />
		</>
	),
};

const buttons = [
	{ mode: 'columns', title: 'Panes_Arrange_columns' },
	{ mode: 'rows', title: 'Panes_Arrange_rows' },
	{ mode: 'grid', title: 'Panes_Arrange_grid' },
	{ mode: 'tabs', title: 'Panes_Arrange_tabs' },
	{ mode: 'equalize', title: 'Panes_Equalize' },
] as const;

/** Buttons that arrange the open rooms; there is nothing to arrange with fewer than two. */
const PaneToolbar = () => {
	const { t } = useTranslation();
	const { views, panes } = usePaneSummary();

	if (views < 2) {
		return null;
	}

	return (
		<Box display='flex' justifyContent='center' paddingBlock={4} paddingInline={8}>
			<ButtonGroup small role='toolbar' aria-label={t('Panes_Arrange_open_rooms')}>
				{buttons.map(({ mode, title }) => (
					<Button
						key={mode}
						small
						secondary
						square
						title={t(title)}
						aria-label={t(title)}
						disabled={mode === 'equalize' && panes < 2}
						onClick={() => paneCommands.emit('action', mode === 'equalize' ? { type: 'equalize' } : { type: 'arrange', mode })}
					>
						<svg
							width='16'
							height='16'
							viewBox='0 0 16 16'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.3'
							strokeLinejoin='round'
							aria-hidden
						>
							{icons[mode]}
						</svg>
					</Button>
				))}
			</ButtonGroup>
		</Box>
	);
};

export default PaneToolbar;
