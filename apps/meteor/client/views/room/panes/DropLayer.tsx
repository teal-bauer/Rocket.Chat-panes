import { Box } from '@rocket.chat/fuselage';
import type { CSSProperties, DragEvent } from 'react';
import { useState } from 'react';

import { VIEW_DRAG_TYPE } from './PaneGroup';
import type { Bounds, Divider, Placement, VisibleGroup } from './layout';
import { roomCoordinator } from '../../../lib/rooms/roomCoordinator';
import { Subscriptions } from '../../../stores';

/** The room a link points at, if it is one of the user's rooms. */
export const roomFromHref = (href: string): string | undefined => {
	let pathname: string;
	try {
		pathname = new URL(href, window.location.href).pathname;
	} catch {
		return undefined;
	}
	return Subscriptions.state.find((subscription) => {
		const link = roomCoordinator.getRouteLink(subscription.t, subscription);
		return !!link && pathname.endsWith(link);
	})?.rid;
};

export const isRoomDrag = (event: globalThis.DragEvent): boolean => {
	const types = Array.from(event.dataTransfer?.types ?? []);
	if (types.includes(VIEW_DRAG_TYPE)) {
		return true;
	}
	const link = types.includes('text/uri-list') && (event.target as Element | null)?.closest?.('a[href]');
	return !!link && !!roomFromHref((link as HTMLAnchorElement).href);
};

const droppedRoom = (event: DragEvent): string | undefined =>
	event.dataTransfer.getData(VIEW_DRAG_TYPE) || roomFromHref(event.dataTransfer.getData('text/uri-list').split('\n')[0]);

export type Drop =
	| { kind: 'group'; groupId: string; beside: string; where: Placement }
	| { kind: 'between'; splitId: string; index: number }
	| { kind: 'edge'; where: Exclude<Placement, 'tab'> };

const STRIP = 28;

/** Which part of a pane a pointer is over: the middle makes a tab, an edge splits that side off. */
const zoneOf = (event: DragEvent<HTMLElement>): Placement => {
	const box = event.currentTarget.getBoundingClientRect();
	const x = (event.clientX - box.left) / box.width;
	const y = (event.clientY - box.top) / box.height;
	if (x > 0.25 && x < 0.75 && y > 0.25 && y < 0.75) {
		return 'tab';
	}
	const nearest = Math.min(x, 1 - x, y, 1 - y);
	return nearest === x ? 'left' : nearest === 1 - x ? 'right' : nearest === y ? 'above' : 'below';
};

const highlightStyle = (where: Placement): CSSProperties => ({
	position: 'absolute',
	background: 'var(--rcx-color-font-info, #095ad2)',
	opacity: 0.25,
	pointerEvents: 'none',
	inset: 0,
	...(where === 'left' && { right: '50%' }),
	...(where === 'right' && { left: '50%' }),
	...(where === 'above' && { bottom: '50%' }),
	...(where === 'below' && { top: '50%' }),
});

const rect = ({ x, y, width, height }: Bounds): CSSProperties => ({ position: 'absolute', left: x, top: y, width, height });

type DropLayerProps = {
	visible: VisibleGroup[];
	dividers: Divider[];
	size: { width: number; height: number };
	onDrop: (view: string, drop: Drop) => void;
};

/** Targets that cover the workspace while a room is dragged: each pane, the gaps between panes and the outer edges. */
const DropLayer = ({ visible, dividers, size, onDrop }: DropLayerProps) => {
	const [hover, setHover] = useState<Drop | undefined>();

	const target = (drop: Drop) => ({
		onDragOver: (event: DragEvent<HTMLElement>) => {
			event.preventDefault();
			event.dataTransfer.dropEffect = 'move';
			const next = drop.kind === 'group' ? { ...drop, where: zoneOf(event) } : drop;
			setHover((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
		},
		onDragLeave: () => setHover(undefined),
		onDrop: (event: DragEvent<HTMLElement>) => {
			event.preventDefault();
			const view = droppedRoom(event);
			const final = drop.kind === 'group' ? { ...drop, where: zoneOf(event) } : drop;
			setHover(undefined);
			if (view) {
				onDrop(view, final);
			}
		},
	});

	const edges: { where: Exclude<Placement, 'tab'>; style: CSSProperties }[] = [
		{ where: 'left', style: { left: 0, top: 0, width: STRIP, height: size.height } },
		{ where: 'right', style: { right: 0, top: 0, width: STRIP, height: size.height } },
		{ where: 'above', style: { left: 0, top: 0, width: size.width, height: STRIP } },
		{ where: 'below', style: { left: 0, bottom: 0, width: size.width, height: STRIP } },
	];

	return (
		<Box style={{ position: 'absolute', inset: 0, zIndex: 20 }}>
			{visible.map(({ group, bounds }) => {
				const drop: Drop = { kind: 'group', groupId: group.id, beside: group.active, where: 'tab' };
				const active = hover?.kind === 'group' && hover.groupId === group.id ? hover.where : undefined;
				return (
					<Box key={group.id} style={rect(bounds)} {...target(drop)}>
						{active && <Box style={highlightStyle(active)} />}
					</Box>
				);
			})}
			{dividers.map((divider) => {
				const horizontal = divider.axis === 'row';
				const drop: Drop = { kind: 'between', splitId: divider.split.id, index: divider.index + 1 };
				const active = hover?.kind === 'between' && hover.splitId === drop.splitId && hover.index === drop.index;
				const box = divider.bounds;
				return (
					<Box
						key={`${divider.split.id}:${divider.index}`}
						data-drop-between={`${divider.split.id}:${divider.index + 1}`}
						style={{
							position: 'absolute',
							zIndex: 1,
							...(horizontal
								? { left: box.x - STRIP / 2, top: box.y, width: STRIP, height: box.height }
								: { left: box.x, top: box.y - STRIP / 2, width: box.width, height: STRIP }),
							background: active ? 'var(--rcx-color-font-info, #095ad2)' : 'rgba(9, 90, 210, 0.12)',
							opacity: active ? 0.7 : 1,
						}}
						{...target(drop)}
					/>
				);
			})}
			{edges.map(({ where, style }) => {
				const active = hover?.kind === 'edge' && hover.where === where;
				return (
					<Box
						key={where}
						data-drop-edge={where}
						style={{
							position: 'absolute',
							zIndex: 2,
							...style,
							background: active ? 'var(--rcx-color-font-info, #095ad2)' : 'rgba(9, 90, 210, 0.12)',
							opacity: active ? 0.7 : 1,
						}}
						{...target({ kind: 'edge', where })}
					/>
				);
			})}
		</Box>
	);
};

export default DropLayer;
