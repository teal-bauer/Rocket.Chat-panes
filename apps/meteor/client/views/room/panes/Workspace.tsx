import type { RoomType } from '@rocket.chat/core-typings';
import { Box } from '@rocket.chat/fuselage';
import { useResizeObserver } from '@rocket.chat/fuselage-hooks';
import type { To } from '@rocket.chat/ui-contexts';
import { useRouter, useUserId } from '@rocket.chat/ui-contexts';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';

import type { Drop } from './DropLayer';
import DropLayer, { isRoomDrag } from './DropLayer';
import type { GroupActions } from './PaneGroup';
import PaneGroup from './PaneGroup';
import type { Divider, Placement } from './layout';
import { paneCommands, publishPaneSummary } from './bus';
import { allViews, project } from './layout';
import type { WorkspaceAction } from './state';
import { loadState, reduce, storageKey } from './state';
import { LegacyRoomManager } from '../../../lib/LegacyRoomManager';
import { roomCoordinator } from '../../../lib/rooms/roomCoordinator';
import { Rooms, Subscriptions } from '../../../stores';
import RoomOpener from '../RoomOpener';
import RoomSkeleton from '../RoomSkeleton';
import { useOpenRoom } from '../hooks/useOpenRoom';
import { parseView, threadView } from './views';

const MINIMUM = { width: 320, height: 220 };
const NARROW = 640;

const goToRoom = (router: ReturnType<typeof useRouter>, rid: string) => {
	const source = Subscriptions.state.find((record) => record.rid === rid) ?? Rooms.state.get(rid);
	const path = source && roomCoordinator.getRouteLink(source.t, source);
	if (path) {
		router.navigate(path as To, { replace: true });
	}
};

const DividerHandle = ({ divider, onResize }: { divider: Divider; onResize: (divider: Divider, pixels: number) => void }) => {
	const horizontal = divider.axis === 'row';
	const last = useRef(0);
	const point = (event: PointerEvent) => (horizontal ? event.clientX : event.clientY);

	const handleKey = (event: KeyboardEvent) => {
		const back = horizontal ? 'ArrowLeft' : 'ArrowUp';
		const forward = horizontal ? 'ArrowRight' : 'ArrowDown';
		if (event.key === back || event.key === forward) {
			event.preventDefault();
			onResize(divider, (event.key === back ? -1 : 1) * divider.extent * 0.02);
		}
	};

	return (
		<Box
			role='separator'
			tabIndex={0}
			aria-orientation={horizontal ? 'vertical' : 'horizontal'}
			data-divider={`${divider.split.id}:${divider.index}`}
			onKeyDown={handleKey}
			onPointerDown={(event: PointerEvent<HTMLElement>) => {
				event.currentTarget.setPointerCapture(event.pointerId);
				last.current = point(event);
			}}
			onPointerMove={(event: PointerEvent<HTMLElement>) => {
				if (event.currentTarget.hasPointerCapture(event.pointerId)) {
					onResize(divider, point(event) - last.current);
					last.current = point(event);
				}
			}}
			style={{
				position: 'absolute',
				zIndex: 5,
				touchAction: 'none',
				cursor: horizontal ? 'col-resize' : 'row-resize',
				background: `linear-gradient(var(--rcx-color-stroke-light, #cbced1), var(--rcx-color-stroke-light, #cbced1)) center / ${horizontal ? '1px 100%' : '100% 1px'} no-repeat`,
				...(horizontal
					? { left: divider.bounds.x - 3, top: divider.bounds.y, width: 6, height: divider.bounds.height }
					: { left: divider.bounds.x, top: divider.bounds.y - 3, width: divider.bounds.width, height: 6 }),
			}}
		/>
	);
};

type WorkspaceProps = { type: RoomType; reference: string };

/** The rooms of a workspace in panes. The route names the room that has focus; every pane is a room opened by id. */
const Workspace = ({ type, reference }: WorkspaceProps) => {
	const router = useRouter();
	const userId = useUserId();
	const routed = useOpenRoom({ type, reference });
	const routedRid = routed.data?.rid;

	const [state, replace] = useReducer(
		(_: ReturnType<typeof loadState>, next: ReturnType<typeof loadState>) => next,
		undefined,
		() => loadState(window.localStorage.getItem(storageKey(userId))),
	);
	const stateRef = useRef(state);
	stateRef.current = state;
	const routedRef = useRef(routedRid);
	routedRef.current = routedRid;

	const apply = useCallback(
		(action: WorkspaceAction, navigate = true) => {
			const next = reduce(stateRef.current, action);
			stateRef.current = next;
			replace(next);
			// A thread pane leaves the address alone, so the room it belongs to is not pulled back into focus.
			const { rid, tmid } = parseView(next.focused ?? '');
			if (navigate && next.focused && !tmid && rid !== routedRef.current) {
				goToRoom(router, rid);
			}
		},
		[router],
	);

	useEffect(() => {
		if (routedRid) {
			apply({ type: 'open', view: routedRid }, false);
		}
	}, [routedRid, apply]);

	useEffect(() => {
		window.localStorage.setItem(storageKey(userId), JSON.stringify(state));
	}, [state, userId]);

	const { ref, borderBoxSize } = useResizeObserver<HTMLDivElement>({ debounceDelay: 20 });
	const size = { width: borderBoxSize.inlineSize ?? 0, height: borderBoxSize.blockSize ?? 0 };
	const { layout, focused } = state;

	const projection = useMemo(
		() => (layout && size.width > 0 ? project(layout, { x: 0, y: 0, ...size }, MINIMUM, focused, size.width < NARROW) : undefined),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[layout, focused, size.width, size.height],
	);

	useEffect(() => {
		LegacyRoomManager.setVisibleRooms((projection?.visible.length ?? 0) + 1);
	}, [projection?.visible.length]);

	const viewCount = allViews(layout).length;
	const paneCount = projection?.visible.length ?? 0;
	useEffect(() => {
		publishPaneSummary({ views: viewCount, panes: paneCount });
	}, [viewCount, paneCount]);
	useEffect(() => () => publishPaneSummary({ views: 0, panes: 0 }), []);
	useEffect(() => paneCommands.on('action', (action) => apply(action)), [apply]);

	const [dragging, setDragging] = useState(false);
	useEffect(() => {
		// The overlay covers the dragged element, and changing the page inside dragstart makes browsers cancel the drag.
		const start = (event: DragEvent) => {
			if (isRoomDrag(event)) {
				window.setTimeout(() => setDragging(true), 0);
			}
		};
		const stop = () => setDragging(false);
		// A dragged tab's element is gone by the time the drag ends, so no dragend arrives; pointer events only resume after it.
		// A drop outside a pane would otherwise follow the dragged link away from the page.
		const keep = (event: Event) => dragging && event.preventDefault();
		window.addEventListener('dragstart', start);
		window.addEventListener('dragend', stop);
		window.addEventListener('drop', stop);
		window.addEventListener('dragover', keep);
		window.addEventListener('drop', keep);
		window.addEventListener('pointermove', stop);
		return () => {
			window.removeEventListener('pointermove', stop);
			window.removeEventListener('dragstart', start);
			window.removeEventListener('dragend', stop);
			window.removeEventListener('drop', stop);
			window.removeEventListener('dragover', keep);
			window.removeEventListener('drop', keep);
		};
	}, [dragging]);

	const actions: GroupActions = useMemo(
		() => ({
			onFocus: (rid) => apply({ type: 'focus', view: rid }),
			onClose: (views) => apply({ type: 'close', views }),
			onSplit: (rid, where: Exclude<Placement, 'tab'>) => apply({ type: 'place', view: rid, beside: rid, where }),
			onArrange: (mode) => apply({ type: 'arrange', mode }),
			onEqualize: () => apply({ type: 'equalize' }),
			onPopOut: (rid, tmid) => apply({ type: 'place', view: threadView(rid, tmid), beside: rid, where: 'right' }),
		}),
		[apply],
	);

	const handleDrop = (view: string, drop: Drop) => {
		setDragging(false);
		if (drop.kind === 'group') {
			apply({ type: 'place', view, beside: drop.beside, where: drop.where });
		} else if (drop.kind === 'between') {
			apply({ type: 'between', view, splitId: drop.splitId, index: drop.index });
		} else {
			apply({ type: 'edge', view, where: drop.where });
		}
	};

	const handleResize = (divider: Divider, pixels: number) =>
		apply({ type: 'resize', splitId: divider.split.id, index: divider.index, delta: pixels / divider.extent }, false);

	if (routed.isError) {
		return <RoomOpener type={type} reference={reference} />;
	}
	if (!layout && routed.isLoading) {
		return <RoomSkeleton />;
	}

	return (
		<Box ref={ref} position='relative' width='full' height='full' style={{ overflow: 'hidden' }} data-panes={allViews(layout).length}>
			{projection?.visible.map(({ group, bounds }) => (
				<Box key={group.id} style={{ position: 'absolute', left: bounds.x, top: bounds.y, width: bounds.width, height: bounds.height }}>
					<PaneGroup
						group={group}
						focused={group.active === focused}
						width={bounds.width}
						multiple={projection.visible.length > 1}
						actions={actions}
					/>
				</Box>
			))}
			{projection?.dividers.map((divider) => (
				<DividerHandle key={`${divider.split.id}:${divider.index}`} divider={divider} onResize={handleResize} />
			))}
			{projection && dragging && <DropLayer visible={projection.visible} dividers={projection.dividers} size={size} onDrop={handleDrop} />}
			{!layout && (
				<Box display='flex' width='full' height='full' alignItems='center' justifyContent='center' color='hint' fontScale='p2'>
					Open a room from the sidebar.
				</Box>
			)}
		</Box>
	);
};

export default Workspace;
