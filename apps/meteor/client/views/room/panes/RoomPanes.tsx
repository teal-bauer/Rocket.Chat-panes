import { Box, IconButton } from '@rocket.chat/fuselage';
import { useLocalStorage } from '@rocket.chat/fuselage-hooks';
import type { PointerEvent, ReactNode } from 'react';
import { useRef } from 'react';

import SidePane from './SidePane';
import { useOpenedRoom } from '../../../lib/RoomManager';

/** The routed room on the left, one pinned room on the right. */
const RoomPanes = ({ children }: { children: ReactNode }) => {
	const opened = useOpenedRoom();
	const [pinned, setPinned] = useLocalStorage<string | null>('panes-spike-rid', null);
	const [share, setShare] = useLocalStorage('panes-spike-share', 50);
	const container = useRef<HTMLElement>(null);

	const resize = (event: PointerEvent<HTMLElement>) => {
		if (!event.currentTarget.hasPointerCapture(event.pointerId) || !container.current) {
			return;
		}
		const { left, width } = container.current.getBoundingClientRect();
		setShare(Math.min(80, Math.max(20, ((event.clientX - left) / width) * 100)));
	};

	return (
		<Box ref={container} display='flex' width='full' height='full' position='relative'>
			<Box display='flex' height='full' minWidth={0} style={{ flexBasis: pinned ? `${share}%` : '100%' }}>
				{children}
			</Box>
			{pinned && (
				<>
					<Box
						role='separator'
						aria-orientation='vertical'
						backgroundColor='tint'
						style={{ width: 6, flexShrink: 0, cursor: 'col-resize', touchAction: 'none' }}
						onPointerDown={(event: PointerEvent<HTMLElement>) => event.currentTarget.setPointerCapture(event.pointerId)}
						onPointerMove={resize}
					/>
					<Box display='flex' height='full' minWidth={0} style={{ flex: 1 }}>
						<SidePane key={pinned} rid={pinned} onClose={() => setPinned(null)} />
					</Box>
				</>
			)}
			{!pinned && opened && (
				<Box position='absolute' style={{ right: 8, bottom: 96, zIndex: 1 }}>
					<IconButton icon='arrow-expand' secondary title='Pin this room to a side pane' aria-label='Pin this room to a side pane' onClick={() => setPinned(opened)} />
				</Box>
			)}
		</Box>
	);
};

export default RoomPanes;
