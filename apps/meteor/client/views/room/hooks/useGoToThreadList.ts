import { useStableCallback } from '@rocket.chat/fuselage-hooks';
import { useRoomToolbox, useRouter } from '@rocket.chat/ui-contexts';

import { useRoom } from '../contexts/RoomContext';
import { useIsSidePane } from '../panes/SidePaneContext';

export const useGoToThreadList = ({ replace = false }: { replace?: boolean } = {}): (() => void) => {
	const router = useRouter();
	const room = useRoom();
	const isSidePane = useIsSidePane();
	const { openTab } = useRoomToolbox();

	return useStableCallback(() => {
		if (isSidePane) {
			// An empty context shows the list; passing one keeps openTab from toggling the tab shut.
			return openTab('thread', '');
		}

		const routeName = router.getRouteName();

		if (!routeName) {
			throw new Error('Route name is not defined');
		}

		const { context, ...params } = router.getRouteParameters();

		router.navigate(
			{
				name: routeName,
				params: { rid: room._id, ...params, tab: 'thread' },
				search: router.getSearchParameters(),
			},
			{ replace },
		);
	});
};
