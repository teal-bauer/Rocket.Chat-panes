import { Box, IconButton } from '@rocket.chat/fuselage';
import { lazy, Suspense } from 'react';

import { SidePaneContext } from './SidePaneContext';
import RoomSkeleton from '../RoomSkeleton';
import { useOpenRoomById } from '../hooks/useOpenRoomById';

const RoomProvider = lazy(() => import('../providers/RoomProvider'));
const Room = lazy(() => import('../Room'));
const RoomNotFound = lazy(() => import('../RoomNotFound'));

type SidePaneProps = {
	rid: string;
	onClose: () => void;
};

const SidePane = ({ rid, onClose }: SidePaneProps) => {
	const { data, isSuccess, isError, isLoading } = useOpenRoomById(rid);

	return (
		<Box display='flex' flexDirection='column' width='full' height='full' minWidth={0}>
			<Box display='flex' justifyContent='flex-end' backgroundColor='tint' paddingInline={4}>
				<IconButton icon='cross' tiny title='Close pane' aria-label='Close pane' onClick={onClose} />
			</Box>
			<Box display='flex' flexGrow={1} overflow='hidden'>
				<Suspense fallback={<RoomSkeleton />}>
					{isLoading && <RoomSkeleton />}
					{isError && <RoomNotFound />}
					{isSuccess && (
						<SidePaneContext.Provider value>
							<RoomProvider rid={data.rid}>
								<Room />
							</RoomProvider>
						</SidePaneContext.Provider>
					)}
				</Suspense>
			</Box>
		</Box>
	);
};

export default SidePane;
