import { Box } from '@rocket.chat/fuselage';
import { lazy, Suspense } from 'react';

import RoomSkeleton from '../RoomSkeleton';
import { useOpenRoomById } from '../hooks/useOpenRoomById';

const RoomProvider = lazy(() => import('../providers/RoomProvider'));
const Room = lazy(() => import('../Room'));
const RoomNotFound = lazy(() => import('../RoomNotFound'));

/** One room in a pane, opened by id. */
const PaneRoom = ({ rid }: { rid: string }) => {
	const { data, isSuccess, isError, isLoading } = useOpenRoomById(rid);

	return (
		<Box display='flex' width='full' height='full' minWidth={0}>
			<Suspense fallback={<RoomSkeleton />}>
				{isLoading && <RoomSkeleton />}
				{isError && <RoomNotFound />}
				{isSuccess && (
					<RoomProvider rid={data.rid}>
						<Room />
					</RoomProvider>
				)}
			</Suspense>
		</Box>
	);
};

export default PaneRoom;
