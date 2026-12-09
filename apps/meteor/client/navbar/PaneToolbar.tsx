import { Box, Button, ButtonGroup } from '@rocket.chat/fuselage';

import type { Arrangement } from '../views/room/panes/layout';
import { paneCommands, usePaneSummary } from '../views/room/panes/bus';

const arrangements: { mode: Arrangement; label: string; title: string }[] = [
	{ mode: 'columns', label: 'Columns', title: 'Put every open room side by side' },
	{ mode: 'rows', label: 'Rows', title: 'Stack every open room' },
	{ mode: 'grid', label: 'Grid', title: 'Tile every open room' },
	{ mode: 'tabs', label: 'Tabs', title: 'Gather every open room in one pane' },
];

/** What the top bar offers for the panes on screen: ways to arrange the open rooms, or how to open more. */
const PaneToolbar = () => {
	const { views, panes } = usePaneSummary();

	if (views === 0) {
		return null;
	}

	if (views === 1) {
		return (
			<Box fontScale='c1' color='hint' style={{ opacity: 0.8 }}>
				Drag a room from the sidebar onto this one to open it beside it.
			</Box>
		);
	}

	return (
		<ButtonGroup small role='toolbar' aria-label='Arrange open rooms'>
			{arrangements.map(({ mode, label, title }) => (
				<Button key={mode} small secondary title={title} onClick={() => paneCommands.emit('action', { type: 'arrange', mode })}>
					{label}
				</Button>
			))}
			<Button small secondary disabled={panes < 2} title='Give every pane an equal share' onClick={() => paneCommands.emit('action', { type: 'equalize' })}>
				Equalize
			</Button>
		</ButtonGroup>
	);
};

export default PaneToolbar;
