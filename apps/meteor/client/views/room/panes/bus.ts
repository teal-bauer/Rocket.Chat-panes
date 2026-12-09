import { Emitter } from '@rocket.chat/emitter';
import { useSyncExternalStore } from 'react';

import type { WorkspaceAction } from './state';

/** How the rest of the app (the top bar) talks to the workspace of panes that is on screen. */
export const paneCommands = new Emitter<{ action: WorkspaceAction }>();

export type PaneSummary = { views: number; panes: number };

let summary: PaneSummary = { views: 0, panes: 0 };
const changes = new Emitter<{ changed: void }>();

export const publishPaneSummary = (next: PaneSummary) => {
	if (next.views === summary.views && next.panes === summary.panes) {
		return;
	}
	summary = next;
	changes.emit('changed');
};

export const usePaneSummary = (): PaneSummary =>
	useSyncExternalStore(
		(onChange) => changes.on('changed', onChange),
		() => summary,
	);
