import { Box, Icon, IconButton } from '@rocket.chat/fuselage';
import { GenericMenu } from '@rocket.chat/ui-client';
import type { DragEvent, MouseEvent } from 'react';
import { memo, useCallback, useMemo } from 'react';

import { PaneContext } from './PaneContext';
import PaneRoom from './PaneRoom';
import PaneThread from './PaneThread';
import type { Arrangement, Group, Placement } from './layout';
import { parseView } from './views';
import { RoomIcon } from '../../../components/RoomIcon';
import { roomCoordinator } from '../../../lib/rooms/roomCoordinator';
import { Rooms, Subscriptions } from '../../../stores';

export const VIEW_DRAG_TYPE = 'application/x-rocketchat-pane-view';

const useTab = (view: string) => {
	const { rid, tmid } = parseView(view);
	const subscription = Subscriptions.use((state) => state.find((record) => record.rid === rid));
	const room = Rooms.use((state) => state.get(rid));
	const source = subscription ?? room;

	return {
		room,
		thread: !!tmid,
		name: `${tmid ? 'Thread in ' : ''}${source ? roomCoordinator.getRoomName(source.t, source) || rid : rid}`,
		unread: subscription?.unread ?? 0,
	};
};

type TabProps = {
	rid: string;
	active: boolean;
	onActivate: (rid: string) => void;
	onClose: (rid: string) => void;
};

const Tab = ({ rid, active, onActivate, onClose }: TabProps) => {
	const { room, name, unread, thread } = useTab(rid);

	const handleDragStart = (event: DragEvent<HTMLElement>) => {
		event.dataTransfer.setData(VIEW_DRAG_TYPE, rid);
		event.dataTransfer.effectAllowed = 'move';
	};

	return (
		<Box
			role='tab'
			aria-selected={active}
			draggable
			onDragStart={handleDragStart}
			onClick={() => onActivate(rid)}
			display='flex'
			alignItems='center'
			style={{
				gap: 4,
				padding: '0 4px 0 10px',
				minWidth: 0,
				maxWidth: 200,
				cursor: 'grab',
				fontWeight: active ? 700 : 400,
				opacity: active ? 1 : 0.7,
				borderInlineEnd: '1px solid var(--rcx-color-stroke-extra-light, rgba(0,0,0,.1))',
			}}
		>
			{thread ? <Icon name='thread' size='x16' /> : room && <RoomIcon room={room} />}
			<Box is='span' withTruncatedText fontScale='p2' title={name}>
				{name}
			</Box>
			{unread > 0 && (
				<Box
					is='span'
					fontScale='c2'
					style={{ background: 'var(--rcx-color-badge-background-level-2, #156ff5)', color: '#fff', borderRadius: 8, padding: '0 5px' }}
				>
					{unread}
				</Box>
			)}
			<IconButton
				tiny
				icon='cross'
				title='Close'
				aria-label={`Close ${name}`}
				onClick={(event) => {
					event.stopPropagation();
					onClose(rid);
				}}
			/>
		</Box>
	);
};

const PaneView = ({ view, width, onClose }: { view: string; width: number; onClose: (views: string[]) => void }) => {
	const { rid, tmid } = parseView(view);
	const close = useCallback(() => onClose([view]), [onClose, view]);

	return tmid ? <PaneThread rid={rid} tmid={tmid} width={width} onClose={close} /> : <PaneRoom rid={rid} />;
};

export type GroupActions = {
	onFocus: (rid: string) => void;
	onClose: (rids: string[]) => void;
	onSplit: (rid: string, where: Exclude<Placement, 'tab'>) => void;
	onArrange: (mode: Arrangement) => void;
	onEqualize: () => void;
	onPopOut: (rid: string, tmid: string) => void;
};

type PaneGroupProps = {
	group: Group;
	focused: boolean;
	width: number;
	multiple: boolean;
	actions: GroupActions;
};

const PaneGroup = ({ group, focused, width, multiple, actions }: PaneGroupProps) => {
	const { onFocus, onClose, onSplit, onArrange, onEqualize, onPopOut } = actions;
	const active = group.active;
	const pane = useMemo(
		() => ({ focused, width, popOut: (tmid: string) => onPopOut(parseView(active).rid, tmid) }),
		[focused, width, active, onPopOut],
	);

	const items = [
		...(group.views.length > 1
			? [
					{ id: 'split-right', content: 'Move tab to a pane on the right', onClick: () => onSplit(group.active, 'right') },
					{ id: 'split-below', content: 'Move tab to a pane below', onClick: () => onSplit(group.active, 'below') },
				]
			: []),
		...(multiple
			? [
					{ id: 'equalize', content: 'Equalize pane sizes', onClick: onEqualize },
					{ id: 'columns', content: 'Arrange as columns', onClick: () => onArrange('columns') },
					{ id: 'rows', content: 'Arrange as rows', onClick: () => onArrange('rows') },
					{ id: 'grid', content: 'Arrange as grid', onClick: () => onArrange('grid') },
				]
			: []),
		{ id: 'tabs', content: 'Arrange all as tabs', onClick: () => onArrange('tabs') },
		{ id: 'close', content: group.views.length > 1 ? 'Close all tabs in this pane' : 'Close pane', onClick: () => onClose(group.views) },
	];

	// The room's own header is the only <header> outside the message list. It becomes draggable on first press.
	const roomHeader = (target: EventTarget) => {
		const header = (target as Element).closest?.('header');
		return header && !header.closest('.messages-box') ? header : null;
	};

	const handleMouseDown = (event: MouseEvent<HTMLElement>) => roomHeader(event.target)?.setAttribute('draggable', 'true');

	// Dragging the bar or the room header carries the pane's visible room; a tab sets its own.
	const handleDragStart = (event: DragEvent<HTMLElement>) => {
		const fromBar = (event.target as Element).getAttribute?.('role') === 'tablist';
		if (!event.dataTransfer.types.includes(VIEW_DRAG_TYPE) && (fromBar || roomHeader(event.target))) {
			event.dataTransfer.setData(VIEW_DRAG_TYPE, group.active);
			event.dataTransfer.effectAllowed = 'move';
		}
	};

	return (
		<Box
			display='flex'
			flexDirection='column'
			width='full'
			height='full'
			minWidth={0}
			onPointerDownCapture={() => !focused && onFocus(group.active)}
			onMouseDown={handleMouseDown}
			onDragStart={handleDragStart}
			data-pane-group={group.id}
		>
			<Box
				role='tablist'
				draggable
				display='flex'
				alignItems='center'
				backgroundColor='tint'
				style={{
					flexShrink: 0,
					height: 28,
					boxShadow: focused
						? 'inset 0 -2px 0 var(--rcx-color-font-info, #095ad2)'
						: 'inset 0 -1px 0 var(--rcx-color-stroke-extra-light, rgba(0,0,0,.1))',
				}}
			>
				<Box display='flex' alignItems='stretch' style={{ flex: 1, minWidth: 0, height: '100%', overflow: 'hidden' }}>
					{group.views.map((rid) => (
						<Tab key={rid} rid={rid} active={rid === group.active} onActivate={onFocus} onClose={(view) => onClose([view])} />
					))}
				</Box>
				<GenericMenu title='Pane options' icon='kebab' items={items} />
			</Box>
			<Box display='flex' flexGrow={1} minHeight={0}>
				<PaneContext.Provider value={pane}>
					<PaneView key={group.active} view={group.active} width={width} onClose={onClose} />
				</PaneContext.Provider>
			</Box>
		</Box>
	);
};

export default memo(PaneGroup);
