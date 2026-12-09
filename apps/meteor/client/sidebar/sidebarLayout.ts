import { Emitter } from '@rocket.chat/emitter';
import { useSyncExternalStore } from 'react';

const KEY = 'rc-sidebar-layout';

export const SIDEBAR_MIN_WIDTH = 180;
export const SIDEBAR_MAX_WIDTH = 600;

/** `width` is unset until the sidebar is first resized, so it keeps its responsive default. */
export type SidebarLayout = { width?: number; collapsed: boolean };

const read = (): SidebarLayout => {
	try {
		const stored = JSON.parse(window.localStorage.getItem(KEY) ?? '{}');
		return {
			collapsed: stored.collapsed === true,
			width: typeof stored.width === 'number' ? Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, stored.width)) : undefined,
		};
	} catch {
		return { collapsed: false };
	}
};

let layout = read();
const changes = new Emitter<{ changed: void }>();

export const setSidebarLayout = (patch: Partial<SidebarLayout>) => {
	layout = { ...layout, ...patch };
	window.localStorage.setItem(KEY, JSON.stringify(layout));
	changes.emit('changed');
};

export const toggleSidebar = () => setSidebarLayout({ collapsed: !layout.collapsed });

export const useSidebarLayout = (): SidebarLayout =>
	useSyncExternalStore(
		(onChange) => changes.on('changed', onChange),
		() => layout,
	);
