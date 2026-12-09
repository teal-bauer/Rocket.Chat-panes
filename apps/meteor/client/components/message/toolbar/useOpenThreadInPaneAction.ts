import type { IMessage, IRoom } from '@rocket.chat/core-typings';
import { isOmnichannelRoom } from '@rocket.chat/core-typings';
import { useSetting } from '@rocket.chat/ui-contexts';

import type { MessageActionConfig } from '../../../lib/MessageAction';
import { usePane } from '../../../views/room/panes/PaneContext';

/** In a workspace of panes, opens the thread a message starts or belongs to in a new pane. */
export const useOpenThreadInPaneAction = (message: IMessage, { room }: { room: IRoom }): MessageActionConfig | null => {
	const pane = usePane();
	const threadsEnabled = useSetting('Threads_enabled', true);
	const tmid = message.tmid || (message.tcount ? message._id : undefined);

	if (!pane?.popOut || pane.thread || !threadsEnabled || !tmid || isOmnichannelRoom(room)) {
		return null;
	}
	const { popOut } = pane;

	return {
		id: 'open-thread-in-pane',
		icon: 'thread',
		label: 'Panes_Open_thread_in_new_pane',
		type: 'interaction',
		context: ['message', 'threads', 'federated', 'videoconf', 'videoconf-threads'],
		action() {
			popOut(tmid);
		},
		order: 0,
		group: 'menu',
	};
};
