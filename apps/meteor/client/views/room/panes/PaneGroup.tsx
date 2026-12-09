import { css } from '@rocket.chat/css-in-js';
import { Box } from '@rocket.chat/fuselage';
import { GenericMenu } from '@rocket.chat/ui-client';
import type { DragEvent, MouseEvent } from 'react';
import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { PaneContext } from './PaneContext';
import PaneTab from './PaneTab';
import PaneView from './PaneView';
import type { Arrangement, Group, Placement } from './layout';
import { VIEW_DRAG_TYPE, parseView } from './views';

const tabBarStyle = css`
	flex-shrink: 0;
	height: 34px;
	padding-inline-start: 4px;
	background: var(--rcx-color-surface-tint);
	box-shadow: inset 0 -1px 0 var(--rcx-color-stroke-extra-light);
`;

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
	const { active } = group;
	const pane = useMemo(
		() => ({ focused, width, popOut: (tmid: string) => onPopOut(parseView(active).rid, tmid) }),
		[focused, width, active, onPopOut],
	);

	const { t } = useTranslation();
	const items = [
		...(group.views.length > 1
			? [
					{ id: 'split-right', content: t('Panes_Move_tab_right'), onClick: () => onSplit(group.active, 'right') },
					{ id: 'split-below', content: t('Panes_Move_tab_below'), onClick: () => onSplit(group.active, 'below') },
				]
			: []),
		...(multiple
			? [
					{ id: 'equalize', content: t('Panes_Equalize'), onClick: onEqualize },
					{ id: 'columns', content: t('Panes_Arrange_columns'), onClick: () => onArrange('columns') },
					{ id: 'rows', content: t('Panes_Arrange_rows'), onClick: () => onArrange('rows') },
					{ id: 'grid', content: t('Panes_Arrange_grid'), onClick: () => onArrange('grid') },
				]
			: []),
		{ id: 'tabs', content: t('Panes_Arrange_tabs'), onClick: () => onArrange('tabs') },
		{
			id: 'close',
			content: group.views.length > 1 ? t('Panes_Close_all_tabs') : t('Panes_Close_pane'),
			onClick: () => onClose(group.views),
		},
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
			data-pane-focused={focused}
		>
			<Box role='tablist' draggable display='flex' alignItems='flex-start' className={tabBarStyle}>
				<Box display='flex' alignItems='flex-start' style={{ flex: 1, minWidth: 0, height: '100%', overflow: 'hidden', gap: 2 }}>
					{group.views.map((rid) => (
						<PaneTab key={rid} rid={rid} active={rid === group.active} onActivate={onFocus} onClose={(view) => onClose([view])} />
					))}
				</Box>
				<Box alignSelf='center' marginInlineEnd={4}>
					<GenericMenu title={t('Panes_Options')} icon='kebab' items={items} />
				</Box>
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
