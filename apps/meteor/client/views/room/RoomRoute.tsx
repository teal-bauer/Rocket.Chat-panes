import type { RoomType } from '@rocket.chat/core-typings';
import { useEmbeddedLayout } from '@rocket.chat/ui-client';
import { useRouter } from '@rocket.chat/ui-contexts';
import { useLayoutEffect, useState } from 'react';

import RoomOpenerEmbedded from './RoomOpenerEmbedded';
import Workspace from './panes/Workspace';

export type RoomRouteProps = {
	extractOpenRoomParams: (routeParams: Record<string, string | null | undefined>) => {
		type: RoomType;
		reference: string;
	};
};

const RoomRoute = ({ extractOpenRoomParams }: RoomRouteProps) => {
	const router = useRouter();
	const [params, setParams] = useState(() => extractOpenRoomParams(router.getRouteParameters()));

	const isEmbeddedLayout = useEmbeddedLayout();

	useLayoutEffect(() => {
		// The extractor differs per room type, and one instance now serves them all.
		setParams(extractOpenRoomParams(router.getRouteParameters()));
		return router.subscribeToRouteChange(() => {
			setParams(extractOpenRoomParams(router.getRouteParameters()));
		});
	}, [extractOpenRoomParams, router]);

	if (isEmbeddedLayout) {
		return <RoomOpenerEmbedded {...params} />;
	}

	return <Workspace {...params} />;
};

export default RoomRoute;
